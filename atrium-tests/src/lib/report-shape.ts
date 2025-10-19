export type DimKey = "A1" | "A2" | "A3" | "A4";

export type ScoreJson = {
  dimensions: Record<string, { percent: number }>;
  global: { percent: number };
};

export function normalizeScore(s: ScoreJson) {
  const dims: Record<DimKey, number> = {
    A1: Math.round(s.dimensions["A1"]?.percent ?? 0),
    A2: Math.round(s.dimensions["A2"]?.percent ?? 0),
    A3: Math.round(s.dimensions["A3"]?.percent ?? 0),
    A4: Math.round(s.dimensions["A4"]?.percent ?? 0),
  };
  const global = Math.round(s.global?.percent ?? 0);
  return { dims, global };
}

export function labelFromPercent(p: number) {
  if (p < 50) return "Não domina";
  if (p < 70) return "Domínio emergente";
  if (p < 85) return "Domínio parcial equilibrado";
  return "Domina com segurança";
}
