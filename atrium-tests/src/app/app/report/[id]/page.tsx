// src/app/app/report/[id]/page.tsx
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { normalizeScore } from "@/lib/report-shape";
import { introPremium } from "@/content-premium/intro";
import { getLevelContent, profileKeyFromDims, getProfileBundle } from "@/content-premium";

export default async function ReportPage({ params }: { params: { id: string } }) {
  const licenseId = params.id;

  // 1) Licença + score
  const { data: lic } = await supabaseAdmin
    .from("licenses")
    .select("id, session_id, expires_at, status")
    .eq("id", licenseId)
    .single();
  if (!lic) return <main className="p-6">Licença não encontrada.</main>;

  const { data: s } = await supabaseAdmin
    .from("scores")
    .select("score_json")
    .eq("session_id", lic.session_id)
    .single();

  if (!s?.score_json) return <main className="p-6">Resultado não disponível.</main>;

  const { dims, global } = normalizeScore(s.score_json);

  // 2) Selecionar conteúdos dinâmicos
  const a1 = getLevelContent("A1", dims.A1);
  const a2 = getLevelContent("A2", dims.A2);
  const a3 = getLevelContent("A3", dims.A3);
  const a4 = getLevelContent("A4", dims.A4);

  const profileKey = profileKeyFromDims(dims);   // 16 combinações
  const { profile, plan, resources } = getProfileBundle(profileKey);

  return (
    <main className="mx-auto max-w-3xl space-y-8 p-6">
      {/* Header */}
      <header className="rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Relatório Premium — IE360</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Acesso válido até {new Date(lic.expires_at).toLocaleDateString()}.
        </p>
      </header>

      {/* 1) Introdução */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Introdução</h2>
        <div className="prose prose-zinc mt-2">
          {introPremium.blocks.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      {/* 2) Atributos — Interpretação expandida por nível */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Interpretação por Atributo</h2>

        <AttrCard label="A1 — Autoconsciência Emocional" percent={dims.A1} content={a1} />
        <AttrCard label="A2 — Autocontrole Emocional"   percent={dims.A2} content={a2} />
        <AttrCard label="A3 — Empatia"                  percent={dims.A3} content={a3} />
        <AttrCard label="A4 — Habilidades Sociais"      percent={dims.A4} content={a4} />
      </section>

      {/* 3) Perfil Global */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Perfil Global</h2>
        <div className="mt-2 rounded-lg bg-violet-50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-zinc-600">Percentual Global (probabilidade de domínio):</div>
              <div className="text-3xl font-extrabold">{global}%</div>
            </div>
            <Radial value={global} />
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <h3 className="text-base font-semibold">{profile.name}</h3>
          <div className="prose prose-zinc">
            {profile.descricao.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {profile.orientacoes?.length > 0 && (
            <>
              <div className="mt-3 text-sm font-semibold">Orientações</div>
              <ul className="mt-1 list-disc pl-5 text-sm text-zinc-700">
                {profile.orientacoes.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </>
          )}
        </div>
      </section>

      {/* 4) Programa de 30 dias */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">{plan.title}</h2>
        <ol className="mt-3 space-y-5">
          {plan.weeks.map((w, i) => (
            <li key={i} className="rounded-lg border bg-zinc-50 p-4">
              <div className="font-medium">{w.title}</div>
              <div className="text-sm text-zinc-600">{w.theme} — <i>Meta:</i> {w.goal}</div>
              <ul className="mt-2 list-disc pl-5 text-sm">
                {w.practices.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
              {w.challenge && <div className="mt-2 text-sm text-zinc-700"><b>Desafio:</b> {w.challenge}</div>}
            </li>
          ))}
        </ol>
        {plan.closing && (
          <div className="prose prose-zinc mt-4">
            {plan.closing.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
      </section>

      {/* 5) Materiais e recursos */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">{resources.title}</h2>
        <ul className="mt-2 list-disc pl-5 text-sm text-zinc-700">
          {resources.items.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      </section>

      {/* Download PDF */}
      <div className="pt-2">
        <a
          href={`/app/report/${licenseId}/download`}
          className="inline-block rounded bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700"
        >
          Baixar PDF completo
        </a>
      </div>
    </main>
  );
}

/* --- componentes visuais --- */
function Radial({ value }: { value: number }) {
  const v = Math.max(0, Math.min(100, value));
  const size = 96, stroke = 8, r = (size - stroke) / 2;
  const c = 2 * Math.PI * r, dash = (v / 100) * c;
  return (
    <svg width={size} height={size} className="drop-shadow-sm">
      <circle cx={size/2} cy={size/2} r={r} stroke="#e5e7eb" strokeWidth={stroke} fill="none" />
      <circle cx={size/2} cy={size/2} r={r} stroke="url(#grad)" strokeWidth={stroke}
        fill="none" strokeLinecap="round" strokeDasharray={`${dash} ${c-dash}`}
        transform={`rotate(-90 ${size/2} ${size/2})`} />
      <defs>
        <linearGradient id="grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle"
        className="fill-zinc-900 text-lg font-extrabold">{Math.round(v)}%</text>
    </svg>
  );
}

function AttrCard({ label, percent, content }:{
  label: string;
  percent: number;
  content: { title: string; interpretacao: string[]; recomendacoes: string[]; };
}) {
  return (
    <article className="rounded-xl border bg-white p-6 shadow-sm">
      <header className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold">{label}</h3>
        <span className="text-xl font-extrabold">{percent}%</span>
      </header>
      <div className="rounded bg-zinc-50 p-4">
        <div className="text-sm font-semibold">{content.title}</div>
        <div className="prose prose-zinc mt-1">
          {content.interpretacao.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
      {content.recomendacoes?.length > 0 && (
        <div className="mt-3">
          <div className="text-sm font-semibold">Recomendações</div>
          <ul className="mt-1 list-disc pl-5 text-sm text-zinc-700">
            {content.recomendacoes.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
      )}
    </article>
  );
}
