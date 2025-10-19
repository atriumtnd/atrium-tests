"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supaClient } from "@/lib/supabaseClient";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const next = useSearchParams().get("next") || "/app";

  async function signup() {
    try {
      setLoading(true);
      setErr("");
      setOk("");

      const { error } = await supaClient.auth.signUp({
        email,
        password: pass,
        options: {
          // ✅ redireciona confirmação de e-mail para /auth/confirm
          emailRedirectTo: `${APP_URL}/auth/confirm`,
          data: { name },
  },
});
      if (error) throw error;

      // Se confirma por e-mail, informe o usuário:
      setOk("Conta criada! Verifique seu e-mail para confirmar o cadastro.");
      // Caso não use confirmação por e-mail, você pode redirecionar direto:
      // router.push(next);
    } catch (e: any) {
      setErr(e.message || "Não foi possível criar a conta.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-xl font-bold">Criar conta</h1>

      <input
        className="mt-4 w-full rounded border p-2"
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="mt-2 w-full rounded border p-2"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="mt-2 w-full rounded border p-2"
        placeholder="Senha"
        type="password"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />

      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      {ok && <p className="mt-2 text-sm text-emerald-700">{ok}</p>}

      <button
        onClick={signup}
        disabled={loading}
        className="mt-4 w-full rounded bg-emerald-600 py-2 text-white hover:bg-emerald-700 disabled:opacity-60"
      >
        {loading ? "Criando..." : "Criar conta"}
      </button>

      <div className="mt-4 text-center text-sm">
        <span className="text-zinc-600">Já tem conta?</span>{" "}
        <a href="/auth/login" className="text-blue-600 hover:underline">Entrar</a>
      </div>
    </main>
  );
}
