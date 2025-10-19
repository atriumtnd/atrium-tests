// src/content-premium/levels.ts
export type LevelKey =
  | "NAO_DOMINA"
  | "DOMINIO_EMERGENTE"
  | "DOMINIO_PARCIAL_EQUILIBRADO"
  | "DOMINA_COM_SEGURANCA";

export type AttributeKey = "A1" | "A2" | "A3" | "A4";

export type LevelContent = {
  title: string;                 // ex.: "Autoconsciência Emocional — Domínio Parcial Equilibrado"
  interpretacao: string[];       // parágrafos
  recomendacoes: string[];       // bullets / checklist
  checklist: string[];
  mensagem_final: string[];
};

export type AttributeLevels = Record<LevelKey, LevelContent>;

export const LEVEL_MAP: Record<AttributeKey, AttributeLevels> = {
  A1: {
    NAO_DOMINA: {
      title: "Autoconsciência Emocional — Não domina",
      interpretacao: [
        "Neste momento, você ainda encontra dificuldade para reconhecer, compreender e nomear suas próprias emoções.",
        "Muitas vezes, pode sentir-se tomado por sensações de raiva, tristeza, ansiedade ou desânimo sem entender exatamente o que está acontecendo — como se as emoções simplesmente “aparecessem”, conduzindo suas reações sem que você percebesse. Isso pode gerar a sensação de estar vivendo no automático, reagindo a situações sem saber por quê, ou sendo surpreendido por explosões emocionais que parecem vir do nada.",
        "Mas é importante compreender: isso não significa incapacidade emocional — significa que o seu olhar interno ainda está em formação. Você está em um estágio inicial de autodescoberta, e o simples fato de estar aqui, buscando compreender suas emoções, já representa o primeiro passo da mudança.",
        "Todos nós passamos por esse ponto em algum momento da vida. A consciência emocional não nasce pronta — ela se desenvolve com atenção, paciência e prática. E quando começa a florescer, transforma completamente a forma como você vive, se relaciona e toma decisões.",
        "Portanto, este é um momento de construção. Você está aprendendo a “ouvir” as emoções — e, aos poucos, elas deixarão de ser forças misteriosas para se tornarem mensageiras de sabedoria interior."
      ],
      recomendacoes: [
        "Observe suas emoções básicas: durante o dia, identifique momentos em que se sente bem ou mal. Pergunte-se: “O que estou sentindo agora?” e escolha uma palavra simples — raiva, alegria, medo, tristeza ou calma. O objetivo é começar a dar nome ao que sente, mesmo que de forma genérica.",
        "Pratique a pausa: quando algo o irritar, frustrar ou emocionar, respire fundo antes de reagir. Essa pausa cria espaço para a consciência — e, com o tempo, você começará a perceber os gatilhos por trás das suas reações.",
        "Use o corpo como bússola: emoções se manifestam fisicamente (tensão no pescoço, aperto no peito, mãos suadas). Observe esses sinais — eles são o “alarme” que indica a presença de uma emoção que ainda não foi reconhecida.",
        "Evite a repressão: não tente esconder ou negar o que sente. Aceitar que uma emoção está presente é o primeiro passo para entendê-la e transformá-la.",
        "Busque apoio guiado: um terapeuta, mentor ou grupo de autoconhecimento pode ajudar a traduzir emoções confusas em palavras e significados. Às vezes, precisamos de um “espelho seguro” para enxergar o que se passa dentro de nós."
      ],
      checklist: [
        "Pratico a observação diária das minhas emoções, mesmo que sem compreendê-las totalmente.",
        "Tento nomear o que sinto com palavras simples.",
        "Faço pausas antes de reagir impulsivamente.",
        "Observo as sensações do corpo como sinais emocionais.",
        "Considero buscar apoio profissional ou grupos de autoconhecimento.",
        "Reconheço que este é o ponto de partida da minha jornada emocional — cada pausa e cada nome dado a uma emoção é um passo em direção ao autodomínio."
      ],
      mensagem_final: [
        "Você está no ponto de partida da jornada emocional — e isso é algo poderoso. Todo processo de mudança começa pelo reconhecimento daquilo que ainda não dominamos. A partir de agora, cada pausa, cada reflexão e cada tentativa de nomear o que sente será um passo em direção à liberdade interior e ao autodomínio."
      ],
    },
    DOMINIO_EMERGENTE: { 
      title: "Autoconsciência Emocional — Domínio Emergente",
      interpretacao: [
        "Você está em um processo de despertar da consciência emocional. Consegue perceber algumas emoções quando elas se tornam mais intensas — raiva, tristeza, ansiedade ou entusiasmo — mas, em muitos casos, essas sensações ainda surgem de forma confusa ou difícil de nomear.",
        "É como se você sentisse “muito”, mas não soubesse exatamente o que está sentindo, nem o porquê. Isso é mais comum do que parece.  A maioria das pessoas cresce aprendendo a esconder ou racionalizar emoções, em vez de compreendê-las.",
        "Por isso, o simples fato de você estar observando seus sentimentos e buscando compreendê-los já é um sinal claro de crescimento emocional.",
        "Neste estágio, você tem momentos de clareza intercalados com momentos de reatividade. Às vezes, entende o que sente depois que o episódio passou — e pode se arrepender de ter reagido impulsivamente.  Mas é importante saber: esse arrependimento já é um indício de consciência. Ele mostra que você está se tornando mais sensível às suas próprias respostas emocionais — e esse é o primeiro passo para transformar reação em escolha.",
        "Com prática e autocompaixão, essa consciência se expandirá naturalmente. O segredo é observar sem se culpar e entender que cada emoção, por mais desconfortável que seja, traz uma mensagem sobre suas necessidades e limites."
      ],
      recomendacoes: [
        "Pratique o “pause e nomeie”: Quando sentir uma emoção intensa, pare por alguns segundos e pergunte a si mesmo: “O que estou sentindo exatamente agora?” “O que essa emoção quer me mostrar?”",
        "Diário emocional simples: Ao final do dia, anote três situações marcantes e o que você acredita ter sentido em cada uma.",
        "Observe seu corpo: Note onde e como o corpo reage — ele é um mensageiro silencioso das emoções.",
        "Evite a autocrítica: Em vez de se julgar por ter reagido de forma impulsiva, reconheça o progresso de estar percebendo o que ocorreu.",
        "Busque apoio reflexivo: Conversar com pessoas que sabem ouvir, participar de grupos de autoconhecimento ou fazer terapia pode acelerar seu crescimento emocional."
      ],
      checklist: [
        "Faço pausas para identificar o que sinto antes de agir.",
        "Registro emoções e situações em um diário simples.",
        "Observo como meu corpo reage diante de diferentes emoções.",
        "Substituo a autocrítica por curiosidade e compaixão.",
        "Converso sobre meus sentimentos com alguém de confiança."
      ],
      mensagem_final: [
        "Você está em um estágio de transição — da reação automática para a consciência intencional. Não se cobre por não dominar tudo agora: celebre cada momento em que você percebe o que sente. Essa percepção é a semente da verdadeira inteligência emocional."
      ],
     },
    DOMINIO_PARCIAL_EQUILIBRADO: {
      title: "Autoconsciência Emocional — Domínio Parcial Equilibrado",
      interpretacao: [
        "Você demonstra um bom nível de consciência sobre as próprias emoções, conseguindo identificar e compreender boa parte do que sente, principalmente em situações de menor intensidade. Na maioria das vezes, reconhece seus estados emocionais, percebe quando está irritado, triste ou motivado, e entende o impacto disso sobre o seu comportamento e decisões.",
        "Porém, ainda há momentos em que as emoções surgem de forma súbita ou mais intensa, e você pode ter dificuldade de perceber o que está por trás delas — especialmente quando está sob estresse, cansaço ou pressão. Nessas situações, a clareza emocional se reduz, e você pode agir de modo reativo antes de entender o que realmente estava sentindo.",
        "Esse nível de domínio indica que você já possui uma base sólida de autoconhecimento, mas pode aprofundar a capacidade de reconhecer nuances emocionais, gatilhos e padrões automáticos que ainda passam despercebidos. Com pequenas práticas diárias, é possível transformar esse equilíbrio em consciência emocional plena, alcançando mais estabilidade, autenticidade e serenidade interior."
      ],
      recomendacoes: [
        "Expanda seu vocabulário emocional: Em vez de dizer apenas “estou mal” ou “estou bem”, procure identificar emoções específicas: entediado, frustrado, inquieto, entusiasmado, inseguro.",
        "Reflita antes de reagir: Quando sentir-se irritado ou impaciente, pergunte-se: “O que realmente me incomodou aqui?” “O que essa emoção está tentando me mostrar sobre mim mesmo?”",
        "Use o corpo como termômetro emocional: Observe tensões, respiração e ritmo cardíaco. Eles são pistas de emoções que ainda não chegaram à consciência.",
        "Busque momentos de pausa e introspecção: Crie o hábito de silenciar a mente por alguns minutos ao dia — meditando, orando ou apenas respirando com presença.",
        "Compartilhe suas percepções: Falar sobre emoções com pessoas de confiança fortalece a autoconsciência e ensina a se expressar emocionalmente com mais clareza."
      ],
      checklist: [
        "Identifico conscientemente minhas emoções em diferentes situações do dia.",
        "Pratico pausas curtas para observar o que sinto antes de reagir.",
        "Nomeio emoções com mais precisão (ex.: “insegurança”, “empolgação”, “culpa”).",
        "Uso sinais do corpo para reconhecer estados emocionais.",
        "Comprometo-me com práticas de introspecção e autorreflexão."
      ],
      mensagem_final: [
        "Você já desenvolveu uma base sólida de autoconsciência emocional. O próximo passo é refinar sua percepção e torná-la mais constante, mesmo diante das emoções intensas. Quanto mais você se observar com calma e curiosidade, mais livre se tornará para agir com sabedoria e autenticidade."
      ],
    },
    DOMINA_COM_SEGURANCA: { 
      title: "Autoconsciência Emocional — Domina com segurança",
      interpretacao: [
        "Você demonstra um alto nível de autoconsciência emocional, o que significa que compreende com clareza o que sente, por que sente e como suas emoções influenciam suas atitudes. Essa consciência profunda lhe permite navegar pelas experiências da vida com lucidez e maturidade, evitando reações impulsivas e cultivando respostas mais alinhadas com seus valores e objetivos.",
        "Sua mente e seu coração dialogam em harmonia: você sente intensamente, mas também interpreta seus sentimentos com objetividade e compaixão. Consegue perceber nuances sutis nas suas emoções — como a diferença entre irritação e frustração, ou entre ansiedade e entusiasmo — e isso lhe dá uma visão mais rica e precisa de si mesmo.",
        "Essa habilidade também o torna mais empático, pois quanto mais você entende as próprias emoções, mais compreende as emoções dos outros. Você desenvolveu uma forma de inteligência que vai além da lógica: a sabedoria de se conhecer, se acolher e se transformar."
      ],
      recomendacoes: [
        "Mesmo dominando com segurança essa competência, é importante manter e aprofundar o autoconhecimento. A autoconsciência é como um músculo — precisa de exercício constante para continuar forte.",
        "Reflexão intencional: Reserve alguns minutos diários para observar seus sentimentos e pensamentos sem julgá-los. Pergunte-se: “O que essa emoção está tentando me mostrar?” “Existe algo em mim que ainda preciso compreender melhor?”",
        "Autenticidade nas relações: Continue se expressando de forma honesta, mas também sensível. Use sua clareza emocional para fortalecer vínculos e inspirar confiança nas suas interações.",
        "Autoanálise compassiva: Ao identificar um comportamento que deseja mudar, evite a autocrítica dura. Substitua “O que há de errado comigo?” por “O que essa emoção me ensina sobre minhas necessidades?”.",
        "Aprendizado contínuo: Amplie seu repertório emocional por meio de leitura, terapia ou mentorias. Mesmo quem domina, pode evoluir — e você tem base sólida para alcançar níveis ainda mais refinados de consciência."
      ],
      checklist: [
        "Mantenho um diário emocional semanal para registrar insights sobre minhas emoções.",
        "Pratico autoescuta consciente antes de tomar decisões importantes.",
        "Busco feedbacks sinceros sobre meu comportamento emocional em grupo.",
        "Transformo autocrítica em autocompaixão e aprendizado.",
        "Leio ou ouço conteúdos que expandem minha literacia emocional (psicologia, espiritualidade, filosofia prática)."
      ],
      mensagem_final: [
        "Você alcançou um estágio elevado de autoconhecimento. Seu desafio agora não é mais “entender-se”, mas usar essa clareza como ferramenta de crescimento contínuo, ajudando outros a despertarem para o mesmo caminho de consciência e equilíbrio."
      ],
     },
  },
  A2: { 
    NAO_DOMINA: {
      title: "Autocontrole Emocional — Não domina",
      interpretacao: [
        "Atualmente, você demonstra dificuldade em gerenciar emoções intensas e, por vezes, acaba reagindo de maneira impulsiva diante de situações de frustração, estresse ou conflito. É comum sentir que as emoções tomam o controle antes mesmo de você perceber o que está acontecendo, gerando arrependimento ou cansaço emocional depois.",
        "Nessas situações, a raiva pode se manifestar de forma explosiva, a ansiedade pode paralisar decisões, e a tristeza pode se transformar em desmotivação. Mas é importante compreender: isso não é uma falha pessoal. É apenas um sinal de que seu sistema emocional está pedindo mais consciência, cuidado e espaço para se reorganizar.",
        "Em geral, pessoas que têm dificuldade de autocontrole sentem muito — e sentir profundamente é uma força, não uma fraqueza. A questão está em transformar essa intensidade em clareza e direção, em vez de deixar que ela defina suas ações.",
        "Você está no início de um caminho de aprendizado, e essa é uma excelente notícia: reconhecer que há dificuldade já é o primeiro passo da mudança. O equilíbrio emocional é construído aos poucos, com práticas simples, consistentes e com um olhar compassivo para si mesmo."
      ],
      recomendacoes: [
        "Aprenda a pausar antes de reagir: Quando perceber que está irritado, ansioso ou magoado, respire fundo e afaste-se da situação por alguns minutos. Essa pausa cria espaço para que a razão volte a participar da decisão.",
        "Reconheça o que sente, sem julgamento: Em vez de tentar “não sentir”, diga a si mesmo: “Estou com raiva agora.” “Sinto ansiedade neste momento.” Nomear a emoção ajuda o cérebro a reduzi-la — é o primeiro passo para o controle.",
        "Evite ambientes e conversas gatilho quando estiver vulnerável: Se souber que está cansado, triste ou irritado, dê-se permissão para se recolher antes de enfrentar situações difíceis. O autocontrole começa com o respeito pelos próprios limites.",
        "Cuide do corpo para acalmar a mente: Emoções intensas são alimentadas por tensão física. Pratique respiração profunda, alongamentos, caminhadas leves ou atividades que descarreguem energia de forma saudável.",
        "Busque apoio guiado: Um terapeuta, coach emocional ou grupo de apoio pode te ajudar a identificar padrões inconscientes e desenvolver ferramentas práticas de regulação emocional. Às vezes, apenas conversar com alguém treinado já traz alívio e clareza."
      ],
      checklist: [
        "Pratico pausas curtas antes de reagir impulsivamente.",
        "Reconheço e nomeio minhas emoções em vez de reprimi-las.",
        "Evito situações gatilho quando me sinto vulnerável.",
        "Uso técnicas de respiração e relaxamento corporal.",
        "Busco ajuda profissional ou apoio emocional quando necessário."
      ],
      mensagem_final: [
        "Você está em um ponto essencial da jornada emocional: o despertar. Dominar as emoções não é deixar de sentir, mas aprender a responder com sabedoria. Cada vez que você reconhece uma emoção antes de agir, está um passo mais perto do equilíbrio. A calma que você busca não está fora de você — ela começa no instante em que você escolhe respirar e esperar."
      ],
    },
    DOMINIO_EMERGENTE: { 
      title: "Autocontrole Emocional — Domínio Emergente",
      interpretacao: [
        "Você está em um estágio intermediário de desenvolvimento do autocontrole emocional. Consegue manter a calma em diversas situações do dia a dia, mas ainda enfrenta dificuldades para gerenciar emoções intensas, como raiva, frustração, medo ou ansiedade, especialmente quando se sente pressionado, contrariado ou exausto.",
        "Nesses momentos, as emoções podem tomar a frente das suas reações, levando a respostas impulsivas, palavras ditas no calor do momento ou decisões precipitadas. Depois, quando a emoção diminui, você tende a perceber o que aconteceu e, muitas vezes, sente arrependimento. Mas esse arrependimento já é um sinal de progresso — mostra que você está se tornando consciente do impacto das suas reações e deseja agir de forma mais equilibrada.",
        "Esse nível indica que o autocontrole já começou a se consolidar, mas ainda não se tornou um hábito automático. É uma fase de aprendizado, em que o desafio é transformar o reconhecimento posterior (“Percebi que exagerei”) em consciência prévia (“Percebo que estou prestes a exagerar”). Com prática, isso se tornará natural."
      ],
      recomendacoes: [
        "Identifique seus gatilhos emocionais: Observe as situações, pessoas ou temas que mais testam sua paciência. Anote-os e procure entender por que eles te afetam tanto — os gatilhos revelam feridas ou valores importantes que precisam ser olhados com cuidado.",
        "Aplique o método “PARE”: Quando sentir que vai reagir impulsivamente: Pare, Aspire fundo (respire), Refleta sobre o que está sentindo, Escolha como quer responder. Esse pequeno intervalo pode mudar completamente o rumo de uma situação.",
        "Crie válvulas de escape saudáveis: Atividades físicas, meditação, arte e escrita ajudam a canalizar emoções reprimidas e evitar acúmulo de tensão.",
        "Cuide do seu descanso e rotina: Quando o corpo está cansado, o controle emocional enfraquece. Estabeleça pausas, horários de sono e momentos de lazer — isso é autocuidado, e o autocuidado é a base do autocontrole.",
        "Celebre os pequenos progressos: Cada vez que você se percebe reagindo com mais calma, reconheça isso. Pequenas vitórias diárias constroem grandes transformações emocionais."
      ],
      checklist: [
        "Reconheço as situações que mais testam meu equilíbrio.",
        "Pratico o método “PARE” quando sinto emoções fortes.",
        "Canalizo emoções por meio de atividades saudáveis.",
        "Cuido do descanso e da rotina para evitar reações impulsivas.",
        "Celebro pequenas vitórias de autocontrole no dia a dia."
      ],
      mensagem_final: [
        "Você está no caminho certo. O domínio emocional é uma habilidade que nasce da consciência e cresce com a prática. A cada vez que você pausa antes de reagir, conquista um novo grau de liberdade. O autocontrole não é sobre reprimir emoções, mas sobre transformar energia emocional em sabedoria prática."
      ],
     },
    DOMINIO_PARCIAL_EQUILIBRADO: {
      title: "Autocontrole Emocional — Domínio Parcial Equilibrado",
      interpretacao: [
        "Você demonstra uma boa capacidade de manter o equilíbrio emocional na maior parte das situações, especialmente quando tem tempo para refletir antes de reagir. Consegue perceber quando está prestes a perder a calma e, na maioria das vezes, opta por respostas mais conscientes e ponderadas. Essa habilidade mostra que você já desenvolveu uma base sólida de regulação emocional.",
        "No entanto, ainda existem momentos — principalmente sob pressão, estresse acumulado ou conflitos inesperados — em que as emoções podem assumir o controle por alguns instantes. Nessas horas, você pode reagir de forma impulsiva, dizer algo de que se arrepende ou sentir que perdeu o centro. Mas o fato de perceber isso logo depois já é um sinal de maturidade emocional em evolução.",
        "Esse nível indica que você entende a importância do autocontrole e já pratica diversas estratégias para mantê-lo, mesmo que às vezes ele oscile. Com mais constância e atenção, você pode transformar essa estabilidade parcial em uma serenidade natural e duradoura — aquela que não depende do ambiente, mas nasce de dentro."
      ],
      recomendacoes: [
        "Treine a pausa consciente: Quando perceber o início de uma emoção intensa, respire fundo e conte até 10 antes de responder. Essa simples pausa reconecta você ao presente e impede reações automáticas.",
        "Observe seus gatilhos emocionais: Reflita sobre situações que mais testam seu equilíbrio — prazos, críticas, imprevistos. Identificar padrões é o primeiro passo para mudar reações recorrentes.",
        "Reinterprete a situação: Pratique a técnica da reavaliação cognitiva. Pergunte-se “Existe outra forma de ver o que aconteceu?” Muitas vezes, a emoção se transforma quando mudamos a perspectiva.",
        "Evite acumular tensão: O autocontrole é mais difícil quando o corpo e a mente estão exaustos. Cuide do sono, da alimentação e da pausa mental — equilíbrio físico gera equilíbrio emocional.",
        "Perdoe-se quando perder o controle: Todos os seres humanos oscilam emocionalmente. O importante é reconhecer, compreender e reparar com empatia — consigo e com os outros."
      ],
      checklist: [
        "Pratico a pausa antes de reagir a emoções fortes.",
        "Identifico situações e gatilhos que abalam meu equilíbrio.",
        "Reinterpreto eventos para reduzir reatividade.",
        "Cuido do meu corpo e descanso para manter a mente serena.",
        "Transformo falhas de controle em aprendizado e crescimento."
      ],
      mensagem_final: [
        "Você já tem uma base sólida de domínio emocional. O desafio agora é tornar o equilíbrio uma segunda natureza — algo que permanece mesmo quando o mundo à sua volta perde a calma. A serenidade não é ausência de emoção, mas a confiança de que você pode senti-la sem se perder nela."
      ],
    },
    DOMINA_COM_SEGURANCA: { 
      title: "Autocontrole Emocional — Domina com segurança",
      interpretacao: [
        "Você demonstra um elevado domínio emocional, sendo capaz de reconhecer seus impulsos e administrar suas reações com serenidade, sabedoria e equilíbrio. Mesmo diante de situações estressantes, você tende a manter a calma, pensar com clareza e escolher respostas conscientes em vez de reações automáticas.",
        "Esse nível de maturidade emocional indica que você integrou razão e emoção de forma harmoniosa. Você não nega o que sente — reconhece, processa e responde de maneira coerente com seus valores e objetivos. Sua presença transmite confiança, porque as pessoas ao seu redor percebem sua estabilidade emocional e sua capacidade de agir com propósito mesmo sob pressão.",
        "Você desenvolveu a habilidade de usar as emoções como aliadas, e não como inimigas. Em vez de se deixar levar por explosões emocionais ou bloqueios, você canaliza a energia emocional para a ação consciente — o que torna suas atitudes mais eficazes e inspiradoras.",
        "Em termos práticos, o seu autocontrole não é rigidez, mas liberdade emocional: o poder de sentir tudo, sem ser dominado por nada."
      ],
      recomendacoes: [
        "Mesmo dominando com segurança essa competência, o autocontrole é uma habilidade viva, que precisa ser cultivada continuamente para permanecer saudável e equilibrada.",
        "Mantenha a escuta interna ativa: Continue observando suas emoções à medida que surgem. O domínio emocional não está em conter, mas em compreender e direcionar. Observe se há emoções que você costuma evitar e procure escutá-las com atenção.",
        "Evite o excesso de controle: Às vezes, quem domina muito bem tende a reprimir emoções sutis. Permita-se sentir vulnerabilidade, alegria e tristeza com naturalidade — o controle saudável é flexível, não rígido.",
        "Pratique a presença em situações desafiadoras: Ao notar tensão, respire e se reconecte ao corpo. Essa prática mantém sua mente centrada e impede que o estresse gere desgaste físico.",
        "Use seu equilíbrio para inspirar: Você pode ser um modelo de serenidade para os outros. Compartilhe suas práticas e aprendizados — ensinar é uma das formas mais eficazes de consolidar o que já domina.",
        "Renove sua energia emocional: Busque atividades que nutram seu bem-estar: descanso, espiritualidade, natureza, arte. O autocontrole floresce em um terreno de autocuidado."
      ],
      checklist: [
        "Pratico respiração ou meditação regular para manter a mente centrada.",
        "Reflito antes de agir, mesmo em situações emocionalmente intensas.",
        "Transformo emoções fortes em ações conscientes e construtivas.",
        "Permito-me sentir vulnerabilidade sem julgamentos.",
        "Inspiro equilíbrio nas pessoas ao meu redor por meio do meu exemplo."
      ],
      mensagem_final: [
        "Você alcançou um nível raro de maturidade emocional. Seu desafio agora é manter a fluidez emocional, evitando a rigidez, e continuar nutrindo a calma interior que te torna uma presença segura e inspiradora. A verdadeira maestria emocional é silenciosa — manifesta-se em serenidade, firmeza e empatia."
      ],
     },
   },
  A3: { 
    NAO_DOMINA: {
      title: "Empatia — Não domina",
      interpretacao: [
        "Neste momento, você demonstra dificuldade em perceber e compreender o que os outros sentem, especialmente quando as emoções não são expressas de forma direta. Pode ser que você tenha boa intenção e se importe com as pessoas, mas ainda encontre obstáculos para interpretar sinais sutis — como o tom de voz, as pausas, o olhar ou a linguagem corporal. Às vezes, pode achar que os outros são “difíceis de entender” ou reagir de modo impaciente diante de emoções que não consegue decifrar.",
        "Isso é mais comum do que parece. Muitos de nós fomos educados para valorizar a razão acima dos sentimentos, e acabamos desconectando a mente do coração. Mas a empatia não é uma habilidade fixa — é uma competência emocional que pode ser aprendida e fortalecida com prática, curiosidade e escuta.",
        "Neste estágio, o desafio é sair do próprio ponto de vista e abrir espaço para a experiência do outro. Quando você faz isso, começa a perceber que cada pessoa carrega uma história, uma dor e uma forma única de enxergar o mundo. Essa mudança de perspectiva é o início do despertar da empatia."
      ],
      recomendacoes: [
        "Pratique a curiosidade compassiva: Em vez de supor o que o outro sente, pergunte com interesse genuíno: “Como você está se sentindo com isso?” Ouça sem interromper, sem comparar e sem dar conselhos imediatos.",
        "Observe sem julgar: Quando alguém expressar emoções intensas, resista à vontade de “corrigir” ou “racionalizar”. Lembre-se: o que o outro sente faz sentido dentro da realidade dele, mesmo que você não a compreenda totalmente.",
        "Amplie o olhar humano: Leia livros, veja filmes ou ouça relatos de pessoas com vivências diferentes da sua. Isso treina o cérebro e o coração a compreender realidades diversas.",
        "Desenvolva presença emocional: Quando estiver com alguém, desligue distrações e esteja realmente ali. A empatia nasce do contato pleno — corpo, mente e alma no mesmo espaço de atenção.",
        "Comece pelos pequenos gestos: Um olhar atento, uma escuta silenciosa, um “estou aqui se precisar” — pequenos atos de presença abrem o caminho para conexões mais profundas."
      ],
      checklist: [
        "Pratico escuta atenta sem julgar ou interromper.",
        "Faço perguntas para entender melhor o que o outro sente.",
        "Reconheço que cada pessoa vive emoções de forma diferente.",
        "Reduzo distrações e estou mais presente nas conversas.",
        "Procuro entender realidades diferentes da minha."
      ],
      mensagem_final: [
        "Você está no início da jornada da empatia — e isso é algo grandioso. Reconhecer que é possível ouvir mais, compreender melhor e sentir junto é o primeiro passo para construir conexões humanas mais verdadeiras. Com prática e presença, você descobrirá que a empatia não é uma técnica, mas uma forma de enxergar o mundo: com os olhos do coração abertos."
      ],
    },
    DOMINIO_EMERGENTE: { 
      title: "Empatia — Domínio Emergente",
      interpretacao: [
        "Você está em um estágio de desenvolvimento crescente da empatia, demonstrando sensibilidade e desejo genuíno de compreender os outros, mas ainda encontra dificuldades para se conectar emocionalmente de forma profunda e constante. Em algumas situações, percebe o que o outro sente e reage com cuidado; em outras, a sua atenção pode ficar mais voltada para as próprias preocupações, o que torna a escuta e a percepção emocional menos precisas.",
        "Às vezes, você entende o que alguém está passando, mas não sabe muito bem o que dizer — ou evita se envolver para não absorver emoções difíceis. Isso é natural. A empatia, nessa fase, ainda se equilibra entre a vontade de acolher e o receio de se sobrecarregar. É como aprender uma nova língua emocional: você reconhece algumas palavras, mas ainda não compreende todas as nuances.",
        "Esse nível mostra que você já tem o potencial empático desperto, mas precisa desenvolver três habilidades-chave: a escuta ativa, que ouve sem pressa de responder; a validação emocional, que acolhe sem julgar; e a autopercepção, que protege você do esgotamento ao se conectar com os outros. Com prática e presença, sua empatia se tornará cada vez mais fluida, natural e transformadora — tanto para você quanto para quem está ao seu redor."
      ],
      recomendacoes: [
        "Treine a escuta com intenção: Quando alguém compartilhar algo, resista à vontade de aconselhar imediatamente. Apenas ouça, olhe nos olhos e demonstre presença. Às vezes, ouvir com atenção vale mais do que encontrar uma solução.",
        "Valide emoções sem tentar corrigi-las: Em vez de dizer “Não fique assim”, prefira “Entendo que isso deve ter sido difícil para você.” Validar é reconhecer a emoção do outro, não tentar eliminá-la.",
        "Expanda seu repertório emocional: Assista filmes, leia histórias e converse com pessoas de diferentes realidades. A empatia cresce quando você conhece perspectivas diversas da vida humana.",
        "Observe como reage à dor alheia: Se sentir vontade de se afastar ou se envolver demais, apenas note. O primeiro passo para equilibrar a empatia é perceber seus próprios limites.",
        "Exercite a presença compassiva: Em cada conversa, tente estar 100% presente — corpo, mente e coração no mesmo lugar. A empatia verdadeira nasce dessa presença silenciosa e atenta."
      ],
      checklist: [
        "Escuto as pessoas sem interromper ou antecipar respostas.",
        "Valido as emoções dos outros com frases de reconhecimento e acolhimento.",
        "Busco compreender perspectivas diferentes da minha.",
        "Reconheço meus limites emocionais e me respeito.",
        "Pratico a presença total durante conversas significativas."
      ],
      mensagem_final: [
        "Você está despertando uma empatia genuína e consciente. O caminho agora é transformar o entendimento em presença — aprender a ouvir, acolher e sentir sem se perder. Cada gesto de escuta sincera é um passo em direção à sabedoria emocional. A empatia não é apenas sentir o outro — é honrar o que ele sente, permanecendo inteiro em si."
      ],
     },
    DOMINIO_PARCIAL_EQUILIBRADO: {
      title: "Empatia — Domínio Parcial Equilibrado",
      interpretacao: [
        "Você apresenta uma boa capacidade de compreender e se conectar emocionalmente com os outros, mostrando sensibilidade e consideração nas relações. Em muitas situações, consegue perceber o que as pessoas sentem e responde com respeito, gentileza e solidariedade. Sua empatia é consistente e natural, principalmente quando está emocionalmente estável e em ambientes familiares.",
        "Contudo, ainda há momentos em que essa empatia oscila conforme o contexto ou o seu próprio estado emocional. Quando está cansado, estressado ou emocionalmente sobrecarregado, pode se fechar um pouco e se tornar mais centrado nas próprias percepções, dificultando a escuta profunda e a conexão genuína com o outro. Em outras vezes, pode sentir tanto o sofrimento alheio que absorve a dor do outro, o que leva à fadiga emocional.",
        "Esse nível mostra que você já entende o valor da empatia e a pratica com intenção consciente, mas ainda precisa consolidar o equilíbrio entre sensibilidade e autolimite. A meta agora é fortalecer o autodomínio emocional enquanto se abre à escuta compassiva — mantendo o coração aberto, sem deixar que ele se esgote."
      ],
      recomendacoes: [
        "Pratique a empatia com consciência dos seus limites: Antes de mergulhar nas emoções de outra pessoa, pergunte-se: “Estou em condições de ouvir e acolher agora?” Empatia saudável começa com honestidade emocional.",
        "Diferencie empatia de identificação: Compreender o que o outro sente não significa sentir exatamente o mesmo. Essa distinção protege você do esgotamento emocional.",
        "Desenvolva a escuta atenta, não reativa: Em conversas desafiadoras, foque em ouvir antes de responder. Às vezes, o que o outro precisa não é de uma solução, mas de presença.",
        "Recupere sua energia emocional: Após oferecer apoio a alguém, reserve um momento de silêncio, oração ou caminhada. Isso ajuda a “fechar o campo” e restaurar seu equilíbrio interior.",
        "Aprofunde o autoconhecimento: Quanto mais você compreende suas próprias emoções, mais livre se torna para compreender as dos outros sem se confundir com elas."
      ],
      checklist: [
        "Escuto com atenção e evito interromper ou dar conselhos prematuros.",
        "Pratico empatia sem absorver o sofrimento do outro.",
        "Cuido da minha energia emocional após apoiar alguém.",
        "Diferencio empatia de identificação emocional.",
        "Reflito sobre meus próprios sentimentos para manter equilíbrio nas relações."
      ],
      mensagem_final: [
        "Você já possui uma empatia sólida e natural. O próximo passo é fortalecer o equilíbrio entre sensibilidade e autolimite, aprendendo a cuidar de si enquanto cuida dos outros. A verdadeira empatia não é se perder no outro — é encontrar o outro a partir da própria paz interior."
      ],
    },
    DOMINA_COM_SEGURANCA: { 
      title: "Empatia — Domina com segurança",
      interpretacao: [
        "Você demonstra um alto nível de empatia, sendo capaz de compreender com sensibilidade e profundidade as emoções, perspectivas e necessidades das pessoas ao seu redor. Sua escuta é genuína, sua presença é acolhedora, e sua comunicação tende a inspirar confiança e segurança nos outros.",
        "Você consegue ler nuances emocionais sutis — um olhar, um tom de voz, um silêncio — e captar o que o outro sente, mesmo quando não é dito em palavras. Mais do que entender intelectualmente, você sente junto, sem perder sua identidade. Esse equilíbrio entre sensibilidade e limites saudáveis é o que caracteriza o verdadeiro domínio empático.",
        "Sua empatia vai além da compaixão: ela se manifesta como ação consciente e solidária. Você se coloca no lugar do outro não apenas para sentir, mas para contribuir, orientar, apoiar. Essa maturidade emocional faz de você uma presença transformadora nos ambientes em que atua — alguém que acalma, inspira e conecta.",
        "Mas lembre-se: a empatia, como toda virtude emocional, precisa de autocuidado. Quando não há equilíbrio, o excesso de empatia pode levar à sobrecarga emocional. Por isso, manter limites e cuidar de si é parte essencial dessa maestria."
      ],
      recomendacoes: [
        "Cuide dos seus limites emocionais: Sua empatia é um dom, mas lembre-se de que não é sua responsabilidade carregar o peso emocional de todos. Saiba distinguir entre compreender o outro e absorver o sofrimento dele.",
        "Pratique a empatia recíproca: Permita que os outros também cuidem de você. Receber empatia é tão importante quanto oferecê-la — e fortalece vínculos genuínos.",
        "Use sua empatia como instrumento de liderança: Seu olhar sensível e equilibrado pode ajudar a mediar conflitos, motivar equipes e criar ambientes colaborativos. Liderar com empatia é liderar com sabedoria.",
        "Aprofunde a escuta ativa: Continue ouvindo não apenas o que é dito, mas o que é sentido. Pratique o silêncio empático — aquele que acolhe sem precisar responder imediatamente.",
        "Proteja seu tempo e energia: Reserve momentos para o descanso emocional. O equilíbrio entre empatia e autocuidado mantém sua sensibilidade saudável e sustentável."
      ],
      checklist: [
        "Ofereço presença genuína e escuta ativa nas conversas.",
        "Diferencio sentir com o outro de sentir pelo outro.",
        "Cuido da minha energia emocional e estabeleço limites saudáveis.",
        "Uso minha empatia para resolver conflitos e inspirar cooperação.",
        "Pratico momentos de silêncio e autorreflexão para me recarregar."
      ],
      mensagem_final: [
        "Você possui uma empatia madura e consciente — uma força rara e transformadora. Seu desafio agora é continuar nutrindo sua sensibilidade sem perder o equilíbrio, lembrando que o cuidado com o outro começa no cuidado consigo mesmo. Sua presença é um refúgio para os que o cercam — mantenha-a luminosa, mas também protegida."
      ],
     },
   },
  A4: { 
    NAO_DOMINA: {
      title: "Habilidades Sociais — Não domina",
      interpretacao: [
        "Neste momento, você demonstra dificuldade em se expressar com segurança e em construir interações sociais positivas e equilibradas. Pode sentir-se desconfortável em situações que exigem comunicação aberta, trabalho em equipe, resolução de conflitos ou exposição de sentimentos. Talvez evite conversas difíceis, se retraia diante de críticas, ou, em algumas ocasiões, reaja de forma defensiva ou impaciente quando se sente incompreendido.",
        "Esses desafios não significam incapacidade — significam apenas que você ainda não desenvolveu ferramentas emocionais e comunicativas suficientes para se relacionar com tranquilidade e confiança. Muitas vezes, a insegurança ou experiências negativas anteriores podem fazer com que você associe interações sociais a desconforto, julgamento ou rejeição.",
        "Entretanto, é importante compreender que as habilidades sociais não são dons inatos — são habilidades aprendíveis e treináveis. Com pequenas mudanças de atitude, prática deliberada e observação dos outros, você pode desenvolver uma comunicação mais clara, empática e eficaz. O caminho começa com algo simples, mas poderoso: querer se conectar."
      ],
      recomendacoes: [
        "Comece pelo básico — presença e atenção: Em interações diárias, pratique estar realmente presente. Olhe nos olhos, escute o que o outro diz e demonstre interesse genuíno. Pequenos gestos de atenção abrem grandes portas de comunicação.",
        "Pratique a comunicação simples e sincera: Você não precisa impressionar; precisa se conectar. Use frases curtas e verdadeiras para expressar o que pensa ou sente, como: “Fiquei inseguro sobre isso.” ou “Preciso de ajuda com essa parte.”",
        "Observe pessoas com boa comunicação: Repare como elas falam, ouvem e expressam ideias com clareza e respeito. A observação é uma poderosa forma de aprendizado.",
        "Treine pequenas interações: Cumprimente colegas, agradeça, faça perguntas simples em conversas informais. Essas microinterações fortalecem a confiança social gradualmente.",
        "Desenvolva empatia e paciência: Lembre-se de que todos estão lidando com suas próprias emoções. Tente compreender o que o outro sente antes de responder — a escuta é o primeiro passo da conexão."
      ],
      checklist: [
        "Cumprimento e interajo com pessoas de forma simples e cordial.",
        "Escuto mais do que falo em conversas.",
        "Pratico a comunicação direta e sincera.",
        "Observo bons comunicadores para aprender com eles.",
        "Busco compreender antes de responder ou me defender."
      ],
      mensagem_final: [
        "Você está no início de um processo de aprendizado relacional. O primeiro passo é sair do isolamento emocional e se abrir, aos poucos, para a conexão humana. A verdadeira habilidade social nasce do desejo sincero de compreender e ser compreendido. Toda conversa é uma oportunidade de construir pontes — e você já deu o primeiro passo ao querer aprender a atravessá-las."
      ],
    },
    DOMINIO_EMERGENTE: { 
      title: "Habilidades Sociais — Domínio Emergente",
      interpretacao: [
        "Você demonstra predisposição e esforço para se relacionar bem com os outros, mas ainda enfrenta dificuldades em expressar sentimentos e opiniões com segurança e equilíbrio. Em algumas situações, pode ser comunicativo e gentil, enquanto em outras sente-se retraído, ansioso ou até reativo, especialmente quando precisa lidar com conflitos, críticas ou pessoas muito diferentes do seu estilo.",
        "É possível que, por vezes, tenha medo de desagradar e evite se posicionar, preferindo se calar para manter a harmonia — ou, ao contrário, acabe falando de modo impulsivo quando se sente incompreendido. Essas oscilações são sinais de que suas habilidades sociais estão em fase de amadurecimento, buscando um ponto de equilíbrio entre a expressão autêntica e a empatia.",
        "Neste estágio, você já reconhece a importância da comunicação emocional e do diálogo e está começando a se tornar mais consciente do impacto das suas palavras e atitudes nas pessoas. Com prática e presença, esse domínio emergente pode evoluir rapidamente para um comportamento relacional mais confiante, empático e natural."
      ],
      recomendacoes: [
        "Treine a autoconfiança na comunicação: Pratique expor suas ideias e sentimentos com clareza, sem medo do julgamento. Comece com situações simples, e lembre-se: a vulnerabilidade é uma ponte, não uma fraqueza.",
        "Evite os dois extremos — silêncio ou explosão: Encontre o meio-termo entre “engolir” o que sente e reagir impulsivamente. Se precisar, diga: “Prefiro pensar um pouco e responder depois.” Isso demonstra maturidade e autocontrole.",
        "Exercite empatia ativa: Quando o outro estiver falando, tente se colocar no lugar dele. Pergunte-se: “Como essa pessoa está se sentindo agora?” A empatia dissolve tensões e abre espaço para o diálogo verdadeiro.",
        "Aprimore a escuta e a observação: Ouvir atentamente, perceber o tom de voz e a linguagem corporal do outro são habilidades sociais fundamentais. Elas fortalecem conexões e reduzem mal-entendidos.",
        "Valorize pequenas interações diárias: Cumprimente, sorria, agradeça. Pequenos gestos criam proximidade e treinam sua naturalidade social."
      ],
      checklist: [
        "Expresso minhas ideias sem medo de julgamento.",
        "Evito reações impulsivas e escolho o momento certo para falar.",
        "Pratico empatia nas conversas, tentando compreender o outro.",
        "Escuto mais e interrompo menos.",
        "Crio pequenas oportunidades diárias de interação positiva."
      ],
      mensagem_final: [
        "Você está construindo uma nova forma de se relacionar — mais consciente, empática e verdadeira. Cada conversa é uma oportunidade de treinar essa habilidade. A comunicação não é apenas transmitir palavras, mas construir pontes — e você já está aprendendo a atravessá-las com mais presença e confiança."
      ],
     },
    DOMINIO_PARCIAL_EQUILIBRADO: {
      title: "Habilidades Sociais — Domínio Parcial Equilibrado",
      interpretacao: [
        "Você apresenta boas habilidades sociais e consegue se comunicar de maneira clara, respeitosa e colaborativa na maioria das situações. Sabe ouvir, expressar opiniões e manter conversas construtivas, especialmente em contextos familiares, profissionais ou com pessoas com quem já possui um vínculo. Sua presença é agradável, e você tende a criar conexões positivas com facilidade.",
        "No entanto, ainda há oscilações sutis em sua interação social, especialmente diante de situações novas, pessoas mais difíceis ou conflitos inesperados. Nesses contextos, pode sentir insegurança em se posicionar, medo de ser mal interpretado ou tendência a evitar conversas mais delicadas para não gerar desconforto. Em outros momentos, o oposto pode acontecer: você se expressa de forma assertiva, mas percebe depois que poderia ter sido mais gentil ou diplomático.",
        "Esse nível mostra que você já desenvolveu a base da inteligência relacional, mas ainda está aperfeiçoando o equilíbrio entre assertividade e empatia — entre dizer o que pensa e ouvir o que o outro sente. Com pequenas práticas e ajustes na comunicação, você pode transformar essa habilidade em uma força consistente, autêntica e natural."
      ],
      recomendacoes: [
        "Treine a comunicação assertiva: Expresse suas ideias e necessidades com clareza, mas sempre com respeito. Use frases como: “Eu me sinto…” ou “Eu preciso…”, evitando acusações. A assertividade é o equilíbrio entre sinceridade e consideração.",
        "Aprenda a lidar com o desconforto dos conflitos: Nem todo desacordo é negativo. Encare os conflitos como oportunidades de crescimento mútuo — um diálogo construtivo pode fortalecer relações.",
        "Aprimore a escuta ativa: Mostre interesse genuíno no que o outro diz. Faça perguntas, mantenha contato visual e evite interromper. Escutar é o ato mais sofisticado de se relacionar.",
        "Observe sua linguagem corporal: Gestos, postura e tom de voz comunicam tanto quanto palavras. Alinhe sua linguagem não verbal com a intenção da sua mensagem.",
        "Exercite a empatia na fala: Antes de responder, pergunte-se: “Como minhas palavras vão soar para o outro?” Essa consciência transforma uma conversa comum em um espaço de conexão."
      ],
      checklist: [
         "Expresso opiniões com clareza e respeito.",
        "Pratico a escuta ativa nas conversas.",
        "Encaro conflitos como oportunidades de diálogo.",
        "Ajusto tom de voz e gestos à mensagem que desejo transmitir.",
        "Busco equilíbrio entre firmeza e empatia ao me comunicar."
      ],
      mensagem_final: [
        "Você já possui uma boa inteligência relacional e social. Seu próximo passo é tornar essa habilidade mais estável e consciente, aprendendo a se expressar com verdade e gentileza em qualquer contexto. Lembre-se: a harmonia entre firmeza e empatia é o coração das relações humanas maduras."
      ],
    },
    DOMINA_COM_SEGURANCA: { 
      title: "Habilidades Sociais — Domina com segurança",
      interpretacao: [
        "Você demonstra alto domínio das habilidades sociais, o que significa que se comunica com clareza, empatia e autenticidade, adaptando-se facilmente a diferentes contextos e perfis de pessoas. Sua presença é agradável, segura e inspiradora — e as pessoas ao seu redor tendem a se sentir compreendidas, respeitadas e à vontade na sua companhia.",
        "Você consegue expressar opiniões com firmeza e gentileza ao mesmo tempo, sabe negociar desacordos sem gerar conflito e lida com diferenças de forma madura e construtiva. Essa habilidade revela não apenas boa comunicação, mas também maturidade emocional, autoconsciência e empatia bem desenvolvidas.",
        "Além disso, você fortalece ambientes de colaboração e confiança, servindo como um elo que conecta pessoas e ideias. Sabe oferecer feedbacks sem ofender, pedir ajuda sem constrangimento e celebrar conquistas alheias com genuína alegria. Essas atitudes são marcas de uma inteligência relacional elevada.",
        "Seu desafio, a partir daqui, é manter o equilíbrio entre o compromisso com o outro e o cuidado consigo mesmo. Grandes comunicadores e líderes empáticos às vezes assumem responsabilidades demais — lembre-se de que presença não é sobre estar em todos os lugares, mas estar inteiro onde estiver."
      ],
      recomendacoes: [
        "Continue cultivando autenticidade e empatia na comunicação: Mantenha o equilíbrio entre sinceridade e sensibilidade. A força das suas palavras está na intenção que as move — comunique-se para conectar, não apenas para convencer.",
        "Fortaleça a escuta como instrumento de liderança: Pessoas com boas habilidades sociais sabem que ouvir profundamente gera confiança e respeito. Use essa escuta para construir pontes e inspirar os outros.",
        "Pratique o feedback compassivo: Continue oferecendo devolutivas honestas, mas com foco no crescimento e não na crítica. Pergunte-se sempre: “O que posso dizer para ajudar essa pessoa a se desenvolver?”",
        "Mantenha limites saudáveis nas relações: Ser sociável e prestativo é uma força — mas não se esqueça de cuidar da própria energia. Dizer “não” quando necessário é também um ato de maturidade relacional.",
        "Compartilhe seu exemplo: Use suas habilidades sociais para formar e inspirar outras pessoas. Um bom comunicador não apenas brilha — faz os outros brilharem também."
      ],
      checklist: [
        "Comunico-me com clareza, empatia e autenticidade.",
        "Sei resolver conflitos de modo construtivo e respeitoso.",
        "Ofereço e recebo feedbacks com naturalidade e maturidade.",
        "Mantenho limites saudáveis para preservar minha energia emocional.",
        "Uso minhas habilidades sociais para inspirar e fortalecer os outros."
      ],
      mensagem_final: [
        "Você domina a arte de se relacionar com equilíbrio e humanidade. Sua comunicação é um canal de empatia, influência e paz. Continue nutrindo essa habilidade com propósito e cuidado — porque, ao se comunicar com o coração, você transforma não apenas conversas, mas pessoas."
      ],
     },
   },
};
