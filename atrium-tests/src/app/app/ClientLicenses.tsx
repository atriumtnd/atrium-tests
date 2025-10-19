"use client";

import { useEffect, useState } from "react";
import { supaClient } from "@/lib/supabaseClient";

type LicenseRow = {
  id: string;
  test_id: string | null;
  session_id: string | null;
  expires_at: string;
  status: string;
  created_at?: string;
};

export default function ClientLicenses() {
  const [rows, setRows] = useState<LicenseRow[]>([]);
  const [titles, setTitles] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);

      const { data: { user } } = await supaClient.auth.getUser();
      if (!user) {
        setRows([]);
        setLoading(false);
        return;
      }

      const { data: lic } = await supaClient
        .from("licenses")
        .select("id, test_id, session_id, expires_at, status, created_at")
        .eq("user_id", user.id)
        .eq("status", "active")
        .gt("expires_at", new Date().toISOString())
        .order("created_at", { ascending: false });

      const licenses = lic || [];
      setRows(licenses);

      const ids = Array.from(new Set(licenses.map(l => l.test_id).filter(Boolean))) as string[];
      if (ids.length) {
        const { data: tests } = await supaClient
          .from("tests")
          .select("id, title")
          .in("id", ids);

        const map: Record<string, string> = {};
        (tests || []).forEach(t => { map[t.id] = t.title; });
        setTitles(map);
      }

      setLoading(false);
    })();
  }, []);

  if (loading) return <p className="mt-4 text-zinc-600">Carregando…</p>;
  if (!rows.length) return <p className="mt-4 text-zinc-600">Você ainda não possui relatórios.</p>;

  return (
    <ul className="mt-4 space-y-3">
      {rows.map((l) => {
        const title = (l.test_id && titles[l.test_id]) || "Relatório IE360";
        const exp = new Date(l.expires_at).toLocaleDateString();
        return (
          <li key={l.id} className="rounded border p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-medium">{title}</div>
                <div className="text-sm text-zinc-600">Expira em: {exp}</div>
              </div>
              <a
                href={`/app/report/${l.id}`}
                className="rounded bg-violet-600 px-4 py-2 text-white hover:bg-violet-700"
              >
                Ver relatório
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
