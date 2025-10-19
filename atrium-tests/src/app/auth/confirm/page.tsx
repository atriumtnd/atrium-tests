// src/app/auth/confirm/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supaClient } from "@/lib/supabaseClient";

export default function ConfirmPage() {
  const sp = useSearchParams();
  const router = useRouter();

  const code      = sp.get("code");        // PKCE (quando ativo)
  const tokenHash = sp.get("token_hash");  // OTP (recomendado)
  const typeParam = sp.get("type") || "signup";
  const nextUrl   = sp.get("next") || "/app";

  const [msg, setMsg] = useState("Confirmando seu e-mail...");
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setErr("");

        // 1) Fluxo OTP (token_hash) — recomendado
        if (tokenHash) {
          const { error } = await supaClient.auth.verifyOtp({
            // tipos válidos: 'signup' | 'recovery' | 'magiclink' | 'invite' | 'email_change'
            // aqui mantemos o que veio na URL, default 'signup'
            // @ts-expect-error aceitar string vinda da URL
            type: typeParam,
            token_hash: tokenHash,
          });
          if (error) throw error;

          setMsg("E-mail confirmado! Redirecionando…");
          router.replace(nextUrl);
          return;
        }

        // 2) Fluxo PKCE (se ainda vier ?code=... por alguma razão)
        if (code) {
          const { error } = await supaClient.auth.exchangeCodeForSession(code);
          if (error) throw error;

          setMsg("E-mail confirmado! Redirecionando…");
          router.replace(nextUrl);
          return;
        }

        setErr("Link inválido ou expirado. Solicite um novo e-mail de confirmação.");
      } catch (e: any) {
        // Se for o erro do PKCE (sem verifier), explique e ofereça reenviar
        if (String(e?.message || "").includes("code verifier")) {
          setErr(
            "Não foi possível confirmar este link porque o navegador não possui o código de verificação. " +
            "Abra o link no MESMO navegador onde você fez o cadastro ou solicite um novo e-mail de confirmação."
          );
        } else {
          setErr(e?.message || "Falha ao confirmar seu e-mail.");
        }
      }
    })();
  }, [code, tokenHash, typeParam, nextUrl, router]);

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-xl font-bold">Confirmação de e-mail</h1>

      {!err ? (
        <p className="mt-3 text-sm text-zinc-700">{msg}</p>
      ) : (
        <>
          <p className="mt-3 text-sm text-red-600">{err}</p>
          <div className="mt-4 flex items-center gap-2">
            <a
              href="/auth/login"
              className="inline-block rounded bg-violet-600 px-4 py-2 text-white hover:bg-violet-700"
            >
              Voltar ao login
            </a>
            <a
              href="/auth/resend-confirm"
              className="inline-block rounded border px-4 py-2 text-sm hover:bg-zinc-50"
            >
              Reenviar confirmação
            </a>
          </div>
        </>
      )}
    </main>
  );
}
