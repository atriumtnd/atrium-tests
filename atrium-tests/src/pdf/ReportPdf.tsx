/* eslint-disable react/no-unknown-property */
import React from "react";
import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";

// ---------- estilos ----------
const styles = StyleSheet.create({
  page: { fontFamily: "Helvetica", padding: 32, fontSize: 11, color: "#111827" },
  h1: { fontSize: 20, fontWeight: 700, marginBottom: 6 },
  h2: { fontSize: 14, fontWeight: 700, marginBottom: 6, marginTop: 16 },
  h3: { fontSize: 12, fontWeight: 700, marginBottom: 4, marginTop: 10 },
  p: { fontSize: 11, lineHeight: 1.5, marginBottom: 6 },
  small: { fontSize: 9, color: "#6b7280" },
  chip: { fontSize: 9, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  section: { marginBottom: 12 },
  row: { flexDirection: "row", gap: 8, alignItems: "center" },
  card: { borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 8, padding: 10, marginBottom: 8 },
  barWrap: { height: 8, backgroundColor: "#e5e7eb", borderRadius: 999, overflow: "hidden" },
  bar: { height: 8, backgroundColor: "#7c3aed" },
  bullet: { fontSize: 11, marginLeft: 10, marginBottom: 4 },
  footer: {
    position: "absolute", fontSize: 9, color: "#6b7280",
    bottom: 20, left: 32, right: 32, flexDirection: "row", justifyContent: "space-between",
  },
});

// ---------- helpers ----------
function pct(n?: number) {
  const x = Number(n ?? 0);
  if (Number.isNaN(x)) return "0%";
  return `${Math.round(Math.max(0, Math.min(100, x)))}%`;
}
function Chip({ label }: { label?: string }) {
  if (!label) return null;
  const map: Record<string, { bg: string; fg: string }> = {
    "Não domina": { bg: "#fee2e2", fg: "#991b1b" },
    "Domínio emergente": { bg: "#fef3c7", fg: "#92400e" },
    "Domínio parcial equilibrado": { bg: "#e0f2fe", fg: "#075985" },
    "Domina com segurança": { bg: "#d1fae5", fg: "#065f46" },
  };
  const c = map[label] || { bg: "#e5e7eb", fg: "#374151" };
  return (
    <Text style={[styles.chip, { backgroundColor: c.bg, color: c.fg }]}>{label}</Text>
  );
}

// ---------- tipos esperados ----------
type IntroContent = { title?: string; blocks: string[]; bullets?: string[]; howToRead?: string; };
type LevelContent = { title: string; interpretacao: string[]; recomendacoes: string[]; checklist?: string[]; };
type ProfileContent = { name: string; descricao: string[]; orientacoes?: string[]; sintese?: string[]; };
type PlanContent = {
  title: string;
  weeks: Array<{ title: string; theme: string; goal: string; practices: string[]; challenge?: string; }>;
  closing?: string[];
};
type ResourceContent = { title: string; items: string[] };

export function ReportPdf({
  testTitle,
  userName,
  validUntil,
  scores,
  intro,
  attributes,
  globalBundle,
}: {
  testTitle: string;
  userName?: string;
  validUntil?: string;

  scores: {
    global: number;
    dims: { A1: number; A2: number; A3: number; A4: number };
    labels: { global: string; A1: string; A2: string; A3: string; A4: string };
  };

  intro: IntroContent;
  attributes: { A1: LevelContent; A2: LevelContent; A3: LevelContent; A4: LevelContent };
  globalBundle: { profile: ProfileContent; plan: PlanContent; resources: ResourceContent };
}) {
  const { global, dims, labels } = scores;
  const { profile, plan, resources } = globalBundle;

  return (
    <Document
      author="IE360"
      title={`${testTitle} — Relatório completo`}
      subject="Relatório de Inteligência Emocional 360º"
      producer="IE360"
      creator="IE360"
    >
      {/* --------- Página 1: Capa + Global + Introdução --------- */}
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.h1}>{testTitle} — Relatório Premium</Text>
          <Text style={styles.small}>
            {userName ? `${userName} • ` : ""}Acesso válido até {validUntil ? new Date(validUntil).toLocaleDateString() : "-"}
          </Text>
        </View>

        <View style={styles.section}>
          <View style={[styles.row, { justifyContent: "space-between" }]}>
            <Text style={styles.h2}>Resultado Global</Text>
            <Chip label={labels.global} />
          </View>
          <View style={[styles.card, { marginTop: 6 }]}>
            <Text style={[styles.h3, { marginBottom: 6 }]}>Probabilidade de domínio: {pct(global)}</Text>
            <View style={[styles.barWrap, { marginBottom: 6 }]}>
              <View style={[styles.bar, { width: pct(global) }]} />
            </View>
            <Text style={styles.p}>
              Os percentuais representam a <Text style={{ fontWeight: 700 }}>probabilidade de domínio</Text> de cada competência.
              Use este relatório como um mapa prático para evoluir nas dimensões essenciais da inteligência emocional.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.h2}>Introdução</Text>
          {intro.blocks?.map((p, i) => <Text style={styles.p} key={i}>{p}</Text>)}
          {intro.howToRead ? <Text style={[styles.p, { fontStyle: "italic" }]}>{intro.howToRead}</Text> : null}
          {intro.bullets?.length ? (
            <View style={{ marginTop: 4 }}>
              {intro.bullets.map((b, i) => <Text key={i} style={styles.bullet}>• {b}</Text>)}
            </View>
          ) : null}
        </View>

        <View style={styles.footer}>
          <Text>IE360 — Relatório</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>

      {/* --------- Página 2: Atributos (A1, A2) --------- */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.h2}>Interpretação por Atributo</Text>

        <AttrBlock code="A1 — Autoconsciência Emocional" val={dims.A1} label={labels.A1} content={attributes.A1} />
        <AttrBlock code="A2 — Autocontrole Emocional"   val={dims.A2} label={labels.A2} content={attributes.A2} />

        <View style={styles.footer}>
          <Text>IE360 — Relatório</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>

      {/* --------- Página 3: Atributos (A3, A4) --------- */}
      <Page size="A4" style={styles.page}>
        <AttrBlock code="A3 — Empatia"              val={dims.A3} label={labels.A3} content={attributes.A3} />
        <AttrBlock code="A4 — Habilidades Sociais"  val={dims.A4} label={labels.A4} content={attributes.A4} />

        <View style={styles.footer}>
          <Text>IE360 — Relatório</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>

      {/* --------- Página 4: Perfil + Plano + Recursos --------- */}
      <Page size="A4" style={styles.page}>
        {/* Perfil Global */}
        <View style={styles.section}>
          <Text style={styles.h2}>Perfil Global</Text>
          <Text style={[styles.h3, { marginBottom: 6 }]}>{profile.name}</Text>
          {profile.descricao.map((p, i) => <Text style={styles.p} key={i}>{p}</Text>)}
          {profile.orientacoes?.length ? (
            <View style={[styles.card, { marginTop: 6 }]}>
              <Text style={styles.h3}>Orientações</Text>
              {profile.orientacoes.map((o, i) => <Text key={i} style={styles.bullet}>• {o}</Text>)}
            </View>
          ) : null}
        </View>

        {/* Plano 30 dias */}
        <View style={styles.section}>
          <Text style={styles.h2}>{plan.title}</Text>
          {plan.weeks.map((w, i) => (
            <View key={i} style={[styles.card, { marginTop: 6 }]}>
              <Text style={styles.h3}>{w.title}</Text>
              <Text style={styles.small}>{w.theme} — Meta: {w.goal}</Text>
              {w.practices.map((p, j) => <Text key={j} style={styles.bullet}>• {p}</Text>)}
              {w.challenge ? <Text style={[styles.p, { marginTop: 4 }]}><Text style={{ fontWeight: 700 }}>Desafio: </Text>{w.challenge}</Text> : null}
            </View>
          ))}
          {plan.closing?.map((p, i) => <Text key={i} style={styles.p}>{p}</Text>)}
        </View>

        {/* Recursos */}
        <View style={styles.section}>
          <Text style={styles.h2}>{globalBundle.resources.title}</Text>
          {globalBundle.resources.items.map((it, i) => <Text key={i} style={styles.bullet}>• {it}</Text>)}
        </View>

        <View style={styles.footer}>
          <Text>IE360 — Relatório</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}

// ---------- bloco de atributo ----------
function AttrBlock({
  code, val, label, content,
}: {
  code: string;
  val: number;
  label: string;
  content: LevelContent;
}) {
  return (
    <View style={[styles.card, { marginTop: 8 }]}>
      <View style={[styles.row, { justifyContent: "space-between" }]}>
        <Text style={styles.h3}>{code}</Text>
        <Chip label={label} />
      </View>
      <Text style={{ marginTop: 4, marginBottom: 4 }}>Probabilidade de domínio: {pct(val)}</Text>
      <View style={[styles.barWrap, { marginBottom: 6 }]}>
        <View style={[styles.bar, { width: pct(val) }]} />
      </View>

      <Text style={[styles.h3, { marginTop: 6 }]}>{content.title}</Text>
      {content.interpretacao.map((p, i) => <Text key={i} style={styles.p}>{p}</Text>)}

      {content.recomendacoes?.length ? (
        <View style={{ marginTop: 4 }}>
          <Text style={styles.h3}>Recomendações</Text>
          {content.recomendacoes.map((r, i) => <Text key={i} style={styles.bullet}>• {r}</Text>)}
        </View>
      ) : null}

      {content.checklist?.length ? (
        <View style={{ marginTop: 4 }}>
          <Text style={styles.h3}>Checklist</Text>
          {content.checklist.map((c, i) => <Text key={i} style={styles.bullet}>• {c}</Text>)}
        </View>
      ) : null}
    </View>
  );
}

