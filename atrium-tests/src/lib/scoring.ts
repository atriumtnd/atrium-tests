// src/lib/scoring.ts

/**
 * IE360 — Scoring V2
 * - Percentual por atributo = soma(respostas 1..5) / (n_itens * 5) * 100
 * - Percentual global = soma_de_todos / máximo_de_todos * 100
 * - Classificação:
 *    < 50%: "Não domina"
 *    50–69%: "Domínio emergente"
 *    70–84%: "Domínio parcial equilibrado"
 *    >= 85%: "Domina com segurança"
 * - Retorna interpretações e recomendações robustas por atributo e global.
 */

type ItemMeta = { id: string; attribute: string };
type RespRow = { item_id: string; response: { value: number } | null };

type BandKey = "lt50" | "b50_69" | "b70_84" | "gte85";

type Explainer = {
  classif: string;
  interpretacao: string;
  recomendacoes: string[]; // lista curta e prática
};

type Bands = Record<BandKey, Explainer>;

// ------------------ Tabelas por atributo ------------------

const A1: Bands = {
  lt50: {
    classif: "Não domina",
    interpretacao:
      "Baixa precisão para identificar, nomear e rastrear emoções ao longo do dia. Alto risco de decisões reativas e pouca clareza sobre gatilhos.",
    recomendacoes: [
      "Diário emocional 3x ao dia: contexto → emoção (0–10) → gatilho.",
      "Use um ‘vocabulário de emoções’ e tente nomear com precisão (ex.: frustração vs. irritação).",
      "Pratique um check-in de 1 minuto antes de tomadas de decisão importantes.",
    ],
  },
  b50_69: {
    classif: "Domínio emergente",
    interpretacao:
      "Reconhece emoções em parte das situações, mas perde nuances e gatilhos específicos em momentos críticos.",
    recomendacoes: [
      "Após eventos intensos, faça uma revisão: ‘o que senti? o que disparou? como impactou minhas escolhas?’",
      "Adote um lembrete no celular (3x/dia) para rotular a emoção predominante.",
      "Inclua escalas (0–10) para qualificar intensidade e mudanças ao longo do dia.",
    ],
  },
  b70_84: {
    classif: "Domínio parcial equilibrado",
    interpretacao:
      "Boa percepção emocional geral, com lapsos de constância em contextos de pressão ou múltiplas demandas.",
    recomendacoes: [
      "Mindfulness 10 min/dia para maior fineza perceptiva em situações ambíguas.",
      "Use ‘micro-pauses’ antes de conversas críticas para rotular o estado emocional atual.",
      "Peça feedback a alguém de confiança sobre como você expressa estados internos.",
    ],
  },
  gte85: {
    classif: "Domina com segurança",
    interpretacao:
      "Alto grau de clareza e precisão emocional, identificando gatilhos e variações sutis com rapidez.",
    recomendacoes: [
      "Padronize um ritual breve de autoverificação antes de decisões-chave.",
      "Apoie colegas compartilhando técnicas de rotulagem emocional (sem interpretar por eles).",
      "Mantenha práticas de manutenção (diário/meditação) para sustentar o nível.",
    ],
  },
};

const A2: Bands = {
  lt50: {
    classif: "Não domina",
    interpretacao:
      "Reatividade elevada sob estresse e pouca recuperação após conflitos; o impulso governa a resposta.",
    recomendacoes: [
      "Técnica 4–7–8 (respiração) antes de responder a gatilhos.",
      "Defina ‘respostas padrão de pausa’ (ex.: “vou pensar e retorno”).",
      "Higiene do sono e rotina de autocuidado para reduzir vulnerabilidade ao estresse.",
    ],
  },
  b50_69: {
    classif: "Domínio emergente",
    interpretacao:
      "Consegue conter reações em cenários previsíveis, mas perde o equilíbrio em alta pressão.",
    recomendacoes: [
      "Treine ‘ensaio mental’: visualize a situação e a resposta calma desejada.",
      "Crie lembretes ambientais (post-it/lockscreen) para lembrar de pausar.",
      "Revisão pós-evento: gatilho → reação → ajuste para a próxima vez.",
    ],
  },
  b70_84: {
    classif: "Domínio parcial equilibrado",
    interpretacao:
      "Mantém a serenidade na maioria das situações, com vulnerabilidades em emoções muito intensas.",
    recomendacoes: [
      "Rotina de recuperação (caminhada breve, respiração guiada) após reuniões tensas.",
      "Refine o tom de voz e linguagem não verbal em conversas difíceis.",
      "Monitore sinais corporais de escalada (tensão, fala rápida) para intervir cedo.",
    ],
  },
  gte85: {
    classif: "Domina com segurança",
    interpretacao:
      "Alta estabilidade emocional e rápida recomposição; regula tom, expressão e timing com precisão.",
    recomendacoes: [
      "Lidere pelo exemplo em momentos de crise (briefings curtos e calmos).",
      "Formalize um ‘playbook pessoal’ de desescalada e compartilhe com a equipe.",
      "Mantenha práticas de manutenção física e mental (sono, exercícios, respiração).",
    ],
  },
};

const A3: Bands = {
  lt50: {
    classif: "Não domina",
    interpretacao:
      "Dificuldade em captar estados emocionais alheios, sobretudo sinais não verbais; risco de respostas desajustadas.",
    recomendacoes: [
      "Pratique escuta ativa: silêncio intencional, contato visual e recapitulando o que ouviu.",
      "Use perguntas abertas: “Como isso te impactou?” “O que você precisa agora?”",
      "Observe tom/expressão corporal antes de responder em situações tensas.",
    ],
  },
  b50_69: {
    classif: "Domínio emergente",
    interpretacao:
      "Reconhece emoções em alguns contextos, mas não sustenta consistência em ambientes variados.",
    recomendacoes: [
      "Valide emoções explicitamente: “Entendo que isso foi frustrante para você”.",
      "Ajuste vocabulário e ritmo de fala ao estado do outro.",
      "Anote aprendizados após conversas sensíveis (o que funcionou, o que ajustar).",
    ],
  },
  b70_84: {
    classif: "Domínio parcial equilibrado",
    interpretacao:
      "Percepção sólida e ajustada, com espaço para aprofundar nuances mais sutis.",
    recomendacoes: [
      "Pratique ‘espelhamento suave’ de linguagem para aumentar rapport.",
      "Cheque suas suposições: pergunte antes de concluir sobre o estado do outro.",
      "Busque feedback de pares sobre sua responsividade empática.",
    ],
  },
  gte85: {
    classif: "Domina com segurança",
    interpretacao:
      "Alta acurácia em ler emoções e ajustar comunicação; favorece confiança e colaboração.",
    recomendacoes: [
      "Facilite conversas difíceis como mediador imparcial.",
      "Ensine práticas de validação emocional na equipe.",
      "Cuidado com sobrecarga empática: estabeleça limites saudáveis.",
    ],
  },
};

const A4: Bands = {
  lt50: {
    classif: "Não domina",
    interpretacao:
      "Interações sociais custosas; dificuldade para iniciar, sustentar diálogo e resolver conflitos.",
    recomendacoes: [
      "Use scripts simples para iniciar conversas (cumprimento + pergunta aberta).",
      "Planeje uma ação social semanal fora da zona de conforto (pequenos passos).",
      "Aprenda uma técnica de feedback (SBI: Situação–Comportamento–Impacto).",
    ],
  },
  b50_69: {
    classif: "Domínio emergente",
    interpretacao:
      "Interage razoavelmente, porém hesita em contextos novos/desafiadores; evita conflitos.",
    recomendacoes: [
      "Exposição gradual a novos grupos; leve um objetivo de conversa (1 pergunta-chave).",
      "Treine pedidos e recusas assertivas com linguagem de respeito mútuo.",
      "Pratique fazer e receber feedback breve semanalmente.",
    ],
  },
  b70_84: {
    classif: "Domínio parcial equilibrado",
    interpretacao:
      "Relacionamento consistente em vários contextos; pode evoluir em influência e negociação.",
    recomendacoes: [
      "Refine comunicação de alinhamento (objetivo → acordo → próximos passos).",
      "Amplie networking intencional (2 conexões úteis por mês).",
      "Treine resolução de conflitos com foco em interesses, não posições.",
    ],
  },
  gte85: {
    classif: "Domina com segurança",
    interpretacao:
      "Alta habilidade de conexão, influência e mediação; constrói confiança e resolve tensões.",
    recomendacoes: [
      "Atue como conector entre áreas/pessoas e documente acordos.",
      "Estruture rotinas de reconhecimento público do bom trabalho.",
      "Apoie colegas praticando conversas difíceis com segurança psicológica.",
    ],
  },
};

// ------------------ Tabela global ------------------

const GLOBAL: Bands = {
  lt50: {
    classif: "Não domina",
    interpretacao:
      "Seu perfil global indica baixa probabilidade de domínio consistente das competências emocionais. Há risco de reatividade e baixa previsibilidade sob pressão.",
    recomendacoes: [
      "Estabeleça 2 rotinas diárias: check-in emocional matinal e respiração antes de decisões.",
      "Escolha 1 atributo-chave para foco por 4 semanas e acompanhe métricas simples.",
      "Busque apoio (mentor/terapia/grupo) para estruturar hábitos e manter constância.",
    ],
  },
  b50_69: {
    classif: "Domínio emergente",
    interpretacao:
      "Há sinais claros de progresso, porém o domínio ainda é instável em contextos exigentes.",
    recomendacoes: [
      "Defina situações-gatilho e treine respostas preparadas (scripts de pausa e comunicação).",
      "Implemente revisões semanais com lições aprendidas por atributo.",
      "Combine práticas curtas (5–10 min/dia) com uma revisão mensal de evolução.",
    ],
  },
  b70_84: {
    classif: "Domínio parcial equilibrado",
    interpretacao:
      "Bom desempenho global; constância razoável com espaço para refinar nuances e manter regularidade em alta demanda.",
    recomendacoes: [
      "Eleve a qualidade: mindfulness, feedback estruturado e metas sociais mensuráveis.",
      "Integre ‘micro-hábitos’ antes de reuniões cruciais (pausa, rotulagem, intenção).",
      "Defina 1 projeto relacional (mediação/mentoria) para expandir influência saudável.",
    ],
  },
  gte85: {
    classif: "Domina com segurança",
    interpretacao:
      "Perfil maduro e confiável: regula estados internos, lê o contexto e influencia construtivamente.",
    recomendacoes: [
      "Codifique seu ‘playbook emocional’ e compartilhe com a equipe.",
      "Mantenha indicadores de manutenção (sono, carga, descanso) para evitar regressões.",
      "Invista em formar outros (coaching/mentoria) para multiplicar impacto.",
    ],
  },
};

// ------------------ Engine ------------------

function bandKey(p: number): BandKey {
  if (p < 50) return "lt50";
  if (p < 70) return "b50_69";
  if (p < 85) return "b70_84";
  return "gte85";
}

function tableForAttribute(attribute: string): Bands {
  switch (attribute) {
    case "Autoconsciência Emocional":
      return A1;
    case "Autocontrole Emocional":
      return A2;
    case "Empatia":
      return A3;
    case "Habilidades Sociais":
      return A4;
    default:
      // fallback genérico
      return A1;
  }
}

export function scoreIE360(items: ItemMeta[], resps: RespRow[]) {
  // 1) Mapas auxiliares
  const itemAttr = new Map<string, string>();
  const countByAttr = new Map<string, number>();
  const sumByAttr = new Map<string, number>();

  for (const it of items) {
    itemAttr.set(it.id, it.attribute);
    countByAttr.set(it.attribute, (countByAttr.get(it.attribute) || 0) + 1);
  }

  for (const r of resps) {
    const v = Number(r?.response?.value ?? 0);
    const attr = itemAttr.get(r.item_id);
    if (!attr) continue;
    sumByAttr.set(attr, (sumByAttr.get(attr) || 0) + v);
  }

  // 2) Por atributo
  const dimensions: Record<
    string,
    { percent: number; classif: string; interpretacao: string; recomendacoes: string[] }
  > = {};

  let totalSum = 0;
  let totalMax = 0;

  for (const [attr, cnt] of countByAttr.entries()) {
    const sum = sumByAttr.get(attr) || 0;
    const max = cnt * 5;
    const pct = max > 0 ? (sum / max) * 100 : 0;

    totalSum += sum;
    totalMax += max;

    const band = bandKey(pct);
    const tbl = tableForAttribute(attr)[band];

    dimensions[attr] = {
      percent: pct,
      classif: tbl.classif,
      interpretacao: tbl.interpretacao,
      recomendacoes: tbl.recomendacoes,
    };
  }

  // 3) Global
  const gPct = totalMax > 0 ? (totalSum / totalMax) * 100 : 0;
  const gBand = bandKey(gPct);
  const gTbl = GLOBAL[gBand];

  const global = {
    percent: gPct,
    classif: gTbl.classif,
    interpretacao: gTbl.interpretacao,
    recomendacoes: gTbl.recomendacoes,
  };

  return { dimensions, global };
}
