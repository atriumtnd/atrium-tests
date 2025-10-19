// src/app/auth/reset/page.tsx
"use client";

import { useEffect, useState } from "react";
import { supaClient } from "@/lib/supabaseClient";
import { useRouter, useSearchParams } from "next/navigation";

export default function ResetPasswordPage() {
  const [pass, setPass] = useState("");
  const [pass2, setPass2] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const sp = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    (async () => {
      try {
        setErr("");
        const code = sp.get("code");
        if (code) {
          // ✅ sua versão: passa string
          const { error } = await supaClient.auth.exchangeCodeForSession(code);
          if (error) setErr("Link inválido ou expirado. Solicite um novo e-mail de recuperação.");
        } else {
          const { data: { session } } = await supaClient.auth.getSession();
          if (!session) setErr("Link inválido ou expirado. Solicite um novo e-mail de recuperação.");
        }
      } catch {
        setErr("Não foi possível validar o link de recuperação.");
      } finally {
        setReady(true);
      }
    })();
  }, [sp]);

  async function updatePassword() {
    try {
      setLoading(true);
      setErr("");
      setOk("");

      if (!pass || pass.length < 6) throw new Error("A senha deve ter ao menos 6 caracteres.");
      if (pass !== pass2) throw new Error("As senhas não conferem.");

      const { error } = await supaClient.auth.updateUser({ password: pass });
      if (error) throw error;

      setOk("Senha atualizada com sucesso! Você já pode entrar.");
      setTimeout(() => router.push("/auth/login"), 1200);
    } catch (e: any) {
      setErr(e.message || "Falha ao atualizar a senha.");
    } finally {
      setLoading(false);
    }
  }

  if (!ready) return <main className="mx-auto max-w-sm p-6">Carregando…</main>;

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-xl font-bold">Definir nova senha</h1>
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      {ok && <p className="mt-2 text-sm text-emerald-700">{ok}</p>}
      <input className="mt-4 w-full rounded border p-2" placeholder="Nova senha" type="password"
             value={pass} onChange={(e) => setPass(e.target.value)} />
      <input className="mt-2 w-full rounded border p-2" placeholder="Confirmar senha" type="password"
             value={pass2} onChange={(e) => setPass2(e.target.value)} />
      <button onClick={updatePassword} disabled={loading}
              className="mt-4 w-full rounded bg-emerald-600 py-2 text-white hover:bg-emerald-700 disabled:opacity-60">
        {loading ? "Atualizando..." : "Salvar nova senha"}
      </button>
      <div className="mt-4 text-center text-sm">
        <a href="/auth/login" className="text-blue-600 hover:underline">Voltar ao login</a>
      </div>
    </main>
  );
}
