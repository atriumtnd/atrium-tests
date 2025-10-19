// src/app/api/session/start/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: Request) {
  const supabase = createRouteHandlerClient({ cookies });

  // 0) usuário logado
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "not_authenticated" }, { status: 401 });
  }

  const { slug } = await req.json();
  if (!slug) {
    return NextResponse.json({ ok: false, error: "missing_slug" }, { status: 400 });
  }

  // 1) garantir perfil em users_public (primeiro via usuário logado)
  const safeName = (user.user_metadata as any)?.name || "";
  const email = (user.email || "").toLowerCase();

  // Tenta upsert como usuário (RLS: with check id = auth.uid())
  const { error: upErr } = await supabase
    .from("users_public")
    .upsert(
      {
        id: user.id,
        email,
        name: safeName,
        lgpd_consent: true,
        consent_version: "v1",
      },
      { onConflict: "id" }
    );

  // Se falhar por qualquer motivo, garanta com Service Role (ignora RLS)
  if (upErr) {
    // Verifica se já existe por id
    const { data: existsById } = await supabaseAdmin
      .from("users_public")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();

    if (!existsById) {
      // Verifica se existe por email (caso UNIQUE(email) e outra linha antiga tenha mesmo email)
      const { data: existsByEmail } = await supabaseAdmin
        .from("users_public")
        .select("id")
        .eq("email", email)
        .maybeSingle();

      if (!existsByEmail) {
        // cria do zero com service role
        const { error: adminInsErr } = await supabaseAdmin
          .from("users_public")
          .insert({
            id: user.id,
            email,
            name: safeName,
            lgpd_consent: true,
            consent_version: "v1",
          });

        if (adminInsErr) {
          return NextResponse.json(
            { ok: false, error: `profile_admin_insert_failed: ${adminInsErr.message}` },
            { status: 500 }
          );
        }
      } else {
        // existe outra linha com o mesmo email e id diferente — não vamos reatribuir PK aqui.
        // Apenas seguimos usando a linha antiga. (Se quiser “fundir perfis”, faça um job offline.)
      }
    }
  }

  // Confirma que a linha existe por id (defesa extra)
  const { data: checkUser } = await supabaseAdmin
    .from("users_public")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!checkUser) {
    return NextResponse.json(
      { ok: false, error: "users_public_row_missing_even_after_admin_upsert" },
      { status: 500 }
    );
  }

  // 2) pega o teste
  const { data: test, error: eTest } = await supabase
    .from("tests")
    .select("id, slug")
    .eq("slug", slug)
    .single();

  if (eTest || !test) {
    return NextResponse.json({ ok: false, error: "test_not_found" }, { status: 404 });
  }

  // 3) cria a sessão (agora a FK não quebra, pois users_public(id=user.id) existe)
  const { data: session, error: eSess } = await supabase
    .from("test_sessions")
    .insert({ user_id: user.id, test_id: test.id })
    .select("id")
    .single();

  if (eSess || !session) {
    return NextResponse.json({ ok: false, error: eSess?.message || "create_session_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, sessionId: session.id, slug: test.slug });
}
