// src/app/auth/checkout-success/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function CheckoutSuccessPage() {
  const sp = useSearchParams();
  const router = useRouter();
  const sessionId = sp.get("s") || "";

  const [msg, setMsg] = useState("Processando pagamento e liberando seu acesso…");

  useEffect(() => {
    if (!sessionId) {
      router.replace("/app");
      return;
    }

    let cancelled = false;
    const focusUrl = `/app?focus=${encodeURIComponent(sessionId)}`;

    async function checkOnce(): Promise<boolean> {
      try {
        const res = await fetch(`/api/license/status?s=${encodeURIComponent(sessionId)}`, { cache: "no-store" });
        const json = await res.json();
        return !!json?.active; // true se já tem licença ativa
      } catch {
        return false;
      }
    }

    async function flow() {
      // tenta até ~8s (5 tentativas com backoff leve)
      const attempts = [0, 800, 1600, 2400, 3200];
      for (let i = 0; i < attempts.length; i++) {
        if (cancelled) return;
        if (i > 0) await new Promise(r => setTimeout(r, attempts[i]));
        const ok = await checkOnce();
        if (ok) {
          router.replace(focusUrl);
          return;
        }
      }
      // mesmo que ainda não tenha atualizado, segue para /app; o botão muda assim que o webhook concluir
      setMsg("Pagamento confirmado! Redirecionando…");
      router.replace(focusUrl);
    }

    flow();
    return () => { cancelled = true; };
  }, [router, sessionId]);

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-xl font-bold">Tudo certo!</h1>
      <p className="mt-2 text-sm text-zinc-700">{msg}</p>
      <div className="mt-6 h-1.5 w-full overflow-hidden rounded bg-zinc-200">
        <div className="h-1.5 w-1/3 animate-[pulse_1.4s_ease-in-out_infinite] rounded bg-violet-600" />
      </div>
      <p className="mt-3 text-xs text-zinc-500">
        Você será levado à sua área para visualizar o relatório. Caso demore, <a className="underline" href={`/app?focus=${encodeURIComponent(sessionId)}`}>clique aqui</a>.
      </p>
    </main>
  );
}

