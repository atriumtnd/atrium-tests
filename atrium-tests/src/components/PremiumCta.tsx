"use client";

import { useEffect, useState } from "react";
import { supaClient } from "@/lib/supabaseClient";

/**
 * CTA para desbloqueio do relatório premium:
 * - Se estiver logado: vai para /app?focus=<sessionId>
 * - Se não estiver: manda para /auth/login?next=/app?focus=<sessionId>
 */
export function PremiumCta({ sessionId }: { sessionId: string }) {
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supaClient.auth.getUser();
      setLogged(!!user);
    })();
  }, []);

  const focus = encodeURIComponent(sessionId);
  const href = logged
    ? `/app?focus=${focus}`
    : `/auth/login?next=${encodeURIComponent(`/app?focus=${focus}`)}`;

  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-white shadow-sm transition hover:translate-y-[1px] hover:bg-violet-700"
    >
      Desbloquear relatório premium
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-90" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 5l7 7-7 7M5 12h14" />
      </svg>
    </a>
  );
}
