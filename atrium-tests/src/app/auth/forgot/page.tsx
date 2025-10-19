"use client";

import { useState } from "react";
import { supaClient } from "@/lib/supabaseClient";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export default function ForgotPage() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendReset() {
    try {
      setLoading(true);
      setErr("");
      setOk("");

      const { error } = await supaClient.auth.resetPasswordForEmail(email, {
        redirectTo: `${APP_URL}/auth/reset`,
      });
      if (error) throw error;

      setOk("Enviamos um link para redefinir sua senha. Verifique seu e-mail.");
    } catch (e: any) {
      setErr(e.message || "Não foi possível enviar o e-mail de recuperação.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-xl font-bold">Esqueci minha senha</h1>
      <input
        className="mt-4 w-full rounded border p-2"
        placeholder="Seu e-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      {ok && <p className="mt-2 text-sm text-emerald-700">{ok}</p>}
      <button
        onClick={sendReset}
        disabled={loading}
        className="mt-4 w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Enviando..." : "Enviar link"}
      </button>

      <div className="mt-4 text-center text-sm">
        <a href="/auth/login" className="text-blue-600 hover:underline">Voltar ao login</a>
      </div>
    </main>
  );
}
