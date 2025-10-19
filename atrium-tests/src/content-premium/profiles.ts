// src/content-premium/profiles.ts
export type ProfileKey =
  | "0000" | "0001" | "0010" | "0011"
  | "0100" | "0101" | "0110" | "0111"
  | "1000" | "1001" | "1010" | "1011"
  | "1100" | "1101" | "1110" | "1111";

export type ProfileContent = {
  name: string;             // ex.: "Perfil 1 — Harmonizador Consciente"
  descricao: string[];      // parágrafos
  orientacoes: string[];    // bullets / checklist
  sintese?: string[];       // (opcional)
};

export const PROFILE_MAP: Record<ProfileKey, ProfileContent> = {
  "1111": {
    name: "Perfil Global 1 — Harmonizador Consciente",
    descricao: [
      "Você pertence ao grupo das pessoas com alta inteligência emocional integrada. Seu equilíbrio entre autoconsciência, autocontrole, empatia e habilidades sociais indica uma personalidade emocionalmente madura, capaz de compreender a si mesmo e os outros com clareza, responder às situações com serenidade e construir relacionamentos sólidos e autênticos.",
      "Você reconhece suas emoções com precisão (autoconsciência), regula-as com sabedoria (autocontrole), compreende profundamente o que os outros sentem (empatia) e transforma essa compreensão em atitudes construtivas (habilidades sociais). Essa harmonia entre sentir, pensar e agir faz de você alguém com grande presença emocional, estabilidade interior e influência positiva nos ambientes em que atua.",
      "Pessoas com esse perfil tendem a ser líderes naturais, mentores, bons mediadores e exemplos de equilíbrio. Elas irradiam confiança e inspiram as pessoas ao redor, porque conseguem manter-se centradas mesmo quando tudo à volta parece instável. Você provavelmente é visto como uma presença calma, que transmite clareza e segurança, sem precisar impor autoridade.",
      "No entanto, até mesmo um perfil equilibrado pode evoluir. O seu desafio está em manter a fluidez emocional, evitando transformar equilíbrio em rigidez, e em continuar crescendo sem perder a leveza e a sensibilidade."
    ],
    orientacoes: [
      "Continue se observando com humildade. A inteligência emocional é um processo contínuo, não um ponto de chegada. Pratique a autoescuta: pergunte-se frequentemente “Como estou me sentindo de verdade?” — mesmo quando tudo parece bem. A autoconsciência só permanece viva quando alimentada pela curiosidade interior.",
      "Aprofunde sua empatia sem perder seus limites. Sua capacidade de compreender os outros é um dom. Mas lembre-se de equilibrar “cuidar” e “se cuidar”. O excesso de empatia pode levar ao esgotamento emocional se você não souber se preservar.",
      "Use sua influência de forma inspiradora. Você tem o potencial de transformar ambientes pela forma como reage e se comunica. Seja um exemplo de diálogo, acolhimento e serenidade — e incentive os outros a crescer emocionalmente também.",
      "Pratique o desapego do controle. Às vezes, quem domina bem as emoções tende a querer “controlar demais” o ambiente para manter a harmonia. Permita que o inesperado também te ensine. O verdadeiro equilíbrio inclui a capacidade de fluir.",
      "Celebre o progresso, mas mantenha-se aprendiz. Continue estudando, refletindo e se observando. Grandes níveis de consciência exigem igual nível de humildade — o aprendizado nunca termina."
    ],
  },
  "1101": {
    name: "Perfil Global 2 — O Estrategista Racional",
    descricao: [
      "Você possui uma combinação poderosa de lucidez emocional, controle interno e comunicação eficaz, o que o torna uma pessoa coerente, disciplinada e focada em resultados. Sua clareza sobre si mesmo (autoconsciência), seu equilíbrio emocional (autocontrole) e sua competência social (habilidades sociais) fazem com que seja admirado por sua postura estável e confiável. Você transmite confiança, organiza ambientes e é frequentemente visto como alguém “que sabe o que está fazendo”.",
       "No entanto, a empatia abaixo de 70% sugere que, embora você compreenda racionalmente as emoções, pode ter dificuldade em se conectar profundamente com o que os outros sentem. Pode se mostrar atencioso e cordial, mas nem sempre acessa o aspecto emocional mais sutil — o que o faz parecer, às vezes, distante, lógico demais ou excessivamente objetivo.",
       "Você tende a priorizar a eficiência e a clareza nas interações, o que é uma virtude. Mas, para que sua comunicação se torne realmente inspiradora, é importante incluir o sentimento na lógica — reconhecer que a emoção é um dado humano tão relevante quanto o raciocínio.",
       "Seu grande potencial está em unir mente e coração. Quando isso acontece, você se torna um líder completo: estratégico, sábio e profundamente humano."
    ],
    orientacoes: [
      "Desenvolva a escuta emocional. Durante conversas, concentre-se não apenas nas palavras, mas no estado emocional da pessoa. Observe expressões, pausas e tons de voz — eles comunicam o que o outro talvez não consiga dizer.",
      "Evite resolver tudo com lógica. Algumas situações não pedem solução, mas presença. Quando alguém desabafar, tente acolher em vez de consertar. Dizer “Imagino que isso tenha sido difícil pra você” vale mais do que um conselho técnico.",
      "Exercite a vulnerabilidade. Permita-se demonstrar sentimentos e incertezas de vez em quando. Isso aproxima as pessoas e mostra que a força também pode ser sensível.",
      "Pratique empatia ativa. Coloque-se no lugar do outro sem buscar julgar ou comparar. Pergunte: “Como você está se sentindo com isso?” E ouça com presença — não com a intenção de responder, mas de compreender.",
      "Trabalhe o acolhimento emocional. Em ambientes profissionais ou familiares, reserve espaço para ouvir o lado humano das pessoas. Um toque de empatia pode transformar o clima e aumentar a confiança."
    ],
  },
  "1011": {
    name: "Perfil Global 3 — O Sensível Impulsivo",
    descricao: [
      "Você tem uma inteligência emocional naturalmente desenvolvida no campo da consciência, empatia e relacionamento, o que significa que percebe profundamente o que sente e o que os outros sentem, e tem facilidade para se expressar e criar conexões genuínas. É alguém autêntico, espontâneo e verdadeiro — uma presença que emociona e inspira pela sinceridade com que vive.",
        "Contudo, o fato de o autocontrole estar abaixo de 70% indica que suas emoções, embora intensas e ricas, nem sempre são bem reguladas. Você sente muito — e sente de forma ampla —, mas às vezes acaba sendo levado por essa maré emocional antes de conseguir escolher conscientemente como agir. Em momentos de frustração ou estresse, pode reagir impulsivamente, falar demais ou se desgastar tentando resolver tudo de uma vez.",
        "Sua sensibilidade é um dom — ela é o que o conecta à beleza da vida e às pessoas. Mas quando o controle emocional ainda não está consolidado, essa mesma sensibilidade pode se transformar em vulnerabilidade, deixando-o esgotado ou arrependido após reações intensas.",
        "Seu caminho de evolução está em aprender a transformar emoção em expressão equilibrada — sentir com profundidade, mas responder com sabedoria. Quando essa integração acontece, você se torna alguém capaz de unir empatia e firmeza, emoção e serenidade — uma força humana verdadeiramente inspiradora."
    ],
    orientacoes: [
      "Pratique a pausa emocional. Ao sentir-se tomado por uma emoção forte, respire e pergunte-se: “O que exatamente estou sentindo agora — e o que quero fazer com isso?” Essa pausa simples cria espaço para a consciência substituir o impulso.",
        "Transforme energia emocional em expressão criativa. Canalize o que sente por meio de arte, escrita, música, oração ou movimento. A emoção não precisa ser contida — precisa de direção.",
        "Fortaleça rituais de calma. Práticas de respiração, mindfulness, ou apenas caminhar em silêncio ajudam a equilibrar a mente e o corpo. O autocontrole é mais fácil quando o corpo está tranquilo.",
        "Reflita antes de agir. Diante de situações tensas, pratique o “esperar um pouco antes de responder”. O tempo é um grande aliado da maturidade emocional.",
        "Não confunda controle com frieza. Regular emoções não é se tornar indiferente — é manter o coração quente e a mente fresca. Sua intensidade é preciosa, mas precisa de ritmo e medida."
    ],
  },
  "1110": {
    name: "Perfil Global 4 — O Observador Interior",
    descricao: [
      "Você apresenta um nível elevado de inteligência emocional interna — entende o que sente (autoconsciência), regula bem suas emoções (autocontrole) e percebe com sensibilidade o que os outros sentem (empatia). No entanto, sua dificuldade nas habilidades sociais indica que essa riqueza interior ainda não se traduz plenamente na forma como você se comunica e se conecta com o mundo.",
        "Você observa mais do que fala. Entende profundamente as pessoas, mas às vezes guarda o que pensa e sente por receio de ser mal interpretado, rejeitado ou gerar desconforto. Pode preferir o silêncio à exposição, a observação à participação. E isso o faz, em alguns momentos, sentir-se “invisível” — compreendendo os outros, mas nem sempre sendo compreendido.",
        "Essa introversão emocional, embora nobre e profunda, pode limitar o impacto positivo que você é capaz de gerar. Sua sensibilidade é uma dádiva, mas ela precisa de voz, gesto e presença para transformar ambientes e pessoas. Seu desafio é levar o que está maduro dentro de si para o mundo exterior, com autenticidade e coragem."
    ],
    orientacoes: [
      "Exercite a expressão emocional: Permita-se compartilhar o que pensa e sente. Dizer “Isso me tocou”, “Eu me sinto assim” ou “Vejo isso de outra forma” cria pontes de entendimento e aproxima as pessoas da sua verdade.",
        "Acredite que a vulnerabilidade é força: Falar de sentimentos não é fraqueza; é maturidade. Sua serenidade e empatia inspiram — deixe que os outros percebam isso por meio das suas palavras e ações.",
        "Enfrente o medo de se expor: Você não precisa ser o centro das atenções para ser ouvido. Bastam pequenas participações, conversas sinceras e demonstrações de interesse genuíno. A presença silenciosa tem poder, mas a presença expressiva tem impacto.",
        "Pratique comunicação ativa: Faça perguntas, ofereça opiniões, valide emoções. O diálogo é uma via de mão dupla — e sua escuta empática merece ser acompanhada de expressão intencional.",
        "Use sua sensibilidade como ponte: Sua empatia e calma são ferramentas para unir pessoas. Quando você fala com autenticidade, as pessoas escutam — porque sentem verdade na sua voz."
    ],
  },
  "0111": {
    name: "Perfil Global 5 — O Equilibrador Externo",
    descricao: [
      "Você apresenta um alto nível de inteligência emocional voltada para o mundo exterior. Sabe ouvir, compreender e apoiar os outros (empatia), mantém a calma mesmo em situações difíceis (autocontrole) e constrói relações positivas e produtivas (habilidades sociais). As pessoas provavelmente veem você como alguém confiável, maduro e acolhedor — alguém que transmite segurança e equilíbrio.",
        "No entanto, o fato de a autoconsciência emocional estar abaixo de 70% indica que, embora você compreenda e gerencie bem o ambiente ao seu redor, nem sempre compreende com a mesma clareza o que acontece dentro de si. Pode ser que você cuide de todos, mas raramente pare para se perguntar “O que eu realmente estou sentindo agora?”. Você tem sensibilidade para os outros, mas ainda está aprendendo a voltar essa sensibilidade para si mesmo.",
        "Isso pode gerar uma lacuna sutil: você ajuda, orienta e acolhe, mas às vezes se sente cansado, vazio ou confuso sobre as próprias emoções. Sua harmonia exterior é real, mas o equilíbrio interior ainda pede atenção. Seu caminho agora é alinhar o olhar externo com o interno, aprendendo a cuidar de si com a mesma sabedoria com que cuida dos outros."
    ],
    orientacoes: [
      "Volte-se para dentro com curiosidade. Reserve alguns minutos do dia para se perguntar: “Como estou me sentindo agora?” Não tente responder com lógica — apenas observe. Essa simples prática aumenta a clareza emocional.",
        "Permita-se sentir sem filtrar. Você está acostumado a gerenciar emoções, mas talvez evite sentir as suas por completo. Dê espaço para sentir — alegria, raiva, tristeza, medo — sem pressa de resolver. O autoconhecimento nasce da aceitação do que é.",
        "Use o diário emocional como espelho. Escrever o que viveu e o que sentiu ajuda a transformar percepções difusas em consciência clara. É um exercício de diálogo com o próprio eu.",
        "Peça feedbacks emocionais sinceros. Pergunte a pessoas próximas: “Como você me percebe quando estou estressado ou triste?” Às vezes, os outros enxergam nuances emocionais que ainda não conseguimos ver.",
        "Cuide de si com a mesma dedicação com que cuida dos outros. A empatia verdadeira começa dentro. Quando você aprende a se ouvir, sua energia de acolhimento se torna ainda mais autêntica e sustentável."
    ],
  },
  "1100": {
    name: "Perfil Global 6 — O Analista Interno",
    descricao: [
      "Você possui um domínio sólido sobre o próprio mundo interior. Sua autoconsciência elevada o torna capaz de compreender o que sente, identificar gatilhos emocionais e analisar situações com lucidez. Seu autocontrole o ajuda a manter a serenidade e agir de forma ponderada, mesmo sob pressão. Essas duas forças fazem de você uma pessoa racional, estável e estrategicamente emocional — alguém que raramente se deixa dominar pelos impulsos.",
        "Contudo, o fato de a empatia e as habilidades sociais estarem abaixo de 70% indica que, embora você compreenda muito bem a si mesmo, ainda encontra dificuldade em se conectar emocionalmente com os outros. Você tende a interpretar sentimentos de forma lógica, o que o faz parecer, em alguns contextos, distante ou excessivamente analítico. Em vez de compartilhar o que sente, pode preferir guardar para si — valorizando o pensamento sobre a emoção, o silêncio sobre o diálogo.",
        "Esse perfil é típico de pessoas reflexivas, estratégicas e observadoras, mas que ainda precisam aprender a abrir o coração com segurança. O mundo emocional alheio não é tão previsível quanto o próprio — e essa imprevisibilidade pode gerar desconforto. Mas é justamente nela que mora o crescimento.",
        "O seu desafio é equilibrar introspecção e expressão, razão e vínculo, para que o conhecimento que você possui de si mesmo se torne também ponte de conexão com os outros."
    ],
    orientacoes: [
      "Pratique a escuta empática. Em vez de buscar entender o que o outro pensa, tente sentir o que ele sente. Substitua perguntas analíticas (“Por que você fez isso?”) por perguntas emocionais (“Como você se sentiu com isso?”).",
        "Permita-se mostrar vulnerabilidade. Abrir-se não é perder o controle — é criar confiança. Compartilhar emoções humanas aproxima as pessoas e dissolve distâncias invisíveis.",
        "Treine expressividade emocional. Fale mais sobre o que sente, mesmo que de forma simples: “Fiquei tocado por isso.”, “Isso me preocupou.” Essas pequenas aberturas geram grande conexão.",
        "Desenvolva presença afetiva. Às vezes, basta estar junto, ouvir e acolher — sem precisar explicar ou resolver. O afeto se comunica mais pelo olhar e pela escuta do que pela lógica.",
        "Equilibre reflexão com ação social. Saia do plano mental e envolva-se em experiências que despertem sensibilidade: voluntariado, arte, espiritualidade, convivência em grupo. Isso amplia o campo emocional de forma natural."
    ],
  },
  "1010": {
    name: "Perfil Global 7 — O Empata Intenso",
    descricao: [
      "Você é uma pessoa com grande sensibilidade emocional e profunda compreensão humana. Possui elevada autoconsciência, o que significa que reconhece com clareza o que sente e entende seus próprios estados internos. Além disso, sua empatia aguçada permite captar o que os outros sentem com facilidade — às vezes até antes que eles mesmos percebam.",
        "Essa combinação o torna intuitivo, perceptivo e genuíno, alguém que enxerga o mundo emocional em camadas que a maioria não percebe. Entretanto, por ter emoções tão vívidas e intensas, e ao mesmo tempo baixo autocontrole e habilidades sociais menos desenvolvidas, você pode se sentir emocionalmente vulnerável, reativo ou esgotado.",
        "É possível que, em certos momentos, absorva a dor dos outros e sinta dificuldade em se proteger. Sua empatia é um dom, mas sem o pilar do autocontrole, ela pode se tornar um fardo energético. Além disso, como as habilidades sociais ainda não estão consolidadas, você pode ter dificuldades para se expressar sem se sentir sobrecarregado — ou pode parecer intenso demais para pessoas menos sensíveis.",
        "Seu desafio é encontrar o equilíbrio entre sentir e sustentar. A meta não é sentir menos, mas aprender a administrar a intensidade com serenidade e transformar a empatia em influência positiva."
    ],
    orientacoes: [
      "Estabeleça limites emocionais saudáveis. Você não precisa carregar o sofrimento dos outros para se importar com eles. Pratique o “eu te escuto, mas essa emoção é sua, não minha”. O coração compassivo precisa de fronteiras claras.",
        "Fortaleça o autocontrole emocional. Emoções intensas exigem pausa consciente. Respire, caminhe, escreva, medite — qualquer prática que ajude a criar espaço entre sentir e reagir.",
        "Aprenda a se expressar com calma. Em conversas difíceis, diminua o ritmo da fala e observe o tom de voz. Sua emoção é legítima, mas precisa ser traduzida para que o outro compreenda — não apenas sinta.",
        "Pratique o desapego compassivo. Ajudar não é salvar. O verdadeiro cuidado nasce quando você oferece apoio sem perder o próprio centro.",
        "Cultive redes de apoio que o compreendam. Conecte-se com pessoas que valorizem a sensibilidade e saibam acolher sua profundidade. Isso o ajudará a desenvolver segurança emocional e confiança relacional."
    ],
  },
  "1001": {
    name: "Perfil Global 8 — O Comunicador Intenso",
    descricao: [
      "Você possui forte clareza sobre si mesmo e sabe expressar com facilidade o que pensa e sente. Sua autoconsciência bem desenvolvida permite compreender seus próprios estados emocionais e o que o motiva, enquanto suas habilidades sociais elevadas o tornam comunicativo, carismático e capaz de inspirar os outros com suas ideias e energia.",
        "Contudo, o fato de o autocontrole e a empatia estarem abaixo de 70% indica um descompasso entre a intensidade interna e a percepção do outro. Você sente e fala com intensidade, mas às vezes reage de forma impulsiva ou pouco sensível, especialmente quando está frustrado, sob pressão ou diante de opiniões contrárias. Sua emoção tende a se expressar rapidamente — o que o torna autêntico, mas também pode gerar ruídos, mal-entendidos ou arrependimentos posteriores.",
        "O perfil do Comunicador Intenso é vibrante e inspirador, mas precisa aprender a refinar o tom emocional da sua presença. Quando a energia é canalizada com calma e empatia, ela se transforma em liderança, influência e poder de conexão genuína."
    ],
    orientacoes: [
      "Treine o filtro emocional. Antes de reagir, respire e pergunte-se: “Isso que vou dizer vai construir ou destruir o diálogo?” Pausar antes de se expressar preserva relacionamentos e dá mais força às suas palavras.",
        "Aprofunde a escuta empática. Você fala bem — agora pratique ouvir com o mesmo entusiasmo. Tente perceber não apenas o que o outro diz, mas como diz. Isso aprimora sua sensibilidade relacional.",
        "Cuide da intensidade. Emoção é energia — e energia precisa de direção. Use atividades físicas, arte ou meditação para descarregar o excesso emocional e evitar reações precipitadas.",
        "Adote a regra das três respirações. Antes de responder a algo que o incomodou, inspire e expire três vezes. Essa pequena pausa muda completamente o tom emocional da conversa.",
        "Valorize o silêncio estratégico. Nem toda resposta precisa ser imediata. O silêncio, quando usado com sabedoria, demonstra segurança e profundidade emocional."
    ],
  },
  "0110": {
    name: "Perfil Global 9 — O Sereno Altruísta",
    descricao: [
      "Você demonstra uma combinação admirável de equilíbrio emocional e sensibilidade humana. Seu autocontrole indica que, mesmo em situações de estresse, você consegue manter a calma, agir com prudência e evitar reações impulsivas. Sua empatia elevada mostra que se importa genuinamente com as pessoas, compreende as emoções alheias e oferece apoio com serenidade e paciência.",
        "Por outro lado, sua autoconsciência mais baixa sugere que, embora perceba e gerencie bem o que acontece ao seu redor, nem sempre entende o que acontece dentro de si. Você sente, mas pode ter dificuldade em identificar por que sente. E como suas habilidades sociais também estão abaixo de 70%, é possível que essa confusão interna o leve a se calar, evitar conflitos ou reprimir a própria voz.",
        "Esse perfil é típico de pessoas bondosas, confiáveis e contidas, que se preocupam mais em manter a harmonia do que em expressar seus próprios sentimentos. No entanto, esse excesso de controle e cuidado com o outro pode acabar apagando sua autenticidade emocional.",
        "Seu caminho de evolução é olhar mais para dentro e aprender a se expressar com verdade e confiança, sem medo de incomodar ou ser mal interpretado. Quando a empatia se volta também para o próprio eu, o equilíbrio se torna completo."
    ],
    orientacoes: [
      "Aprofunde a autoconsciência emocional. Pergunte-se com frequência: “O que estou sentindo exatamente agora?” Nomear emoções é o primeiro passo para dominá-las de forma mais consciente. Use um diário emocional para registrar sensações, gatilhos e reações.",
        "Expresse suas necessidades com autenticidade. Sua calma é uma virtude, mas não deve ser sinônimo de silêncio. Pratique dizer o que sente e o que precisa, mesmo que pareça desconfortável no início.",
        "Evite ser o “pacificador constante”. Você tem facilidade em manter a harmonia, mas é importante perceber que nem todo conflito é negativo. Às vezes, o diálogo sincero — mesmo tenso — é o que fortalece os vínculos.",
        "Valorize sua própria empatia. Direcione parte da sua compaixão para si mesmo. Pergunte-se: “Se fosse outra pessoa vivendo o que eu sinto, o que eu diria a ela?” Isso ajuda a cultivar autocompaixão.",
        "Participe mais ativamente das interações sociais. Envolva-se em conversas, trocas e atividades em grupo. Cada experiência é uma oportunidade de praticar comunicação emocional sem perder serenidade."
    ],
  },
  "0101": {
    name: "Perfil Global 10 — O Executor Pragmático",
    descricao: [
      "Você é uma pessoa organizada, estável e eficiente. Seu autocontrole acima de 70% mostra que raramente perde o foco, reage com calma sob pressão e mantém uma postura equilibrada em situações difíceis. Além disso, suas habilidades sociais bem desenvolvidas fazem de você alguém comunicativo, sociável e persuasivo, capaz de trabalhar bem em equipe e influenciar positivamente o ambiente.",
        "No entanto, a baixa autoconsciência indica que, embora você aja com segurança, nem sempre compreende o que sente ou por que reage de determinadas formas. Pode priorizar a lógica e a produtividade a ponto de desconectar-se das próprias emoções. Da mesma forma, a empatia abaixo de 70% sugere que, por vezes, você pode focar demais em resultados e menos nas pessoas, interpretando sentimentos alheios de modo racional, sem perceber nuances emocionais.",
        "Esse perfil é típico de profissionais e líderes competentes que sabem entregar, mas às vezes esquecem de sentir. Você domina o ambiente e as tarefas, mas o desafio é reintegrar emoção e humanidade à sua performance — sem perder eficiência, mas ganhando profundidade.",
        "Quando o autocontrole e a comunicação se unem à consciência emocional, surgem líderes verdadeiramente inspiradores — que não apenas comandam, mas conectam e transformam."
    ],
    orientacoes: [
      "Reconecte-se às suas próprias emoções. Pergunte-se, ao final de cada dia: “O que eu senti nas situações que vivi?” Não o que você pensou, mas o que realmente sentiu. Esse simples exercício reativa a consciência emocional.",
        "Aprenda a valorizar o sentir tanto quanto o fazer. Emoções não são distrações — são dados humanos. Reconhecê-las o torna mais estratégico e empático nas decisões.",
        "Cultive empatia prática. Ao conversar com alguém, pratique ouvir com intenção de compreender, não apenas de responder. Frases como “Como isso te afetou?” ou “O que você precisa agora?” fortalecem vínculos.",
        "Equilibre eficiência com presença. Sua capacidade de realizar é enorme, mas o verdadeiro impacto surge quando o outro se sente visto e valorizado, não apenas liderado.",
        "Desacelere periodicamente. O excesso de produtividade pode anestesiar o sentir. Momentos de pausa, silêncio e lazer restauram o equilíbrio emocional e ampliam a sensibilidade."
    ],
  },
  "0011": {
    name: "Perfil Global 11 — O Coração Generoso",
    descricao: [
      "Você é alguém genuinamente humano — sensível às necessidades dos outros, aberto ao diálogo e dotado de uma presença acolhedora. Sua empatia elevada faz com que compreenda o que as pessoas sentem, e suas habilidades sociais bem desenvolvidas o tornam afetuoso, carismático e naturalmente querido nos círculos em que convive. Você inspira confiança e transmite a sensação de que “se importa de verdade”.",
        "Contudo, o fato de a autoconsciência e o autocontrole estarem abaixo de 70% indica que, apesar de ser um grande leitor das emoções alheias, você ainda tem dificuldade em ler as próprias emoções com clareza. Frequentemente, coloca as necessidades dos outros acima das suas, reprimindo sentimentos até que eles se manifestem em impulsividade, cansaço ou sobrecarga emocional.",
        "Esse perfil é o de quem cuida muito dos outros, mas se esquece de cuidar de si. Você vive intensamente as relações, mas sua sensibilidade e envolvimento emocional podem deixá-lo vulnerável à exaustão e à frustração. Seu desafio é trazer para dentro o mesmo olhar de carinho que oferece ao mundo.",
        "Quando aprende a equilibrar empatia com autoconsciência e autocuidado, você se torna um ser emocionalmente sábio: alguém que ama sem se perder e que ajuda sem se anular."
    ],
    orientacoes: [
      "Olhe para dentro com a mesma ternura com que olha para fora. Pratique momentos diários de pausa para perguntar a si mesmo: “Como estou me sentindo?” Nomear as emoções é o primeiro passo para compreendê-las.",
        "Estabeleça limites emocionais. Empatia sem limite se transforma em exaustão. É possível dizer “não” com amor — cuidar de si é a forma mais inteligente de continuar cuidando dos outros.",
        "Aprenda a reconhecer seus gatilhos. Observe quando começa a sentir irritação, tristeza ou ansiedade. Esses sinais indicam que algo interno precisa de atenção antes que transborde.",
        "Desenvolva o autocontrole pela pausa. Quando sentir emoções intensas, respire fundo e espere alguns minutos antes de agir ou responder. O tempo é um aliado poderoso da lucidez emocional.",
        "Cultive a autoempatia. Fale consigo mesmo como falaria com alguém que ama. A compaixão genuína começa no diálogo interior."
    ],
  },
  "1000": {
    name: "Perfil Global 12 — O Observador de Si Mesmo",
    descricao: [
      "Você possui uma clareza emocional rara. Sua autoconsciência elevada permite que perceba com facilidade o que sente, reconheça seus gatilhos e entenda como seus pensamentos e emoções se conectam. Você é alguém reflexivo, introspectivo e honesto consigo mesmo, o que o torna capaz de identificar padrões, compreender suas intenções e aprender com suas próprias experiências.",
        "Porém, embora saiba muito sobre o que sente, o fato de o autocontrole, a empatia e as habilidades sociais estarem abaixo de 70% indica que você ainda tem dificuldade em aplicar esse conhecimento na prática das relações e do dia a dia emocional. Em outras palavras: você entende o que sente, mas nem sempre consegue conter, direcionar ou comunicar essas emoções de forma construtiva. Além disso, pode se perceber distante ou indiferente às emoções dos outros — não por frieza, mas por estar excessivamente voltado para dentro de si.",
        "Esse perfil é comum em pessoas profundas, analíticas e autênticas, que já deram o primeiro passo da inteligência emocional (o autoconhecimento), mas ainda precisam traduzir esse saber em comportamento equilibrado e empático.",
        "Seu desafio é mover-se da compreensão para a integração — transformar o “eu sei o que sinto” em “eu escolho o que fazer com o que sinto”."
    ],
    orientacoes: [
      "Pratique o autocontrole a partir da observação. Quando perceber uma emoção surgindo, respire e diga a si mesmo: “Eu sei o que estou sentindo, e posso escolher como agir.” Isso transforma a consciência em ação emocionalmente inteligente.",
        "Volte-se também para o outro. Sua consciência é valiosa, mas o mundo relacional começa quando olhamos além do espelho. Pergunte-se: “O que o outro pode estar sentindo agora?”",
        "Pratique empatia ativa. Observe e escute sem interpretar ou analisar demais. Às vezes, sentir junto vale mais do que entender.",
        "Fortaleça a expressão emocional. Transforme reflexão em partilha. Fale sobre o que sente com pessoas de confiança — isso o ajuda a construir pontes em vez de muros.",
        "Evite o excesso de autoanálise. Pensar demais sobre as emoções pode se tornar um bloqueio. Às vezes, viver e interagir é a melhor forma de compreender."
    ],
  },
  "0100": {
    name: "Perfil Global 13 — O Controlador Silencioso",
    descricao: [
      "Você possui uma característica emocional valiosa: autodomínio. Seu autocontrole elevado indica que consegue manter a calma diante de pressões, agir com prudência e pensar antes de reagir. Você tende a ser disciplinado, racional e previsível, e transmite segurança às pessoas à sua volta. Quando os outros perdem o controle, é você quem se mantém firme.",
        "No entanto, o fato de a autoconsciência, a empatia e as habilidades sociais estarem abaixo de 70% mostra que, embora saiba conter as emoções, ainda não as entende profundamente nem as expressa de forma autêntica. Você controla bem, mas sente pouco — ou, pelo menos, não se permite sentir com liberdade. Isso pode fazer com que pareça distante, reservado ou “frio”, mesmo quando há sentimentos intensos por trás.",
        "Em muitos casos, pessoas com esse perfil cresceram em ambientes onde “demonstrar emoção” era interpretado como fraqueza, e acabaram aprendendo a conter tudo. Porém, esse tipo de controle, quando não vem acompanhado de consciência e empatia, deixa o mundo interior sufocado e as relações superficiais.",
        "Seu desafio é substituir o controle rígido pelo equilíbrio consciente: continuar sereno, mas permitir-se sentir e compartilhar emoções de modo humano e verdadeiro. A força emocional mais poderosa não é conter — é compreender."
    ],
    orientacoes: [
      "Reconheça o que está sentindo — mesmo que não diga. Em vez de simplesmente se controlar, pergunte-se: “O que estou realmente sentindo agora?” Nomear as emoções enfraquece o poder do impulso e aumenta a clareza interior.",
        "Permita-se vulnerabilidade em pequenas doses. Abrir-se não é perder o controle — é torná-lo mais humano. Comece por conversas simples sobre o que pensa e sente; isso gera confiança e conexão.",
        "Pratique a empatia intencional. Ao conversar, tente perceber o estado emocional da outra pessoa além das palavras. Pequenos gestos de atenção — um olhar, uma pausa, um “eu entendo” — criam vínculos autênticos.",
        "Relaxe o controle como forma de força. Você não precisa estar no comando o tempo todo. Deixar o fluxo acontecer pode ser libertador e gerar criatividade emocional.",
        "Cultive a presença emocional nas relações. Em vez de apenas “agir certo”, busque “sentir junto”. A emoção compartilhada é o que transforma convivência em conexão."
    ],
  },
  "0010": {
    name: "Perfil Global 14 — O Coração Absorvente",
    descricao: [
      "Você é alguém profundamente empático — sente com intensidade o que acontece ao redor e percebe as emoções dos outros quase como se fossem suas. Seu coração capta nuances emocionais que a maioria das pessoas não nota. Essa sensibilidade é um dom: faz de você um ser humano compassivo, cuidadoso e solidário, capaz de oferecer apoio genuíno e presença acolhedora.",
        "Por outro lado, como sua autoconsciência, autocontrole e habilidades sociais estão abaixo de 70%, você ainda não aprendeu a proteger sua própria energia emocional. Em muitas situações, acaba absorvendo as dores e tensões alheias, confundindo os sentimentos dos outros com os seus. Isso pode gerar cansaço, ansiedade, irritação ou até mesmo sensação de vazio depois de ajudar alguém.",
        "Além disso, pode se sentir mal compreendido, porque nem sempre consegue expressar de forma clara o que sente. Sua empatia é profunda, mas sem equilíbrio interno e limites saudáveis, ela se transforma em vulnerabilidade.",
        "Seu desafio é continuar sendo empático, mas sem se perder no outro. Quando aprender a olhar para dentro com a mesma compaixão que dedica aos demais, você descobrirá que a verdadeira empatia começa no amor próprio."
    ],
    orientacoes: [
      "Desenvolva autoconsciência emocional. Pergunte-se várias vezes ao dia: “Isso que estou sentindo é meu ou do outro?” Essa simples pergunta ajuda a separar emoções absorvidas daquelas que são genuinamente suas.",
        "Estabeleça limites claros. Empatia não é absorver — é compreender. Permita-se ouvir sem carregar, cuidar sem adoecer, ajudar sem se anular.",
        "Pratique o autocontrole pela respiração. Diante de emoções intensas, respire fundo e imagine devolvendo ao mundo o que não lhe pertence. Essa visualização simples restabelece o equilíbrio energético.",
        "Treine a expressão emocional com segurança. Compartilhe o que sente com pessoas de confiança. Expressar não é fraqueza — é forma de liberar o acúmulo emocional e fortalecer sua identidade.",
        "Cuide da sua energia vital. O coração empático precisa de pausas. Cultive momentos de silêncio, natureza, oração ou meditação. São nesses espaços que a sensibilidade se recarrega."
    ],
  },
  "0001": {
    name: "Perfil Global 15 — O Comunicador Exterior",
    descricao: [
      "Você é uma pessoa naturalmente sociável e cativante. Sua habilidade social elevada permite que interaja com diferentes perfis com facilidade, crie vínculos rapidamente e transmita energia positiva aos ambientes em que está. É provável que seja visto como amigável, divertido e agradável de conviver, alguém que sabe quebrar o gelo e transformar tensões em leveza.",
        "Porém, o fato de a autoconsciência, o autocontrole e a empatia estarem abaixo de 70% indica que, embora saiba se comunicar bem com os outros, ainda não se comunica com profundidade consigo mesmo — nem sempre entende suas próprias emoções, reage impulsivamente e tem dificuldade em compreender o que o outro sente além da superfície.",
        "Em alguns momentos, pode usar a sociabilidade como uma forma de evitar o silêncio interno, escondendo o que sente sob a aparência de leveza e otimismo. Quando o desconforto vem, tende a se distrair com conversas, atividades ou humor, em vez de encarar o que o afeta emocionalmente. Essa desconexão interior pode gerar vazio, cansaço social ou relações que parecem intensas, mas são pouco profundas.",
        "Seu desafio é alinhar expressão e emoção, para que sua comunicação não seja apenas agradável, mas também verdadeira. Quando a fala nasce da autenticidade, ela deixa de ser apenas carisma e se torna presença transformadora."
    ],
    orientacoes: [
      "Crie momentos de silêncio intencional. Mesmo sendo alguém expansivo, você precisa de pausas para se reconectar. Desligue as distrações e pergunte-se: “O que estou realmente sentindo hoje?” A verdadeira autoconfiança nasce do encontro com o próprio eu.",
        "Aprenda a reconhecer emoções difíceis. Não disfarce incômodos com leveza. Emoções como tristeza, frustração e medo são bússolas — não inimigas. Sinta-as com curiosidade, não com pressa de resolver.",
        "Fortaleça o autocontrole emocional. Respire e observe antes de responder, especialmente em discussões ou críticas. Sua comunicação é poderosa — use-a para construir, não para reagir.",
        "Aprofunde a empatia. Vá além da simpatia superficial. Escute para compreender, não apenas para responder. Pequenos silêncios carregam grandes entendimentos.",
        "Busque autenticidade nas relações. Mostre-se como realmente é — inclusive nas vulnerabilidades. Quando você permite que os outros vejam sua verdade, suas conexões se tornam genuínas."
    ],
  },
  "0000": {
    name: "Perfil Global 16 — O Despertar Emocional",
    descricao: [
      "Você está em um momento de reconhecimento e reconstrução emocional. Os resultados indicam que, por enquanto, ainda não domina as quatro competências fundamentais da inteligência emocional, o que pode se manifestar em dificuldades para compreender o que sente, reagir de forma equilibrada e se conectar com os outros de modo profundo e autêntico.",
        "Pode ser que suas emoções pareçam confusas, intensas ou descontroladas em alguns momentos — ora se acumulando em silêncio, ora explodindo sem aviso. Talvez sinta dificuldade em se expressar, entender o ponto de vista dos outros ou construir relações que tragam estabilidade. E, em certos dias, pode até pensar que “não nasceu para lidar bem com emoções”.",
        "Mas nada disso é uma sentença. Pelo contrário: esse perfil representa o primeiro degrau do autodesenvolvimento emocional, e, portanto, é o mais importante. Toda transformação começa pela consciência de que algo precisa mudar. O simples fato de você ter feito este teste e chegado até aqui já é o sinal de que o processo de despertar começou.",
        "Seu caminho agora é o da descoberta — aprender a nomear o que sente, compreender como isso afeta suas atitudes e desenvolver novas formas de reagir e se relacionar. A boa notícia é que inteligência emocional é uma habilidade treinável, e o progresso costuma ser rápido quando há intenção genuína de evoluir."
    ],
    orientacoes: [
      "Comece pelo autoconhecimento simples. Reserve cinco minutos por dia para refletir: “O que aconteceu hoje que me fez sentir bem?” “O que me incomodou?” Esse exercício básico abre o primeiro portal da autoconsciência.",
        "Pratique o silêncio emocional, não o silêncio da fuga. Quando estiver irritado, ansioso ou triste, evite agir no impulso. Respire fundo, conte até dez e só então decida o que fazer. Esse pequeno hábito é o embrião do autocontrole.",
        "Observe as pessoas ao seu redor. Tente perceber o que elas sentem pelas expressões, tons de voz e gestos. Isso vai fortalecer gradualmente sua empatia e capacidade de leitura emocional.",
        "Crie pequenas pontes de comunicação. Diga mais “obrigado”, “me desculpe” e “como você está?”. São palavras simples, mas que constroem confiança e abrem espaço para relações mais humanas.",
        "Busque apoio e aprendizado. Ler sobre emoções, fazer terapia ou participar de grupos de autodesenvolvimento pode acelerar muito sua evolução. O importante é não caminhar sozinho — crescer emocionalmente é também aprender a ser acompanhado."
    ],
  },
};
