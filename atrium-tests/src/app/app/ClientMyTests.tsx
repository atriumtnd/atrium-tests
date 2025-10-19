// src/app/app/ClientMyTests.tsx  (Client component)
"use client";

import { useEffect, useMemo, useState } from "react";
import { supaClient } from "@/lib/supabaseClient";
import { useSearchParams } from "next/navigation";

type Row = {
  session_id: string;
  created_at: string;
  status: string;
  test_title: string;
  test_slug: string;
  license_id: string | null;
};

export default function ClientMyTests() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const sp = useSearchParams();
  const focus = sp.get("focus");

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data: { user } } = await supaClient.auth.getUser();
      if (!user) { setRows([]); setLoading(false); return; }

      const { data: sessions } = await supaClient
        .from("test_sessions")
        .select("id, test_id, status, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      const sess = sessions || [];
      if (!sess.length) { setRows([]); setLoading(false); return; }

      const testIds = Array.from(new Set(sess.map(s => s.test_id)));
      const { data: tests } = await supaClient
        .from("tests")
        .select("id, title, slug")
        .in("id", testIds);

      const testMap = new Map<string, { title: string; slug: string }>();
      (tests || []).forEach(t => testMap.set(t.id, { title: t.title, slug: t.slug }));

      const sessionIds = sess.map(s => s.id);
      const { data: licenses } = await supaClient
        .from("licenses")
        .select("id, session_id, status, expires_at")
        .in("session_id", sessionIds);

      const licMap = new Map<string, string>();
      (licenses || []).forEach(l => { if (l.status === "active") licMap.set(l.session_id, l.id); });

      const rows: Row[] = sess.map(s => ({
        session_id: s.id,
        created_at: s.created_at,
        status: s.status,
        test_title: testMap.get(s.test_id)?.title || "Teste",
        test_slug: testMap.get(s.test_id)?.slug || "",
        license_id: licMap.get(s.id) || null,
      }));

      setRows(rows);
      setLoading(false);
    })();
  }, []);

  const sorted = useMemo(() => rows, [rows]);

  if (loading) return <p className="mt-6 text-sm text-zinc-600">Carregando…</p>;
  if (!sorted.length) return <p className="mt-6 text-sm text-zinc-600">Você ainda não realizou nenhum teste.</p>;

  return (
    <ul className="mt-6 space-y-3">
      {sorted.map((r) => {
        const isFocus = focus && focus === r.session_id;
        return (
          <li key={r.session_id} className={`rounded border p-4 ${isFocus ? "ring-2 ring-violet-400" : ""}`}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="font-medium">{r.test_title}</div>
                <div className="text-xs text-zinc-500">
                  Realizado em {new Date(r.created_at).toLocaleString()}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`/result/${r.session_id}`}
                  className="rounded border px-3 py-1.5 text-sm hover:bg-zinc-50"
                >
                  Ver resultado gratuito
                </a>

                {r.license_id ? (
                  <a
                    href={`/app/report/${r.license_id}`}
                    className="rounded bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700"
                  >
                    Ver relatório premium
                  </a>
                ) : (
                  <a
                    href={`/checkout?s=${encodeURIComponent(r.session_id)}`}
                    className="rounded bg-violet-600 px-3 py-1.5 text-sm text-white hover:bg-violet-700"
                    title="Você será redirecionado ao pagamento."
                  >
                    Desbloquear relatório premium
                  </a>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
