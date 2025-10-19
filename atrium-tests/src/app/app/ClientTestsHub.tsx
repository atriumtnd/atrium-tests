"use client";

import { useEffect, useMemo, useState } from "react";
import { supaClient } from "@/lib/supabaseClient";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type TestRow = { id: string; title: string; slug: string };
type SessionRow = { id: string; test_id: string; status: "in_progress" | "finished"; created_at: string };
type LicenseRow = { id: string; session_id: string; status: "active" };

type Card = {
  test: TestRow;
  session?: SessionRow;
  licenseId?: string | null;
};

export default function ClientTestsHub() {
  const [tests, setTests] = useState<TestRow[]>([]);
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [licenses, setLicenses] = useState<LicenseRow[]>([]);
  const [loading, setLoading] = useState(true);
  const sp = useSearchParams();
  const focus = sp.get("focus");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const { data: { user } } = await supaClient.auth.getUser();
        if (!user) { setTests([]); setSessions([]); setLicenses([]); return; }

        const { data: t } = await supaClient.from("tests").select("id, title, slug").order("title");
        setTests(t || []);

        const { data: s } = await supaClient
          .from("test_sessions")
          .select("id, test_id, status, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        const sess = s || [];
        setSessions(sess);

        const sessionIds = sess.map(x => x.id);
        if (sessionIds.length) {
          const { data: lics } = await supaClient
            .from("licenses")
            .select("id, session_id, status")
            .in("session_id", sessionIds);
          setLicenses((lics || []).filter(l => l.status === "active"));
        } else {
          setLicenses([]);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const rows: Card[] = useMemo(() => {
    const latestByTest = new Map<string, SessionRow>();
    for (const s of sessions) if (!latestByTest.has(s.test_id)) latestByTest.set(s.test_id, s);
    const licBySession = new Map(licenses.map(l => [l.session_id, l.id]));

    return tests.map(test => {
      const session = latestByTest.get(test.id);
      const licenseId = session ? (licBySession.get(session.id) || null) : null;
      return { test, session, licenseId };
    });
  }, [tests, sessions, licenses]);

  async function startNow(slug: string) {
    const res = await fetch("/api/session/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });
    const json = await res.json();
    if (!res.ok || !json?.sessionId) {
      alert(json?.error || "Não foi possível iniciar o teste.");
      return;
    }
    window.location.href = `/test/${encodeURIComponent(json.slug)}?s=${encodeURIComponent(json.sessionId)}`;
  }

  if (loading) return <p className="mt-6 text-sm text-zinc-600">Carregando…</p>;
  if (!rows.length) return <p className="mt-6 text-sm text-zinc-600">Nenhum teste disponível.</p>;

  return (
    <ul className="mt-6 space-y-3">
      {rows.map(({ test, session, licenseId }) => {
        const isFocus = focus && session && focus === session.id;

        let primaryCta;
        let secondaryCta = null;


        if (!session) {
          primaryCta = (
            <button
              onClick={() => startNow(test.slug)}
              className="rounded bg-violet-600 px-3 py-1.5 text-sm text-white hover:bg-violet-700"
            >
              Realizar teste agora
            </button>
          );
        } else if (session.status === "in_progress") {
          primaryCta = (
            <Link href={`/test/${test.slug}?s=${session.id}`} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700">
              Continuar teste
            </Link>
          );
        } else {
          primaryCta = (
            <Link href={`/result/${session.id}`} className="rounded border px-3 py-1.5 text-sm hover:bg-zinc-50">
              Ver resultado gratuito
            </Link>
          );
          secondaryCta = licenseId ? (
            <Link href={`/app/report/${licenseId}`} className="rounded bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700">
              Ver relatório premium
            </Link>
          ) : (
            <Link href={`/checkout?s=${session.id}`} className="rounded bg-violet-600 px-3 py-1.5 text-sm text-white hover:bg-violet-700">
              Desbloquear relatório premium
            </Link>
          );
        }

        return (
          <li key={test.id} className={`rounded border p-4 ${isFocus ? "ring-2 ring-violet-400" : ""}`}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-medium">{test.title}</div>
                <div className="text-xs text-zinc-500">
                  {session
                    ? session.status === "finished"
                      ? `Última sessão: ${new Date(session.created_at).toLocaleString()}`
                      : `Sessão em andamento (iniciada em ${new Date(session.created_at).toLocaleString()})`
                    : "Você ainda não realizou este teste."}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {primaryCta}
                {secondaryCta}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
