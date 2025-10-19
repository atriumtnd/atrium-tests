// src/app/auth/perform-login/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";

export async function POST(req: Request) {
  const form = await req.formData();
  const email = String(form.get("email") || "");
  const password = String(form.get("password") || "");
  const next = String(form.get("next") || "/app");

  if (!email || !password) {
    return NextResponse.json({ ok: false, error: "E-mail e senha obrigatórios." }, { status: 400 });
  }

  const supabase = createRouteHandlerClient({ cookies });

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 401 });
  }

  // Cookies de sessão foram setados via helpers
  return NextResponse.redirect(new URL(next, process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"));
}
