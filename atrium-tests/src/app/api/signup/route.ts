// src/app/api/signup/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: NextRequest) {
  try {
    // Aceita JSON ou FormData
    const contentType = req.headers.get("content-type") || "";
    let name = "", email = "", phone = "", lgpd = false;

    if (contentType.includes("application/json")) {
      const body = await req.json();
      name = String(body?.name || "");
      email = String(body?.email || "");
      phone = String(body?.phone || "");
      lgpd = !!body?.lgpd;
    } else {
      const form = await req.formData();
name = String(form.get("name") || "");
email = String(form.get("email") || "");
phone = String(form.get("phone") || "");
const lgpdRaw = form.get("lgpd");

lgpd =
  typeof lgpdRaw === "string" &&
  (lgpdRaw === "on" || lgpdRaw === "true" || lgpdRaw === "1");

    }

    if (!name || !email || !lgpd) {
      return NextResponse.json(
        { ok: false, error: "Dados obrigatórios ausentes." },
        { status: 400 }
      );
    }

    // upsert user na tabela pública (MVP sem Auth)
    const { data: user, error: eUser } = await supabaseAdmin
      .from("users_public")
      .upsert(
        { name, email, phone, lgpd_consent: true, consent_version: "v1" },
        { onConflict: "email" }
      )
      .select()
      .single();

    if (eUser) throw eUser;

    // localizar teste pelo slug
    const slug = "inteligencia-emocional-360";
    const { data: test, error: eTest } = await supabaseAdmin
      .from("tests")
      .select("id, slug")
      .eq("slug", slug)
      .single();

    if (eTest || !test) {
      return NextResponse.json(
        { ok: false, error: "Teste não encontrado." },
        { status: 404 }
      );
    }

    // cria sessão do teste
    const { data: session, error: eSess } = await supabaseAdmin
      .from("test_sessions")
      .insert({ user_id: user!.id, test_id: test.id })
      .select()
      .single();
    if (eSess) throw eSess;

    return NextResponse.json({
      ok: true,
      sessionId: session!.id,
      slug: test.slug,
    });
  } catch (err: any) {
    console.error("[api/signup] error:", err?.message || err);
    return NextResponse.json(
      { ok: false, error: err?.message || "Erro inesperado" },
      { status: 500 }
    );
  }
}
