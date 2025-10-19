// src/app/result/[id]/page.tsx
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { PremiumCta } from "@/components/PremiumCta"; // <-- importe o botão

type DimView = {
  percent: number;
  classif: string;
  interpretacao: string;
  recomendacoes: string[];
};

type ScorePayload = {
  dimensions: Record<string, DimView>;
  global: { percent: number; classif: string; interpretacao: string; recomendacoes: string[] };
};

function Badge({ label }: { label: string }) {
  const mapLabel =
    label === "Domínio restrito"
      ? "Domínio emergente"
      : label === "Domínio equilibrado"
      ? "Domínio parcial equilibrado"
      : label;

  const map: Record<string, string> = {
    "Não domina": "bg-rose-100 text-rose-700 ring-1 ring-rose-200",
    "Domínio emergente": "bg-amber-100 text-amber-800 ring-1 ring-amber-200",
    "Domínio parcial equilibrado": "bg-sky-100 text-sky-800 ring-1 ring-sky-200",
    "Domina com segurança": "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200",
  };

  const cls = map[mapLabel] || "bg-zinc-100 text-zinc-700 ring-1 ring-zinc-200";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {mapLabel}
    </span>
  );
}

function PercentBar({ value }: { value: number }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="h-2.5 w-full rounded-full bg-zinc-100">
      <div
        className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 transition-[width]"
        style={{ width: `${v}%` }}
      />
    </div>
  );
}

function Radial({ value }: { value: number }) {
  const v = Math.max(0, Math.min(100, value));
  const size = 110;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (v / 100) * c;

  return (
    <svg width={size} height={size} className="drop-shadow-sm">
      <circle cx={size/2} cy={size/2} r={r} stroke="#e5e7eb" strokeWidth={stroke} fill="none" />
      <circle
        cx={size/2} cy={size/2} r={r} stroke="url(#grad)" strokeWidth={stroke}
        fill="none" strokeLinecap="round" strokeDasharray={`${dash} ${c - dash}`}
        transform={`rotate(-90 ${size/2} ${size/2})`}
      />
      <defs>
        <linearGradient id="grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="fill-zinc-900 text-2xl font-extrabold">
        {Math.round(v)}%
      </text>
    </svg>
  );
}

function classifFromPercent(p: number) {
  if (p < 50) return "Não domina";
  if (p < 70) return "Domínio emergente";
  if (p < 85) return "Domínio parcial equilibrado";
  return "Domina com segurança";
}

// ✅ params é uma Promise — aguardamos antes de usar
export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

// 1) pegar user_id da sessão
  const { data: sess, error: sessErr } = await supabaseAdmin
    .from("test_sessions")
    .select("user_id")
    .eq("id", id)
    .single();

  // 2) pegar email do usuário
  let userEmail = "";
  if (!sessErr && sess?.user_id) {
    const { data: userRow } = await supabaseAdmin
      .from("users_public")
      .select("email")
      .eq("id", sess.user_id)
      .single();
    userEmail = userRow?.email || "";
  }

  const { data: s, error } = await supabaseAdmin
    .from("scores")
    .select("score_json")
    .eq("session_id", id)
    .single();

  if (error || !s?.score_json) {
    return (
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold">Resultado — IE360</h2>
        <p>Não foi possível carregar o resultado desta sessão.</p>
      </div>
    );
  }

  const result = s.score_json as ScorePayload;
  const dims = Object.entries(result.dimensions || {}).map(([k, v]) => ({ name: k, ...v }));
  const g = Math.round(result.global.percent);
  const gClass = classifFromPercent(g);

  return (
    <div className="space-y-8">
      <div className="text-sm text-zinc-600">
        <span className="font-medium">Como ler seus resultados:</span>{" "}
        os percentuais representam a <strong>probabilidade de domínio</strong> de cada competência.
        Quanto mais alto, maior a consistência do comportamento correspondente no seu dia a dia.
      </div>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold text-zinc-900">
              Seu resultado — Inteligência Emocional 360º
            </h1>
            <p className="mt-1 text-zinc-600">
              Este é o seu percentual global considerando todas as dimensões avaliadas.
            </p>
            <div className="mt-3">
              <Badge label={gClass} />
            </div>
          </div>
          <Radial value={g} />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-zinc-50 p-4">
            <h3 className="text-sm font-semibold text-zinc-900">Interpretação</h3>
            <p className="mt-1 text-sm text-zinc-700">{result.global.interpretacao}</p>
          </div>
          <div className="rounded-lg bg-zinc-50 p-4">
            <h3 className="text-sm font-semibold text-zinc-900">Recomendações</h3>
            <ul className="mt-1 list-disc pl-5 text-sm text-zinc-700">
              {result.global.recomendacoes.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-zinc-900">Dimensões avaliadas</h2>

        <div className="grid gap-5 md:grid-cols-2">
          {dims.map((d) => (
            <article
              key={d.name}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <header className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-zinc-900">{d.name}</h3>
                <div className="flex items-center gap-2">
                  <Badge label={d.classif} />
                  <span className="text-xl font-extrabold text-zinc-900">
                    {Math.round(d.percent)}%
                  </span>
                </div>
              </header>

              <PercentBar value={d.percent} />

              <div className="mt-3 space-y-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-900">Interpretação</div>
                  <p className="text-sm text-zinc-700">{d.interpretacao}</p>
                </div>
                <div>
                  <div className="text-sm font-semibold text-zinc-900">Recomendações</div>
                  <ul className="mt-1 list-disc pl-5 text-sm text-zinc-700">
                    {d.recomendacoes.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 to-indigo-50 p-6">
  <h3 className="text-lg font-semibold text-zinc-900">Aprofunde sua evolução</h3>
  <p className="mt-1 text-sm text-zinc-700">
    Obtenha o <strong>Relatório Premium</strong> com análises detalhadas, gráficos comparativos e um plano
    prático de 30 dias para desenvolver sua inteligência emocional.
  </p>

  <div className="mt-4">
  <PremiumCta sessionId={id} />
  </div>
</section>

    </div>
  );
}
