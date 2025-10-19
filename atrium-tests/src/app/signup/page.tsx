// src/app/signup/page.tsx
"use client";
import { useState } from "react";

export default function Signup() {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const r = await fetch("/api/signup", { method: "POST", body: form });
    const j = await r.json();

    if (!j.ok) {
      setErr(j.error || "Falha no cadastro");
      setLoading(false);
      return;
    }

    // redireciona para o teste com sessionId na URL
    window.location.href = `/test/${j.slug}?s=${j.sessionId}`;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <h2 className="text-2xl font-semibold">Antes de começar</h2>
      {err && <div className="rounded border border-red-300 bg-red-50 p-2 text-red-700">{err}</div>}

      <input name="name" required placeholder="Seu nome" className="w-full rounded border p-2" />
      <input name="email" type="email" required placeholder="Seu e-mail" className="w-full rounded border p-2" />
      <input name="phone" placeholder="Telefone (opcional)" className="w-full rounded border p-2" />

      <label className="flex items-start gap-2 text-sm">
        <input name="lgpd" type="checkbox" required />
        <span>
          Concordo com o tratamento dos meus dados conforme{" "}
          <a href="/privacidade" className="underline" target="_blank">Política de Privacidade</a>.
        </span>
      </label>

      <button
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Enviando..." : "Começar o teste"}
      </button>
    </form>
  );
}
