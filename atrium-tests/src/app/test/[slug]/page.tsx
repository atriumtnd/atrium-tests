// src/app/test/[slug]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";

type Item = {
  id: string;
  order_idx: number;
  item_text: string;
  attribute?: string;
  options?: number[];
};

const LABELS: Record<number, string> = {
  1: "Nunca",
  2: "Raramente",
  3: "Às vezes",
  4: "Frequentemente",
  5: "Sempre",
};

// Fisher–Yates
function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function TestPage() {
  const params = useParams<{ slug: string }>();
  const search = useSearchParams();

  const slug = params?.slug as string;
  const sessionId = search.get("s") ?? "";

  const [items, setItems] = useState<Item[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!slug) return;

    (async () => {
      const r = await fetch(`/api/test-items?slug=${slug}`);
      const j = await r.json();
      const fetched: Item[] = (j.items || []) as Item[];

      // 🔁 manter ordem aleatória consistente na sessão
      const storageKey = `order-${sessionId}`;
      try {
        const cached = sessionId ? sessionStorage.getItem(storageKey) : null;

        if (cached) {
          // Reordena conforme ordem salva (array de IDs)
          const orderIds: string[] = JSON.parse(cached);
          const map = new Map(fetched.map((it) => [it.id, it]));
          const ordered: Item[] = orderIds
            .map((id) => map.get(id))
            .filter(Boolean) as Item[];

          // Caso o banco tenha mudado (itens a mais/menos), concatena os que sobraram
          const remaining = fetched.filter((it) => !mapOrderHas(orderIds, it.id));
          setItems([...ordered, ...remaining]);
        } else {
          // Embaralha e salva ordem dos IDs
          const shuffled = shuffle(fetched);
          setItems(shuffled);
          if (sessionId) {
            const ids = shuffled.map((it) => it.id);
            sessionStorage.setItem(storageKey, JSON.stringify(ids));
          }
        }
      } catch {
        // Se algo der errado com o storage, apenas embaralha no momento
        setItems(shuffle(fetched));
      }

      setLoading(false);
    })();
  }, [slug, sessionId]);

  function mapOrderHas(ids: string[], id: string) {
    return ids.includes(id);
  }

  async function save(itemId: string, value: number) {
    if (!sessionId) return;
    setAnswers((a) => ({ ...a, [itemId]: value }));
    const r = await fetch("/api/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, itemId, value }),
    });
    const j = await r.json();
    if (!j.ok) setErr(j.error || "Falha ao salvar resposta");
  }

  async function finish() {
    if (!sessionId) return;
    const r = await fetch("/api/finish-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
    const j = await r.json();
    if (j.resultId) window.location.href = `/result/${j.resultId}`;
  }

  if (!sessionId) return <p className="p-4">Sessão inválida.</p>;
  if (loading) return <p className="p-4">Carregando...</p>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Inteligência Emocional 360º</h2>

      {err && (
        <div className="rounded border border-red-300 bg-red-50 p-2 text-red-700">{err}</div>
      )}

      {items.map((it, idx) => {
        const opts = (it.options && it.options.length ? it.options : [1, 2, 3, 4, 5]) as number[];
        const selectedVal = answers[it.id];

        return (
          <div
            key={it.id}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="mb-3 text-base font-medium text-zinc-800">
              {idx + 1}. {it.item_text}
            </div>

            {/* cinco linhas verticais com labels; salvando valor numérico 1..5 */}
            <div className="flex flex-col gap-2">
              {opts.map((v) => {
                const selected = selectedVal === v;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => save(it.id, v)}
                    className={[
                      "flex w-full items-center justify-between rounded-md border px-4 py-2 text-sm transition",
                      selected
                        ? "border-blue-600 bg-blue-600 text-white shadow"
                        : "border-zinc-300 bg-zinc-50 hover:bg-zinc-100 text-zinc-800",
                    ].join(" ")}
                    aria-pressed={selected}
                  >
                    <span>{LABELS[v] ?? String(v)}</span>
                    {selected && <span className="ml-2 text-xs opacity-90">(selecionado)</span>}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="pt-4">
        <button
          onClick={finish}
          className="w-full rounded-lg bg-green-600 px-4 py-3 font-medium text-white shadow hover:bg-green-700 transition"
        >
          Finalizar e ver resultado
        </button>
      </div>
    </div>
  );
}

