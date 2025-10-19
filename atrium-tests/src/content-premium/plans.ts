// src/content-premium/plans.ts
import type { ProfileKey } from "./profiles";

export type PlanContent = {
  title: string;       // "Plano de 30 Dias — O Harmonizador Consciente"
  weeks: Array<{ title: string; theme: string; goal: string; practices: string[]; challenge?: string; }>;
  closing?: string[];  // síntese final
};

export const PLAN_MAP: Record<ProfileKey, PlanContent> = {
  "1111": {
    title: "Plano de 30 Dias — O Harmonizador Consciente",
    weeks: [
      {
        title: "Semana 1 — Reencontro com o Eu Interior",
        theme: "renovar a autoconsciência e a humildade emocional",
        goal: "manter viva a curiosidade sobre o próprio mundo emocional",
        practices: [
          "Manhã: 5 min de respiração consciente + pergunta: “Como estou me sentindo de verdade hoje?”",
          "Tarde: diário emocional (3 situações do dia + emoção predominante + gatilho percebido).",
          "Noite: meditação 5 min com frase-âncora: “Sou um aprendiz constante das minhas emoções.”"
        ],
        challenge: "Não dar conselhos automáticos — ouvir com presença e silêncio."
      },
      {
        title: "Semana 2 — Empatia com Limites Saudáveis",
        theme: "cuidar sem se esgotar",
        goal: "equilibrar compaixão e autocompaixão no dia a dia",
        practices: [
          "Manhã: afirmar 3x: “Posso compreender sem absorver.”",
          "Tarde: prática de escuta ativa (refletir o que o outro disse em 1 frase, sem opinar).",
          "Noite: banho consciente/relaxamento liberando emoções que não me pertencem."
        ],
        challenge: "Dizer um “não” sereno quando perceber ultrapassar seus limites energéticos."
      },
      {
        title: "Semana 3 — Influência Inspiradora",
        theme: "ser presença transformadora nos ambientes",
        goal: "usar equilíbrio emocional para inspirar colaboração",
        practices: [
          "Manhã: definir a intenção do dia: “Hoje serei uma presença calma e inspiradora.”",
          "Tarde: oferecer 1 elogio específico + 1 ato de ajuda silenciosa.",
          "Noite: registrar 1 situação em que influenciou positivamente e por quê funcionou."
        ],
        challenge: "Conduzir uma conversa difícil mantendo serenidade, empatia e objetividade."
      },
      {
        title: "Semana 4 — Desapego e Fluidez",
        theme: "soltar o controle e celebrar o progresso",
        goal: "viver o equilíbrio com leveza e gratidão",
        practices: [
          "Manhã: oração/meditação curta: “Confio no processo e aprendo com o inesperado.”",
          "Tarde: escolher 1 momento para deixar fluir sem planejamento rígido.",
          "Noite: revisão do mês — principais aprendizados, padrões que mudaram, próximos ajustes."
        ],
        challenge: "Entregar uma decisão moderada à intuição (com prudência), sem tentar controlar o resultado."
      }
    ],
    closing: [
      "Releia suas anotações e marque o que mudou na sua forma de sentir, reagir e se relacionar.",
      "Escreva uma frase de poder para o próximo mês (ex.: “Minha força é a serenidade que acolhe e transforma.”).",
      "Marque um rito de fechamento (vela, oração, meditação ou música) para ancorar essa nova fase emocional."
    ]
  },
  "1101": {
    title: "Plano de 30 Dias — O Estrategista Racional",
    weeks: [
      {
        title: "Semana 1 — Reaprendendo a Escutar",
        theme: "desenvolver a escuta emocional",
        goal: "ouvir não apenas as palavras, mas os sentimentos por trás delas",
        practices: [
          "Manhã: 3 minutos de silêncio interior com a frase: “Hoje quero ouvir com o coração, não apenas com a mente.”",
          "Durante o dia: observar expressões, pausas e tons de voz em cada conversa importante.",
          "Noite: registrar uma situação em que percebeu algo além das palavras de alguém."
        ],
        challenge: "Passar um dia inteiro ouvindo sem interromper nem tentar resolver nada — apenas acolher."
      },
      {
        title: "Semana 2 — A Linguagem da Vulnerabilidade",
        theme: "expressar emoções com segurança",
        goal: "aproximar-se das pessoas mostrando sensibilidade e humanidade",
        practices: [
          "Manhã: escrever uma pequena frase sobre como está se sentindo — sem julgamentos.",
          "Durante o dia: usar ao menos uma vez expressões como “isso me tocou”, “fiquei preocupado”, “me alegrou”.",
          "Noite: refletir por escrito: “Hoje eu me permiti ser humano?”"
        ],
        challenge: "Contar algo pessoal ou uma insegurança leve a alguém de confiança — sem se justificar."
      },
      {
        title: "Semana 3 — O Coração na Lógica",
        theme: "unir eficiência com empatia",
        goal: "humanizar decisões e comunicações",
        practices: [
          "Manhã: definir a intenção: “Hoje quero ser eficiente sem perder a sensibilidade.”",
          "Durante o dia: em decisões profissionais, perguntar: “Como isso impacta emocionalmente as pessoas envolvidas?”",
          "Noite: anotar um momento em que conseguiu equilibrar razão e emoção."
        ],
        challenge: "Transformar uma crítica em um gesto de apoio construtivo (ex.: trocar “isso está errado” por “podemos melhorar juntos?”)."
      },
      {
        title: "Semana 4 — Empatia Ativa e Presença Humana",
        theme: "fortalecer a escuta compassiva e o diálogo sensível",
        goal: "tornar-se presença que inspira confiança e serenidade",
        practices: [
          "Manhã: respiração de 4 tempos (inspirar 4s, segurar 4s, expirar 4s, segurar 4s).",
          "Durante o dia: praticar perguntas empáticas, como “Como você está se sentindo com isso?”",
          "Noite: agradecer mentalmente a alguém por algo que aprendeu com essa pessoa."
        ],
        challenge: "Conduzir uma conversa difícil priorizando o acolhimento antes da solução."
      }
    ],
    closing: [
      "Releia o diário das quatro semanas e identifique evoluções na escuta, na fala e na presença emocional.",
      "Anote três mudanças concretas que percebeu em si.",
      "Escreva sua frase de integração (ex.: “Minha mente guia, mas é o coração que humaniza meu caminho.”).",
      "Encerre com um momento de pausa — música suave, respiração ou caminhada consciente — sentindo o equilíbrio entre clareza e calor humano."
    ]
  },
  "1011": {
    title: "Plano de 30 Dias — O Sensível Impulsivo",
    weeks: [
      {
        title: "Semana 1 — Pausa Antes da Onda",
        theme: "substituir impulso por consciência",
        goal: "criar micro-pausas para transformar reação em escolha",
        practices: [
          "Manhã: 5 min de respiração box (4-4-4-4) + intenção: “Hoje eu pauso antes de reagir.”",
          "Durante o dia: método PARE (Pare–Aspire–Reflita–Escolha) sempre que sentir emoção subir.",
          "Noite: diário de gatilhos (3 situações + emoção + o que eu escolhi fazer)."
        ],
        challenge: "Passar 24h sem enviar respostas no impulso (esperar 10 minutos e reler antes)."
      },
      {
        title: "Semana 2 — Direcionando a Intensidade",
        theme: "canalizar emoção em criação e movimento",
        goal: "transformar energia emocional em expressão saudável",
        practices: [
          "Manhã: 10 min de escrita livre (sem editar) sobre como me sinto hoje.",
          "Tarde: 20–30 min de movimento (caminhada, alongamento ou dança) para liberar tensão.",
          "Noite: 10 min de atividade criativa (desenho, música, oração/meditação guiada)."
        ],
        challenge: "Converter um pico emocional do dia em uma peça: um texto, uma música, um esboço ou uma oração."
      },
      {
        title: "Semana 3 — Falar com Calma",
        theme: "comunicação consciente em emoções fortes",
        goal: "usar linguagem que une (CNV) mesmo quando estiver sensível",
        practices: [
          "Manhã: ensaiar a fórmula CNV: Observação → Sentimento → Necessidade → Pedido.",
          "Durante o dia: aplicar CNV em 1 conversa real (mesmo breve).",
          "Noite: revisar: o que funcionou, o que posso ajustar (anotar 3 aprendizados)."
        ],
        challenge: "Conduzir uma conversa difícil usando tom calmo, pausas e CNV do início ao fim."
      },
      {
        title: "Semana 4 — Calma Sustentável",
        theme: "rituais de estabilidade para manter o progresso",
        goal: "consolidar hábitos de serenidade e autocuidado",
        practices: [
          "Manhã: checklist de estado (sono, fome, estresse, sobrecarga) + mini plano para o dia.",
          "Tarde: limite de 1 notícia/tema estressor por vez + 5 min de respiração ao terminar.",
          "Noite: higiene do sono (sem telas 45 min antes, luz baixa, gratidão por 3 fatos)."
        ],
        challenge: "Dizer um “não” sereno a algo que rouba energia emocional e explicar seu limite com gentileza."
      }
    ],
    closing: [
      "Releia o diário das 4 semanas e destaque onde você pausou, redirecionou e comunicou melhor.",
      "Escreva sua frase de ancoragem: “Sinto profundamente e escolho responder com sabedoria.”",
      "Defina 1 ritual matinal (pausa + intenção) e 1 noturno (higiene do sono) para manter a serenidade nos próximos 30 dias."
    ]
  },
  "1110": {
    title: "Plano de 30 Dias — O Observador Interior",
    weeks: [
      {
        title: "Semana 1 — Dar Voz ao Mundo Interior",
        theme: "expressão emocional simples e frequente",
        goal: "transformar percepção interna em comunicação breve e autêntica",
        practices: [
          "Manhã: 3× respiração profunda + frase-âncora: “Posso me expressar com calma e verdade.”",
          "Durante o dia: compartilhar 1 sensação do dia com alguém de confiança usando a fórmula: “Quando X aconteceu, eu me senti Y.”",
          "Noite: diário de 5 linhas (o que percebi em mim hoje, onde fiquei em silêncio, onde ousei falar)."
        ],
        challenge: "Em uma reunião/conversa, dizer ao menos uma frase que represente seu ponto de vista, com serenidade."
      },
      {
        title: "Semana 2 — Presença Ativa nas Conversas",
        theme: "escuta empática + participação objetiva",
        goal: "equilibrar ouvir profundamente e participar intencionalmente",
        practices: [
          "Manhã: intenção 70/30 (ouvir 70%, falar 30% — mas falar o essencial).",
          "Durante o dia: em 2 conversas, fazer perguntas abertas: “Como você se sentiu…?” / “O que seria útil agora?”",
          "Noite: registrar 1 momento em que sua pergunta abriu conexão e 1 ponto em que poderia ter se posicionado melhor."
        ],
        challenge: "Conduzir 1 microconversa (5–10 min) acolhendo o outro e, ao final, resumir sua própria posição em 2–3 frases claras."
      },
      {
        title: "Semana 3 — Assertividade Sem Agressividade",
        theme: "comunicar necessidades com respeito (CNV)",
        goal: "usar estrutura para falar com clareza e segurança",
        practices: [
          "Manhã: ensaiar CNV em voz baixa: Observação → Sentimento → Necessidade → Pedido (OSNP).",
          "Durante o dia: aplicar OSNP em 1 situação real (ex.: “Quando vejo prazos sem alinhamento, fico tenso; preciso de previsibilidade; podemos alinhar um cronograma?”).",
          "Noite: rever 3 mensagens do dia e reescrevê-las em tom mais claro e gentil."
        ],
        challenge: "Dar 1 feedback construtivo a alguém, usando OSNP e propondo um próximo passo concreto."
      },
      {
        title: "Semana 4 — Coragem de Visibilidade",
        theme: "levar a sensibilidade para o mundo externo",
        goal: "aparecer com autenticidade (sem sobrecarga)",
        practices: [
          "Manhã: intenção do dia: “Eu apareço com calma e valor.”",
          "Durante o dia: liderar um micro-momento (apresentar uma ideia de 3 min, conduzir abertura de reunião, ou escrever um post curto compartilhando um aprendizado).",
          "Noite: revisão do mês — 3 avanços na expressão, 3 próximos ajustes e 1 compromisso para manter a prática."
        ],
        challenge: "Realizar um ‘pitch sereno’ de 3 minutos sobre um tema seu (ideia, proposta, aprendizado), pedindo 1 feedback específico."
      }
    ],
    closing: [
      "Compare seu ‘antes/depois’: onde você passou de observador silencioso para presença que comunica valor?",
      "Escolha 1 ritual para manter (ex.: diário de 5 linhas à noite ou OSNP em conversas difíceis).",
      "Crie sua frase de ancoragem: “Minha sensibilidade tem voz — falo com calma, clareza e respeito.”"
    ]
  },
  "0111": {
    title: "Plano de 30 Dias — O Equilibrador Externo",
    weeks: [
      {
        title: "Semana 1 — Voltar o Olhar para Dentro",
        theme: "reativar a autoconsciência básica",
        goal: "perceber e nomear estados emocionais ao longo do dia",
        practices: [
          "Manhã: 5 min de respiração + pergunta-guia: “O que sinto agora? Onde sinto no corpo?”",
          "Meio do dia: ‘check-in dos 3 sinais’ (tensão/respiração/postura) + rotular emoção em 1 palavra.",
          "Noite: diário de 5 linhas (evento → emoção → gatilho → como respondi → como eu gostaria de responder)."
        ],
        challenge: "Passar 24h sem responder “tudo bem” automaticamente; usar um rótulo emocional honesto (ex.: “um pouco ansioso”)."
      },
      {
        title: "Semana 2 — Corpo como Bússola",
        theme: "alfabetização somática e rotulagem precisa",
        goal: "diferenciar sensação física, emoção e necessidade",
        practices: [
          "Manhã: escaneamento corporal de 5 min (da cabeça aos pés) + registrar 1 sensação.",
          "Durante o dia: sempre que notar tensão, usar a tríade: sensação (ex.: aperto no peito) → emoção (ex.: preocupação) → necessidade (ex.: previsibilidade).",
          "Noite: atualizar ‘dicionário pessoal de emoções’ (3 novas palavras + 1 exemplo real de cada)."
        ],
        challenge: "Transformar 1 desconforto do dia em pedido claro para si ou para alguém (ex.: “preciso replanejar o prazo?”)."
      },
      {
        title: "Semana 3 — Autenticidade com Cuidado",
        theme: "expressão honesta sem perder a harmonia",
        goal: "levar a clareza interna para as relações",
        practices: [
          "Manhã: intenção: “Vou me expressar com verdade e gentileza.”",
          "Durante o dia: aplicar OSNP (Observação–Sentimento–Necessidade–Pedido) em 1 conversa breve.",
          "Noite: refletir 10 min: onde fui autêntico? onde me silenciei? qual microcoragem praticarei amanhã?"
        ],
        challenge: "Dar 1 feedback construtivo usando OSNP e pedir 1 feedback sobre sua comunicação emocional."
      },
      {
        title: "Semana 4 — Empatia Também por Si",
        theme: "autocuidado e limites saudáveis",
        goal: "sustentar o equilíbrio externo com base interna sólida",
        practices: [
          "Manhã: escolha 1 limite do dia (ex.: horário de pausa/ almoço sem telas) e comunique-o com serenidade.",
          "Tarde: pausa de 10 min para respirar/caminhar; registrar 1 coisa que fará para recarregar energia.",
          "Noite: revisão do mês: padrões que descobri, escolhas que mudei, limites que manterei."
        ],
        challenge: "Dizer um ‘não’ sereno a um pedido que exceda sua energia, oferecendo alternativa realista (quando possível)."
      }
    ],
    closing: [
      "Releia o diário e sublinhe mudanças: como você percebe, nomeia e comunica suas emoções hoje?",
      "Escreva sua frase de ancoragem: “Cuido dos outros sem me abandonar: escuto, nomeio e me expresso com verdade.”",
      "Escolha 1 ritual para manter no próximo mês (ex.: check-in dos 3 sinais ao meio-dia + diário de 5 linhas à noite)."
    ]
  },
  "1100": {
    title: "Plano de 30 Dias — O Analista Interno",
    weeks: [
      {
        title: "Semana 1 — Escuta com o Coração",
        theme: "migrar da análise para a percepção emocional",
        goal: "ouvir sentimentos, não apenas argumentos",
        practices: [
          "Manhã: 3 min de respiração + intenção: “Hoje escuto para sentir, não para responder.”",
          "Durante o dia: em 2 conversas, identificar e refletir em voz alta 1 emoção do outro (ex.: “Parece que isso te deixou apreensivo.”).",
          "Noite: diário de 5 linhas: situação, emoção percebida no outro, como validei, efeito na conversa."
        ],
        challenge: "Passar 1 conversa inteira sem oferecer solução; apenas validar emoções e resumir o que ouviu."
      },
      {
        title: "Semana 2 — Vulnerabilidade Segura",
        theme: "abrir janelas emocionais com simplicidade",
        goal: "compartilhar estados internos de forma clara e humana",
        practices: [
          "Manhã: escrever 1 frase sobre como estou (sem análise): “Hoje me sinto ___ por ___.”",
          "Durante o dia: usar 1 vez “eu me sinto…/eu preciso…” em conversa real (formato OSNP curto).",
          "Noite: reescrever 1 mensagem do dia tornando-a 10% mais humana (menos técnica, mais presença)."
        ],
        challenge: "Contar 1 pequena insegurança/limite a alguém de confiança, sem justificar nem racionalizar."
      },
      {
        title: "Semana 3 — Presença Afetiva",
        theme: "estar junto sem controlar o fluxo",
        goal: "construir vínculo por meio de acolhimento e tempo",
        practices: [
          "Manhã: 5 respirações profundas + micro-oração/meditação: “Posso estar presente e inteiro.”",
          "Durante o dia: ‘regra 70/30’: ouvir 70%, falar 30% com foco em perguntas abertas (“Como foi para você?”).",
          "Noite: revisar 1 interação e anotar: o que senti, o que o outro sentiu, o que ajudou a conexão."
        ],
        challenge: "Agendar e conduzir 1 check-in de 10–15 min com alguém, perguntando somente sobre como a pessoa está."
      },
      {
        title: "Semana 4 — Expressão que Conecta",
        theme: "equilibrar razão e afeto nas interações",
        goal: "usar linguagem clara, calorosa e colaborativa",
        practices: [
          "Manhã: definir a intenção: “Hoje minha clareza terá calor humano.”",
          "Durante o dia: dar 1 feedback com OSNP completo (Observação–Sentimento–Necessidade–Pedido) + 1 gesto de apreciação específica.",
          "Noite: revisão do mês: 3 sinais de mais conexão, 3 hábitos para manter, 1 relação a nutrir proativamente."
        ],
        challenge: "Conduzir 1 conversa potencialmente tensa iniciando com validação emocional e fechando com pedido concreto."
      }
    ],
    closing: [
      "Releia suas anotações e marque evidências de mais escuta, vulnerabilidade e presença.",
      "Escreva sua frase de integração: “Minha lucidez encontra o outro pelo caminho da empatia.”",
      "Defina 1 ritual semanal de conexão (check-in de 10 min com alguém + 1 feedback apreciativo) para manter o progresso."
    ]
  },
  "1010": {
    title: "Plano de 30 Dias — O Empata Intenso",
    weeks: [
      {
        title: "Semana 1 — Limites que Protegem",
        theme: "empatia com fronteiras claras",
        goal: "distinguir o que é meu do que é do outro e praticar desapego compassivo",
        practices: [
          "Manhã: 5 min de respiração + afirmação: “Posso compreender sem absorver.”",
          "Durante o dia: a cada conversa intensa, nomear internamente: “Isto é do outro; eu posso acolher sem carregar.”",
          "Noite: diário ‘meu × do outro’ (3 fatos do dia e o que pertence a quem) + 1 pequeno limite que pratiquei."
        ],
        challenge: "Dizer um ‘não’ sereno a um pedido que ultrapasse sua energia, oferecendo alternativa realista quando possível."
      },
      {
        title: "Semana 2 — Regulação da Intensidade",
        theme: "autocontrole e aterramento somático",
        goal: "criar micro-rituais para regular picos emocionais",
        practices: [
          "Manhã: 5 ciclos de respiração box (4-4-4-4) + escaneamento corporal de 2 min.",
          "Durante o dia: ao notar sobrecarga, praticar 90 segundos de aterrar: pés no chão, observar 5 coisas que vê, 4 que sente, 3 que ouve, 2 que cheira, 1 que saboreia.",
          "Noite: alongamento leve + registro de gatilhos e o que ajudou a acalmar (3 linhas)."
        ],
        challenge: "Passar 24h sem responder no pico; usar a ‘regra dos 10 minutos’ antes de enviar mensagens difíceis."
      },
      {
        title: "Semana 3 — Falar com Calma (CNV)",
        theme: "expressar sentimentos sem se esgotar",
        goal: "usar linguagem que conecta sem derramar excesso emocional",
        practices: [
          "Manhã: ensaiar CNV (OSNP): Observação → Sentimento → Necessidade → Pedido, em voz baixa (2 exemplos).",
          "Durante o dia: aplicar CNV em 1 conversa real; reduzir ritmo da fala e inserir pausas conscientes.",
          "Noite: revisar a conversa: o que comuniquei, como me senti antes/depois, o que manter/ajustar."
        ],
        challenge: "Conduzir uma conversa difícil priorizando validação emocional antes de qualquer solução."
      },
      {
        title: "Semana 4 — Empatia Sustentável",
        theme: "higiene emocional e redes de apoio",
        goal: "manter sensibilidade sem exaustão",
        practices: [
          "Manhã: intenção do dia: “Acolho com presença e preservo minha energia.”",
          "Durante o dia: 2 pausas de 10 min (caminhada/respiração/água/luz do sol) + 1 gesto de autocuidado concreto.",
          "Noite: ‘chuva emocional’ simbólica (banho consciente ou oração/meditação devolvendo ao mundo o que não é seu) + gratidão por 3 pequenas coisas."
        ],
        challenge: "Escolher 1 relação/situação drenante e ajustar o acordo de convivência (limite claro ou redução de exposição)."
      }
    ],
    closing: [
      "Releia o diário e sublinhe onde você distinguiu melhor ‘meu × do outro’ e regulou picos com serenidade.",
      "Escreva sua frase de ancoragem: “Sinto profundamente, mas caminho leve — acolho sem carregar.”",
      "Defina 2 hábitos para manter no próximo mês: (1) micro-pausa de regulação diária; (2) revisão semanal de limites com uma pessoa de confiança."
    ]
  },
  "1001": {
    title: "Plano de 30 Dias — O Comunicador Intenso",
    weeks: [
      {
        title: "Semana 1 — Filtro Emocional",
        theme: "da reação rápida à resposta consciente",
        goal: "instalar pausas curtas antes de falar ou enviar mensagens",
        practices: [
          "Manhã: 4 ciclos de respiração box (4-4-4-4) + intenção: “Hoje pauso antes de responder.”",
          "Durante o dia: ‘regra das 3 respirações’ antes de qualquer resposta difícil (inspire 3×, então responda).",
          "Noite: diário de 5 linhas: 2 situações em que pausei + efeito da pausa na conversa."
        ],
        challenge: "24h sem respostas no impulso: aguardar 10 minutos e reler antes de enviar qualquer mensagem sensível."
      },
      {
        title: "Semana 2 — Escuta que Humaniza",
        theme: "subir empatia e baixar velocidade",
        goal: "ouvir sentimentos por trás das palavras e validar antes de argumentar",
        practices: [
          "Manhã: frase-âncora: “Primeiro acolho, depois argumento.”",
          "Durante o dia: em 2 conversas, refletir o sentimento do outro em 1 frase (ex.: “Entendo que isso te frustrou.”).",
          "Noite: registrar 1 momento em que validei antes de responder e como isso mudou o clima."
        ],
        challenge: "Conduzir uma conversa difícil praticando 70% escuta / 30% fala, iniciando por validação emocional."
      },
      {
        title: "Semana 3 — Tom, Ritmo e CNV",
        theme: "comunicar intensidade com suavidade",
        goal: "usar CNV (Observação–Sentimento–Necessidade–Pedido) com tom calmo e pausas",
        practices: [
          "Manhã: ensaio CNV em voz baixa com 2 exemplos reais do dia.",
          "Durante o dia: aplicar CNV em 1 conversa relevante + reduzir o ritmo da fala (pausas conscientes).",
          "Noite: revisar 3 mensagens enviadas e reescrever 1 delas em versão 10% mais empática."
        ],
        challenge: "Dar 1 feedback difícil usando CNV completo, incluindo um pedido específico e viável."
      },
      {
        title: "Semana 4 — Silêncio Estratégico e Presença",
        theme: "energia bem direcionada e influência serena",
        goal: "manter carisma com autocontrole e sensibilidade",
        practices: [
          "Manhã: intenção do dia: “Minha voz tem força, meu silêncio dá espaço.”",
          "Durante o dia: praticar 2 ‘silêncios estratégicos’ (3–5 segundos) para ouvir mais antes de concluir.",
          "Noite: revisão do mês: 3 avanços (pausa, empatia, tom), 3 ajustes e 1 compromisso para o próximo ciclo."
        ],
        challenge: "Transformar um potencial atrito em construção conjunta: perguntar “Como podemos resolver juntos?” antes de propor solução."
      }
    ],
    closing: [
      "Releia seu diário e destaque onde a pausa mudou o resultado das conversas.",
      "Defina 2 hábitos para manter: (1) regra das 3 respirações; (2) validar emoção do outro em 1 frase antes de argumentar.",
      "Escreva sua frase de ancoragem: “Minha clareza ganha coração quando eu pauso, escuto e escolho o tom.”"
    ]
  },
  "0110": {
    title: "Plano de 30 Dias — O Sereno Altruísta",
    weeks: [
      {
        title: "Semana 1 — Nomear Antes de Acolher",
        theme: "reativar a autoconsciência sem perder serenidade",
        goal: "identificar e nomear emoções próprias ao longo do dia",
        practices: [
          "Manhã: 5 min de respiração + pergunta-guia: “O que sinto agora? Onde sinto no corpo?”",
          "Meio do dia: check-in de 3 palavras (emoções predominantes) + 1 hipótese de gatilho.",
          "Noite: diário de 5 linhas (situação → emoção → necessidade → como respondi → como gostaria de responder)."
        ],
        challenge: "Evitar responder “tudo bem” por 24h; usar um rótulo emocional honesto (ex.: “calmo, mas um pouco cansado”)."
      },
      {
        title: "Semana 2 — Dar Voz com Gentileza",
        theme: "assertividade serena (falar sem ferir, sem se calar)",
        goal: "transformar cuidado com o outro em comunicação clara sobre si",
        practices: [
          "Manhã: frase-âncora: “Minha calma pode ter voz.”",
          "Durante o dia: aplicar OSNP (Observação–Sentimento–Necessidade–Pedido) em 1 conversa breve.",
          "Noite: revisar 2 mensagens do dia e reescrever uma delas 10% mais clara e pessoal (menos genérica)."
        ],
        challenge: "Comunicar 1 limite leve (tempo, foco, pausa) com serenidade e respeito."
      },
      {
        title: "Semana 3 — Harmonia Real, Não Silêncio",
        theme: "deixar de ‘apagar incêndios’ para construir acordos",
        goal: "encarar conversas difíceis mantendo acolhimento e posição",
        practices: [
          "Manhã: intenção: “Acolho e me posiciono.”",
          "Durante o dia: conduzir 1 microconversa potencialmente tensa usando 70% escuta / 30% fala + resumo final do que ficou acordado.",
          "Noite: registrar o que funcionou (validação, pedido claro, limite) e 1 ajuste para a próxima conversa."
        ],
        challenge: "Transformar um ‘evitar conflito’ em diálogo construtivo com pedido específico e prazo."
      },
      {
        title: "Semana 4 — Presença Ativa nas Relações",
        theme: "participar mais, sem perder a serenidade",
        goal: "elevar participação e visibilidade com autenticidade",
        practices: [
          "Manhã: escolher 1 contribuição objetiva para o dia (ideia, pergunta, apoio) e anotar em 1 frase.",
          "Durante o dia: oferecer 1 feedback apreciativo específico a alguém + fazer 1 pergunta aberta que aprofunde a conversa.",
          "Noite: revisão do mês — 3 avanços na autoconsciência/expressão, 3 hábitos para manter, 1 relação a nutrir proativamente."
        ],
        challenge: "Tomar a palavra por 2–3 minutos em uma reunião/roda para apresentar uma ideia com calma e clareza."
      }
    ],
    closing: [
      "Releia o diário e marque onde você saiu do silêncio para uma expressão serena e clara.",
      "Escreva sua frase de ancoragem: “Minha calma não é omissão — é base para falar a verdade com cuidado.”",
      "Defina 2 hábitos para manter no próximo mês: (1) check-in de 3 palavras ao meio-dia; (2) 1 pedido claro por semana usando OSNP."
    ]
  },
  "0101": {
    title: "Plano de 30 Dias — O Executor Pragmático",
    weeks: [
      {
        title: "Semana 1 — Reconectar para Sentir",
        theme: "autoconsciência básica a serviço do dia",
        goal: "identificar emoções próprias e seus gatilhos",
        practices: [
          "Manhã: 5 min de respiração + check-in de 3 palavras (emoções predominantes).",
          "Meio do dia: ‘semáforo emocional’ (verde=calmo, amarelo=tenso, vermelho=sobrecarregado) + 1 hipótese de gatilho.",
          "Noite: diário de 5 linhas (situação → emoção → necessidade → como respondi → como gostaria de responder)."
        ],
        challenge: "Evitar responder “tudo bem” por 24h; usar um rótulo emocional honesto ao ser perguntado como está."
      },
      {
        title: "Semana 2 — Eficiência com Presença",
        theme: "equilibrar fazer com perceber",
        goal: "instalar pausas curtas para reduzir o piloto automático",
        practices: [
          "Manhã: intenção do dia: “Faço bem, sentindo melhor.”",
          "Durante o dia: técnica 50–10 (a cada 50 min, 2 min de pausa consciente: levantar, respirar, hidratar).",
          "Fim do expediente: revisar 1 decisão tomada no dia e registrar o fator emocional envolvido."
        ],
        challenge: "Em uma conversa tensa, aplicar a ‘regra das 3 respirações’ antes de dar qualquer resposta."
      },
      {
        title: "Semana 3 — Empatia Objetiva",
        theme: "trazer o humano para a comunicação",
        goal: "ouvir sentimentos por trás das palavras e validar antes de argumentar",
        practices: [
          "Manhã: frase-âncora: “Primeiro acolho, depois resolvo.”",
          "Durante o dia: em 2 interações, refletir o sentimento do outro em 1 frase (ex.: “Entendo que isso te frustrou.”).",
          "Noite: reescrever 1 e-mail ou mensagem do dia em versão 10% mais humana (menos técnica, mais presença)."
        ],
        challenge: "Converter uma crítica em apoio: substituir “isso está errado” por “vamos melhorar juntos? aqui vai uma proposta…”"
      },
      {
        title: "Semana 4 — Liderança Humanizada",
        theme: "decidir com razão e coração",
        goal: "incluir impactos humanos nas decisões e conversas",
        practices: [
          "Manhã: definir 1 intenção de liderança: “Hoje equilibro resultado e cuidado.”",
          "Durante o dia: ao decidir algo relevante, responder: quem é afetado? qual impacto emocional? qual comunicação clara e respeitosa farei?",
          "Noite: revisão do mês — 3 avanços (consciência, pausas, empatia), 3 ajustes e 1 compromisso para o próximo ciclo."
        ],
        challenge: "Dar 1 feedback difícil usando OSNP (Observação–Sentimento–Necessidade–Pedido) + um reconhecimento genuíno."
      }
    ],
    closing: [
      "Releia o diário das 4 semanas e marque onde você trouxe presença emocional para dentro da sua eficiência.",
      "Defina 2 hábitos para manter: (1) check-in de 3 palavras pela manhã; (2) regra das 3 respirações em conversas críticas.",
      "Escreva sua frase de ancoragem: “Entrego resultados com humanidade: pauso, percebo e comunico com respeito.”"
    ]
  },
  "0011": {
    title: "Plano de 30 Dias — O Coração Generoso",
    weeks: [
      {
        title: "Semana 1 — Autoescuta com Ternura",
        theme: "voltar a empatia para si mesmo",
        goal: "reconhecer e nomear as próprias emoções ao longo do dia",
        practices: [
          "Manhã: 5 min de respiração + pergunta-guia: “Como estou me sentindo agora? Onde sinto no corpo?”",
          "Meio do dia: check-in de 3 palavras (emoções) + 1 necessidade que emergiu.",
          "Noite: diário de 5 linhas (situação → emoção → necessidade → como respondi → como gostaria de responder)."
        ],
        challenge: "Responder com um rótulo emocional honesto quando perguntarem “tudo bem?” (ex.: “calmo, um pouco cansado”)."
      },
      {
        title: "Semana 2 — Limites que Cuidam",
        theme: "equilibrar ajudar o outro e preservar energia",
        goal: "estabelecer 1–2 limites claros no dia a dia",
        practices: [
          "Manhã: frase-âncora: “Dizer ‘não’ com amor também é cuidado.”",
          "Durante o dia: usar OSNP curto ao comunicar um limite (Observação–Sentimento–Necessidade–Pedido).",
          "Noite: revisar 1 situação em que colocou limite e anotar o efeito (na energia e no vínculo)."
        ],
        challenge: "Dizer 1 ‘não’ sereno (ou ‘agora não’) oferecendo alternativa realista quando possível."
      },
      {
        title: "Semana 3 — Pausa Antes de Acolher",
        theme: "reduzir reatividade e esgotamento emocional",
        goal: "instalar micro-pausas antes de agir/aceitar pedidos",
        practices: [
          "Manhã: 4 ciclos de respiração box (4-4-4-4) + intenção: “Acolho sem me abandonar.”",
          "Durante o dia: antes de aceitar um pedido, pausar 10–20 segundos e checar agenda/energia.",
          "Noite: registrar 2 episódios em que a pausa mudou sua resposta (ou o tom da ajuda)."
        ],
        challenge: "Passar 24h sem dizer “sim” imediatamente: responder após a pausa consciente."
      },
      {
        title: "Semana 4 — Amor Próprio em Ação",
        theme: "autocuidado consistente e comunicação afetiva",
        goal: "consolidar rituais que sustentem a empatia sem exaustão",
        practices: [
          "Manhã: escolher 1 ritual de cuidado (movimento, oração/meditação, leitura breve) e cumpri-lo por 7 dias.",
          "Durante o dia: oferecer 1 elogio específico + 1 pedido claro de apoio a alguém (praticar receber, não só dar).",
          "Noite: revisão do mês — 3 aprendizados, 3 limites que funcionaram, 1 hábito para manter."
        ],
        challenge: "Convidar alguém de confiança para um acordo de apoio mútuo (check-in semanal de 10–15 min)."
      }
    ],
    closing: [
      "Releia o diário das 4 semanas e sublinhe onde você cuidou de si sem deixar de cuidar dos outros.",
      "Escreva sua frase de ancoragem: “Cuido com amor e me incluo no cuidado.”",
      "Defina 2 hábitos para manter no próximo mês: (1) check-in de 3 palavras ao meio-dia; (2) pausa de 10–20s antes de aceitar pedidos."
    ]
  },
  "1000": {
    title: "Plano de 30 Dias — O Observador de Si Mesmo",
    weeks: [
      {
        title: "Semana 1 — Consciência em Ação",
        theme: "transformar autoconhecimento em escolhas concretas",
        goal: "instalar micro-pausas para converter “eu sei” em “eu escolho”",
        practices: [
          "Manhã: 3 min de respiração + intenção: “Eu escolho como agir com o que sinto.”",
          "Durante o dia: método PARE (Pare–Aspire–Reflita–Escolha) 3× em momentos de tensão.",
          "Noite: diário de 5 linhas (situação → emoção → opção escolhida → resultado → aprendizado)."
        ],
        challenge: "Passar 24h sem responder no impulso: pausar 60–90s antes de dar qualquer resposta difícil."
      },
      {
        title: "Semana 2 — Do Espelho ao Outro",
        theme: "deslocar parte da atenção interna para a escuta empática",
        goal: "perceber e validar sentimentos alheios sem analisar demais",
        practices: [
          "Manhã: frase-âncora: “Hoje escuto para compreender, não para explicar.”",
          "Durante o dia: 2 conversas com reflexão de sentimento em 1 frase (ex.: “Imagino que isso tenha sido frustrante pra você.”).",
          "Noite: registrar 1 momento em que a validação emocional mudou o clima da conversa."
        ],
        challenge: "Conduzir um check-in de 10–15 min com alguém perguntando apenas “Como foi pra você?” e validando sem aconselhar."
      },
      {
        title: "Semana 3 — Expressar com Simplicidade",
        theme: "ganhar fluidez social sem perder autenticidade",
        goal: "usar CNV para dizer o que sente e precisa com clareza",
        practices: [
          "Manhã: ensaiar OSNP (Observação–Sentimento–Necessidade–Pedido) com 2 exemplos reais.",
          "Durante o dia: aplicar OSNP em 1 conversa breve (ex.: prazos, acordos, rotina).",
          "Noite: revisar 2 mensagens do dia e reescrever 1 delas em versão 10% mais humana (menos técnica, mais presença)."
        ],
        challenge: "Dar 1 feedback construtivo usando OSNP e fechar com um pedido específico e viável."
      },
      {
        title: "Semana 4 — Integração e Ritmo",
        theme: "criar hábitos mínimos viáveis de regulação e conexão",
        goal: "manter constância leve: pausa, empatia e expressão clara",
        practices: [
          "Manhã: checklist de estado (sono, tensão, foco) + intenção do dia.",
          "Durante o dia: regra 50–5 (a cada 50 min, 5 min de pausa consciente ou caminhada curta).",
          "Noite: revisão do mês — 3 evidências de progresso, 3 pontos a ajustar e 1 compromisso para o próximo ciclo."
        ],
        challenge: "Conduzir uma conversa potencialmente tensa iniciando por validação emocional e terminando com um acordo claro."
      }
    ],
    closing: [
      "Releia o diário das 4 semanas e destaque onde você converteu consciência em ação, presença e vínculo.",
      "Escreva sua frase de ancoragem: “Eu me entendo, pauso e escolho — com empatia e clareza.”",
      "Defina 2 hábitos para manter no próximo mês: (1) PARE diário em um momento-chave; (2) 1 OSNP por semana em uma conversa relevante."
    ]
  },
  "0100": {
    title: "Plano de 30 Dias — O Controlador Silencioso",
    weeks: [
      {
        title: "Semana 1 — Nomear para Dominar (sem reprimir)",
        theme: "da contenção automática para a consciência emocional",
        goal: "reconhecer e nomear o que sente antes de controlar",
        practices: [
          "Manhã: 3 min de respiração + pergunta-guia: “O que estou sentindo agora? Onde sinto no corpo?”",
          "Meio do dia: ‘semáforo emocional’ (verde/amarelo/vermelho) + 1 palavra de emoção e 1 hipótese de gatilho.",
          "Noite: diário de 5 linhas (situação → emoção → o que costumo conter → resposta que experimentei)."
        ],
        challenge: "Por 24h, responder a “como você está?” com um rótulo emocional honesto (sem “tudo bem”)."
      },
      {
        title: "Semana 2 — Vulnerabilidade Segura",
        theme: "abrir pequenas janelas de expressão",
        goal: "compartilhar estados internos de forma simples e humana",
        practices: [
          "Manhã: frase-âncora: “Expressar com calma me fortalece.”",
          "Durante o dia: usar OSNP curto em 1 conversa (Observação–Sentimento–Necessidade–Pedido).",
          "Noite: reescrever 1 mensagem do dia em versão 10% mais humana (menos técnica, mais presença)."
        ],
        challenge: "Contar 1 pequena vulnerabilidade a alguém de confiança, sem justificar nem racionalizar."
      },
      {
        title: "Semana 3 — Empatia Intencional",
        theme: "ouvir com o coração, não só com a razão",
        goal: "validar a emoção do outro antes de oferecer solução",
        practices: [
          "Manhã: intenção 70/30 (ouvir 70%, falar 30%).",
          "Durante o dia: em 2 interações, refleter o sentimento do outro em 1 frase (ex.: “Imagino que isso tenha sido frustrante.”).",
          "Noite: registrar 1 conversa em que a validação mudou o clima (o que disse, efeito observado)."
        ],
        challenge: "Conduzir um check-in de 10–15 min apenas com perguntas abertas (“Como foi pra você?”), sem aconselhar."
      },
      {
        title: "Semana 4 — Soltar o Controle com Consciência",
        theme: "equilíbrio entre serenidade e espontaneidade",
        goal: "manter estabilidade sem rigidez",
        practices: [
          "Manhã: meditação/oração de 5 min: “Posso confiar no fluxo sem perder meu centro.”",
          "Durante o dia: delegar 1 tarefa ou aceitar 1 ideia alheia sem ajustar detalhes; observar o resultado.",
          "Noite: revisão do mês — 3 evidências de mais expressão/empatia, 3 ajustes e 1 compromisso para sustentar o novo ritmo."
        ],
        challenge: "Dar 1 feedback construtivo usando OSNP completo e finalizar com um pedido viável e colaborativo."
      }
    ],
    closing: [
      "Releia suas notas e marque onde você trocou repressão por consciência e conexão.",
      "Escreva sua frase de ancoragem: “Continuo sereno — agora com voz e vínculo.”",
      "Defina 2 hábitos para o próximo mês: (1) check-in emocional diário (manhã); (2) 1 OSNP por semana em conversas relevantes."
    ]
  },
  "0010": {
    title: "Plano de 30 Dias — O Coração Absorvente",
    weeks: [
      {
        title: "Semana 1 — Meu × Do Outro",
        theme: "autoconsciência para diferenciar emoções próprias das absorvidas",
        goal: "reconhecer com clareza o que é seu e o que veio do ambiente",
        practices: [
          "Manhã: 5 min de respiração + pergunta-guia: “O que sinto agora é meu ou do outro?” (nomeie em 1 palavra).",
          "Durante o dia: check-in ‘Meu×Outro’ em 3 momentos (manhã/tarde/noite) registrando 1 fato e a quem pertence a emoção.",
          "Noite: diário de 5 linhas (situação → emoção percebida → meu×outro → necessidade → microação)."
        ],
        challenge: "Responder por 24h a “como você está?” com um rótulo emocional honesto (sem “tudo bem”)."
      },
      {
        title: "Semana 2 — Limites que Protegem",
        theme: "empatia com fronteiras claras",
        goal: "estabelecer limites simples sem culpa e com carinho",
        practices: [
          "Manhã: frase-âncora: “Posso acolher sem carregar.”",
          "Durante o dia: comunicar 1 limite leve usando OSNP curto (Observação–Sentimento–Necessidade–Pedido).",
          "Noite: banho consciente/oração/meditação devolvendo simbolicamente ao mundo o que não lhe pertence."
        ],
        challenge: "Dizer 1 ‘não’ sereno (ou ‘agora não’) a um pedido que exceda sua energia, oferecendo alternativa realista quando possível."
      },
      {
        title: "Semana 3 — Regulação da Intensidade",
        theme: "autocontrole e aterramento somático",
        goal: "instalar micro-rituais para reduzir picos emocionais",
        practices: [
          "Manhã: 5 ciclos de respiração box (4-4-4-4) + escaneamento corporal de 2 min.",
          "Durante o dia: técnica 5-4-3-2-1 ao notar sobrecarga (5 coisas que vê, 4 que sente, 3 que ouve, 2 que cheira, 1 que saboreia).",
          "Noite: alongamento leve + registrar 2 gatilhos e o que ajudou a acalmar."
        ],
        challenge: "Regra dos 10 minutos: não enviar mensagens no pico; pausar 10 min e reler antes de responder."
      },
      {
        title: "Semana 4 — Expressar com Segurança",
        theme: "comunicação empática sem se sobrecarregar",
        goal: "falar de sentimentos e necessidades com leveza e clareza",
        practices: [
          "Manhã: ensaio de CNV (OSNP) com 2 exemplos reais do dia.",
          "Durante o dia: aplicar OSNP em 1 conversa relevante + praticar 2 pausas conscientes de 3–5 segundos ao falar.",
          "Noite: revisão do mês — 3 situações em que diferenciou meu×outro, 3 limites que funcionaram, 1 hábito para manter."
        ],
        challenge: "Ajustar um acordo de convivência em relação drenante (limite claro, redução de exposição ou pedido objetivo)."
      }
    ],
    closing: [
      "Releia seu diário e sublinhe onde você reconheceu ‘meu×outro’, regulou picos e comunicou com clareza.",
      "Escreva sua frase de ancoragem: “Acolho com presença e preservo minha energia.”",
      "Defina 2 hábitos para o próximo mês: (1) check-in Meu×Outro ao meio-dia; (2) 1 OSNP por semana para manter limites saudáveis."
    ]
  },
  "0001": {
    title: "Plano de 30 Dias — O Comunicador Exterior",
    weeks: [
      {
        title: "Semana 1 — Silêncio que Conecta por Dentro",
        theme: "sair do piloto social e ouvir a si mesmo",
        goal: "instalar micro-momentos de introspecção ao longo do dia",
        practices: [
          "Manhã: 5 min de respiração + check-in de 3 palavras (emoções predominantes).",
          "Durante o dia: 3 pausas de 60–90s sem tela (manhã/meio da tarde/noite) perguntando: “O que realmente estou sentindo agora?”",
          "Noite: diário de 5 linhas (evento → emoção → gatilho → como reagi → como eu gostaria de reagir)."
        ],
        challenge: "Passar 24h sem usar humor para cobrir incômodo: quando notar vontade de ‘fazer graça’, pausar e nomear a emoção para si."
      },
      {
        title: "Semana 2 — Pausa e Autocontrole na Fala",
        theme: "da extroversão automática para a resposta consciente",
        goal: "criar espaço entre sentir, pensar e falar",
        practices: [
          "Manhã: intenção do dia: “Pauso antes de responder.” + 4 ciclos de respiração box (4-4-4-4).",
          "Durante o dia: regra das 3 respirações antes de responder algo sensível; se for por escrito, esperar 10 minutos e reler.",
          "Noite: revisar 2 conversas/mensagens e reescrever 1 delas em versão 10% mais calma e clara."
        ],
        challenge: "Conduzir 1 conversa potencialmente tensa mantendo tom baixo e pausas conscientes do início ao fim."
      },
      {
        title: "Semana 3 — Escuta que Aprofunda Vínculos",
        theme: "da simpatia à empatia concreta",
        goal: "validar sentimentos do outro antes de opinar",
        practices: [
          "Manhã: frase-âncora: “Primeiro compreendo, depois contribuo.”",
          "Durante o dia: em 2 interações, refletir o sentimento do outro em 1 frase (ex.: “Entendo que isso te deixou inseguro.”) antes de dar ideias.",
          "Noite: anotar 1 situação em que a validação mudou o clima e o que aprendeu sobre a pessoa."
        ],
        challenge: "Fazer um check-in de 10–15 min com alguém usando 70% escuta / 30% fala, apenas com perguntas abertas e validação."
      },
      {
        title: "Semana 4 — Autenticidade sem Máscara",
        theme: "juntar carisma com verdade emocional",
        goal: "mostrar-se de forma real, com limites e pedidos claros",
        practices: [
          "Manhã: escolher 1 verdade pequena para compartilhar (ex.: “Hoje estou apreensivo com X”).",
          "Durante o dia: aplicar OSNP (Observação–Sentimento–Necessidade–Pedido) em 1 conversa relevante.",
          "Noite: revisão do mês — 3 avanços (autoescuta, pausa, empatia), 3 ajustes e 1 compromisso para o próximo ciclo."
        ],
        challenge: "Comunicar 1 limite leve (tempo/foco/energia) com serenidade, oferecendo alternativa realista quando possível."
      }
    ],
    closing: [
      "Releia o diário das 4 semanas e marque onde sua fala ficou mais consciente e suas relações mais profundas.",
      "Defina 2 hábitos para manter: (1) check-in de 3 palavras pela manhã; (2) regra das 3 respirações antes de respostas sensíveis.",
      "Escreva sua frase de ancoragem: “Minha comunicação é verdadeira: pauso, escuto e me expresso com autenticidade.”"
    ]
  },
  "0000": {
    title: "Plano de 30 Dias — O Despertar Emocional",
    weeks: [
      {
        title: "Semana 1 — Começar pelo Simples",
        theme: "alfabetização emocional básica",
        goal: "identificar emoções e criar micro-hábitos de pausa",
        practices: [
          "Manhã: 3 min de respiração + check-in de 3 palavras (emoções) e 1 sensação no corpo.",
          "Durante o dia: ‘semáforo emocional’ 3× (verde=calmo, amarelo=tenso, vermelho=sobrecarregado) + 1 hipótese de gatilho.",
          "Noite: diário de 5 linhas (evento → emoção → onde senti no corpo → o que fiz → o que faria com mais calma)."
        ],
        challenge: "Por 24h, evitar responder “tudo bem”; usar um rótulo emocional honesto quando perguntarem como você está."
      },
      {
        title: "Semana 2 — Pausar para Escolher",
        theme: "do impulso à resposta consciente",
        goal: "instalar uma técnica simples de regulação",
        practices: [
          "Manhã: intenção do dia: “Pauso antes de reagir.” + 4 ciclos de respiração box (4-4-4-4).",
          "Durante o dia: aplicar o método PARE (Pare–Aspire–Reflita–Escolha) em 3 situações de leve estresse.",
          "Noite: revisar 2 momentos do dia em que pausou e anotar o efeito na conversa/decisão."
        ],
        challenge: "Regra dos 90 segundos: diante de pico emocional, esperar 90s antes de enviar mensagens ou tomar decisões."
      },
      {
        title: "Semana 3 — Olhar para o Outro sem se Anular",
        theme: "primeiros passos de empatia prática",
        goal: "observar sentimentos alheios e validar antes de opinar",
        practices: [
          "Manhã: frase-âncora: “Primeiro compreendo, depois respondo.”",
          "Durante o dia: em 2 conversas, refletir o sentimento do outro em 1 frase (ex.: “Entendo que isso tenha sido difícil.”).",
          "Noite: anotar 1 situação em que a validação mudou o clima e 1 aprendizado sobre a pessoa."
        ],
        challenge: "Fazer um check-in de 10–15 min com alguém usando perguntas abertas (“Como foi pra você?”) e escuta sem conselhos."
      },
      {
        title: "Semana 4 — Falar com Clareza e Cuidado",
        theme: "comunicação mínima viável (CNV)",
        goal: "expressar sentimento e necessidade em frases curtas",
        practices: [
          "Manhã: ensaiar OSNP (Observação–Sentimento–Necessidade–Pedido) com 2 exemplos simples do dia.",
          "Durante o dia: aplicar OSNP em 1 conversa breve (prazos, rotina, acordos).",
          "Noite: revisão do mês — 3 evidências de progresso (consciência, pausa, empatia), 3 ajustes e 1 compromisso para o próximo ciclo."
        ],
        challenge: "Comunicar 1 limite leve (tempo/foco/energia) com serenidade e, quando possível, oferecer alternativa realista."
      }
    ],
    closing: [
      "Releia o diário das 4 semanas e destaque onde você saiu do automático: percebeu, pausou, validou e se expressou.",
      "Escreva sua frase de ancoragem: “Eu posso aprender a sentir, pausar e escolher — um passo por vez.”",
      "Defina 2 hábitos para manter no próximo mês: (1) check-in de 3 palavras pela manhã; (2) método PARE em 1 momento-chave do dia."
    ]
  }
 
};