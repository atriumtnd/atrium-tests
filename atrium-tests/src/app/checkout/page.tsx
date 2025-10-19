//src/app/checkout/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supaClient } from "@/lib/supabaseClient";

export default function CheckoutPage() {
  const sp = useSearchParams();
  const router = useRouter();
  const sessionId = sp.get("s") || "";

  const [email, setEmail] = useState("");
  const [authUid, setAuthUid] = useState<string | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      if (!sessionId) return;
      const { data: { user } } = await supaClient.auth.getUser();
      if (!user) {
        const next = `/checkout?s=${encodeURIComponent(sessionId)}`;
        router.replace(`/auth/login?next=${encodeURIComponent(next)}`);
        return;
      }
      setAuthUid(user.id);
      if (user.email) setEmail(user.email);
    })();
  }, [router, sessionId]);

  async function startCheckout() {
    try {
      setBusy(true);
      setErr("");
      if (!sessionId) throw new Error("Sessão inválida.");
      if (!email) throw new Error("Informe seu e-mail.");
      if (!authUid) throw new Error("Usuário não autenticado.");

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, email, authUid }),
      });
      const json = await res.json();
      if (!res.ok || !json?.url) {
        throw new Error(json?.error || "Falha ao iniciar checkout.");
      }
      window.location.href = json.url; // redireciona para a página do Stripe
    } catch (e: any) {
      setErr(e.message || "Erro ao redirecionar para pagamento.");
    } finally {
      setBusy(false);
    }
  }

  if (!sessionId) {
    return (
      <main className="mx-auto max-w-md p-6">
        <h1 className="text-xl font-bold">Checkout</h1>
        <p className="mt-2 text-sm text-zinc-700">
          Sessão do teste não informada. Volte à página de resultado e tente novamente.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-xl font-bold">Desbloquear relatório premium</h1>
      <p className="mt-2 text-sm text-zinc-700">
        Confirme seu e-mail para receber o acesso à plataforma IE360.
      </p>

      <input
        className="mt-4 w-full rounded border p-2"
        placeholder="seu@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}

      <button
        onClick={startCheckout}
        disabled={busy}
        className="mt-4 w-full rounded bg-violet-600 py-2 text-white hover:bg-violet-700 disabled:opacity-60"
      >
        {busy ? "Redirecionando..." : "Pagar com cartão"}
      </button>
    </main>
  );
}
