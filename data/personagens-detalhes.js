// ====== LOTE 1: dados expandidos dos personagens principais ======
// objeto indexado por slug, com os campos ricos (bioFases, aparencia,
// transformacoes, arcos, relacionamentos). o resto (intro, infobox, habilidades,
// curiosidades) continua vindo do personagens.js normal.

const expandidos = {

  "naruto-uzumaki": {
    nomeJapones: "うずまき ナルト",
    apelidos: "Herói de Konoha, Criança da Profecia",
    status: "Vivo",
    idade: "17 (Parte II) · 32 (Boruto)",
    tipoSanguineo: "B",
    kekkeiGenkai: "—",
    ocupacao: "Sétimo Hokage",
    dubladores: "Junko Takeuchi (JP) · Úrsula Bezerra (BR)",
    habilidadesCat: [
      { categoria: "Ninjutsu", texto: "Mestre do Kage Bunshin, que usa em quantidades absurdas graças ao chakra imenso. Combina os clones com o Rasengan pra criar variações como o Rasenshuriken." },
      { categoria: "Senjutsu (Modo Sábio)", texto: "Aprendeu a absorver energia natural no Monte Myōboku, amplificando força, velocidade e percepção." },
      { categoria: "Jinchūriki", texto: "Portador de Kurama, a Raposa de Nove Caudas. Depois de fazer as pazes com ela, acessa o Modo Chakra do Biju e o Modo Seis Caminhos." },
      { categoria: "Estamina", texto: "Reservas de chakra colossais, herança do Clã Uzumaki somada ao chakra de Kurama." }
    ],
    naturezas: ["Vento", "Fogo", "Água", "Terra", "Raio", "Yin-Yang"],
    invocacoes: ["Sapos do Monte Myōboku (Gamabunta, Gamakichi)"],
    equipamentos: ["Kunai", "Shuriken", "Pergaminhos de selamento"],
    tecnicas: [
      { nome: "Kage Bunshin no Jutsu",    classe: "Ninjutsu", rank: "B", tipo: "Suplementar" },
      { nome: "Rasengan",                 classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Rasenshuriken (Vento)",    classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Ōdama Rasengan",           classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Bijūdama (Bola da Besta)", classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 4.0, "Genjutsu": 2.0, "Inteligência": 3.5,
      "Força": 4.0, "Velocidade": 4.0, "Estamina": 5.0, "Selos de mão": 4.5
    },
    citacoes: [
      "Eu nunca volto atrás na minha palavra. Esse é o meu jeito ninja!",
      "Quando alguém tem algo importante que quer proteger, é aí que se torna verdadeiramente forte."
    ],
    galeria: [
      "/assets/images/galeria/naruto-1.jpg",
      "/assets/images/galeria/naruto-2.jpg",
      "/assets/images/galeria/naruto-3.jpg"
    ],
    bioFases: [
      { titulo: "Infância", texto: "Nasceu na noite em que a Raposa de Nove Caudas atacou Konoha. Minato, seu pai, selou Kurama dentro do recém-nascido e morreu junto com Kushina nessa noite. Cresceu órfão e rejeitado, visto pela aldeia como o próprio demônio que carregava." },
      { titulo: "Time 7", texto: "Entrou no Time 7 com Sasuke e Sakura, sob comando de Kakashi. Na missão do País das Ondas, contra Zabuza e Haku, formou a base da sua visão de nunca abandonar um companheiro." },
      { titulo: "Treinamento com Jiraiya", texto: "Passou dois anos e meio viajando e treinando com Jiraiya. Voltou muito mais forte, dominando o Rasengan e começando a controlar o chakra de Kurama." },
      { titulo: "Batalha contra Pain", texto: "Depois que Pain arrasou Konoha, Naruto aprendeu o Modo Sábio e derrotou os seis corpos. No fim, escolheu perdoar Nagato em vez de se vingar pela morte de Jiraiya — e a aldeia inteira passou a reconhecê-lo como herói." },
      { titulo: "Quarta Guerra Ninja", texto: "Fez as pazes com Kurama, recebeu o chakra de todos os Bijus e o poder dos Seis Caminhos de Hagoromo. Junto com Sasuke, derrotou Madara e Kaguya. Anos depois se tornou o Sétimo Hokage." }
    ],
    aparencia: "Cabelo loiro espetado, olhos azuis e as marcas de bigode nas bochechas vindas do chakra de Kurama. Na Parte I usa o agasalho laranja e azul; na Parte II, laranja e preto. Durante a guerra veste um casaco amarelo com chamas na borda, herança visual do pai.",
    transformacoes: [
      { nome: "Modo Inicial da Raposa", desc: "Manto vermelho de chakra com caudas. Nas primeiras versões perdia o controle para o ódio de Kurama." },
      { nome: "Modo Sábio", desc: "Pupilas horizontais alaranjadas. Primeiro estado totalmente controlado, com sentidos e força amplificados." },
      { nome: "Modo Chakra do Biju", desc: "Parceria real com Kurama. Manto dourado estável e muito mais poderoso." },
      { nome: "Modo Seis Caminhos Sábio", desc: "O ápice. Soma Kurama, o chakra dos Bijus e o poder de Hagoromo. Olhos dourados, capaz de voar e usar o Jutsu da Verdade." }
    ],
    arcos: [
      { nome: "País das Ondas", desc: "Primeira missão séria. Zabuza e Haku ensinam o peso de ser ninja." },
      { nome: "Exames Chunin", desc: "Derrota Neji e tem o primeiro contato real com Gaara." },
      { nome: "Resgate do Sasuke", desc: "Sasuke parte para Orochimaru. Batalha no Vale do Fim encerra a Parte I." },
      { nome: "Invasão de Pain", desc: "O auge da Parte II — Modo Sábio, vitória sobre Pain e reconhecimento da aldeia." },
      { nome: "Quarta Guerra Ninja", desc: "Arco final ao lado de Sasuke contra Madara, Obito e Kaguya." }
    ],
    relacionamentos: [
      { nome: "Sasuke Uchiha", texto: "Rival, melhor amigo e quase um irmão. Naruto nunca desistiu dele, mesmo quando o mundo inteiro o tratava como inimigo." },
      { nome: "Jiraiya", texto: "A figura paterna mais presente da sua vida. A morte do mestre foi o golpe mais duro da jornada." },
      { nome: "Kurama", texto: "De prisioneiro odiado a melhor amigo. Uma das relações mais bonitas da série." },
      { nome: "Hinata Hyuga", texto: "Quem o amou e acreditou nele desde o começo. Mais tarde, sua esposa e mãe de seus filhos." }
    ]
  },

  "sasuke-uchiha": {
    nomeJapones: "うちは サスケ",
    apelidos: "O Vingador, Sombra do Hokage",
    status: "Vivo",
    idade: "17 (Parte II) · 32 (Boruto)",
    tipoSanguineo: "AB",
    kekkeiGenkai: "Sharingan, Mangekyō Sharingan, Rinnegan",
    ocupacao: "Ninja errante de Konoha",
    dubladores: "Noriaki Sugiyama (JP)",
    habilidadesCat: [
      { categoria: "Dōjutsu", texto: "Domina o Sharingan e, depois da morte de Itachi, o Mangekyō (Amaterasu, Susanoo). Recebe o Rinnegan de Hagoromo, ganhando poder sobre o espaço." },
      { categoria: "Ninjutsu", texto: "Elite no elemento Raio (Chidori e variações) e Fogo. Combina o Chidori com o Sharingan pra prever e cortar o adversário." },
      { categoria: "Kenjutsu", texto: "Exímio espadachim; usa a espada Kusanagi carregada de chakra elétrico." },
      { categoria: "Inteligência", texto: "Frio e analítico em combate, lê o campo de batalha e monta contra-ataques com precisão." }
    ],
    naturezas: ["Fogo", "Raio", "Vento", "Água", "Terra", "Yin-Yang"],
    invocacoes: ["Cobras (Aoda)", "Falcões (Garuda)"],
    equipamentos: ["Espada Kusanagi", "Kunai", "Shuriken"],
    tecnicas: [
      { nome: "Katon: Gōkakyū no Jutsu", classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" },
      { nome: "Chidori",                 classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Kirin",                   classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Amaterasu",               classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Susanoo",                 classe: "Ninjutsu", rank: "S", tipo: "Defensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 3.5, "Genjutsu": 4.0, "Inteligência": 4.0,
      "Força": 3.5, "Velocidade": 5.0, "Estamina": 3.0, "Selos de mão": 4.0
    },
    citacoes: [
      "Eu tenho uma ambição: restaurar meu clã e matar um certo homem.",
      "Você é meu melhor amigo."
    ],
    galeria: [
      "/assets/images/galeria/sasuke-1.jpg",
      "/assets/images/galeria/sasuke-2.jpg",
      "/assets/images/galeria/sasuke-3.jpg"
    ],
    bioFases: [
      { titulo: "O massacre", texto: "Cresceu como prodígio do Clã Uchiha, admirando o irmão Itachi. Tudo desmoronou na noite em que Itachi exterminou o clã inteiro e o deixou vivo — plantando nele o ódio que guiaria sua vida." },
      { titulo: "Busca por poder", texto: "Obcecado por vingança, abandonou Konoha e foi atrás de Orochimaru em troca de força. Cortou laços com o Time 7 no Vale do Fim." },
      { titulo: "Vingança contra Itachi", texto: "Formou o time Taka e finalmente enfrentou Itachi. Só depois da morte do irmão descobriu a verdade: Itachi era um herói que carregou a culpa sozinho para protegê-lo." },
      { titulo: "Redenção", texto: "Mergulhou no ódio contra Konoha, mas acabou lutando ao lado de Naruto na guerra. Depois do confronto final no Vale do Fim, aceitou a derrota e escolheu reconstruir a própria vida." }
    ],
    aparencia: "Cabelo escuro arrepiado atrás, pele clara e olhar sério. Na Parte II usa roupas mais soltas estilo Orochimaru; no fim da série adota um manto de viajante. O Sharingan e depois o Rinnegan marcam seus olhos.",
    transformacoes: [
      { nome: "Sharingan", desc: "Dojutsu do clã que copia jutsus e prevê movimentos." },
      { nome: "Mangekyou Sharingan", desc: "Desbloqueia Amaterasu e Susanoo após a morte de Itachi." },
      { nome: "Rinnegan", desc: "Recebido de Hagoromo, dá a ele poder sobre o espaço e a percepção absoluta." }
    ],
    arcos: [
      { nome: "Resgate do Sasuke", desc: "Sua partida para Orochimaru move toda a Parte I." },
      { nome: "Caçada a Itachi", desc: "O confronto com o irmão e a revelação que muda tudo." },
      { nome: "Quarta Guerra Ninja", desc: "Volta a lutar ao lado de Naruto contra inimigos em comum." }
    ],
    relacionamentos: [
      { nome: "Naruto Uzumaki", texto: "O elo que ele tentou cortar mas nunca conseguiu. Os dois lados da mesma moeda." },
      { nome: "Itachi Uchiha", texto: "O irmão que odiou por anos e depois entendeu ser o maior protetor que teve." },
      { nome: "Sakura Haruno", texto: "Companheira de time que sempre o amou. Mais tarde, sua esposa." }
    ]
  },

  "sakura-haruno": {
    nomeJapones: "春野 サクラ",
    apelidos: "—",
    status: "Viva",
    idade: "17 (Parte II) · 32 (Boruto)",
    tipoSanguineo: "O",
    kekkeiGenkai: "—",
    ocupacao: "Ninja médica, Diretora do Hospital de Konoha",
    dubladores: "Chie Nakamura (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu Médico", texto: "Aprendiz de Tsunade, tornou-se uma das melhores médicas do mundo ninja, capaz de curar ferimentos graves e operar com controle de chakra perfeito." },
      { categoria: "Força Sobre-Humana", texto: "Concentra chakra nos punhos pra liberar no impacto, destruindo o chão e adversários com um único golpe." },
      { categoria: "Selo Byakugō", texto: "Armazena chakra por anos na testa; ao liberar, regenera o próprio corpo e potencializa tudo." },
      { categoria: "Inteligência", texto: "Excelente controle de chakra e raciocínio analítico, essenciais pro trabalho médico e pra desvendar venenos." }
    ],
    naturezas: ["Terra", "Água", "Fogo", "Yin"],
    invocacoes: ["Katsuyu (a Lesma)"],
    equipamentos: ["Kunai", "Shuriken", "Bolsa médica"],
    tecnicas: [
      { nome: "Shōsen Jutsu (Cura)",      classe: "Ninjutsu", rank: "A", tipo: "Suplementar" },
      { nome: "Ōkashō (Punho de Chakra)", classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Selo Yin: Byakugō",        classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Invocação: Katsuyu",       classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 3.5, "Genjutsu": 3.5, "Inteligência": 4.5,
      "Força": 5.0, "Velocidade": 3.5, "Estamina": 3.0, "Selos de mão": 4.0
    },
    citacoes: [
      "Shannaro!",
      "Eu não sou mais a garota que só ficava olhando as costas de vocês."
    ],
    galeria: [
      "/assets/images/galeria/sakura-1.jpg",
      "/assets/images/galeria/sakura-2.jpg",
      "/assets/images/galeria/sakura-3.jpg"
    ],
    bioFases: [
      { titulo: "Início no Time 7", texto: "Entrou na equipe mais focada na aparência e na paixão por Sasuke do que no treino. Era a mais frágil dos três no começo." },
      { titulo: "Treino com Tsunade", texto: "Tornou-se aprendiz da Quinta Hokage e descobriu um talento enorme para ninjutsu médico e controle de chakra, ganhando força física descomunal." },
      { titulo: "Maturidade", texto: "Na guerra, foi peça-chave como médica e lutou de igual para igual ao lado de Naruto e Sasuke, chegando a desbloquear o Selo Byakugō." }
    ],
    aparencia: "Cabelo rosa e testa marcante, que ela tinha vergonha quando criança. Na Parte II usa um colete vermelho e luvas, e depois exibe o losango do Selo Byakugō na testa.",
    relacionamentos: [
      { nome: "Tsunade", texto: "Mestra que a transformou de aluna comum em uma das melhores médicas do mundo ninja." },
      { nome: "Sasuke Uchiha", texto: "Amor de infância que atravessou toda a série. Mais tarde, seu marido." }
    ]
  },

  "kakashi-hatake": {
    nomeJapones: "はたけ カカシ",
    apelidos: "Kakashi do Sharingan, Ninja Copiador",
    status: "Vivo",
    idade: "30 (Parte II)",
    tipoSanguineo: "O",
    kekkeiGenkai: "Sharingan (implantado)",
    ocupacao: "Sexto Hokage (aposentado)",
    dubladores: "Kazuhiko Inoue (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu", texto: "Conhecido por ter copiado mais de mil técnicas com o Sharingan. Criou o Raikiri, sua versão do Chidori feita de raio puro." },
      { categoria: "Dōjutsu (Kamui)", texto: "Com o Mangekyō, teleporta objetos e a si mesmo pra outra dimensão — usado tanto pra ataque quanto pra defesa." },
      { categoria: "Inteligência", texto: "Estrategista frio e leitor de batalha excepcional; considerado mais esperto que Shikamaru em campo." },
      { categoria: "Todas as naturezas", texto: "Domina as cinco naturezas de chakra, o que o torna versátil pra qualquer situação." }
    ],
    naturezas: ["Raio", "Água", "Fogo", "Terra", "Vento", "Yin", "Yang"],
    invocacoes: ["Cães ninja (Pakkun e a matilha)"],
    equipamentos: ["Kunai", "Shuriken", "Livro Icha Icha"],
    tecnicas: [
      { nome: "Chidori",                  classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Raikiri",                  classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Kamui",                    classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Katon: Gōkakyū no Jutsu",  classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" },
      { nome: "Kuchiyose (Cães ninja)",   classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 4.5, "Genjutsu": 4.5, "Inteligência": 5.0,
      "Força": 3.5, "Velocidade": 4.5, "Estamina": 4.0, "Selos de mão": 4.0
    },
    citacoes: [
      "Aqueles que quebram as regras são lixo, mas aqueles que abandonam seus amigos são piores que lixo.",
      "No mundo ninja, quem não tem talento compensa com esforço."
    ],
    galeria: [
      "/assets/images/galeria/kakashi-1.jpg",
      "/assets/images/galeria/kakashi-2.jpg",
      "/assets/images/galeria/kakashi-3.jpg"
    ],
    bioFases: [
      { titulo: "Prodígio precoce", texto: "Virou Chunin aos 6 anos. Perdeu o pai cedo e carregou esse peso por muito tempo." },
      { titulo: "A morte de Obito", texto: "Numa missão de guerra, Obito foi dado como morto e doou o Sharingan a Kakashi. Pouco depois, Kakashi acabou matando Rin sem querer — traumas que moldaram quem ele se tornou." },
      { titulo: "Sensei do Time 7", texto: "Assumiu Naruto, Sasuke e Sakura e os formou nos ninjas que mudariam o mundo." },
      { titulo: "Sexto Hokage", texto: "Depois da guerra, assumiu o cargo de Hokage e o entregou a Naruto quando chegou a hora." }
    ],
    aparencia: "Cabelo prateado, máscara cobrindo metade do rosto e a bandana inclinada sobre o olho com o Sharingan. Sempre com um livro Icha Icha na mão.",
    relacionamentos: [
      { nome: "Obito Uchiha", texto: "Amigo de time cuja morte (e o olho doado) o assombrou por anos — até o reencontro como inimigo." },
      { nome: "Time 7", texto: "Foi figura paterna para Naruto, Sasuke e Sakura quando nenhum deles tinha a quem recorrer." }
    ]
  },

  "itachi-uchiha": {
    nomeJapones: "うちは イタチ",
    apelidos: "O Gênio dos Uchiha",
    status: "Morto",
    idade: "21 (Parte II)",
    tipoSanguineo: "AB",
    kekkeiGenkai: "Sharingan, Mangekyō Sharingan",
    ocupacao: "Ninja da Akatsuki (ex-Anbu de Konoha)",
    dubladores: "Hideo Ishikawa (JP)",
    habilidadesCat: [
      { categoria: "Genjutsu", texto: "O maior ilusionista da série. O Tsukuyomi prende a mente do alvo num mundo onde Itachi controla o tempo e o espaço." },
      { categoria: "Dōjutsu (Mangekyō)", texto: "Usa Amaterasu (chamas negras inextinguíveis) e o Susanoo, uma armadura espectral com a Espada Totsuka e o Espelho Yata." },
      { categoria: "Ninjutsu", texto: "Domina Fogo e Água em alto nível, além de shurikenjutsu tão preciso que parece pré-cognição." },
      { categoria: "Inteligência", texto: "Um dos gênios táticos absolutos do mundo ninja; planejou a própria morte pra proteger Sasuke e a vila." }
    ],
    naturezas: ["Fogo", "Água", "Vento", "Terra", "Yin", "Yang"],
    invocacoes: ["Corvos"],
    equipamentos: ["Kunai", "Shuriken", "Corvos com clones"],
    tecnicas: [
      { nome: "Katon: Gōkakyū no Jutsu", classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" },
      { nome: "Tsukuyomi",               classe: "Genjutsu",  rank: "S", tipo: "Suplementar" },
      { nome: "Amaterasu",               classe: "Ninjutsu",  rank: "S", tipo: "Ofensivo" },
      { nome: "Susanoo",                 classe: "Ninjutsu",  rank: "S", tipo: "Defensivo" },
      { nome: "Izanami",                 classe: "Genjutsu",  rank: "S", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 4.5, "Genjutsu": 5.0, "Inteligência": 5.0,
      "Força": 3.5, "Velocidade": 5.0, "Estamina": 3.5, "Selos de mão": 5.0
    },
    citacoes: [
      "Aqueles que não conseguem reconhecer a verdadeira força nunca conhecerão a paz interior.",
      "Me perdoe, Sasuke... isto é o fim."
    ],
    galeria: [
      "/assets/images/galeria/itachi-1.jpg",
      "/assets/images/galeria/itachi-2.jpg",
      "/assets/images/galeria/itachi-3.jpg"
    ],
    bioFases: [
      { titulo: "O prodígio", texto: "Chunin aos 10, capitão Anbu aos 13. Talvez o maior gênio que o Clã Uchiha já produziu." },
      { titulo: "O massacre", texto: "Quando o clã planejou um golpe contra Konoha, Itachi foi colocado numa escolha impossível e aceitou eliminar a própria família para evitar uma guerra civil — poupando apenas Sasuke." },
      { titulo: "Vilão por escolha", texto: "Entrou na Akatsuki e viveu como traidor aos olhos de todos, inclusive do irmão, esperando o dia em que Sasuke o derrotaria e seria visto como herói da aldeia." }
    ],
    aparencia: "Cabelo escuro preso num rabo baixo, marcas de cansaço sob os olhos e o manto de nuvens vermelhas da Akatsuki.",
    relacionamentos: [
      { nome: "Sasuke Uchiha", texto: "O irmão por quem sacrificou absolutamente tudo — inclusive a própria reputação." },
      { nome: "Shisui Uchiha", texto: "Melhor amigo, cuja morte e cujo olho foram decisivos na história do clã." }
    ]
  },

  "gaara": {
    nomeJapones: "我愛羅",
    apelidos: "Gaara do Deserto",
    status: "Vivo",
    idade: "15 (Parte II)",
    tipoSanguineo: "AB",
    kekkeiGenkai: "—",
    ocupacao: "Quinto Kazekage",
    dubladores: "Akira Ishida (JP)",
    habilidadesCat: [
      { categoria: "Manipulação de Areia", texto: "Controla areia à vontade, que o protege automaticamente de ataques (a Defesa Absoluta) sem ele precisar reagir." },
      { categoria: "Ninjutsu", texto: "Prende e esmaga adversários com o Caixão de Areia, e cria estruturas defensivas colossais quando necessário." },
      { categoria: "Liderança", texto: "O Kage mais jovem da história; tornou-se um líder respeitado e peça-chave da Aliança Shinobi." }
    ],
    naturezas: ["Vento", "Terra"],
    equipamentos: ["Cabaça de areia"],
    tecnicas: [
      { nome: "Areia da Defesa Absoluta",         classe: "Ninjutsu", rank: "—", tipo: "Defensivo" },
      { nome: "Caixão de Areia (Sabaku Kyū)",     classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Funeral do Deserto (Sabaku Sōsō)", classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Grande Mausoléu de Areia",          classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 2.0, "Genjutsu": 2.5, "Inteligência": 4.0,
      "Força": 2.0, "Velocidade": 3.0, "Estamina": 3.5, "Selos de mão": 3.5
    },
    citacoes: [
      "Eu amo apenas a mim mesmo e luto apenas por mim.",
      "Um lugar onde alguém precisa de você... esse é o seu verdadeiro lar."
    ],
    galeria: [
      "/assets/images/galeria/gaara-1.jpg",
      "/assets/images/galeria/gaara-2.jpg",
      "/assets/images/galeria/gaara-3.jpg"
    ],
    bioFases: [
      { titulo: "A arma de Suna", texto: "Nasceu jinchuriki do Shukaku, criado para ser uma arma. Rejeitado pelo pai e incapaz de dormir sem perder o controle, cresceu acreditando que só existia para matar." },
      { titulo: "Mudança após Naruto", texto: "A derrota e a conversa com Naruto no Exame Chunin plantaram nele a ideia de que existir podia ter outro sentido além da violência." },
      { titulo: "Quinto Kazekage", texto: "Tornou-se o Kage mais jovem da história. Foi capturado pela Akatsuki e teve o Shukaku extraído, sendo ressuscitado pelo sacrifício de Chiyo." }
    ],
    aparencia: "Cabelo vermelho, olhos contornados de escuro pela insônia e o kanji 'amor' na testa. Carrega sempre a cabaça de areia nas costas.",
    relacionamentos: [
      { nome: "Naruto Uzumaki", texto: "O primeiro a entendê-lo de verdade e a mostrar que solidão não precisa virar ódio." },
      { nome: "Temari e Kankuro", texto: "Irmãos que temiam Gaara no início e depois se tornaram seu apoio mais próximo." }
    ]
  },

  "jiraiya": {
    nomeJapones: "自来也",
    apelidos: "Eremita Pervertido (Ero-Sennin), Sannin dos Sapos",
    status: "Morto",
    idade: "54 (Parte II)",
    tipoSanguineo: "B",
    kekkeiGenkai: "—",
    ocupacao: "Um dos Três Sannin, autor",
    dubladores: "Hōchū Ōtsuka (JP)",
    habilidadesCat: [
      { categoria: "Senjutsu (Modo Sábio)", texto: "Aprendeu senjutsu no Monte Myōboku, fundindo-se aos sapos Fukasaku e Shima pra amplificar drasticamente força e poder." },
      { categoria: "Ninjutsu", texto: "Usa uma variedade enorme de técnicas com grande potência, sobretudo com óleo de sapo e fogo." },
      { categoria: "Fūinjutsu", texto: "Especialista em selos de alto nível, herança do estudo com os sapos e do próprio talento." }
    ],
    naturezas: ["Fogo", "Terra", "Água", "Vento", "Yang"],
    invocacoes: ["Sapos do Monte Myōboku (Gamabunta)"],
    equipamentos: ["Pergaminhos", "Óleo de sapo"],
    tecnicas: [
      { nome: "Rasengan",                        classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Modo Sábio (Senpō)",              classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Bala de Óleo de Sapo Flamejante", classe: "Ninjutsu", rank: "B", tipo: "Ofensivo" },
      { nome: "Invocação: Gamabunta",             classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 4.5, "Genjutsu": 4.0, "Inteligência": 4.5,
      "Força": 4.5, "Velocidade": 4.0, "Estamina": 5.0, "Selos de mão": 4.0
    },
    citacoes: [
      "Um verdadeiro ninja é aquele que suporta a dor até o fim.",
      "Quando as pessoas se ferem, aprendem a odiar. Mas conhecer a dor também permite ser gentil."
    ],
    galeria: [
      "/assets/images/galeria/jiraiya-1.jpg",
      "/assets/images/galeria/jiraiya-2.jpg",
      "/assets/images/galeria/jiraiya-3.jpg"
    ],
    bioFases: [
      { titulo: "Um dos Sannin", texto: "Treinou sob Hiruzen junto com Tsunade e Orochimaru. Os três viraram lenda na guerra." },
      { titulo: "Mestre de gerações", texto: "Treinou Minato e, anos depois, Naruto. Também treinou três órfãos de Ame — entre eles Nagato, o futuro Pain." },
      { titulo: "Morte em Ame", texto: "Foi investigar o líder da Akatsuki e morreu lutando contra Pain, mas conseguiu enviar uma mensagem decisiva antes do fim." }
    ],
    relacionamentos: [
      { nome: "Naruto Uzumaki", texto: "Afilhado e aluno. Jiraiya viu nele a esperança que depositou no mundo." },
      { nome: "Tsunade", texto: "Companheira de equipe por quem nutria sentimentos a vida toda." }
    ]
  },

  "tsunade": {
    nomeJapones: "綱手",
    apelidos: "Princesa Lesma, a Sannin",
    status: "Viva",
    idade: "54 (Parte II)",
    tipoSanguineo: "B",
    kekkeiGenkai: "—",
    ocupacao: "Quinta Hokage",
    dubladores: "Masako Katsuki (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu Médico", texto: "A maior médica do mundo ninja; capaz de curar ferimentos fatais e reviver tecidos que outros dariam por perdidos." },
      { categoria: "Força Sobre-Humana", texto: "Concentra chakra nos punhos e libera no impacto, capaz de rachar o solo e demolir estruturas com um golpe." },
      { categoria: "Selo Byakugō", texto: "Armazena chakra por anos na testa; ao liberar, regenera o corpo continuamente durante a batalha." }
    ],
    naturezas: ["Terra", "Água", "Fogo"],
    invocacoes: ["Katsuyu (a Lesma)"],
    equipamentos: [],
    tecnicas: [
      { nome: "Selo de Criação: Byakugō",      classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Força Sobre-Humana",             classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Ninjutsu Médico (Ranshinshō)",   classe: "Ninjutsu", rank: "A", tipo: "Suplementar" },
      { nome: "Invocação: Katsuyu",              classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 5.0, "Genjutsu": 3.0, "Inteligência": 4.5,
      "Força": 5.0, "Velocidade": 4.0, "Estamina": 3.5, "Selos de mão": 5.0
    },
    citacoes: [
      "Não existe nada mais precioso do que a vida.",
      "A vontade do fogo é o que mantém esta vila viva."
    ],
    galeria: [
      "/assets/images/galeria/tsunade-1.jpg",
      "/assets/images/galeria/tsunade-2.jpg",
      "/assets/images/galeria/tsunade-3.jpg"
    ],
    bioFases: [
      { titulo: "Neta do Primeiro Hokage", texto: "Cresceu sob o peso do nome Senju. Perdeu o irmão Nawaki e o amado Dan na guerra, o que lhe deixou um trauma profundo com sangue." },
      { titulo: "Anos longe de Konoha", texto: "Vagou pelo mundo apostando e bebendo, fugindo das lembranças, até Naruto convencê-la a voltar." },
      { titulo: "Quinta Hokage", texto: "Assumiu o cargo e liderou Konoha durante os anos mais turbulentos, incluindo a invasão de Pain, quando se esgotou protegendo a aldeia." }
    ],
    relacionamentos: [
      { nome: "Naruto Uzumaki", texto: "Quem a tirou da depressão e devolveu sua fé na vontade do fogo." },
      { nome: "Sakura Haruno", texto: "Aluna que treinou e que acabou superando-a como médica." }
    ]
  },

  // ====== LOTE 2: Time 8, Time 10 e Time Guy ======

  "hinata-hyuga": {
    nomeJapones: "日向 ヒナタ",
    apelidos: "—",
    status: "Viva",
    idade: "16 (Parte II)",
    tipoSanguineo: "A",
    kekkeiGenkai: "Byakugan",
    ocupacao: "Kunoichi do Clã Hyūga",
    dubladores: "Nana Mizuki (JP)",
    habilidadesCat: [
      { categoria: "Byakugan", texto: "O dōjutsu do Clã Hyūga dá visão quase 360°, enxerga a rede de chakra do adversário e vê através de obstáculos." },
      { categoria: "Punho Gentil (Taijutsu)", texto: "Ataca os pontos de chakra (tenketsu) do inimigo, causando dano interno grave com toques precisos." },
      { categoria: "Controle de Chakra", texto: "Controle refinado que permite técnicas próprias, como os Leões Gêmeos de chakra nas mãos." }
    ],
    equipamentos: ["Kunai", "Shuriken"],
    tecnicas: [
      { nome: "Punho Gentil (Jūken)",           classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "64 Palmas do Hakke",             classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Leões Gêmeos (Jūhō Sōshiken)",  classe: "Taijutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Byakugan",                       classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 3.5, "Taijutsu": 3.5, "Genjutsu": 3.0, "Inteligência": 3.5,
      "Força": 2.5, "Velocidade": 3.0, "Estamina": 3.0, "Selos de mão": 3.5
    },
    citacoes: [
      "Eu também nunca volto atrás na minha palavra... porque esse é o meu jeito ninja!",
      "Eu costumava sempre correr atrás de você... só queria te alcançar."
    ],
    galeria: [
      "/assets/images/galeria/hinata-1.jpg",
      "/assets/images/galeria/hinata-2.jpg",
      "/assets/images/galeria/hinata-3.jpg"
    ],
    bioFases: [
      { titulo: "A herdeira rejeitada", texto: "Filha primogênita de Hiashi, sempre foi considerada fraca demais para liderar o Clã Hyuga. O pai chegou a pedir que ela fosse transferida para o ramo secundário, incapaz de enxergar o que havia dentro dela." },
      { titulo: "A força silenciosa", texto: "Enquanto todos duvidavam dela, Hinata treinava em segredo — motivada por Naruto, o único que nunca desistia. Na batalha contra Neji no Exame Chunin, ela foi a única a não se intimidar com a frieza do primo, mesmo levando a pior." },
      { titulo: "O momento de coragem", texto: "Quando Pain destruiu Konoha e jogou Naruto ao chão, Hinata foi a única que se levantou para defendê-lo sozinha — sabendo que perderia. Esse foi o momento que definiu quem ela realmente era: não fraca, mas corajosa de um jeito diferente." },
      { titulo: "Maturidade e família", texto: "Na Quarta Guerra desenvolveu o Gentle Step Twin Lion Fists, mostrando que evoluiu além do que o clã esperava. Casou-se com Naruto e se tornou mãe de Boruto e Himawari." }
    ],
    aparencia: "Cabelo roxo escuro curto na Parte I, mais longo na Parte II. Olhos brancos característicos do Clã Hyuga, sem pupila visível. Na Parte I usa um casaco comprido de cor creme; na Parte II adota um visual mais sóbrio com jaqueta lilás.",
    relacionamentos: [
      { nome: "Naruto Uzumaki", texto: "A pessoa que a inspirou desde antes de serem companheiros. Amou ele antes de qualquer reconhecimento e foi a primeira a defendê-lo publicamente quando todos duvidavam." },
      { nome: "Neji Hyuga", texto: "Primo e rival de infância que a subestimava. A morte dele na guerra foi um dos momentos mais duros para ela e para Naruto." },
      { nome: "Hiashi Hyuga", texto: "O pai severo que a considerava indigna. Com o tempo reconheceu seu valor, mas a cicatriz demorou a curar." }
    ]
  },

  "kiba-inuzuka": {
    nomeJapones: "犬塚 キバ",
    apelidos: "—",
    status: "Vivo",
    idade: "16 (Parte II)",
    tipoSanguineo: "B",
    kekkeiGenkai: "—",
    ocupacao: "Ninja do Clã Inuzuka, parceiro de Akamaru",
    dubladores: "Kōsuke Toriumi (JP)",
    habilidadesCat: [
      { categoria: "Taijutsu Combinado", texto: "Luta em perfeita sincronia com Akamaru, usando técnicas de rotação a alta velocidade que são quase impossíveis de acompanhar." },
      { categoria: "Sentidos Aguçados", texto: "Olfato e audição sobre-humanos, herança do Clã Inuzuka — consegue rastrear alvos a grande distância pelo cheiro." },
      { categoria: "Transformação Bestial", texto: "Tanto ele quanto Akamaru podem se transformar pra parecerem o mesmo ser e combinar ataques devastadores." }
    ],
    equipamentos: ["Kunai", "Shuriken", "Pílulas de chakra do clã"],
    tecnicas: [
      { nome: "Gatsūga (Presas Cruzadas)",        classe: "Taijutsu", rank: "B", tipo: "Ofensivo" },
      { nome: "Presas do Lobo (Gatenga)",         classe: "Taijutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Transformação Bestial (Dupla)",    classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "Akamaru e eu somos a combinação perfeita — ninguém nos vence no rastreamento.",
      "Eu vou ser Hokage antes do Naruto!"
    ],
    galeria: [
      "/assets/images/galeria/kiba-1.jpg",
      "/assets/images/galeria/kiba-2.jpg",
      "/assets/images/galeria/kiba-3.jpg"
    ],
    bioFases: [
      { titulo: "Criado entre nin-ken", texto: "Cresceu numa família de criadores de nin-ken onde o vínculo humano-animal é levado a sério. Recebeu Akamaru ainda filhote e os dois desenvolveram uma sincronia que vai além de parceiro de combate." },
      { titulo: "Exames Chunin", texto: "Sua batalha contra Naruto foi marcada pela arrogância — subestimou o rival e perdeu de um jeito que ficou gravado na memória da série inteira. Foi uma lição sobre não contar o jogo antes de terminar." },
      { titulo: "Crescimento no Shippuden", texto: "Amadureceu como ninja e como pessoa. Akamaru cresceu para um cão gigante, e as técnicas combinadas dos dois se tornaram muito mais destrutivas. Manteve o papel de rastreador do Time 8 em missões críticas." }
    ],
    aparencia: "Cabelo escuro e presos em duas mechas curtas. Marcas vermelhas no rosto no formato de presas, herança visual do clã. Sempre com Akamaru — primeiro no bolso do casaco, depois nas costas quando o cão cresceu.",
    relacionamentos: [
      { nome: "Akamaru", texto: "Mais do que parceiro de batalha. Os dois cresceram juntos e se comunicam sem precisar de palavras." },
      { nome: "Shino Aburame", texto: "Companheiro de equipe com personalidade completamente oposta — a mistura dos dois no campo funciona melhor do que parece." },
      { nome: "Hinata Hyuga", texto: "Colega de time por quem demonstra respeito e proteção genuína, mesmo sem muito alarde." }
    ]
  },

  "shino-aburame": {
    nomeJapones: "油女 シノ",
    apelidos: "—",
    status: "Vivo",
    idade: "16 (Parte II)",
    tipoSanguineo: "AB",
    kekkeiGenkai: "—",
    ocupacao: "Ninja do Clã Aburame, futuro professor da Academia",
    dubladores: "Shinji Kawada (JP)",
    habilidadesCat: [
      { categoria: "Insetos Kikaichu", texto: "Abriga colônias de insetos no próprio corpo, que se alimentam de chakra; usa-os pra rastrear, drenar e prender o inimigo." },
      { categoria: "Rastreamento", texto: "Deixa insetos-fêmea no alvo e segue o cheiro deles à distância — quase impossível fugir dele." },
      { categoria: "Estratégia", texto: "Calmo e analítico, prepara o campo com armadilhas de insetos antes que o adversário perceba." }
    ],
    equipamentos: ["Colônias de insetos no corpo"],
    tecnicas: [
      { nome: "Enxame de Insetos Destrutivos", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Clone de Insetos",              classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Prisão de Insetos",             classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 3.0, "Genjutsu": 1.5, "Inteligência": 3.5,
      "Força": 2.5, "Velocidade": 3.0, "Estamina": 3.5, "Selos de mão": 3.5
    },
    citacoes: [
      "Meus insetos drenam o chakra do inimigo, gota a gota.",
      "Um verdadeiro ninja ataca do lugar que ninguém espera."
    ],
    galeria: [
      "/assets/images/galeria/shino-1.jpg",
      "/assets/images/galeria/shino-2.jpg",
      "/assets/images/galeria/shino-3.jpg"
    ],
    bioFases: [
      { titulo: "O hospedeiro", texto: "Desde o nascimento, o corpo de Shino foi entregue aos insetos kikaichū — uma tradição do Clã Aburame. Os insetos vivem nele, se alimentam de seu chakra e recebem chakra em troca. Para Shino, eles são parceiros tanto quanto Akamaru é para Kiba." },
      { titulo: "Ninja de análise", texto: "Enquanto outros ninjas confiam em força bruta, Shino pensa em sistemas. Suas batalhas são guerras de informação: rastrear, cercar, drenar. Venceu quase todas as suas batalhas sem que o adversário entendesse o que aconteceu." },
      { titulo: "Professor em Boruto", texto: "Tornou-se professor na Academia de Konoha — o que faz sentido, dado o quanto ele valoriza conhecimento e metodologia. Curiosamente, ainda sofre por ser ignorado mesmo pelos alunos." }
    ],
    aparencia: "Óculos escuros que nunca tira. Casaco com gola alta cobrindo o rosto abaixo dos olhos, e capuz que esconde os cabelos. A aparência fechada é intencional — Shino raramente expõe mais do que o necessário.",
    relacionamentos: [
      { nome: "Kiba Inuzuka", texto: "O contraste perfeito: onde Kiba é barulhento e impulsivo, Shino é quieto e calculista. No campo isso se complementa mais do que se atrapalha." },
      { nome: "Kurenai Yuhi", texto: "Sensei que soube reconhecer o valor do estilo analítico de Shino sem tentar mudar quem ele é." }
    ]
  },

  "shikamaru-nara": {
    nomeJapones: "奈良 シカマル",
    apelidos: "O Estrategista de Konoha",
    status: "Vivo",
    idade: "16 (Parte II)",
    tipoSanguineo: "AB",
    kekkeiGenkai: "—",
    ocupacao: "Jōnin, conselheiro do Hokage",
    dubladores: "Shōtarō Morikubo (JP)",
    habilidadesCat: [
      { categoria: "Técnicas de Sombra", texto: "Herança do Clã Nara: manipula a própria sombra pra prender, imobilizar e até controlar os movimentos do adversário." },
      { categoria: "Inteligência", texto: "QI acima de 200. Monta planos a dezenas de passos de distância e raramente é pego de surpresa — o cérebro tático da vila." },
      { categoria: "Estratégia", texto: "Prefere evitar conflito, mas quando luta, transforma o campo de batalha inteiro numa armadilha calculada." }
    ],
    equipamentos: ["Kunai", "Pergaminhos táticos"],
    tecnicas: [
      { nome: "Imitação de Sombras (Kagemane)",  classe: "Ninjutsu", rank: "C", tipo: "Suplementar" },
      { nome: "Costura de Sombras (Kage Nui)",   classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Estrangulamento de Sombras",      classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 3.0, "Taijutsu": 2.0, "Genjutsu": 2.5, "Inteligência": 5.0,
      "Força": 2.0, "Velocidade": 3.0, "Estamina": 2.5, "Selos de mão": 3.5
    },
    citacoes: [
      "Que saco...",
      "Eu já pensei em cem passos à sua frente."
    ],
    galeria: [
      "/assets/images/galeria/shikamaru-1.jpg",
      "/assets/images/galeria/shikamaru-2.jpg",
      "/assets/images/galeria/shikamaru-3.jpg"
    ],
    bioFases: [
      { titulo: "O gênio relutante", texto: "QI acima de 200, mas passou a vida fingindo que preferia assistir nuvens a qualquer coisa séria. A preguiça era real, mas também era uma defesa — Shikamaru via o peso das decisões antes de precisar tomá-las." },
      { titulo: "O Exame Chunin", texto: "Foi o único genin que o examinador Shikamaru considerou digno de passar mesmo perdendo a batalha. Rendeu-se estrategicamente contra Temari quando percebeu que estava sem saída — e o júri reconheceu que a análise era impecável." },
      { titulo: "A morte de Asuma", texto: "Quando Hidan matou Asuma, Shikamaru foi o responsável por montar e executar a vingança sozinho. Foi a primeira vez que ele carregou uma decisão de verdade — e a cumpriu sem vacilar. A partir daí parou de fingir que não ligava para nada." },
      { titulo: "Braço direito de Naruto", texto: "Se tornou o principal estrategista de Konoha e o conselheiro mais próximo do Sétimo Hokage. O garoto que achava tudo trabalhoso demais virou a pessoa com quem Naruto discute as decisões mais difíceis." }
    ],
    aparencia: "Cabelo escuro sempre preso num rabo-de-cavalo alto com o penteado característico do Clã Nara. Expressão perene de quem preferia estar em outro lugar. Na Parte II adota o colete padrão de jounin.",
    arcos: [
      { nome: "Exames Chunin", desc: "Sua luta contra Temari mostra que ele pensa dez movimentos à frente de qualquer adversário." },
      { nome: "Resgate de Sasuke", desc: "Lidera o time de resgate como o mais jovem líder de missão da história recente de Konoha." },
      { nome: "Vingança por Asuma", desc: "O arco mais pessoal de Shikamaru — planejar e executar a derrota de Hidan sem errar um passo." }
    ],
    relacionamentos: [
      { nome: "Choji Akimichi", texto: "Melhor amigo desde a infância, o único que nunca o julgou por ser preguiçoso. Shikamaru o protege com uma lealdade que raramente verbaliza." },
      { nome: "Asuma Sarutobi", texto: "O sensei que o fez enxergar o shogi além do tabuleiro — e cuja morte foi o gatilho que transformou Shikamaru de potencial em realidade." },
      { nome: "Temari", texto: "Começou como adversária no Exame Chunin e terminou como esposa. A dinâmica dos dois é de respeito mútuo que nenhum dos dois admite abertamente." }
    ]
  },

  "choji-akimichi": {
    nomeJapones: "秋道 チョウジ",
    apelidos: "—",
    status: "Vivo",
    idade: "16 (Parte II)",
    tipoSanguineo: "B",
    kekkeiGenkai: "—",
    ocupacao: "Ninja do Clã Akimichi",
    dubladores: "Kentarō Itō (JP)",
    habilidadesCat: [
      { categoria: "Expansão Corporal", texto: "Técnica secreta do Clã Akimichi: converte calorias em chakra pra aumentar o tamanho do corpo (ou de partes dele) e multiplicar a força física." },
      { categoria: "Força Física", texto: "Considerado o mais forte fisicamente do time de resgate do Sasuke; um único soco carrega um impacto brutal." },
      { categoria: "Modo Borboleta", texto: "Ao usar as pílulas do clã, libera chakra em forma de asas de borboleta e alcança um poder devastador — ao custo do próprio tempo de vida." }
    ],
    equipamentos: ["Pílulas coloridas (Akimichi)"],
    tecnicas: [
      { nome: "Multiplicação Parcial do Corpo", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Bala Humana (Nikudan Sensha)",   classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" },
      { nome: "Modo Borboleta (Chōchō)",        classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 3.5, "Taijutsu": 3.0, "Genjutsu": 1.0, "Inteligência": 2.0,
      "Força": 4.5, "Velocidade": 2.0, "Estamina": 3.5, "Selos de mão": 1.5
    },
    citacoes: [
      "Não chame um amigo meu de gordo... esse aqui sou eu!",
      "A verdadeira força vem de proteger quem a gente ama."
    ],
    galeria: [
      "/assets/images/galeria/choji-1.jpg",
      "/assets/images/galeria/choji-2.jpg",
      "/assets/images/galeria/choji-3.jpg"
    ],
    bioFases: [
      { titulo: "A ferida da infância", texto: "Cresceu sendo chamado de gordo e fraco. O Clã Akimichi converte gordura corporal em chakra, mas isso não impedia as piadas. Shikamaru foi o primeiro — e por muito tempo o único — que o tratou como igual sem ressalvas." },
      { titulo: "A batalha contra Jirobo", texto: "Na missão de resgate de Sasuke, enfrentou Jirobo sozinho enquanto o time avançava. Usou as três pílulas de chakra do clã em sequência, quase morrendo para garantir a passagem dos companheiros. Foi a primeira vez que mostrou o que havia dentro dele." },
      { titulo: "Maturidade", texto: "No Shippuden abandonou a insegurança de vez. Tornou-se um dos jounins mais confiáveis de Konoha, com técnicas do Clã Akimichi que rivalizam com os ninjas de elite. O senso de proteção pelos amigos continuou sendo o seu combustível." }
    ],
    aparencia: "Constituição robusta, cabelo avermelhado e marcas espirais nas bochechas — marca do Clã Akimichi. Sempre com uma mochila ou bolsas de salgadinhos. Na Parte II usa o colete de jounin e o cabelo mais curto.",
    relacionamentos: [
      { nome: "Shikamaru Nara", texto: "O melhor amigo que o enxergou antes de todos os outros. Para Choji, a amizade com Shikamaru é a prova de que vale a pena lutar." },
      { nome: "Asuma Sarutobi", texto: "Sensei que acreditou no potencial de Choji quando até o próprio Choji duvidava. A morte de Asuma o marcou profundamente." }
    ]
  },

  "ino-yamanaka": {
    nomeJapones: "山中 いの",
    apelidos: "—",
    status: "Viva",
    idade: "16 (Parte II)",
    tipoSanguineo: "B",
    kekkeiGenkai: "—",
    ocupacao: "Kunoichi do Clã Yamanaka, sensora e médica",
    dubladores: "Ryōka Yuzuki (JP)",
    habilidadesCat: [
      { categoria: "Técnicas Mentais", texto: "Herança do Clã Yamanaka: transfere a própria consciência pro corpo do inimigo, assumindo o controle dele por completo." },
      { categoria: "Sensor", texto: "Detecta e distingue chakra a longas distâncias; peça central na comunicação da Aliança Shinobi durante a guerra." },
      { categoria: "Ninjutsu Médico", texto: "Treinou medicina como Sakura, sabendo curar e dar suporte ao time em combate." }
    ],
    equipamentos: ["Kunai", "Shuriken"],
    tecnicas: [
      { nome: "Transferência Mental (Shintenshin)", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Controle Mental",                   classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Detecção de Chakra (Sensor)",       classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 3.0, "Taijutsu": 2.5, "Genjutsu": 3.0, "Inteligência": 3.0,
      "Força": 2.0, "Velocidade": 2.5, "Estamina": 2.5, "Selos de mão": 3.5
    },
    citacoes: [
      "Eu entro na mente do inimigo — nenhum segredo resiste.",
      "Beleza e força não são opostos."
    ],
    galeria: [
      "/assets/images/galeria/ino-1.jpg",
      "/assets/images/galeria/ino-2.jpg",
      "/assets/images/galeria/ino-3.jpg"
    ],
    bioFases: [
      { titulo: "A rival de Sakura", texto: "Foram amigas antes de rivais. Ino foi a primeira a dizer a Sakura para parar de se esconder atrás da testa larga — e depois se tornaram rivais pela atenção de Sasuke. A rivalidade era genuína, mas o afeto por baixo nunca desapareceu." },
      { titulo: "Crescimento além da rivalidade", texto: "Enquanto Sakura foi para o lado do combate físico, Ino especializou em jutsus mentais e comunicação. Na guerra, tornou-se o centro da rede telepática de Konoha — conectando todos os ninjas aliados ao mesmo tempo." },
      { titulo: "Legado do clã", texto: "Continuou o trabalho do pai Inoichi no campo do sensoriamento e comunicação mental. Casou-se com Sai e teve um filho, Inojin, que herdou as técnicas de ambos os clãs." }
    ],
    aparencia: "Cabelo loiro longo preso lateralmente com uma fita roxa. Na Parte I usa um vestido roxo curto; na Parte II adota uma roupa de combate mais funcional mantendo a paleta roxa do clã.",
    relacionamentos: [
      { nome: "Sakura Haruno", texto: "Rival e amiga. As duas se empurraram mutuamente para crescer, mesmo sem admitir isso enquanto estavam brigadas." },
      { nome: "Inoichi Yamanaka", texto: "Pai e modelo. A morte dele na Quarta Guerra foi um dos golpes mais pesados que ela enfrentou." }
    ]
  },

  "rock-lee": {
    nomeJapones: "ロック・リー",
    apelidos: "A Bela Fera Verde de Konoha",
    status: "Vivo",
    idade: "16 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Especialista em Taijutsu",
    dubladores: "Yōichi Masukawa (JP)",
    habilidadesCat: [
      { categoria: "Taijutsu (Punho Forte)", texto: "Incapaz de usar ninjutsu e genjutsu, compensou treinando o corpo até se tornar um dos maiores especialistas em combate corpo a corpo da vila." },
      { categoria: "Oito Portões", texto: "Consegue abrir os Portões Internos do chakra, multiplicando força e velocidade a níveis absurdos — ao custo de destruir o próprio corpo." },
      { categoria: "Determinação", texto: "Símbolo do esforço puro: prova que trabalho duro pode superar o talento nato." }
    ],
    equipamentos: ["Pesos de treino nas pernas"],
    tecnicas: [
      { nome: "Lótus Primária (Omote Renge)",  classe: "Taijutsu", rank: "B", tipo: "Ofensivo" },
      { nome: "Lótus Secundária (Ura Renge)",  classe: "Taijutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Oito Portões Internos",         classe: "Taijutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Folha Dançante da Sombra",      classe: "Taijutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 1.0, "Taijutsu": 5.0, "Genjutsu": 1.0, "Inteligência": 2.5,
      "Força": 3.5, "Velocidade": 4.5, "Estamina": 4.0, "Selos de mão": 1.5
    },
    citacoes: [
      "Um gênio? Não. Eu só trabalho mais duro que todo mundo.",
      "Se eu não conseguir fazer 100 flexões, então faço 200!"
    ],
    galeria: [
      "/assets/images/galeria/rock-lee-1.jpg",
      "/assets/images/galeria/rock-lee-2.jpg",
      "/assets/images/galeria/rock-lee-3.jpg"
    ],
    bioFases: [
      { titulo: "Aquele que não pode usar ninjutsu", texto: "Quando a academia detectou que Lee era incapaz de moldar chakra para ninjutsu ou genjutsu, muitos o mandaram desistir. Ele não ouviu. Encontrou em Guy o único professor disposto a acreditar nele." },
      { titulo: "Exames Chunin — a batalha contra Gaara", texto: "Tirou os pesos das pernas e mostrou uma velocidade que ninguém no estádio conseguia acompanhar. Gaara — que nunca havia levado um toque — ficou encostado na parede pela primeira vez. Mesmo com os pesos quebrando as próprias pernas, Lee não parou por vontade própria." },
      { titulo: "Recuperação", texto: "Os médicos disseram que ele nunca voltaria a lutar. Tsunade operou. Lee se recuperou — e voltou ainda mais dedicado. O arco da recuperação de Lee é um dos mais usados como exemplo de determinação em toda a série." },
      { titulo: "Jounin e legado", texto: "Tornou-se jounin e sensei na geração de Boruto, continuando a ensinar que esforço supera talento — o lema que Guy lhe passou e ele nunca abandonou." }
    ],
    aparencia: "Sobrancelhas extremamente grossas e cabelo cortado na tigela — imitando o visual de Guy deliberadamente. Collant verde e colete laranja, o uniforme clássico de seu sensei. As pernas cobertas de bandagens escondem os pesos que usa no treino.",
    relacionamentos: [
      { nome: "Might Guy", texto: "Sensei, figura paterna e o motivo de Lee ter chegado onde chegou. A relação dos dois é exagerada nos gestos mas completamente sincera." },
      { nome: "Neji Hyuga", texto: "Companheiro de time com quem teve uma relação de respeito mútuo — dois prodígios de estilos completamente opostos." },
      { nome: "Gaara", texto: "O adversário da batalha que definiu Lee perante a série. Os dois se respeitam desde então." }
    ]
  },

  "neji-hyuga": {
    nomeJapones: "日向 ネジ",
    apelidos: "O Gênio do Clã Hyūga",
    status: "Morto",
    idade: "17 (Parte II)",
    tipoSanguineo: "O",
    kekkeiGenkai: "Byakugan",
    ocupacao: "Jōnin do Clã Hyūga",
    dubladores: "Kōichi Tōchika (JP)",
    habilidadesCat: [
      { categoria: "Byakugan", texto: "Considerado o Hyūga mais talentoso da geração; usa o Byakugan com precisão excepcional pra ler chakra e prever ataques." },
      { categoria: "Punho Gentil (Taijutsu)", texto: "Mestre do estilo do clã; sela os pontos de chakra do adversário e domina técnicas avançadas de defesa." },
      { categoria: "Rotação Celestial", texto: "Gira liberando chakra por todo o corpo, criando uma cúpula defensiva perfeita ao redor de si." }
    ],
    equipamentos: ["Kunai", "Shuriken"],
    tecnicas: [
      { nome: "64 Palmas do Hakke",            classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "128 Palmas do Hakke",           classe: "Taijutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Rotação Celestial (Kaiten)",    classe: "Taijutsu", rank: "A", tipo: "Defensivo" },
      { nome: "Byakugan",                      classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 4.5, "Genjutsu": 3.0, "Inteligência": 4.0,
      "Força": 3.0, "Velocidade": 4.0, "Estamina": 3.5, "Selos de mão": 4.0
    },
    citacoes: [
      "Uma vez que você decide proteger alguém, o coração fica mais forte.",
      "O destino não é algo escrito em pedra."
    ],
    galeria: [
      "/assets/images/galeria/neji-1.jpg",
      "/assets/images/galeria/neji-2.jpg",
      "/assets/images/galeria/neji-3.jpg"
    ],
    bioFases: [
      { titulo: "O destino como prisão", texto: "Nasceu no ramo secundário do Clã Hyuga, o que no sistema do clã significava ser eternamente subordinado ao ramo principal. Carregou a morte do pai — sacrificado no lugar de Hiashi por um acordo com Kumo — como uma ferida aberta." },
      { titulo: "O maior gênio de sua geração", texto: "Mesmo no ramo secundário, Neji dominou o Jūken e o Byakugan em nível que poucos do ramo principal alcançaram. Nos Exames Chunin foi imbatível — até encontrar Naruto." },
      { titulo: "A derrota que mudou tudo", texto: "Naruto não só o derrotou fisicamente — quebrou sua filosofia. Neji acreditava que o destino era imutável e que tentar mudá-lo era ilusão. A vitória de Naruto, o 'fracassado' que nunca aceitou esse rótulo, não tinha resposta no determinismo de Neji." },
      { titulo: "Redenção e sacrifício", texto: "Passou a lutar não por amargura, mas por escolha. Na Quarta Guerra, morreu protegendo Naruto e Hinata de uma chuva de estacas — o ramo secundário protegendo o ramo principal por escolha própria, não por obrigação. A ironia não escapou a ninguém." }
    ],
    aparencia: "Cabelo escuro e comprido solto. Olhos brancos do Clã Hyuga. Usa roupas de combate simples em tons escuros. A marca do selo amaldiçoado na testa fica escondida sob a bandana.",
    transformacoes: [
      { nome: "Byakugan ativado", desc: "Veias dilatam ao redor dos olhos. Visão de 359° e capacidade de enxergar o sistema de chakra do adversário." }
    ],
    relacionamentos: [
      { nome: "Hinata Hyuga", texto: "Prima que ele subestimou por anos. Depois da derrota para Naruto, passou a vê-la com outros olhos." },
      { nome: "Naruto Uzumaki", texto: "O único adversário que quebrou sua visão de mundo. E foi por Naruto que ele escolheu morrer." },
      { nome: "Hiashi Hyuga", texto: "Tio que representava o sistema que ele odiava — e a verdade sobre a morte do pai eventualmente mudou a relação dos dois." }
    ]
  },

  "tenten": {
    nomeJapones: "テンテン",
    apelidos: "—",
    status: "Viva",
    idade: "16 (Parte II)",
    tipoSanguineo: "B",
    kekkeiGenkai: "—",
    ocupacao: "Especialista em Bukijutsu (armas ninja)",
    dubladores: "Yukari Tamura (JP)",
    habilidadesCat: [
      { categoria: "Bukijutsu", texto: "A maior especialista em armas de Konoha; domina centenas de tipos de armas ninja e as invoca de pergaminhos com precisão cirúrgica." },
      { categoria: "Invocação de Arsenal", texto: "Usa pergaminhos enormes pra invocar arsenais completos em segundos, cobrindo toda a área ao redor com projéteis." },
      { categoria: "Armas dos Seis Caminhos", texto: "Durante a Quarta Guerra, entrou em contato com as armas sagradas de Hagoromo Ōtsutsuki, ampliando drasticamente seu potencial." }
    ],
    equipamentos: ["Pergaminhos de armas", "Armas variadas (lanças, espadas, shuriken)"],
    tecnicas: [
      { nome: "Sōgu: Tensasai (Chuva de Armas)", classe: "Ninjutsu", rank: "B", tipo: "Ofensivo" },
      { nome: "Duplo Pergaminho de Armas",        classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Armas dos Seis Caminhos",          classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Minha especialidade são as armas — qualquer tipo, qualquer distância.",
      "Eu também tenho orgulho de ser ninja de Konoha."
    ],
    galeria: [
      "/assets/images/galeria/tenten-1.jpg",
      "/assets/images/galeria/tenten-2.jpg",
      "/assets/images/galeria/tenten-3.jpg"
    ],
    bioFases: [
      { titulo: "A especialista em armas", texto: "Sonhava ser como Tsunade mas descobriu cedo que seu talento estava em outro lugar: nenhum ninja de sua geração manipulava uma variedade maior de armas com a precisão que ela tinha. O estilo bukijutsu virou identidade." },
      { titulo: "Time Guy", texto: "Cresceu ao lado de Lee e Neji — dois dos ninjas mais intensos de Konoha. Enquanto Lee quebrava limites físicos e Neji dominava o Byakugan, Tenten foi a responsável pelo suporte tático e pela variedade de arsenal. Não era o papel mais glorioso, mas era insubstituível." },
      { titulo: "As armas dos Seis Caminhos", texto: "Na Quarta Guerra entrou em contato com as armas dos Seis Caminhos de Hagoromo e descobriu que seus limites estavam muito além do que havia tentado. Foi uma das poucas a manejar artefatos desse nível." }
    ],
    aparencia: "Dois coques no cabelo escuro — um visual prático e imediatamente reconhecível. Usa roupas de combate que deixam os braços livres para manejar armas. Carrega pergaminhos enormes nas costas para invocar o arsenal.",
    relacionamentos: [
      { nome: "Neji Hyuga", texto: "Companheiro de time pela maior parte da série. A morte dele na guerra foi uma das perdas mais sentidas para ela." },
      { nome: "Might Guy", texto: "Sensei cujo entusiasmo ela acompanhou com paciência considerável ao longo dos anos." }
    ]
  },

  "might-guy": {
    nomeJapones: "マイト・ガイ",
    apelidos: "A Bela Fera Verde de Konoha",
    status: "Vivo",
    idade: "31 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Jōnin, líder do Time Guy",
    dubladores: "Masashi Ebara (JP)",
    habilidadesCat: [
      { categoria: "Taijutsu (Punho Forte)", texto: "Considerado o maior mestre de taijutsu da vila; até Madara reconheceu que ninguém o superava em combate corpo a corpo puro." },
      { categoria: "Oito Portões Internos", texto: "Consegue abrir todos os oito portões do chakra; ao abrir o último (Portão da Morte), alcança poder acima dos Cinco Kage — ao custo da própria vida." },
      { categoria: "Espírito de Fogo", texto: "Rival eterno de Kakashi; compensa a falta de talento em ninjutsu e genjutsu com esforço e determinação absurdos." }
    ],
    invocacoes: ["Tartarugas (Ningame)"],
    equipamentos: ["Nunchaku"],
    tecnicas: [
      { nome: "Furacão da Folha (Konoha Senpū)", classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Lótus Reversa",                   classe: "Taijutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Tigre Diurno (Hirudora)",         classe: "Taijutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Portão da Morte (Sekizō)",        classe: "Taijutsu", rank: "S", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 2.0, "Taijutsu": 5.0, "Genjutsu": 1.0, "Inteligência": 3.0,
      "Força": 5.0, "Velocidade": 5.0, "Estamina": 5.0, "Selos de mão": 2.5
    },
    citacoes: [
      "A juventude é uma explosão de energia!",
      "Não importa o quão fraco você seja hoje. O esforço nunca trai."
    ],
    galeria: [
      "/assets/images/galeria/might-guy-1.jpg",
      "/assets/images/galeria/might-guy-2.jpg",
      "/assets/images/galeria/might-guy-3.jpg"
    ],
    bioFases: [
      { titulo: "O filho do Portão Aberto", texto: "Seu pai Duy era um ninja fraco que só sabia abrir os Oito Portões — e foi ridicularizado a vida toda por isso. Morreu abrindo todos os oito para proteger Guy dos Sete Espadachins. Essa morte moldou Guy mais do que qualquer treino." },
      { titulo: "A rivalidade com Kakashi", texto: "Desafiou Kakashi centenas de vezes. O placar oficial é 50 a 50 em tarefas físicas, mas Kakashi sequer lembra a maioria das disputas. Não importa — para Guy, a rivalidade não era sobre vencer, era sobre se superar." },
      { titulo: "O Oitavo Portão contra Madara", texto: "Quando Madara parecia imbatível, Guy abriu o Portão do Morte — sabendo que significava sua vida. O combate que se seguiu foi declarado pelo próprio Kakashi como o mais poderoso que já testemunhou. Guy quase morreu; Naruto usou o chakra de Kurama para salvá-lo no último segundo." },
      { titulo: "Sensei por vocação", texto: "Tornou-se jounin e sensei do Time Guy por escolha. Viu em Lee o reflexo de si mesmo e apostou tudo no aluno quando ninguém mais apostava. Isso define Guy tanto quanto qualquer batalha." }
    ],
    aparencia: "Sobrancelhas grossas, cabelo escuro cortado na cuia e o uniforme verde colante que usa há décadas — o mesmo que ensinou Lee a vestir. Sempre com os polegares levantados e o sorriso de dentes brancos brilhantes. Após a batalha com Madara usa cadeira de rodas.",
    transformacoes: [
      { nome: "Portões Internos (1–7)", desc: "Remove progressivamente os limitadores do corpo. Velocidade e força sobem exponencialmente a cada portão." },
      { nome: "Oitavo Portão — Portão do Morte", desc: "Poder absoluto. O usuário supera qualquer limite humano, mas o coração não aguenta — uso significa morte certa." }
    ],
    relacionamentos: [
      { nome: "Rock Lee", texto: "Aluno e herdeiro de tudo que Guy acredita. A relação dos dois é a mais emocionalmente honesta da série, mesmo sendo apresentada de forma exagerada." },
      { nome: "Kakashi Hatake", texto: "Rival eterno. Kakashi é o padrão que Guy usa para se medir — e o único que reconheceu genuinamente o que Guy fez no Oitavo Portão." },
      { nome: "Duy Guy", texto: "O pai que o ensinou que qualquer pessoa pode ser um herói se abrir mão de tudo para proteger quem ama." }
    ]
  },

  "madara-uchiha": {
    nomeJapones: "うちは マダラ",
    apelidos: "O Fantasma dos Uchiha",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Sharingan, Mangekyō Sharingan, Rinnegan",
    ocupacao: "Líder do Clã Uchiha (cofundador de Konoha)",
    dubladores: "Naoya Uchida (JP)",
    habilidadesCat: [
      { categoria: "Dōjutsu", texto: "Domina o Sharingan, o Mangekyō Eterno e o Rinnegan, alcançando poder sobre o espaço, a gravidade e a percepção." },
      { categoria: "Susanoo", texto: "Manifesta um Susanoo Perfeito colossal, capaz de partir montanhas com um golpe." },
      { categoria: "Mokuton", texto: "Depois de obter células de Hashirama, passou a usar o Elemento Madeira, algo raríssimo fora do Clã Senju." },
      { categoria: "Ninjutsu", texto: "Domina todas as naturezas de chakra em alto nível, com destaque pro fogo devastador do clã." }
    ],
    naturezas: ["Fogo", "Vento", "Raio", "Terra", "Água", "Yin", "Yang"],
    equipamentos: ["Gunbai (leque de guerra)", "Foice de corrente"],
    tecnicas: [
      { nome: "Katon: Grande Aniquilação de Fogo", classe: "Ninjutsu", rank: "B", tipo: "Ofensivo" },
      { nome: "Susanoo Perfeito",                  classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Chibaku Tensei (Rinnegan)",          classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Mokuton (Elemento Madeira)",         classe: "Ninjutsu", rank: "S", tipo: "Suplementar" }
    ],
    citacoes: [
      "Acordem para a realidade! Nada acontece como se espera neste mundo maldito.",
      "Enquanto houver luz, haverá sombra. Enquanto existir vitória, haverá ódio."
    ],
    galeria: [
      "/assets/images/galeria/madara-1.jpg",
      "/assets/images/galeria/madara-2.jpg",
      "/assets/images/galeria/madara-3.jpg"
    ],
    bioFases: [
      { titulo: "Fundação de Konoha", texto: "Junto com Hashirama Senju, encerrou a era das guerras entre clãs e fundou Konohagakure com o sonho de paz." },
      { titulo: "Ruptura", texto: "Perdeu a fé no sistema da aldeia, divergiu de Hashirama e abandonou Konoha, dado como morto no Vale do Fim." },
      { titulo: "O grande plano", texto: "Sobreviveu em segredo por décadas tramando o Plano do Olho da Lua. Foi ressuscitado na guerra e chegou a se tornar jinchuriki dos Dez Rabos, antes de ser traído por Zetsu Negro." }
    ],
    relacionamentos: [
      { nome: "Hashirama Senju", texto: "Amigo, rival e cofundador de Konoha. A relação dos dois definiu o rumo do mundo ninja." },
      { nome: "Izuna Uchiha", texto: "Irmão mais novo cuja morte o marcou profundamente." }
    ]
  },

   "nagato": {
    bioFases: [
      { titulo: "Infância", texto: "Órfão da guerra em Amegakure (a Vila da Chuva). Perdeu os pais ainda criança e despertou o Rinnegan no meio da tragédia. Foi treinado pelo Jiraiya junto com Konan e Yahiko." },
      { titulo: "Akatsuki original", texto: "Com o Yahiko e a Konan, fundou a primeira Akatsuki — um movimento pacifista pra acabar com a guerra que assolava Ame." },
      { titulo: "A virada", texto: "A morte do Yahiko o quebra por completo. A partir daí passa a acreditar que só a dor (Pain) é capaz de trazer uma paz verdadeira." },
      { titulo: "Pain, líder da Akatsuki", texto: "Controla seis corpos (os Caminhos de Pain) à distância, pelo Rinnegan, e vira o rosto público e temido da organização." },
      { titulo: "Invasão e morte", texto: "Arrasa Konoha atrás do Naruto, mas o discurso dele o faz repensar tudo. Usa o Rinnegan pra reviver todos que matou na vila e morre no processo." }
    ],
    aparencia: "O corpo real é magérrimo e debilitado, preso a uma máquina, com cabelo vermelho e os olhos no padrão de ondulações do Rinnegan. Os Caminhos de Pain (em especial o do Yahiko) têm cabelo laranja e vários piercings no rosto.",
    transformacoes: [
      { nome: "Rinnegan", desc: "O dōjutsu mais poderoso da série, que dá acesso aos poderes dos Seis Caminhos." },
      { nome: "Seis Caminhos de Pain", desc: "Seis corpos com habilidades diferentes. O principal (Deva) controla gravidade com o Shinra Tensei (repulsão) e o Bansho Tenin (atração)." },
      { nome: "Chibaku Tensei", desc: "Cria um satélite artificial que atrai e prende matéria num núcleo, formando uma 'lua' de destroços." }
    ],
    arcos: [
      { nome: "Invasão de Pain", desc: "O ataque devastador a Konoha, um dos clímax da Parte II." },
      { nome: "Confronto com o Naruto", desc: "A conversa que muda tudo e leva à ressurreição da vila." },
      { nome: "Quarta Guerra Ninja", desc: "Revivido pelo Edo Tensei, é libertado pelo Itachi no fim." }
    ],
    relacionamentos: [
      { nome: "Jiraiya", texto: "Mestre que o treinou criança. Mais tarde, como Pain, acaba matando o próprio mestre." },
      { nome: "Yahiko", texto: "Amigo cuja morte o transforma. Usa o corpo dele como o Caminho principal de Pain." },
      { nome: "Konan", texto: "Amiga de infância e a única que fica ao lado dele até o fim." },
      { nome: "Naruto Uzumaki", texto: "O 'aluno' do Jiraiya que o convence de que existe outro caminho." }
    ]
  },

  "konan": {
    bioFases: [
      { titulo: "Infância", texto: "Órfã da guerra em Ame, ao lado de Nagato e Yahiko. Também foi treinada pelo Jiraiya." },
      { titulo: "Akatsuki original", texto: "Co-fundadora do movimento pacifista. Era apaixonada pelo Yahiko." },
      { titulo: "Anjo de Ame", texto: "Depois da morte do Yahiko, fica ao lado do Nagato como o 'Anjo' que protege a vila e a organização." },
      { titulo: "Morte", texto: "Quando o Nagato morre, ela se volta contra o Obito pra defender o legado dos três. Luta com tudo e acaba morrendo." }
    ],
    aparencia: "Cabelo azul-arroxeado com uma flor de origami presa, piercing no lábio e maquiagem marcante nos olhos. Tem um ar sereno e melancólico.",
    transformacoes: [
      { nome: "Jutsu de Papel (Shikigami)", desc: "Transforma o corpo em incontáveis folhas de papel — voa, ataca e se reconstitui. Domina o uso de selos explosivos em massa." }
    ],
    arcos: [
      { nome: "Invasão de Pain", desc: "Acompanha o Pain como apoio na destruição de Konoha." },
      { nome: "Luta contra o Obito", desc: "Prepara uma armadilha com bilhões de selos explosivos — quase perfeita." }
    ],
    relacionamentos: [
      { nome: "Yahiko", texto: "O amor da vida dela; a morte dele a marca pra sempre." },
      { nome: "Nagato", texto: "Amigo de toda a vida, com quem fica até o último momento." },
      { nome: "Jiraiya", texto: "O mestre da infância dos três." }
    ]
  },

  "deidara": {
    bioFases: [
      { titulo: "Origem", texto: "Ninja desertor de Iwagakure (a Vila da Pedra). Tem bocas nas palmas das mãos (um kekkei genkai) que mastigam argila." },
      { titulo: "Filosofia da arte", texto: "Obcecado pela ideia de que 'arte é uma explosão' — algo belo justamente por ser efêmero. Vive defendendo isso." },
      { titulo: "Akatsuki", texto: "Recrutado à força depois de perder pro Itachi num genjutsu. Guarda um rancor eterno dos Uchiha. Faz dupla com o Sasori." },
      { titulo: "Morte", texto: "Sem conseguir vencer o Sasuke, se explode com sua obra-prima (o C0) numa última tentativa de levar o inimigo junto." }
    ],
    aparencia: "Cabelo loiro comprido cobrindo metade do rosto, com um olho equipado numa luneta mecânica. Tem as bocas nas mãos. Ar sempre arrogante e teatral.",
    transformacoes: [
      { nome: "Argila Explosiva", desc: "Modela bichos e bombas de argila (do C1 ao C4, e o C0 final) que detona à distância. Voa numa coruja gigante de argila." },
      { nome: "Olho mecânico", desc: "Enxerga através de genjutsu e calcula distâncias com precisão." }
    ],
    arcos: [
      { nome: "Captura do Gaara", desc: "Extrai o Shukaku do Gaara, abrindo a Parte II." },
      { nome: "Luta contra o Sasuke", desc: "O confronto final, encerrado pela própria auto-explosão." }
    ],
    relacionamentos: [
      { nome: "Sasori", texto: "Parceiro de dupla; viviam debatendo o que é arte (o efêmero dele contra o eterno do Sasori)." },
      { nome: "Itachi e os Uchiha", texto: "Ódio profundo por ter sido derrotado pelo Sharingan." },
      { nome: "Sasuke", texto: "Alvo da vingança contra os Uchiha; quem o leva à morte." }
    ]
  },

  "sasori": {
    bioFases: [
      { titulo: "Infância", texto: "De Sunagakure (a Vila da Areia). Órfão, criado pela avó Chiyo, mestra de marionetes. A solidão o empurra pra arte das marionetes." },
      { titulo: "Sasori da Areia Vermelha", texto: "Vira um marionetista temido, conhecido por transformar inimigos derrotados em marionetes humanas." },
      { titulo: "Marionete humana", texto: "Transforma o próprio corpo numa marionete pra não envelhecer. Fica quase imortal, guardando só o núcleo vivo do coração." },
      { titulo: "Akatsuki e morte", texto: "Dupla com o Deidara. Morre na luta contra a Sakura e a própria avó Chiyo, baixando a guarda de propósito no fim." }
    ],
    aparencia: "Aparência de eterno adolescente (porque é uma marionete), cabelo ruivo. O corpo real é uma marionete; o núcleo vivo fica no peito, marcado com o kanji 'escorpião'.",
    transformacoes: [
      { nome: "Exército de marionetes", desc: "Controla centenas, incluindo a do Terceiro Kazekage (uma das mais fortes) e o próprio corpo-marionete." },
      { nome: "Veneno", desc: "Praticamente toda arma dele é envenenada — um corte já é quase sentença de morte." }
    ],
    arcos: [
      { nome: "Captura do Gaara", desc: "Participa da missão junto com o Deidara." },
      { nome: "Luta contra Sakura e Chiyo", desc: "Seu confronto final e morte." }
    ],
    relacionamentos: [
      { nome: "Chiyo", texto: "A avó que o criou e que acaba tendo que enfrentá-lo no fim." },
      { nome: "Deidara", texto: "Parceiro de dupla; defendia que a arte de verdade é a que dura pra sempre." },
      { nome: "Sakura Haruno", texto: "Uma das que o derrota." }
    ]
  },

  "kisame-hoshigaki": {
    bioFases: [
      { titulo: "Origem", texto: "De Kirigakure (a Vila da Névoa), um dos Sete Espadachins da Névoa. Carrega a Samehada, uma espada viva que devora chakra." },
      { titulo: "Akatsuki", texto: "Faz dupla com o Itachi. Apelidado de 'Besta sem Cauda' pela quantidade monstruosa de chakra que possui." },
      { titulo: "Lealdade total", texto: "Fanaticamente fiel à causa do Obito/Madara; serve até de espião infiltrado." },
      { titulo: "Morte", texto: "Encurralado, prefere se matar (e ser devorado pelos próprios tubarões invocados) a entregar qualquer informação ao inimigo." }
    ],
    aparencia: "Pele azulada, feições de tubarão (brânquias no rosto e dentes afiados) e olhos pequenos e redondos. Carrega a Samehada, uma espada gigante enfaixada e coberta de escamas.",
    transformacoes: [
      { nome: "Samehada", desc: "Espada viva que absorve chakra e pode se fundir ao Kisame, dando a ele uma forma meio-tubarão." },
      { nome: "Estilo Água", desc: "Jutsus de água em escala absurda, mesmo longe do mar; cria domos de água e tubarões feitos de chakra." }
    ],
    arcos: [
      { nome: "Caça ao Naruto", desc: "Aparece cedo na Parte II ao lado do Itachi." },
      { nome: "Quarta Guerra Ninja", desc: "Revelado como espião; morre antes de entregar os segredos." }
    ],
    relacionamentos: [
      { nome: "Itachi Uchiha", texto: "Parceiro de dupla; uma das poucas relações de respeito mútuo da vida dele." },
      { nome: "Samehada", texto: "A espada tem 'vontade' própria e demonstra preferir o Kisame." }
    ]
  },

  "hidan": {
    bioFases: [
      { titulo: "Origem", texto: "Desertor de Yugakure e fanático religioso da seita de Jashin. Acredita que matar é um ato sagrado." },
      { titulo: "Imortalidade", texto: "O ritual de Jashin o tornou imortal — não morre nem cortado em pedaços." },
      { titulo: "Akatsuki", texto: "Dupla com o Kakuzu, a quem ele detesta. Usa um ritual que liga o sangue do alvo ao próprio corpo." },
      { titulo: "Fim", texto: "Mata o Asuma. Depois é estourado em pedaços pelo Shikamaru e enterrado vivo numa cova — imortal, mas preso pra sempre." }
    ],
    aparencia: "Cabelo grisalho penteado pra trás, pele clara e o símbolo de Jashin (um círculo com um triângulo) no pescoço. Carrega uma foice tripla de cabo longo.",
    transformacoes: [
      { nome: "Ritual de Jashin", desc: "Desenha um símbolo no chão com o sangue do alvo, entra numa forma esquelética e, ao se ferir, transfere o dano pro inimigo." },
      { nome: "Imortalidade", desc: "Não pode ser morto por dano físico — sobrevive até despedaçado." }
    ],
    arcos: [
      { nome: "Caçada da Akatsuki", desc: "Mata o Asuma, marcando o Shikamaru pra vingança." },
      { nome: "Vingança do Shikamaru", desc: "É despedaçado e enterrado vivo num desfiladeiro." }
    ],
    relacionamentos: [
      { nome: "Kakuzu", texto: "Parceiro forçado; os dois se odeiam e vivem brigando." },
      { nome: "Asuma Sarutobi", texto: "A vítima que desencadeia a vingança do Time 10." },
      { nome: "Shikamaru", texto: "Quem arma a derrota e a prisão eterna dele." }
    ]
  },

  "kakuzu": {
    bioFases: [
      { titulo: "Origem", texto: "Ninja antiquíssimo de Takigakure (a Vila da Cachoeira). É tão velho que já tentou assassinar o Hashirama, o Primeiro Hokage." },
      { titulo: "Os cinco corações", texto: "Roubou uma técnica proibida que lhe permite carregar cinco corações — ou seja, cinco 'vidas'. Por isso vive há décadas." },
      { titulo: "Akatsuki", texto: "O tesoureiro do grupo, obcecado por dinheiro (caça recompensas). Dupla com o Hidan, a quem despreza." },
      { titulo: "Morte", texto: "Na caçada do Shikamaru, tem os corações destruídos um a um. O Kakashi acaba com o último com o Raikiri." }
    ],
    aparencia: "Pele escura, máscara cobrindo a parte de baixo do rosto, olhos verdes sem pupila comum e o corpo todo coberto por costuras (ele 'remenda' corpos). Carrega máscaras nas costas, cada uma ligada a um coração.",
    transformacoes: [
      { nome: "Cinco Corações / Máscaras", desc: "Cada coração roubado tem uma afinidade elementar; as máscaras viram criaturas que disparam jutsus de fogo, vento, raio e por aí vai." },
      { nome: "Fios pretos", desc: "Controla milhares de fios que costuram, atacam e arrancam corações dos inimigos." }
    ],
    arcos: [
      { nome: "Caçada da Akatsuki", desc: "Dupla com o Hidan, deixando um rastro de mortes por recompensa." },
      { nome: "Confronto final", desc: "Derrotado pelo time do Shikamaru e pelo Kakashi." }
    ],
    relacionamentos: [
      { nome: "Hidan", texto: "Parceiro que ele despreza; relação puramente de conveniência." },
      { nome: "Kakashi Hatake", texto: "Quem dá o golpe final, destruindo seu último coração." }
    ]
  },

  "obito-uchiha": {
    bioFases: [
      { titulo: "Infância", texto: "Membro do clã Uchiha, companheiro de time do Kakashi e da Rin sob o comando do Minato. Atrapalhado, vivia atrasado e era apaixonado pela Rin." },
      { titulo: "A 'morte' na ponte Kannabi", texto: "Esmagado por uma rocha numa missão, doa o próprio Sharingan pro Kakashi antes de 'morrer'. É salvo em segredo pelo Madara." },
      { titulo: "A queda", texto: "Vê a Rin morrer (pelas mãos do Kakashi, que foi manipulado). Isso o destrói, e ele abraça o plano do Madara: um mundo de ilusão sem dor." },
      { titulo: "Tobi, a mente da Akatsuki", texto: "Age nos bastidores como 'Tobi', manipulando a organização e até o ataque da Kyuubi a Konoha. É o verdadeiro cérebro do plano." },
      { titulo: "Redenção", texto: "Na Quarta Guerra, o Naruto e o Kakashi o fazem repensar tudo. Ele se volta contra o Madara e morre ajudando os aliados." }
    ],
    aparencia: "Adulto, cabelo escuro espetado e metade do rosto com cicatrizes (o lado esmagado pela rocha, reconstruído com células do Hashirama). Como Tobi, usa uma máscara laranja em espiral com um buraco pra um olho só.",
    transformacoes: [
      { nome: "Kamui (Mangekyou Sharingan)", desc: "O deixa intangível e capaz de se teleportar — base de quase toda a estratégia de luta dele." },
      { nome: "Jinchuuriki do Juubi", desc: "Na guerra, vira o jinchuuriki da Besta de Dez Caudas, alcançando um poder quase divino." }
    ],
    arcos: [
      { nome: "Ataque da Kyuubi (passado)", desc: "É o mascarado que solta a Kyuubi em Konoha na noite em que o Naruto nasce." },
      { nome: "Quarta Guerra Ninja", desc: "O vilão central por boa parte da guerra; depois, peça-chave na virada." }
    ],
    relacionamentos: [
      { nome: "Kakashi Hatake", texto: "Companheiro de time e amigo; doou o Sharingan pra ele. A morte da Rin os separa por anos." },
      { nome: "Rin Nohara", texto: "O amor de infância cuja morte desencadeia toda a queda dele." },
      { nome: "Madara Uchiha", texto: "O mentor manipulador que o moldou como uma arma." },
      { nome: "Naruto Uzumaki", texto: "Quem o faz acreditar de novo num futuro sem o plano da ilusão." }
    ]
  },

  // ====== LOTE 4: Konoha (restante) + Suna + Uchiha (restante) + Som/Akatsuki ======
// Mesma regra de sempre: cola DENTRO do "const expandidos = { ... }", junto com os
// outros, antes do "};" final. Confere que o personagem ANTES do primeiro daqui
// terminou com virgula (}, ) pra nao dar aquele erro chato de novo.
//
// Slugs ja conferidos com o teu data/personagens.js, entao batem certinho.
// Quem tem pouco material no cânone ficou so com bioFases/aparencia/relacionamentos
// de proposito — nao forcei transformacoes ou arcos que nao existem.

  "sai": {
    bioFases: [
      { titulo: "A Raiz (Fundação)", texto: "Criado pela Raiz do Danzo e treinado pra suprimir qualquer emoção. Perdeu o 'irmão' Shin ainda nesse período." },
      { titulo: "Time 7", texto: "Entra no lugar do Sasuke. No começo é frio e sem tato nenhum; aos poucos reaprende a sentir e a se importar com o time." },
      { titulo: "Adulto", texto: "Vira chefe da Força Anbu e se casa com a Ino (são os pais do Inojin)." }
    ],
    aparencia: "Pele muito pálida, cabelo preto curto e um sorriso meio artificial (que ele estudou em livros). Usa uma blusa que deixa a barriga à mostra e anda com pergaminho e tinta.",
    arcos: [
      { nome: "Reencontro com o Sasuke", desc: "Primeira missão dele com o Time 7, ainda desconfiado de todo mundo." },
      { nome: "Quarta Guerra Ninja", desc: "Atua na divisão de longa distância com os desenhos que ganham vida." }
    ],
    relacionamentos: [
      { nome: "Naruto e Sakura", texto: "O novo Time 7, que o reensina a sentir e a confiar nas pessoas." },
      { nome: "Shin", texto: "O 'irmão' de criação que ele perdeu na Raiz." },
      { nome: "Ino Yamanaka", texto: "Com quem se casa mais tarde." }
    ]
  },

  "yamato": {
    bioFases: [
      { titulo: "Origem", texto: "Único sobrevivente dos experimentos do Orochimaru com células do Hashirama — é por isso que ele usa o Mokuton (Elemento Madeira)." },
      { titulo: "Anbu", texto: "Serviu na Anbu sob o codinome Tenzo. O nome 'Yamato' foi dado pela Tsunade." },
      { titulo: "Líder substituto do Time 7", texto: "Assume o time no lugar do Kakashi e usa a madeira pra conter o chakra da Kyuubi quando o Naruto perde o controle." }
    ],
    aparencia: "Cabelo castanho na altura dos olhos, protetor de Konoha e colete jounin. Faz de propósito uma cara assustadora pra disciplinar o time.",
    arcos: [
      { nome: "Busca pelo Sasuke", desc: "Lidera o time atrás do Orochimaru na Parte II." },
      { nome: "Quarta Guerra Ninja", desc: "É capturado pelo Obito e usado como base pra produzir o exército de Zetsu Branco." }
    ],
    relacionamentos: [
      { nome: "Kakashi Hatake", texto: "Colega de Anbu; assume o Time 7 no lugar dele." },
      { nome: "Orochimaru", texto: "Quem o usou como cobaia quando ele era criança." }
    ]
  },

  "minato-namikaze": {
    bioFases: [
      { titulo: "Aluno do Jiraiya", texto: "Formado pelo Sapo Eremita, mostrou um talento absurdo desde cedo." },
      { titulo: "O Relâmpago Amarelo", texto: "Na Terceira Guerra virou lenda pela velocidade do Hiraishin — inimigos tinham ordem de fugir só de avistá-lo." },
      { titulo: "Quarto Hokage", texto: "O mais jovem a assumir o cargo. Casou com a Kushina." },
      { titulo: "A noite da Kyuubi", texto: "Selou metade da Kyuubi em si e a outra metade no Naruto recém-nascido, morrendo pra salvar a vila e o filho." }
    ],
    aparencia: "Cabelo loiro espetado e olhos azuis. Usa a capa branca de Hokage com chamas vermelhas na barra e o título 'Quarto Hokage' nas costas.",
    transformacoes: [
      { nome: "Modo Sábio", desc: "Aprendeu senjutsu com os sapos, igual ao Jiraiya e ao Naruto." },
      { nome: "Manto da Kyuubi", desc: "Revivido pelo Edo Tensei na guerra, luta usando o chakra da raposa." }
    ],
    arcos: [
      { nome: "Ataque da Kyuubi (passado)", desc: "O sacrifício que define toda a vida do Naruto." },
      { nome: "Quarta Guerra Ninja", desc: "Revivido, luta lado a lado com o filho." }
    ],
    relacionamentos: [
      { nome: "Kushina Uzumaki", texto: "Esposa; morrem juntos protegendo o Naruto." },
      { nome: "Naruto Uzumaki", texto: "O filho, que ele só vai conhecer de verdade na guerra." },
      { nome: "Jiraiya", texto: "O mestre dele." },
      { nome: "Kakashi Hatake", texto: "Aluno dele no Time Minato." }
    ]
  },

  "kushina-uzumaki": {
    nomeJapones: "うずまき クシナ",
    apelidos: "A Habanero Sangrenta",
    status: "Morta",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Kunoichi de Konoha, ex-Jinchūriki de Kurama",
    dubladores: "Emi Shinohara (JP)",
    habilidadesCat: [
      { categoria: "Fūinjutsu", texto: "Herdeira do Clã Uzumaki, especialista em selos; podia criar Correntes de Chakra capazes de conter até uma Besta com Cauda." },
      { categoria: "Jinchūriki", texto: "Foi a segunda portadora de Kurama, a Raposa de Nove Caudas, antes de repassá-lo ao filho Naruto." },
      { categoria: "Temperamento de Fogo", texto: "Apelidada de 'Habanero Sangrenta' pelo temperamento explosivo — traço que Naruto herdou por inteiro." }
    ],
    tecnicas: [
      { nome: "Correntes de Chakra de Selamento", classe: "Fūinjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Selo Adamantino",                  classe: "Fūinjutsu", rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "Naruto... coma bastante, tome banho todo dia e faça muitos amigos.",
      "Encontre alguém como o seu pai e viva uma vida cheia de amor."
    ],
    galeria: [
      "/assets/images/galeria/kushina-1.jpg",
      "/assets/images/galeria/kushina-2.jpg",
      "/assets/images/galeria/kushina-3.jpg"
    ],
    bioFases: [
      { titulo: "Origem", texto: "Veio de Uzushiogakure (a vila do Clã Uzumaki) pra Konoha pra ser a segunda jinchuuriki da Kyuubi." },
      { titulo: "A Habanero Sangrento", texto: "Apelido por causa do cabelo vermelho e do gênio explosivo quando irritada." },
      { titulo: "Mãe", texto: "Casa com o Minato. Morre na noite do ataque da Kyuubi, protegendo o Naruto recém-nascido junto com o marido." }
    ],
    aparencia: "Cabelo vermelho-vivo e comprido, olhos violeta. Tinha vergonha do cabelo na infância, mas passou a amá-lo depois que o Minato o elogiou.",
    arcos: [
      { nome: "Ataque da Kyuubi", desc: "O Obito extrai a Kyuubi dela; ela e o Minato morrem selando a raposa no Naruto." }
    ],
    relacionamentos: [
      { nome: "Minato Namikaze", texto: "Marido." },
      { nome: "Naruto Uzumaki", texto: "O filho, com quem ela divide até o aniversário." },
      { nome: "Mikoto Uchiha", texto: "Amiga próxima (mãe do Sasuke)." }
    ]
  },

  "hiruzen-sarutobi": {
    nomeJapones: "猿飛 ヒルゼン",
    apelidos: "O Professor, Deus dos Shinobi",
    status: "Morto",
    idade: "68 (Parte I)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Terceiro Hokage",
    dubladores: "Hidekatsu Shibata (JP)",
    habilidadesCat: [
      { categoria: "O Professor", texto: "Apelidado assim por conhecer praticamente todos os jutsus já criados em Konoha e dominar as cinco naturezas de chakra — reputado como o Hokage mais poderoso de sua geração." },
      { categoria: "Versatilidade", texto: "Usa qualquer técnica com o mínimo de chakra necessário; mesmo velho, enfrentou o Primeiro e o Segundo Hokage reanimados ao mesmo tempo." },
      { categoria: "Invocação (Enma)", texto: "Invoca o Rei Macaco Enma, que se transforma no Bastão Adamantino, uma arma quase indestrutível." }
    ],
    naturezas: ["Fogo", "Água", "Vento", "Raio", "Terra", "Yin", "Yang"],
    invocacoes: ["Rei Macaco Enma"],
    equipamentos: ["Bastão Adamantino (Enma transformado)"],
    tecnicas: [
      { nome: "Katon: Chama da Fênix",           classe: "Ninjutsu",  rank: "C", tipo: "Ofensivo" },
      { nome: "Rei Macaco: Bastão Adamantino",    classe: "Ninjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Selo do Ceifador da Morte",        classe: "Fūinjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Doton: Muralha de Terra",          classe: "Ninjutsu",  rank: "—", tipo: "Defensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 4.0, "Genjutsu": 5.0, "Inteligência": 5.0,
      "Força": 3.0, "Velocidade": 3.0, "Estamina": 4.0, "Selos de mão": 5.0
    },
    citacoes: [
      "A vila cresce forte porque cada geração passa a Vontade do Fogo para a próxima.",
      "Um Hokage deve morrer protegendo a vila, com um sorriso no rosto."
    ],
    galeria: [
      "/assets/images/galeria/hiruzen-1.jpg",
      "/assets/images/galeria/hiruzen-2.jpg",
      "/assets/images/galeria/hiruzen-3.jpg"
    ],
    bioFases: [
      { titulo: "O Deus dos Ninjas", texto: "Aluno dos dois primeiros Hokages, virou o ninja mais completo da sua era, dominando uma quantidade absurda de jutsus." },
      { titulo: "Terceiro Hokage", texto: "Governou Konoha por décadas, em dois mandatos. Treinou os Três Sannin." },
      { titulo: "Morte", texto: "Enfrenta o próprio aluno Orochimaru e usa o Selo da Morte pra lacrar os braços dele, morrendo no processo." }
    ],
    aparencia: "Na velhice, barba e cabelo grisalhos e traços cansados; veste o manto e o chapéu de Hokage. Quase sempre com o cachimbo.",
    arcos: [
      { nome: "Invasão de Konoha", desc: "Morre lutando contra o Orochimaru durante os Exames Chunin." }
    ],
    relacionamentos: [
      { nome: "Orochimaru, Jiraiya e Tsunade", texto: "Os Três Sannin, todos alunos dele." },
      { nome: "Asuma Sarutobi", texto: "Filho." },
      { nome: "Konohamaru", texto: "Neto." }
    ]
  },

  "danzo-shimura": {
    nomeJapones: "志村 ダンゾウ",
    apelidos: "As Trevas dos Shinobi",
    status: "Morto",
    idade: "72 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Sharingan (implantados)",
    ocupacao: "Líder da Raiz, candidato a Hokage",
    dubladores: "Ryūzaburō Ōtomo (JP)",
    habilidadesCat: [
      { categoria: "Izanagi", texto: "Enxertou dez Sharingans no braço direito para usar o Izanagi em série, reescrevendo a realidade e 'desfazendo' a própria morte várias vezes seguidas." },
      { categoria: "Kotoamatsukami", texto: "Com o olho de Shisui, controla a mente do alvo sem que ele perceba — o genjutsu perfeito, impossível de resistir." },
      { categoria: "Manipulação Política", texto: "Mestre das sombras e da intriga; agia nos bastidores de Konoha 'pelo bem da vila', mesmo que por meios cruéis." }
    ],
    naturezas: ["Vento", "Água", "Yin", "Yang"],
    equipamentos: ["Braço com dez Sharingans", "Olho de Shisui (Kotoamatsukami)"],
    tecnicas: [
      { nome: "Izanagi",              classe: "Genjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Kotoamatsukami",       classe: "Genjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Fūton: Vácuo Cortante", classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 4.5, "Taijutsu": 4.0, "Genjutsu": 5.0, "Inteligência": 5.0,
      "Força": 3.5, "Velocidade": 3.5, "Estamina": 4.0, "Selos de mão": 4.0
    },
    citacoes: [
      "Um bom líder faz o trabalho sujo nas sombras, para que a vila viva na luz.",
      "A vila precisa de mim — mesmo que ninguém saiba disso."
    ],
    galeria: [
      "/assets/images/galeria/danzo-1.jpg",
      "/assets/images/galeria/danzo-2.jpg",
      "/assets/images/galeria/danzo-3.jpg"
    ],
    bioFases: [
      { titulo: "A sombra de Konoha", texto: "Rival de longa data do Hiruzen. Acreditava que a vila precisava de métodos sombrios pra sobreviver." },
      { titulo: "Líder da Raiz", texto: "Comandava uma divisão Anbu secreta, treinada pra agir sem emoção e sem registro oficial." },
      { titulo: "Hokage interino e morte", texto: "Assume o cargo nas sombras após a invasão de Pain. É desmascarado e morto pelo Sasuke, levando os segredos com ele." }
    ],
    aparencia: "Velho, cabelo escuro com mecha grisalha, o braço direito e o olho direito enfaixados (escondendo os Sharingans implantados). Anda de bengala.",
    transformacoes: [
      { nome: "Izanagi", desc: "Com os Sharingans implantados no braço, reescrevia a realidade por um instante pra anular ferimentos mortais." }
    ],
    arcos: [
      { nome: "Massacre Uchiha", desc: "Um dos arquitetos por trás da ordem dada ao Itachi." },
      { nome: "Reunião dos Kage", desc: "Usa o olho roubado do Shisui pra manipular votos; depois morre pro Sasuke." }
    ],
    relacionamentos: [
      { nome: "Hiruzen Sarutobi", texto: "Rival ideológico de uma vida inteira." },
      { nome: "Itachi Uchiha", texto: "A quem deu a missão do massacre." },
      { nome: "Sasuke Uchiha", texto: "Quem o mata e descobre a verdade sobre o clã." }
    ]
  },

  "iruka-umino": {
    nomeJapones: "海野 イルカ",
    apelidos: "—",
    status: "Vivo",
    idade: "27 (Parte II)",
    tipoSanguineo: "O",
    kekkeiGenkai: "—",
    ocupacao: "Professor da Academia Ninja de Konoha",
    dubladores: "Toshihiko Seki (JP)",
    habilidadesCat: [
      { categoria: "Ensino", texto: "Um dos professores mais queridos da Academia; foi ele quem reconheceu Naruto como pessoa antes de todos e plantou nele a Vontade do Fogo." },
      { categoria: "Ninjutsu Sólido", texto: "Não é um ninja de combate excepcional, mas domina bem o básico e é confiável em campo." },
      { categoria: "Coração de Konoha", texto: "Representa o lado humano da vila: acredita nos alunos mesmo quando ninguém mais acredita." }
    ],
    equipamentos: ["Kunai", "Shuriken"],
    tecnicas: [
      { nome: "Clones das Sombras", classe: "Ninjutsu", rank: "B", tipo: "Suplementar" },
      { nome: "Katon básico",       classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 3.0, "Taijutsu": 3.0, "Genjutsu": 2.5, "Inteligência": 4.5,
      "Força": 3.0, "Velocidade": 3.0, "Estamina": 3.5, "Selos de mão": 3.5
    },
    citacoes: [
      "O Naruto não é a Raposa de Nove Caudas. Ele é meu aluno, um ninja de Konoha.",
      "Um professor acredita no aluno mesmo quando ninguém mais acredita."
    ],
    galeria: [
      "/assets/images/galeria/iruka-1.jpg",
      "/assets/images/galeria/iruka-2.jpg",
      "/assets/images/galeria/iruka-3.jpg"
    ],
    bioFases: [
      { titulo: "Órfão da Kyuubi", texto: "Perdeu os pais no ataque da raposa e cresceu carente de atenção, aprontando pra ser notado." },
      { titulo: "Professor da Academia", texto: "Vira a primeira pessoa a enxergar e a acreditar no Naruto de verdade." }
    ],
    aparencia: "Cabelo castanho preso num rabo curto, uma cicatriz horizontal atravessando o nariz e o uniforme padrão de chunin de Konoha.",
    relacionamentos: [
      { nome: "Naruto Uzumaki", texto: "O aluno que ele trata como família; entrega o próprio protetor a ele na formatura." },
      { nome: "Hiruzen Sarutobi", texto: "O Hokage que ele admirava e respeitava." }
    ]
  },

  "konohamaru-sarutobi": {
    nomeJapones: "猿飛 木ノ葉丸",
    apelidos: "O neto do Terceiro Hokage",
    status: "Vivo",
    idade: "12 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Genin de Konoha",
    dubladores: "Ikue Ōtani (JP)",
    habilidadesCat: [
      { categoria: "Herdeiro da Vontade do Fogo", texto: "Neto do Terceiro Hokage e aluno de Naruto; carrega o sonho de um dia se tornar Hokage também." },
      { categoria: "Rasengan", texto: "Um dos poucos jovens a aprender o Rasengan, técnica que treinou imitando o próprio Naruto." },
      { categoria: "Determinação", texto: "Cresceu rápido em habilidade por pura teimosia e vontade de ser reconhecido, igualzinho ao seu mestre." }
    ],
    naturezas: ["Vento"],
    equipamentos: ["Kunai", "Shuriken"],
    tecnicas: [
      { nome: "Rasengan",               classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Clones das Sombras",     classe: "Ninjutsu", rank: "B", tipo: "Suplementar" },
      { nome: "Jutsu da Transformação", classe: "Ninjutsu", rank: "D", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 2.5, "Taijutsu": 2.0, "Genjutsu": 1.5, "Inteligência": 2.0,
      "Força": 2.0, "Velocidade": 2.5, "Estamina": 2.5, "Selos de mão": 2.5
    },
    citacoes: [
      "Um dia eu vou ser Hokage, igual ao meu avô e ao Naruto!",
      "Eu não desisto — esse é o jeito ninja que o Naruto me ensinou."
    ],
    galeria: [
      "/assets/images/galeria/konohamaru-1.jpg",
      "/assets/images/galeria/konohamaru-2.jpg",
      "/assets/images/galeria/konohamaru-3.jpg"
    ],
    bioFases: [
      { titulo: "Neto do Terceiro", texto: "Crescer na sombra do avô Hokage o incomodava — todo mundo só o via como 'o neto', nunca como ele mesmo." },
      { titulo: "Discípulo do Naruto", texto: "O Naruto foi o primeiro a tratá-lo como pessoa, e não como neto do Hokage. Virou aluno e fã dele." },
      { titulo: "Jounin", texto: "Na nova geração, é o sensei do time do Boruto." }
    ],
    aparencia: "Na infância, um cachecol comprido e um capacete; adulto, cabelo espetado e colete jounin. Lembra bastante o avô.",
    arcos: [
      { nome: "Invasão de Pain", desc: "Tenta enfrentar um dos Caminhos de Pain pra defender a vila." }
    ],
    relacionamentos: [
      { nome: "Naruto Uzumaki", texto: "Ídolo e mestre." },
      { nome: "Hiruzen Sarutobi", texto: "Avô." }
    ]
  },

  "asuma-sarutobi": {
    nomeJapones: "猿飛 アスマ",
    apelidos: "—",
    status: "Morto",
    idade: "30 (Parte II)",
    tipoSanguineo: "O",
    kekkeiGenkai: "—",
    ocupacao: "Jōnin, líder do Time 10 (ex-Guarda dos Doze Ninjas)",
    dubladores: "Jūrōta Kosugi (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu de Vento", texto: "Infunde chakra de vento em soqueiras-lâmina, estendendo o corte muito além do alcance físico da arma." },
      { categoria: "Experiência", texto: "Ex-integrante da elite Guarda dos Doze Ninjas do País do Fogo, um dos jōnin mais experientes da vila." },
      { categoria: "Liderança", texto: "Mentor do Time 10 (Shikamaru, Ino e Choji); tratava os alunos como a próxima geração a ser protegida." }
    ],
    naturezas: ["Vento", "Fogo"],
    equipamentos: ["Soqueiras-lâmina de chakra", "Isqueiro"],
    tecnicas: [
      { nome: "Lâminas de Chakra de Vento",   classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Katon: Cinzas Ardentes",        classe: "Ninjutsu", rank: "B", tipo: "Ofensivo" },
      { nome: "Fūton: Foice de Vento",         classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 4.0, "Genjutsu": 3.0, "Inteligência": 3.5,
      "Força": 4.0, "Velocidade": 4.0, "Estamina": 4.0, "Selos de mão": 3.5
    },
    citacoes: [
      "O Rei que a gente protege são as próximas gerações.",
      "Um jōnin cuida dos seus alunos como se fossem filhos."
    ],
    galeria: [
      "/assets/images/galeria/asuma-1.jpg",
      "/assets/images/galeria/asuma-2.jpg",
      "/assets/images/galeria/asuma-3.jpg"
    ],
    bioFases: [
      { titulo: "Filho do Terceiro", texto: "Teve uma relação difícil com o pai Hokage e chegou a deixar a vila por um tempo, servindo na guarda dos Doze Guardiões." },
      { titulo: "Líder do Time 10", texto: "Forma e treina Shikamaru, Choji e Ino. Vira figura paterna pro trio." },
      { titulo: "Morte", texto: "Cai em combate contra o Hidan da Akatsuki, deixando uma filha a caminho com a Kurenai. A morte dele molda o Shikamaru pra sempre." }
    ],
    aparencia: "Barba por fazer, um cigarro quase sempre na boca e colete jounin. Luta com lâminas de chakra (soqueiras com faca).",
    arcos: [
      { nome: "Caçada da Akatsuki", desc: "Morto pelo Hidan; a morte dele vira o motor da vingança do Time 10." }
    ],
    relacionamentos: [
      { nome: "Time 10 (Shikamaru, Choji, Ino)", texto: "Alunos que ele tratava como filhos." },
      { nome: "Kurenai Yuhi", texto: "Companheira; mãe da filha dele, a Mirai." },
      { nome: "Hiruzen Sarutobi", texto: "Pai." }
    ]
  },

  "kurenai-yuhi": {
    nomeJapones: "夕日 紅",
    apelidos: "A Mestra do Genjutsu de Konoha",
    status: "Viva",
    idade: "30 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Jōnin, líder do Time 8",
    dubladores: "Rumi Ochiai (JP)",
    habilidadesCat: [
      { categoria: "Genjutsu", texto: "Especialista em ilusões de Konoha; prende o adversário em armadilhas mentais tão realistas que ele nem percebe que está preso." },
      { categoria: "Liderança", texto: "Sensei dedicada do Time 8 (Kiba, Hinata e Shino), calma e protetora com os alunos." },
      { categoria: "Ninjutsu", texto: "Complementa o genjutsu com ninjutsu sólido, o que a torna uma jōnin versátil e perigosa." }
    ],
    equipamentos: ["Kunai", "Shuriken"],
    tecnicas: [
      { nome: "Genjutsu: Prisão da Árvore Demoníaca", classe: "Genjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Ilusão de Enredamento",                classe: "Genjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 3.5, "Taijutsu": 3.0, "Genjutsu": 5.0, "Inteligência": 3.5,
      "Força": 2.5, "Velocidade": 3.5, "Estamina": 3.0, "Selos de mão": 4.0
    },
    citacoes: [
      "No genjutsu, a mente do inimigo vira a minha arma.",
      "Um sensei protege seus alunos com a própria vida."
    ],
    galeria: [
      "/assets/images/galeria/kurenai-1.jpg",
      "/assets/images/galeria/kurenai-2.jpg",
      "/assets/images/galeria/kurenai-3.jpg"
    ],
    bioFases: [
      { titulo: "Mestra do genjutsu", texto: "Uma das melhores ilusionistas de Konoha." },
      { titulo: "Líder do Time 8", texto: "Forma Hinata, Kiba e Shino, com foco em rastreamento." },
      { titulo: "Mãe", texto: "Depois da morte do Asuma, cria a filha Mirai sozinha, com o apoio dos amigos." }
    ],
    aparencia: "Cabelo preto longo e ondulado e olhos vermelhos marcantes. Veste uma roupa que lembra ataduras brancas com uma manga vermelha.",
    relacionamentos: [
      { nome: "Asuma Sarutobi", texto: "Companheiro; pai da filha dela." },
      { nome: "Time 8", texto: "Alunos." }
    ]
  },

  "hiashi-hyuga": {
    nomeJapones: "日向 ヒアシ",
    apelidos: "O Líder do Clã Hyūga",
    status: "Vivo",
    idade: "47 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Byakugan",
    ocupacao: "Líder da Casa Principal do Clã Hyūga",
    dubladores: "Kōji Yusa (JP)",
    habilidadesCat: [
      { categoria: "Byakugan", texto: "Líder do clã e um dos maiores usuários do Byakugan; enxerga a rede de chakra e os pontos vitais do inimigo com precisão absoluta." },
      { categoria: "Punho Gentil", texto: "Mestre do estilo do clã; ataca os tenketsu do adversário selando o fluxo de chakra dele com toques exatos." },
      { categoria: "Liderança", texto: "Carrega o peso de proteger o clã inteiro e de manter as tradições da Casa Principal." }
    ],
    tecnicas: [
      { nome: "64 Palmas do Hakke",          classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Rotação Celestial (Kaiten)",   classe: "Taijutsu", rank: "A", tipo: "Defensivo" },
      { nome: "Byakugan",                    classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 5.0, "Genjutsu": 2.0, "Inteligência": 3.5,
      "Força": 3.5, "Velocidade": 4.0, "Estamina": 4.0, "Selos de mão": 5.0
    },
    citacoes: [
      "O Punho Gentil é a marca do nosso sangue — não há defesa mais perfeita.",
      "A Casa Principal carrega o peso de proteger o clã inteiro."
    ],
    galeria: [
      "/assets/images/galeria/hiashi-1.jpg",
      "/assets/images/galeria/hiashi-2.jpg",
      "/assets/images/galeria/hiashi-3.jpg"
    ],
    bioFases: [
      { titulo: "Patriarca Hyuga", texto: "Líder severo da família principal, preso às tradições rígidas do clã, incluindo o cruel sistema de ramos." },
      { titulo: "O peso do irmão", texto: "O gêmeo Hizashi morreu no lugar dele num episódio que o marcou profundamente." },
      { titulo: "Amolecimento", texto: "Com o tempo, reconhece o valor da Hinata e se reaproxima das filhas." }
    ],
    aparencia: "Cabelo castanho longo, olhos perolados do Byakugan e vestes tradicionais do clã. Expressão sempre austera.",
    relacionamentos: [
      { nome: "Hinata e Hanabi", texto: "Filhas." },
      { nome: "Hizashi", texto: "Irmão gêmeo que morreu no lugar dele." },
      { nome: "Neji", texto: "Sobrinho, do ramo secundário do clã." }
    ]
  },

  "hanabi-hyuga": {
    nomeJapones: "日向 ハナビ",
    apelidos: "—",
    status: "Viva",
    idade: "11 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Byakugan",
    ocupacao: "Herdeira da Casa Principal do Clã Hyūga",
    dubladores: "Nozomi Sasaki (JP)",
    habilidadesCat: [
      { categoria: "Byakugan", texto: "Irmã mais nova de Hinata; despertou o Byakugan cedo e foi treinada diretamente pelo pai, Hiashi, como herdeira do clã." },
      { categoria: "Punho Gentil", texto: "Apesar da pouca idade, já domina o estilo do clã com precisão, chegando a superar Hinata em treinos quando crianças." },
      { categoria: "Potencial", texto: "Considerada uma prodígio com potencial ainda maior que o da irmã, embora tenha pouca experiência de combate real." }
    ],
    tecnicas: [
      { nome: "Punho Gentil (Jūken)", classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Byakugan",            classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "Um dia vou liderar o Clã Hyūga com honra.",
      "Minha irmã Hinata é mais forte do que ela mesma imagina."
    ],
    galeria: [
      "/assets/images/galeria/hanabi-1.jpg",
      "/assets/images/galeria/hanabi-2.jpg",
      "/assets/images/galeria/hanabi-3.jpg"
    ],
    bioFases: [
      { titulo: "A herdeira 'promissora'", texto: "O pai a via como mais talentosa que a Hinata na infância, o que criou um peso entre as irmãs." },
      { titulo: "Apoio à irmã", texto: "Apesar disso, tem afeto real pela Hinata e acaba abrindo mão da posição de herdeira." }
    ],
    aparencia: "Uma versão mais nova da Hinata: cabelo castanho e olhos perolados, mas com um olhar bem mais confiante.",
    arcos: [
      { nome: "Filme 'O Último'", desc: "Tem os olhos roubados pelo Toneri, e o resgate dela vira parte central da trama." }
    ],
    relacionamentos: [
      { nome: "Hinata", texto: "Irmã mais velha." },
      { nome: "Hiashi", texto: "Pai." }
    ]
  },

  "akamaru": {
    nomeJapones: "赤丸",
    apelidos: "O parceiro de Kiba",
    status: "Vivo",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Cão-ninja do Clã Inuzuka",
    dubladores: "Kōsuke Toriumi (latidos) (JP)",
    habilidadesCat: [
      { categoria: "Cão-ninja", texto: "Parceiro inseparável de Kiba desde filhote; cresceu de um cachorrinho de colo pra um enorme cão de combate ao longo da história." },
      { categoria: "Combate em Dupla", texto: "Combina ataques com Kiba nas técnicas do Clã Inuzuka, transformando-se numa cópia dele ou girando em alta velocidade pra atacar." },
      { categoria: "Faro e Instinto", texto: "Olfato apuradíssimo pra rastrear alvos e farejar perigo; sente até a diferença de chakra entre pessoas." }
    ],
    tecnicas: [
      { nome: "Transformação (cópia de Kiba)", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Presa sobre Presa (com Kiba)", classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" }
    ],
    citacoes: [
      "(late em apoio a Kiba)",
      "Au! Au!"
    ],
    galeria: [
      "/assets/images/galeria/akamaru-1.jpg",
      "/assets/images/galeria/akamaru-2.jpg",
      "/assets/images/galeria/akamaru-3.jpg"
    ],
    bioFases: [
      { titulo: "Filhote do Kiba", texto: "Começou pequenininho, andando na cabeça ou dentro do casaco do Kiba." },
      { titulo: "Parceiro de combate", texto: "Cresceu até o tamanho de um cavalo e virou peça central de todas as técnicas do Kiba." }
    ],
    aparencia: "Cão branco de pelo macio; um filhote minúsculo na Parte I e enorme na Parte II.",
    transformacoes: [
      { nome: "Transformação Bestial", desc: "Assume a forma de uma cópia do Kiba pra fazer as técnicas combinadas dos dois." }
    ],
    relacionamentos: [
      { nome: "Kiba Inuzuka", texto: "O parceiro; em batalha os dois são praticamente um só." }
    ]
  },

  "anko-mitarashi": {
    nomeJapones: "みたらし アンコ",
    apelidos: "—",
    status: "Viva",
    idade: "24 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Jōnin Especial de Konoha (ex-aluna de Orochimaru)",
    dubladores: "Yukari Tamura (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu de Cobras", texto: "Herança do treinamento com Orochimaru: invoca cobras das mangas pra agarrar, prender e atacar o inimigo à distância." },
      { categoria: "Selo Amaldiçoado", texto: "Carrega o Selo Amaldiçoado do Céu, que escolhe suprimir em vez de usar — símbolo do controle que teve sobre o passado com Orochimaru." },
      { categoria: "Rastreamento", texto: "Especialista em perseguição e captura; foi encarregada de caçar o próprio ex-mestre." }
    ],
    naturezas: ["Terra", "Fogo"],
    invocacoes: ["Cobras"],
    equipamentos: ["Kunai", "Shuriken"],
    tecnicas: [
      { nome: "Mãos das Cobras Ocultas",    classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" },
      { nome: "Selo Amaldiçoado do Céu",    classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Cobras Gêmeas da Morte",     classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 3.5, "Taijutsu": 3.0, "Genjutsu": 3.0, "Inteligência": 2.0,
      "Força": 3.0, "Velocidade": 3.5, "Estamina": 3.0, "Selos de mão": 3.5
    },
    citacoes: [
      "Adoro o cheiro de sangue depois de acertar uma kunai.",
      "Fui aluna do Orochimaru... mas escolhi proteger a vila."
    ],
    galeria: [
      "/assets/images/galeria/anko-1.jpg",
      "/assets/images/galeria/anko-2.jpg",
      "/assets/images/galeria/anko-3.jpg"
    ],
    bioFases: [
      { titulo: "Ex-aluna do Orochimaru", texto: "Foi cobaia da Marca Amaldiçoada e abandonada por ele, o que a deixou marcada pra vida." },
      { titulo: "Examinadora dos Exames Chunin", texto: "Aparece conduzindo a segunda fase, na temida Floresta da Morte." }
    ],
    aparencia: "Cabelo roxo espetado num rabo curto e um casaco bege por cima de uma malha. A personalidade é tão chamativa quanto o visual.",
    arcos: [
      { nome: "Exames Chunin", desc: "A examinadora da Floresta da Morte; reconhece a Marca Amaldiçoada no Sasuke." }
    ],
    relacionamentos: [
      { nome: "Orochimaru", texto: "Ex-mestre que a usou como experimento e depois a descartou." }
    ]
  },

  "temari": {
    bioFases: [
      { titulo: "A mais velha da Areia", texto: "Irmã do Gaara e do Kankuro. No começo é fria e leal a Suna acima de tudo." },
      { titulo: "Aliança com Konoha", texto: "Vira uma espécie de embaixadora entre as vilas e se aproxima do Shikamaru." },
      { titulo: "Adulta", texto: "Casa com o Shikamaru e se muda pra Konoha (são os pais do Shikadai)." }
    ],
    aparencia: "Cabelo loiro preso em quatro maria-chiquinhas e olhos verde-escuros. Carrega um leque de guerra gigante nas costas.",
    transformacoes: [
      { nome: "Estilo Vento (leque)", desc: "Usa o leque enorme pra disparar lâminas e rajadas de vento devastadoras." }
    ],
    arcos: [
      { nome: "Exames Chunin", desc: "Enfrenta a Tenten e depois o Shikamaru." },
      { nome: "Quarta Guerra Ninja", desc: "Comanda parte da divisão de longo alcance." }
    ],
    relacionamentos: [
      { nome: "Gaara e Kankuro", texto: "Irmãos." },
      { nome: "Shikamaru Nara", texto: "Rival de cabeça que acaba virando marido." }
    ]
  },

  "kankuro": {
    bioFases: [
      { titulo: "O irmão do meio", texto: "Marionetista de Suna, sempre dividido entre proteger o Gaara e ter medo dele na infância." },
      { titulo: "Mestre das marionetes", texto: "Depois da morte do Sasori, herda e passa a usar as marionetes mais avançadas dele." }
    ],
    aparencia: "Rosto sempre coberto de tinta de guerra roxa e um capuz preto com 'orelhas' de gato. Carrega as marionetes embrulhadas nas costas.",
    transformacoes: [
      { nome: "Manipulação de marionetes", desc: "Controla bonecos de combate por fios de chakra, cada um com armas e truques próprios." }
    ],
    arcos: [
      { nome: "Resgate do Gaara", desc: "É gravemente envenenado pelo Sasori e salvo pela Chiyo e pela Sakura." },
      { nome: "Quarta Guerra Ninja", desc: "Lidera a divisão de marionetistas." }
    ],
    relacionamentos: [
      { nome: "Gaara e Temari", texto: "Irmãos." },
      { nome: "Sasori", texto: "O marionetista cuja arte e cujas marionetes ele herda." }
    ]
  },

  "chiyo": {
    nomeJapones: "チヨ",
    apelidos: "A Anciã, Chiyo das Marionetes",
    status: "Morta",
    idade: "70+ (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Anciã e marionetista de Sunagakure",
    dubladores: "Junko Hori (JP)",
    habilidadesCat: [
      { categoria: "Marionetes", texto: "Uma das maiores marionetistas de Suna; criou marionetes lendárias e domina a Técnica Secreta das Cem Marionetes." },
      { categoria: "Ninjutsu Médico", texto: "Conhece a Técnica de Transferência de Vida, capaz de reviver alguém ao custo da própria — foi assim que devolveu a vida a Gaara." },
      { categoria: "Venenos", texto: "Especialista em venenos e antídotos, herança da linhagem de marionetistas de sua família." }
    ],
    equipamentos: ["Dez Marionetes (Chikamatsu)", "Venenos e antídotos"],
    tecnicas: [
      { nome: "Técnica das Cem Marionetes", classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Transferência de Vida",      classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Venenos e Antídotos",        classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 3.0, "Genjutsu": 3.5, "Inteligência": 5.0,
      "Força": 2.5, "Velocidade": 3.0, "Estamina": 3.5, "Selos de mão": 4.5
    },
    citacoes: [
      "Eu vivi tempo demais... deixem que essa vida sirva para dar a de vocês.",
      "As marionetes obedecem à minha vontade, até o último fio."
    ],
    galeria: [
      "/assets/images/galeria/chiyo-1.jpg",
      "/assets/images/galeria/chiyo-2.jpg",
      "/assets/images/galeria/chiyo-3.jpg"
    ],
    bioFases: [
      { titulo: "Anciã de Suna", texto: "Lenda viva da vila, mestra de marionetes e venenos. Avó do Sasori." },
      { titulo: "Arrependimento", texto: "Carregava a culpa de ter ajudado a formar o Sasori que virou o que virou." },
      { titulo: "Sacrifício", texto: "Usa uma técnica proibida pra reviver o Gaara, dando a própria vida em troca." }
    ],
    aparencia: "Velhinha de baixa estatura, cabelo grisalho preso e vestes de Suna. A aparência frágil esconde um poder absurdo.",
    arcos: [
      { nome: "Resgate do Gaara", desc: "Enfrenta o próprio neto Sasori ao lado da Sakura e depois ressuscita o Gaara." }
    ],
    relacionamentos: [
      { nome: "Sasori", texto: "Neto que ela treinou e que precisou enfrentar no fim." },
      { nome: "Gaara", texto: "A quem ela entrega a própria vida." }
    ]
  },

  "shisui-uchiha": {
    nomeJapones: "うちは シスイ",
    apelidos: "Shisui do Corpo Cintilante",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Sharingan, Mangekyō Sharingan",
    ocupacao: "Anbu de Konoha (Clã Uchiha)",
    dubladores: "Kōsuke Toriumi (JP)",
    habilidadesCat: [
      { categoria: "Corpo Cintilante", texto: "Tão rápido que parecia se teletransportar; o apelido 'Shisui do Corpo Cintilante' vinha da velocidade sobrenatural com que se movia em combate." },
      { categoria: "Kotoamatsukami", texto: "Seu Mangekyō dava acesso ao genjutsu supremo, capaz de controlar a mente do alvo sem que ele sequer percebesse — considerado o poder de ilusão perfeito." },
      { categoria: "Prodígio Uchiha", texto: "Tido como o Uchiha mais talentoso de sua época; previu o golpe do clã e sacrificou o próprio corpo pra proteger a vila." }
    ],
    naturezas: ["Fogo"],
    tecnicas: [
      { nome: "Corpo Cintilante (Shunshin)",  classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Kotoamatsukami",               classe: "Genjutsu",  rank: "S", tipo: "Suplementar" },
      { nome: "Katon: Grande Bola de Fogo",   classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Eu confio meus olhos a você, Itachi... proteja a vila.",
      "Alguns sacrifícios são feitos nas sombras, sem que ninguém saiba."
    ],
    galeria: [
      "/assets/images/galeria/shisui-1.jpg",
      "/assets/images/galeria/shisui-2.jpg",
      "/assets/images/galeria/shisui-3.jpg"
    ],
    bioFases: [
      { titulo: "O gênio do genjutsu", texto: "Apelidado de 'Shisui do Teletransporte', era tido como o Uchiha mais habilidoso da sua época." },
      { titulo: "Amigo do Itachi", texto: "Melhor amigo do Itachi; os dois tentavam evitar o massacre por vias pacíficas." },
      { titulo: "Morte", texto: "Tem um olho roubado pelo Danzo. Pra impedir que usem o outro, se atira num rio e deixa o olho restante pro Itachi." }
    ],
    aparencia: "Cabelo escuro curto e ondulado e traços jovens. Carrega o Sharingan do clã.",
    transformacoes: [
      { nome: "Kotoamatsukami", desc: "O genjutsu supremo do Mangekyou dele — controla a mente do alvo sem que ele perceba." }
    ],
    relacionamentos: [
      { nome: "Itachi Uchiha", texto: "Melhor amigo; herda o olho e a vontade dele." },
      { nome: "Danzo", texto: "Quem rouba o olho dele e o empurra pra morte." }
    ]
  },

  "izuna-uchiha": {
    nomeJapones: "うちは イズナ",
    apelidos: "—",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Sharingan, Mangekyō Sharingan",
    ocupacao: "Ninja do Clã Uchiha (era dos Estados Guerreiros)",
    dubladores: "Yūki Kaji (JP)",
    habilidadesCat: [
      { categoria: "Dōjutsu", texto: "Irmão mais novo de Madara e, junto com ele, um dos primeiros a despertar o Mangekyō Sharingan; considerado quase tão forte quanto o irmão." },
      { categoria: "Prodígio Uchiha", texto: "Talento natural raro; lutou lado a lado com Madara contra o Clã Senju durante a era dos Estados Guerreiros." },
      { categoria: "Sacrifício", texto: "Ao morrer, cedeu os próprios olhos a Madara, dando origem ao Mangekyō Sharingan Eterno — um dos maiores marcos da história Uchiha." }
    ],
    naturezas: ["Fogo"],
    tecnicas: [
      { nome: "Sharingan",                  classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Katon: Grande Bola de Fogo", classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Enquanto eu e meu irmão lutarmos juntos, ninguém vai nos deter.",
      "Meus olhos são o legado que deixo pra Madara."
    ],
    galeria: [
      "/assets/images/galeria/izuna-1.jpg",
      "/assets/images/galeria/izuna-2.jpg",
      "/assets/images/galeria/izuna-3.jpg"
    ],
    bioFases: [
      { titulo: "Irmão do Madara", texto: "Lutou ao lado do Madara nas guerras entre clãs, antes da fundação das vilas. Um dos primeiros a despertar o Mangekyou." },
      { titulo: "Morte e legado", texto: "Morre na guerra e deixa os olhos pro Madara, que com isso ganha o Mangekyou Sharingan Eterno." }
    ],
    aparencia: "Muito parecido com o Madara jovem: cabelo preto longo, traços firmes e a armadura da era das guerras de clã.",
    relacionamentos: [
      { nome: "Madara Uchiha", texto: "Irmão; doa os próprios olhos pra ele." }
    ]
  },

  "fugaku-uchiha": {
    nomeJapones: "うちは フガク",
    apelidos: "Fugaku do Olho Perverso",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Sharingan, Mangekyō Sharingan",
    ocupacao: "Líder do Clã Uchiha, capitão da Força Policial de Konoha",
    dubladores: "Masaki Aizawa (JP)",
    habilidadesCat: [
      { categoria: "Liderança do Clã", texto: "Pai de Itachi e Sasuke e chefe do Clã Uchiha; um dos poucos a despertar o Mangekyō, apelidado de 'Fugaku do Olho Perverso' por sua força." },
      { categoria: "Dōjutsu", texto: "Sharingan avançado e domínio total do fogo Uchiha; era considerado forte o bastante pra controlar a Raposa de Nove Caudas com o dōjutsu." },
      { categoria: "Autoridade", texto: "Comandava a Força Policial de Konoha e liderava o clã num momento de tensão crescente com a vila." }
    ],
    naturezas: ["Fogo"],
    tecnicas: [
      { nome: "Sharingan / Mangekyō",       classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Katon: Grande Aniquilação",  classe: "Ninjutsu", rank: "B", tipo: "Ofensivo" }
    ],
    citacoes: [
      "O orgulho do Clã Uchiha corre no nosso sangue.",
      "Itachi... você é a esperança de todo o clã."
    ],
    galeria: [
      "/assets/images/galeria/fugaku-1.jpg",
      "/assets/images/galeria/fugaku-2.jpg",
      "/assets/images/galeria/fugaku-3.jpg"
    ],
    bioFases: [
      { titulo: "Chefe do Clã Uchiha", texto: "Liderou o clã num período de tensão crescente com Konoha, que isolava e vigiava os Uchiha." },
      { titulo: "O golpe planejado", texto: "Estava por trás do plano de golpe do clã contra a vila — plano que o Itachi acabou tendo que abortar à força." }
    ],
    aparencia: "Homem de meia-idade, cabelo escuro e traços severos. Veste o uniforme da Polícia Militar de Konoha, que era comandada pelos Uchiha.",
    arcos: [
      { nome: "Massacre Uchiha", desc: "Morto pelo próprio filho Itachi, mas expressa orgulho dele nos últimos instantes." }
    ],
    relacionamentos: [
      { nome: "Itachi e Sasuke", texto: "Filhos." },
      { nome: "Mikoto Uchiha", texto: "Esposa." }
    ]
  },

  "mikoto-uchiha": {
    nomeJapones: "うちは ミコト",
    apelidos: "—",
    status: "Morta",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Sharingan",
    ocupacao: "Kunoichi do Clã Uchiha",
    dubladores: "Emi Shinohara (JP)",
    habilidadesCat: [
      { categoria: "Kunoichi Uchiha", texto: "Mãe de Itachi e Sasuke; foi uma ninja talentosa da sua geração antes de se dedicar à família." },
      { categoria: "Coração Gentil", texto: "Conhecida pela doçura e pelo carinho com os filhos; melhor amiga de Kushina, a mãe de Naruto." },
      { categoria: "Legado", texto: "Sua bondade marcou profundamente Itachi e Sasuke, servindo de contraponto às tragédias que os irmãos viveriam." }
    ],
    naturezas: ["Fogo"],
    tecnicas: [
      { nome: "Sharingan",                  classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Katon: Grande Bola de Fogo", classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Um filho sempre será amado pela mãe, não importa o que aconteça.",
      "Itachi, Sasuke... vocês são o meu maior orgulho."
    ],
    galeria: [
      "/assets/images/galeria/mikoto-1.jpg",
      "/assets/images/galeria/mikoto-2.jpg",
      "/assets/images/galeria/mikoto-3.jpg"
    ],
    bioFases: [
      { titulo: "Mãe dos irmãos Uchiha", texto: "Mãe carinhosa do Itachi e do Sasuke; tentava equilibrar as obrigações do clã com a família." },
      { titulo: "Morte", texto: "Morta no massacre, junto com o marido." }
    ],
    aparencia: "Cabelo preto longo e liso e olhos escuros gentis. Visual sereno e maternal.",
    relacionamentos: [
      { nome: "Itachi e Sasuke", texto: "Filhos." },
      { nome: "Fugaku", texto: "Marido." },
      { nome: "Kushina Uzumaki", texto: "Amiga próxima (mãe do Naruto)." }
    ]
  },

  "yahiko": {
    nomeJapones: "弥彦",
    apelidos: "O fundador da Akatsuki",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Fundador e líder original da Akatsuki (Amegakure)",
    dubladores: "Shin'ichirō Miki (JP)",
    habilidadesCat: [
      { categoria: "Liderança", texto: "Órfão de guerra que fundou a Akatsuki original ao lado de Nagato e Konan, com o sonho de trazer paz a um mundo destruído por conflitos." },
      { categoria: "Carisma", texto: "Corajoso e determinado, reunia seguidores pela força da convicção; era o coração e a voz do grupo dos três amigos." },
      { categoria: "Legado Trágico", texto: "Após sua morte, seu corpo foi usado por Nagato como o Caminho Deva de 'Pain' — o rosto público da Akatsuki que o mundo passou a temer." }
    ],
    tecnicas: [
      { nome: "Ninjutsu de Combate", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Kunai e Shuriken",    classe: "Arma",     rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Eu vou mudar este mundo cheio de dor, nem que custe a minha vida.",
      "Enquanto nós três estivermos juntos, a paz ainda é possível."
    ],
    galeria: [
      "/assets/images/galeria/yahiko-1.jpg",
      "/assets/images/galeria/yahiko-2.jpg",
      "/assets/images/galeria/yahiko-3.jpg"
    ],
    bioFases: [
      { titulo: "Órfão de Ame", texto: "Cresceu no meio da guerra junto com Nagato e Konan, os três treinados pelo Jiraiya." },
      { titulo: "Fundador da Akatsuki", texto: "Criou a Akatsuki original como um movimento pacifista pra acabar com o sofrimento de Amegakure." },
      { titulo: "Morte", texto: "Encurralado, se empala na kunai que o Nagato segurava pra não deixarem usar a Konan como refém. A morte dele quebra o Nagato pra sempre." }
    ],
    aparencia: "Cabelo laranja espetado e vários piercings no rosto. (Mais tarde o corpo dele vira o rosto principal de Pain, o Caminho Deva.)",
    relacionamentos: [
      { nome: "Nagato e Konan", texto: "Amigos de toda a vida; os três fundaram a Akatsuki juntos." },
      { nome: "Jiraiya", texto: "O mestre dos três em Ame." }
    ]
  },

  "zetsu": {
    nomeJapones: "ゼツ",
    apelidos: "O Espião da Akatsuki",
    status: "—",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Membro da Akatsuki",
    dubladores: "Nobuo Tobita (JP)",
    habilidadesCat: [
      { categoria: "Espionagem", texto: "Os olhos e ouvidos da Akatsuki; funde-se com o solo e o ambiente pra se mover sem ser notado e vigiar qualquer lugar." },
      { categoria: "Zetsu Branco e Preto", texto: "Divide-se em duas metades com personalidades opostas; o Branco pode copiar aparências, e o Preto carrega a vontade de Madara/Kaguya." },
      { categoria: "Clones de Espório", texto: "Gera clones-espião a partir do próprio corpo pra observar várias frentes ao mesmo tempo." }
    ],
    naturezas: ["Madeira"],
    tecnicas: [
      { nome: "Fusão com o Solo",   classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Clones de Espião",   classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Absorção de Chakra", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "Ninguém me vê chegando... eu sou os olhos da Akatsuki.",
      "Existo para servir à vontade da Kaguya."
    ],
    galeria: [
      "/assets/images/galeria/zetsu-1.jpg",
      "/assets/images/galeria/zetsu-2.jpg",
      "/assets/images/galeria/zetsu-3.jpg"
    ],
    bioFases: [
      { titulo: "Duas metades", texto: "É um ser dividido: o Zetsu Branco (criado pelo Madara a partir das vítimas do Tsukuyomi Infinito) e o Zetsu Negro." },
      { titulo: "Zetsu Negro, o vilão real", texto: "Revela-se a manifestação da vontade da Kaguya, manipulando tudo nos bastidores por séculos só pra ressuscitá-la." }
    ],
    aparencia: "Corpo verde, metade branca e metade preta, emoldurado por uma estrutura que parece uma planta carnívora. O Zetsu Negro é todo preto.",
    transformacoes: [
      { nome: "Mesclagem com a terra", desc: "Afunda no solo pra espionar e se locomover sem ser visto." },
      { nome: "Cópia (Zetsu Branco)", desc: "Imita a aparência e o chakra de outras pessoas." }
    ],
    arcos: [
      { nome: "Quarta Guerra Ninja", desc: "O Zetsu Branco forma o grosso do exército inimigo; o Zetsu Negro arma a traição final pra trazer a Kaguya." }
    ],
    relacionamentos: [
      { nome: "Madara Uchiha", texto: "Peão que o Zetsu Negro manipula e depois trai." },
      { nome: "Kaguya Otsutsuki", texto: "A vontade dela é a própria origem do Zetsu Negro." }
    ]
  },

  "orochimaru": {
    bioFases: [
      { titulo: "Prodígio de Konoha", texto: "Um dos Três Sannin, aluno do Terceiro. Brilhante, mas o medo da morte foi tomando conta dele." },
      { titulo: "O caminho proibido", texto: "Começou experimentos humanos atrás da imortalidade e de aprender todos os jutsus do mundo. Acabou expulso da vila." },
      { titulo: "Fundador do Som", texto: "Cria a Otogakure e chega a ser membro da Akatsuki. Causa a morte do Terceiro Hokage." },
      { titulo: "Reviravolta", texto: "Na guerra é revivido e acaba colaborando (do jeito torto dele) com os mocinhos. Em Boruto, é pai do Mitsuki." }
    ],
    aparencia: "Pele muito pálida, olhos amarelos de pupila fendida (de cobra), cabelo preto longo e liso e uma língua comprida. Tudo nele remete a serpentes.",
    transformacoes: [
      { nome: "Troca de Corpo", desc: "Transfere a própria alma pra um corpo novo, prolongando a vida indefinidamente." },
      { nome: "Forma de serpente branca", desc: "Pode assumir uma forma monstruosa feita de incontáveis cobras." }
    ],
    arcos: [
      { nome: "Invasão de Konoha", desc: "Mata o Terceiro Hokage durante os Exames Chunin." },
      { nome: "Busca pelo Sasuke", desc: "Leva o Sasuke como discípulo, de olho no corpo perfeito." }
    ],
    relacionamentos: [
      { nome: "Hiruzen Sarutobi", texto: "Mestre que ele acaba matando." },
      { nome: "Jiraiya e Tsunade", texto: "Companheiros de equipe Sannin." },
      { nome: "Sasuke e Kabuto", texto: "Discípulos." }
    ]
  },

  "kabuto-yakushi": {
    bioFases: [
      { titulo: "Sem identidade", texto: "Criado como órfão e espião, passou a vida sob identidades falsas — nunca soube ao certo quem era de verdade." },
      { titulo: "Braço-direito do Orochimaru", texto: "Agia como espião duplo e médico do Orochimaru, sempre à espreita." },
      { titulo: "Pós-Orochimaru", texto: "Absorve as células do mestre e fica ainda mais poderoso. Domina o Edo Tensei e quase decide a guerra sozinho." },
      { titulo: "Redenção", texto: "Derrotado e libertado do controle pelo genjutsu do Itachi; passa a cuidar de órfãos." }
    ],
    aparencia: "Cabelo grisalho preso e óculos redondos. Na fase final ganha traços de serpente (escamas, olhos de cobra) por causa da fusão com o Orochimaru.",
    transformacoes: [
      { nome: "Modo Sábio da Cobra", desc: "Senjutsu obtido pela ligação com o Orochimaru." },
      { nome: "Edo Tensei", desc: "Ressuscita um exército inteiro de ninjas lendários mortos pra lutar por ele." }
    ],
    arcos: [
      { nome: "Quarta Guerra Ninja", desc: "Como mestre do Edo Tensei, é uma das maiores ameaças de toda a guerra." }
    ],
    relacionamentos: [
      { nome: "Orochimaru", texto: "Mestre cujas células ele absorve." },
      { nome: "Itachi Uchiha", texto: "Quem o derrota e, no fim, o redime." }
    ]
  },

  // ====== LOTE 5: Kiri + Kumo + Iwa + Ferro + Taka + Som + Otsutsuki ======
// Ultimo lote — fecha todos os personagens com imagem. Cola DENTRO do
// "const expandidos = { ... }", junto com os outros, antes do "};" final.
// Confere a virgula no personagem anterior, como sempre.
//
// Os jinchuuriki secundarios (Yugito, Fuu, Utakata) e os anime-only (Guren) tem
// pouco material canônico, entao ficaram mais enxutos de proposito.

  "zabuza-momochi": {
    bioFases: [
      { titulo: "O Demônio da Névoa", texto: "Um dos Sete Espadachins de Kiri. Ganhou fama ainda criança ao massacrar uma turma inteira de formandos da Academia." },
      { titulo: "Renegado e mercenário", texto: "Deserta depois de uma tentativa fracassada de golpe contra o Mizukage. Vira ninja de aluguel, com o Haku ao lado." },
      { titulo: "Morte", texto: "Primeiro grande inimigo do Time 7. No fim, comovido pela morte do Haku, encara o Gato e tomba ao lado do garoto." }
    ],
    aparencia: "Alto, a parte de baixo do rosto enfaixada e cabelo escuro espetado. Carrega a Kubikiribocho, uma espada gigante em formato de cutelo.",
    arcos: [
      { nome: "País das Ondas", desc: "O primeiro vilão de verdade da série; luta contra o Kakashi." }
    ],
    relacionamentos: [
      { nome: "Haku", texto: "A 'ferramenta' que se revela, no fim, a única pessoa de quem ele se importa." },
      { nome: "Kakashi Hatake", texto: "O adversário que o derrota no País das Ondas." }
    ]
  },

  "haku": {
    bioFases: [
      { titulo: "Órfão amaldiçoado", texto: "Seu kekkei genkai de gelo fez o próprio pai tentar matá-lo (Kiri perseguia linhagens de sangue). Perdeu tudo ainda criança." },
      { titulo: "Ferramenta do Zabuza", texto: "O Zabuza o acolheu, e o Haku passou a viver pra ser útil a ele — encontrou ali o seu 'propósito'." },
      { titulo: "Morte", texto: "Se joga na frente de um golpe pra salvar o Zabuza, morrendo pelas mãos do Kakashi." }
    ],
    aparencia: "Traços delicados e andróginos e cabelo escuro comprido. Em combate usa uma máscara de caçador-ninja de Kiri.",
    transformacoes: [
      { nome: "Espelhos de Gelo Cristalino", desc: "Cria espelhos de gelo ao redor do alvo e ataca de todos os ângulos numa velocidade impossível de acompanhar." }
    ],
    arcos: [
      { nome: "País das Ondas", desc: "A luta nos espelhos contra o Naruto e o Sasuke é um marco emocional da série." }
    ],
    relacionamentos: [
      { nome: "Zabuza", texto: "A pessoa que deu sentido à vida dele." },
      { nome: "Naruto", texto: "Com quem tem uma conversa marcante sobre ter alguém pra proteger." }
    ]
  },

  "mei-terumi": {
    nomeJapones: "照美 メイ",
    apelidos: "A Quinta Mizukage",
    status: "Viva",
    idade: "30 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Estilo Lava (Yōton) e Estilo Ebulição (Futton)",
    ocupacao: "Quinta Mizukage de Kirigakure",
    dubladores: "Yūko Kaida (JP)",
    habilidadesCat: [
      { categoria: "Dois Kekkei Genkai", texto: "Caso raríssimo: possui DOIS kekkei genkai — o Estilo Lava, que derrete tudo com ácido, e o Estilo Ebulição, que cria uma névoa corrosiva." },
      { categoria: "Liderança", texto: "Assumiu Kirigakure após a era sangrenta da 'Vila da Névoa Sanguinária', trabalhando pra transformá-la numa vila de paz." },
      { categoria: "Ninjutsu Versátil", texto: "Combina fogo, água e os dois estilos avançados pra dominar combates a curta e longa distância." }
    ],
    naturezas: ["Fogo", "Água", "Terra", "Lava", "Ebulição"],
    tecnicas: [
      { nome: "Yōton: Derretimento Ácido", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Futton: Névoa Ácida",       classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Suiton: Jato de Água",      classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Uma Mizukage protege sua vila com fogo, água e determinação.",
      "Já passei da idade de casar... mas nunca da de lutar."
    ],
    galeria: [
      "/assets/images/galeria/mei-1.jpg",
      "/assets/images/galeria/mei-2.jpg",
      "/assets/images/galeria/mei-3.jpg"
    ],
    bioFases: [
      { titulo: "Reformadora de Kiri", texto: "Assume como Quinta Mizukage e transforma a antiga 'Vila da Névoa Sangrenta' num lugar bem mais aberto e humano." },
      { titulo: "Dois kekkei genkai", texto: "Caso raríssimo — domina tanto a Lava quanto o Vapor Ácido." }
    ],
    aparencia: "Cabelo ruivo-acastanhado longo cobrindo um olho e batom marcante. Elegante e confiante (e vive resmungando que ainda não casou).",
    transformacoes: [
      { nome: "Estilo Lava (Yoton)", desc: "Funde fogo e terra pra cuspir lava corrosiva." },
      { nome: "Estilo Vapor (Futton)", desc: "Funde fogo e água num vapor ácido que dissolve quase tudo." }
    ],
    arcos: [
      { nome: "Reunião dos Kage", desc: "Enfrenta o Sasuke e chega a derreter parte do Susanoo dele." },
      { nome: "Quarta Guerra Ninja", desc: "Comanda a Divisão de Kiri." }
    ],
    relacionamentos: [
      { nome: "Chojuro e Ao", texto: "Ninjas de Kiri que a acompanham e protegem." }
    ]
  },

  "chojuro": {
    nomeJapones: "長十郎",
    apelidos: "—",
    status: "Vivo",
    idade: "19 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Espadachim de Kirigakure (futuro Sexto Mizukage)",
    dubladores: "Toshiyuki Toyonaga (JP)",
    habilidadesCat: [
      { categoria: "Kenjutsu", texto: "Um dos Sete Espadachins da Névoa; empunha a Hiramekarei, uma espada dupla que armazena chakra e o libera na forma de martelos ou lâminas gigantes." },
      { categoria: "Espadachim da Névoa", texto: "Apesar da timidez, é um dos guerreiros mais habilidosos de Kiri, ganhando confiança conforme a história avança." },
      { categoria: "Crescimento", texto: "Tímido e inseguro no começo, amadurece a ponto de se tornar o próprio Mizukage no futuro." }
    ],
    naturezas: ["Água"],
    equipamentos: ["Hiramekarei (espada dupla de chakra)"],
    tecnicas: [
      { nome: "Hiramekarei Desperto", classe: "Kenjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Kenjutsu da Névoa",    classe: "Kenjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Com a Hiramekarei nas mãos, eu não recuo.",
      "Um dos Sete Espadachins da Névoa não pode vacilar."
    ],
    galeria: [
      "/assets/images/galeria/chojuro-1.jpg",
      "/assets/images/galeria/chojuro-2.jpg",
      "/assets/images/galeria/chojuro-3.jpg"
    ],
    bioFases: [
      { titulo: "Tímido e inseguro", texto: "Começa como um dos Sete Espadachins, mas cheio de insegurança e gaguejando o tempo todo." },
      { titulo: "Crescimento", texto: "Amadurece a ponto de virar o Sexto Mizukage — uma das maiores viradas de personalidade da franquia." }
    ],
    aparencia: "Cabelo azul, óculos e dentes pontudos (traço de Kiri). Carrega a Hiramekarei, uma espada enorme enfaixada.",
    transformacoes: [
      { nome: "Hiramekarei", desc: "A espada acumula chakra e libera em forma de lâminas e explosões de energia." }
    ],
    arcos: [
      { nome: "Reunião dos Kage", desc: "Guarda-costas da Mei." },
      { nome: "Quarta Guerra Ninja", desc: "Luta na divisão de Kiri." }
    ],
    relacionamentos: [
      { nome: "Mei Terumi", texto: "A Mizukage que ele protege e mais tarde sucede." }
    ]
  },

  "ao": {
    nomeJapones: "青",
    apelidos: "—",
    status: "Vivo",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Byakugan (implantado)",
    ocupacao: "Ninja sensor de Kirigakure, guarda-costas da Mizukage",
    dubladores: "Kenji Hamada (JP)",
    habilidadesCat: [
      { categoria: "Byakugan Implantado", texto: "Carrega um Byakugan tomado de um Hyūga em batalha; usa-o pra ver chakra a longas distâncias e desmascarar disfarces e genjutsu." },
      { categoria: "Sensor", texto: "Um dos melhores sensores de Kiri; consegue reconhecer chakras específicos e detectar até controle mental por trás de um alvo." },
      { categoria: "Experiência", texto: "Veterano de guerra e conselheiro leal da Quinta Mizukage, com décadas de campo nas costas." }
    ],
    tecnicas: [
      { nome: "Byakugan (detecção)",  classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Barreira Anti-Sensor", classe: "Ninjutsu", rank: "—", tipo: "Defensivo" }
    ],
    citacoes: [
      "Meu olho vê através de qualquer disfarce.",
      "Proteger a Mizukage é o meu dever até o fim."
    ],
    galeria: [
      "/assets/images/galeria/ao-1.jpg",
      "/assets/images/galeria/ao-2.jpg",
      "/assets/images/galeria/ao-3.jpg"
    ],
    bioFases: [
      { titulo: "Veterano de Kiri", texto: "Ninja experiente da era sangrenta da vila, sensor de chakra e portador de um Byakugan implantado." },
      { titulo: "Boruto", texto: "Reaparece bem mais velho, transformado em ciborgue pela organização Kara, como antagonista." }
    ],
    aparencia: "Cabelo azul-claro e um tapa-olho cobrindo o Byakugan implantado. Em Boruto, boa parte do corpo é mecânica.",
    transformacoes: [
      { nome: "Byakugan implantado", desc: "Usa o dōjutsu roubado de um Hyuga pra enxergar chakra e ver a longas distâncias." }
    ],
    arcos: [
      { nome: "Quarta Guerra Ninja", desc: "Atua como sensor na rede de inteligência aliada." }
    ],
    relacionamentos: [
      { nome: "Mei Terumi", texto: "A Mizukage que ele serve e protege." }
    ]
  },

  "yagura-karatachi": {
    nomeJapones: "枸橘 ヤグラ",
    apelidos: "O Quarto Mizukage",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Quarto Mizukage de Kirigakure, Jinchūriki de Isobu",
    dubladores: "Mie Sonozaki (JP)",
    habilidadesCat: [
      { categoria: "Jinchūriki de Isobu", texto: "Portador da Tartaruga de Três Caudas; controlava a besta por completo, um dos poucos jinchūriki perfeitos de sua era." },
      { categoria: "Ninjutsu de Água", texto: "Combinava o chakra de Isobu com técnicas aquáticas poderosas, além de lutar com um bastão-anzol." },
      { categoria: "A Névoa Sanguinária", texto: "Governou Kiri durante o período mais violento da vila — mas, revelou-se depois, estava sob controle mental de Obito o tempo todo." }
    ],
    naturezas: ["Água"],
    equipamentos: ["Bastão com anzol"],
    tecnicas: [
      { nome: "Transformação em Isobu",   classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Suiton (Ninjutsu de Água)", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Um Mizukage carrega o peso de toda a Névoa nos ombros.",
      "Nem sempre quem comanda a vila é dono da própria vontade."
    ],
    galeria: [
      "/assets/images/galeria/yagura-1.jpg",
      "/assets/images/galeria/yagura-2.jpg",
      "/assets/images/galeria/yagura-3.jpg"
    ],
    bioFases: [
      { titulo: "Quarto Mizukage", texto: "Jinchuuriki das Três Caudas (Isobu), governou Kiri na época mais sombria, a da Névoa Sangrenta." },
      { titulo: "Marionete do Obito", texto: "Descobre-se que ele agia sob o genjutsu do Obito boa parte do reinado — não era totalmente dono das próprias ações." }
    ],
    aparencia: "Baixo e de aparência jovem apesar do cargo, cabelo cinza-claro e uma cicatriz no rosto. Anda com um cajado.",
    transformacoes: [
      { nome: "Controle total do Isobu", desc: "Um dos raros jinchuuriki capazes de virar o Biju por inteiro com domínio absoluto." }
    ],
    arcos: [
      { nome: "Quarta Guerra Ninja", desc: "Revivido e controlado pelo Edo Tensei, luta contra os aliados antes de ser libertado." }
    ],
    relacionamentos: [
      { nome: "Obito Uchiha", texto: "Quem o controlava nos bastidores durante o reinado." }
    ]
  },

  "utakata": {
    nomeJapones: "泡沫",
    apelidos: "O Ninja das Bolhas",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Ninja errante (ex-Kirigakure), Jinchūriki de Saiken",
    dubladores: "Takahiro Mizushima (JP)",
    habilidadesCat: [
      { categoria: "Jinchūriki de Saiken", texto: "Portador da Lesma de Seis Caudas; controlava parcialmente o chakra da besta, com afinidade natural por técnicas de água e sabão." },
      { categoria: "Ninjutsu de Bolhas", texto: "Usa um cachimbo pra soprar bolhas de sabão que explodem, aprisionam ou flutuam o adversário — um estilo elegante e imprevisível." },
      { categoria: "Vida Errante", texto: "Ninja renegado solitário que fugia do próprio destino de jinchūriki, mas acabou caçado pela Akatsuki." }
    ],
    naturezas: ["Água"],
    equipamentos: ["Cachimbo de bolhas", "Frasco de solução"],
    tecnicas: [
      { nome: "Ninjutsu de Bolhas Explosivas", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Prisão de Bolha",               classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "As bolhas parecem frágeis... até estourarem na sua cara.",
      "Eu só queria viver longe do peso que carrego dentro de mim."
    ],
    galeria: [
      "/assets/images/galeria/utakata-1.jpg",
      "/assets/images/galeria/utakata-2.jpg",
      "/assets/images/galeria/utakata-3.jpg"
    ],
    bioFases: [
      { titulo: "Jinchuuriki errante", texto: "Carrega o Saiken (Seis Caudas). Vive vagando depois de um incidente trágico com o próprio mestre." },
      { titulo: "Vínculo com a Hotaru", texto: "Numa aparição do anime, baixa a guarda e se aproxima da garota Hotaru." }
    ],
    aparencia: "Cabelo escuro com a franja cobrindo um olho, quimono solto. Anda com um cachimbo que usa pra soprar bolhas.",
    transformacoes: [
      { nome: "Bolhas de chakra", desc: "Cria bolhas com o cachimbo que explodem ou aprisionam o inimigo." }
    ],
    relacionamentos: [
      { nome: "Hotaru", texto: "A garota com quem ele cria um laço inesperado." }
    ]
  },

  "killer-bee": {
    bioFases: [
      { titulo: "Jinchuuriki das Oito Caudas", texto: "Ao contrário da maioria, fez amizade de verdade com o Biju (Gyuki) — os dois se respeitam." },
      { titulo: "Espadachim e rapper", texto: "Irmão adotivo do Raikage e um dos maiores guerreiros de Kumo. Sonha em ser rapper (e é péssimo nisso)." },
      { titulo: "Mestre do Naruto", texto: "Ensina o Naruto a controlar o chakra da Kyuubi e a fazer as pazes com ela." }
    ],
    aparencia: "Negro e musculoso, óculos escuros, sete espadas presas nas costas e um chifre de touro tatuado. Sempre com caneta e bloquinho pra rimar.",
    transformacoes: [
      { nome: "Modo Biju (Gyuki)", desc: "Vira o polvo-touro de oito caudas com controle total." },
      { nome: "Esgrima das Sete Espadas", desc: "Empunha sete espadas ao mesmo tempo num estilo caótico e imprevisível." }
    ],
    arcos: [
      { nome: "Encontro com o Sasuke", desc: "Derrota o Sasuke e o Taka, e depois finge a própria captura pra tirar férias." },
      { nome: "Treino do Naruto e Quarta Guerra", desc: "Ensina o Naruto e luta na linha de frente." }
    ],
    relacionamentos: [
      { nome: "Gyuki (Oito Caudas)", texto: "Parceiro e amigo de verdade — relação rara entre jinchuuriki e Biju." },
      { nome: "A, o Raikage", texto: "Irmão adotivo." },
      { nome: "Naruto Uzumaki", texto: "Aluno a quem ensina o controle do Biju." }
    ]
  },

  "raikage": {
    nomeJapones: "エー (Ay)",
    apelidos: "O Quarto Raikage",
    status: "Vivo",
    idade: "47 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Quarto Raikage de Kumogakure",
    dubladores: "Hideaki Tezuka (JP)",
    habilidadesCat: [
      { categoria: "Nintaijutsu", texto: "Envolve o corpo num Manto de Chakra de Raio que dispara a velocidade e a força a níveis absurdos, combinando taijutsu com o elemento raio num estilo único." },
      { categoria: "Velocidade", texto: "Tão rápido que nem o Sharingan consegue acompanhar seus movimentos; só perde em velocidade pro Hiraishin de Minato." },
      { categoria: "Força Bruta", texto: "Musculatura descomunal e golpes de luta livre; chegou a arrancar o chifre de uma Besta com Cauda com as próprias mãos." }
    ],
    naturezas: ["Raio"],
    equipamentos: ["Cinto de campeão"],
    tecnicas: [
      { nome: "Manto de Chakra de Raio",               classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Lariat de Raio",                        classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Guilhotina de Raio",                    classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Corte Horizontal de Opressão do Raio",  classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 5.0, "Genjutsu": 1.5, "Inteligência": 3.5,
      "Força": 5.0, "Velocidade": 5.0, "Estamina": 4.5, "Selos de mão": 3.0
    },
    citacoes: [
      "A velocidade é a maior arma de um shinobi.",
      "Um Kage precisa ser forte — é isso que protege a vila."
    ],
    galeria: [
      "/assets/images/galeria/raikage-1.jpg",
      "/assets/images/galeria/raikage-2.jpg",
      "/assets/images/galeria/raikage-3.jpg"
    ],
    bioFases: [
      { titulo: "Quarto Raikage", texto: "O combatente físico mais forte entre os Kages, governando Kumo com mão firme." },
      { titulo: "O irmão protetor", texto: "Faz literalmente qualquer coisa pra proteger o Killer Bee." },
      { titulo: "Reunião dos Kage", texto: "Lidera a caçada ao Sasuke depois que ele captura o Bee, e chega a perder um braço no processo." }
    ],
    aparencia: "Enorme e extremamente musculoso, pele escura, cabelo branco penteado pra trás e cavanhaque. Veste só a capa de Kage por cima.",
    transformacoes: [
      { nome: "Manto de Raio", desc: "Cobre o corpo de chakra de raio, ficando tão rápido e forte que quase ninguém consegue acompanhar." }
    ],
    arcos: [
      { nome: "Reunião dos Kage", desc: "Ataca o Sasuke — é o único que quase o acerta na série inteira." },
      { nome: "Quarta Guerra Ninja", desc: "Um dos cinco Kage que enfrentam o Madara." }
    ],
    relacionamentos: [
      { nome: "Killer Bee", texto: "Irmão adotivo e sua maior prioridade na vida." }
    ]
  },

  "yugito-nii": {
    nomeJapones: "ニイ・ユギト",
    apelidos: "A Jinchūriki de Duas Caudas",
    status: "Morta",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Kunoichi de Kumogakure, Jinchūriki de Matatabi",
    dubladores: "Ai Maeda (JP)",
    habilidadesCat: [
      { categoria: "Jinchūriki de Matatabi", texto: "Portadora da Gata de Duas Caudas; controlava o chakra da besta por completo, transformando-se numa criatura felina de chamas azuis." },
      { categoria: "Ninjutsu de Fogo", texto: "Combinava o chakra flamejante de Matatabi com técnicas próprias, atacando com garras e labaredas." },
      { categoria: "Controle da Besta", texto: "Uma das poucas jinchūriki capazes de assumir a forma completa da Besta com Cauda em batalha." }
    ],
    naturezas: ["Fogo"],
    tecnicas: [
      { nome: "Transformação em Matatabi",  classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Garras de Chakra Flamejante", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "As chamas de Matatabi queimam tudo o que tocam.",
      "Uma jinchūriki carrega o peso de uma vila nas costas."
    ],
    galeria: [
      "/assets/images/galeria/yugito-1.jpg",
      "/assets/images/galeria/yugito-2.jpg",
      "/assets/images/galeria/yugito-3.jpg"
    ],
    bioFases: [
      { titulo: "Jinchuuriki das Duas Caudas", texto: "Carrega a Matatabi (a gata de fogo). De Kumo, treinou desde criança pra dominar o Biju por completo." },
      { titulo: "Captura", texto: "É uma das primeiras jinchuuriki a cair nas mãos da Akatsuki, que extrai o Biju dela." }
    ],
    aparencia: "Cabelo loiro longo num rabo de cavalo, traços felinos e unhas afiadas. Visual digno e sério.",
    transformacoes: [
      { nome: "Modo Matatabi", desc: "Vira uma enorme gata de fogo azul de duas caudas, com controle total." }
    ],
    relacionamentos: [
      { nome: "Killer Bee", texto: "Outro jinchuuriki de Kumo, colega de vila." }
    ]
  },

  "onoki": {
    nomeJapones: "オオノキ",
    apelidos: "Onoki dos Dois Pesos, o Fortim",
    status: "Vivo",
    idade: "79 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Estilo Pó (Jinton) — Kekkei Tōta",
    ocupacao: "Terceiro Tsuchikage de Iwagakure",
    dubladores: "Tomomichi Nishimura (JP)",
    habilidadesCat: [
      { categoria: "Estilo Pó", texto: "Kekkei Tōta rara que combina três naturezas de chakra pra desintegrar qualquer coisa a nível molecular — não deixa nem cinzas do que atinge." },
      { categoria: "Manipulação de Peso", texto: "Altera o peso de si mesmo e de aliados, deixando-os leves pra voar ou pesados pra multiplicar a força de um golpe." },
      { categoria: "Voo", texto: "Um dos poucos ninjas capazes de voar livremente, o que o torna imprevisível em combate aéreo." }
    ],
    naturezas: ["Terra", "Vento", "Pó"],
    tecnicas: [
      { nome: "Jinton: Destacamento do Mundo Primitivo", classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Técnica de Levitação (Voo)",              classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Alteração de Peso",                       classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 3.0, "Genjutsu": 3.0, "Inteligência": 4.5,
      "Força": 3.0, "Velocidade": 3.0, "Estamina": 3.5, "Selos de mão": 4.0
    },
    citacoes: [
      "Já vivi tempo suficiente pra saber quando lutar vale a pena.",
      "Um velho como eu ainda pode desintegrar montanhas."
    ],
    galeria: [
      "/assets/images/galeria/onoki-1.jpg",
      "/assets/images/galeria/onoki-2.jpg",
      "/assets/images/galeria/onoki-3.jpg"
    ],
    bioFases: [
      { titulo: "O Kage mais velho", texto: "Terceiro Tsuchikage de Iwa, veterano de várias guerras — chegou a enfrentar o Madara pessoalmente no passado." },
      { titulo: "Teimosia e liderança", texto: "Orgulhoso e cabeça-dura, mas no fim assume a liderança moral da aliança shinobi." }
    ],
    aparencia: "Baixinho e idoso, nariz grande, bigode e cavanhaque brancos. Vive reclamando da dor nas costas (e flutua no ar pra não se esforçar).",
    transformacoes: [
      { nome: "Estilo Pó (Jinton)", desc: "Desintegra qualquer matéria em partículas — uma das técnicas mais letais da série." },
      { nome: "Controle de peso", desc: "Manipula o próprio peso e o dos objetos, conseguindo até voar." }
    ],
    arcos: [
      { nome: "Quarta Guerra Ninja", desc: "Um dos cinco Kage contra o Madara; vira a voz que mantém a aliança unida." }
    ],
    relacionamentos: [
      { nome: "Kurotsuchi", texto: "Neta e sucessora." }
    ]
  },

  "kurotsuchi": {
    nomeJapones: "黒ツチ",
    apelidos: "—",
    status: "Viva",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Estilo Lava e Estilo Cinza (linhagens de Iwa)",
    ocupacao: "Kunoichi de Iwagakure (futura Quarta Tsuchikage)",
    dubladores: "Ryōko Shiraishi (JP)",
    habilidadesCat: [
      { categoria: "Estilo Lava", texto: "Cospe cal rápida que endurece e prende o inimigo no lugar, imobilizando-o pra um golpe seguinte." },
      { categoria: "Ninjutsu de Iwa", texto: "Combina terra, água e fogo com as técnicas tradicionais da Vila da Pedra, versátil em vários alcances." },
      { categoria: "Herança", texto: "Neta do Terceiro Tsuchikage, carrega o orgulho de Iwa e assume a liderança da vila anos depois." }
    ],
    naturezas: ["Terra", "Água", "Fogo", "Lava"],
    tecnicas: [
      { nome: "Yōton: Cal Rápida",    classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Suiton: Jato de Água", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Doton: Muralha",       classe: "Ninjutsu", rank: "—", tipo: "Defensivo" }
    ],
    citacoes: [
      "Sou a neta do Tsuchikage — carrego o orgulho de Iwa.",
      "A lava endurece qualquer inimigo no lugar."
    ],
    galeria: [
      "/assets/images/galeria/kurotsuchi-1.jpg",
      "/assets/images/galeria/kurotsuchi-2.jpg",
      "/assets/images/galeria/kurotsuchi-3.jpg"
    ],
    bioFases: [
      { titulo: "Neta do Onoki", texto: "Criada sob a asa do avô Tsuchikage, herdou o gênio forte e o talento dele." },
      { titulo: "Quarta Tsuchikage", texto: "Assume a liderança de Iwa depois da guerra." }
    ],
    aparencia: "Cabelo preto curto com uma mecha cobrindo um olho e traços jovens e decididos.",
    transformacoes: [
      { nome: "Estilo Cal (Quicklime)", desc: "Funde terra e fogo pra cuspir cal viva que endurece e prende o alvo." }
    ],
    arcos: [
      { nome: "Quarta Guerra Ninja", desc: "Luta na linha de frente ao lado do avô." }
    ],
    relacionamentos: [
      { nome: "Onoki", texto: "Avô e antecessor no cargo." }
    ]
  },

  "mifune": {
    nomeJapones: "ミフネ",
    apelidos: "O General Samurai",
    status: "Vivo",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Líder dos Samurais do País do Ferro",
    dubladores: "Chafūrin (JP)",
    habilidadesCat: [
      { categoria: "Kenjutsu Samurai", texto: "Diferente dos ninjas, canaliza o chakra diretamente na lâmina da katana, alcançando cortes de precisão e velocidade impressionantes." },
      { categoria: "Liderança", texto: "General respeitado do País do Ferro; foi escolhido como moderador da Cúpula dos Cinco Kage pela sua neutralidade e honra." },
      { categoria: "Honra", texto: "Rege-se por um código samurai rígido; enfrentou Hanzō de igual pra igual, provando que um guerreiro sem chakra especial ainda pode ser lendário." }
    ],
    equipamentos: ["Katana", "Armadura samurai"],
    tecnicas: [
      { nome: "Corte com Chakra na Lâmina", classe: "Kenjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Corte de Iai (saque rápido)", classe: "Kenjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "A honra de um samurai vale mais que a própria vida.",
      "Minha lâmina protege quem não pode se defender."
    ],
    galeria: [
      "/assets/images/galeria/mifune-1.jpg",
      "/assets/images/galeria/mifune-2.jpg",
      "/assets/images/galeria/mifune-3.jpg"
    ],
    bioFases: [
      { titulo: "General dos samurais", texto: "Líder dos samurais do País do Ferro e o maior espadachim não-ninja da série." },
      { titulo: "Mediador neutro", texto: "Justamente por não ser ninja, é escolhido pra mediar a Reunião dos Kage." },
      { titulo: "Comandante na guerra", texto: "Lidera tropas da Aliança Shinobi ao lado dos Kage." }
    ],
    aparencia: "Idoso de cabelos brancos, bandana e armadura de samurai. Postura serena e firme.",
    transformacoes: [
      { nome: "Iaijutsu", desc: "Saca e guarda a espada numa velocidade sobre-humana, infundindo chakra na lâmina." }
    ],
    arcos: [
      { nome: "Reunião dos Kage", desc: "O mediador imparcial entre as cinco grandes nações." }
    ],
    relacionamentos: [
      { nome: "Países do Ferro", texto: "A nação samurai que ele comanda e representa." }
    ]
  },

  "fuu": {
    nomeJapones: "フウ",
    apelidos: "A Jinchūriki de Sete Caudas",
    status: "Morta",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Kunoichi de Takigakure, Jinchūriki de Chōmei",
    dubladores: "Yūka Saitō (JP)",
    habilidadesCat: [
      { categoria: "Jinchūriki de Chōmei", texto: "Portadora do Besouro de Sete Caudas; ganhava asas de inseto e a capacidade de voar, além de imensas reservas de chakra." },
      { categoria: "Pó de Escamas", texto: "Espalhava um pó brilhante das asas que atrapalhava a visão e o equilíbrio dos inimigos." },
      { categoria: "Espírito Alegre", texto: "Apesar de ser rejeitada pela própria vila (como todo jinchūriki), mantinha um jeito animado e otimista." }
    ],
    tecnicas: [
      { nome: "Transformação em Chōmei", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Pó de Escamas (voo)",     classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "Voar é a melhor sensação do mundo!",
      "Ninguém vai me derrubar enquanto eu tiver o Chōmei comigo."
    ],
    galeria: [
      "/assets/images/galeria/fuu-1.jpg",
      "/assets/images/galeria/fuu-2.jpg",
      "/assets/images/galeria/fuu-3.jpg"
    ],
    bioFases: [
      { titulo: "Jinchuuriki das Sete Caudas", texto: "Carrega o Chomei. Vem de Takigakure, a Vila da Cachoeira." },
      { titulo: "Captura", texto: "Como os outros jinchuuriki, é caçada e tem o Biju extraído pela Akatsuki." }
    ],
    aparencia: "Pele morena, cabelo verde-claro curto e olhos alaranjados. Energética e de sorriso fácil.",
    transformacoes: [
      { nome: "Modo Chomei", desc: "Vira um inseto gigante de sete caudas." }
    ],
    arcos: [
      { nome: "Quarta Guerra Ninja", desc: "Aparece revivida pelo Edo Tensei, controlada contra os aliados." }
    ]
  },

  "suigetsu-hozuki": {
    nomeJapones: "鬼灯 水月",
    apelidos: "A Segunda Vinda do Demônio",
    status: "Vivo",
    idade: "16 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Estilo Hidrificação (Clã Hōzuki)",
    ocupacao: "Ninja da Taka (ex-Kirigakure)",
    dubladores: "Takashi Kondō (JP)",
    habilidadesCat: [
      { categoria: "Hidrificação", texto: "Kekkei genkai do Clã Hōzuki: transforma o corpo em água, tornando-se quase impossível de cortar ou ferir com golpes físicos." },
      { categoria: "Kenjutsu", texto: "Empunha a Kubikiribōchō, a espada de Zabuza, e sonha em reunir todas as sete lâminas dos Espadachins da Névoa." },
      { categoria: "Ninjutsu de Água", texto: "Cria braços gigantes de água e amplia o próprio corpo com o elemento, aumentando força e alcance." }
    ],
    naturezas: ["Água"],
    equipamentos: ["Kubikiribōchō (Espada Decapitadora)"],
    tecnicas: [
      { nome: "Hidrificação",             classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Grande Braço de Água",     classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Kenjutsu (Kubikiribōchō)", classe: "Kenjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Meu sonho é reunir as sete espadas da Névoa.",
      "Um corpo de água não pode ser cortado."
    ],
    galeria: [
      "/assets/images/galeria/suigetsu-1.jpg",
      "/assets/images/galeria/suigetsu-2.jpg",
      "/assets/images/galeria/suigetsu-3.jpg"
    ],
    bioFases: [
      { titulo: "Clã Hozuki", texto: "De Kiri, consegue liquefazer o corpo em água. Foi cobaia do Orochimaru antes de o Sasuke o libertar." },
      { titulo: "Membro do Taka", texto: "Entra no grupo do Sasuke sonhando em reunir as Sete Espadas da Névoa." }
    ],
    aparencia: "Cabelo branco-azulado, dentes pontudos de tubarão e um sorriso provocador. Carrega a Kubikiribocho, a espada que era do Zabuza.",
    transformacoes: [
      { nome: "Liquefação (Hydrification)", desc: "Transforma o corpo em água, ficando quase imune a golpes físicos." }
    ],
    arcos: [
      { nome: "Formação do Taka", desc: "Libertado pelo Sasuke pra ajudar na caça ao Itachi." }
    ],
    relacionamentos: [
      { nome: "Sasuke Uchiha", texto: "O líder que o libertou do Orochimaru." },
      { nome: "Karin", texto: "Companheira de Taka com quem ele vive batendo boca." },
      { nome: "Mangetsu Hozuki", texto: "O irmão, também um espadachim lendário de Kiri." }
    ]
  },

  "karin": {
    nomeJapones: "香燐",
    apelidos: "—",
    status: "Viva",
    idade: "17 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Kunoichi sensora (Taka / ex-Otogakure)",
    dubladores: "Kanako Tōjō (JP)",
    habilidadesCat: [
      { categoria: "Sensor Supremo", texto: "Uma das melhores sensoras do mundo ninja; com a Mente do Olho de Kagura, detecta e identifica chakra a quilômetros de distância, até através de barreiras." },
      { categoria: "Cura por Mordida", texto: "Herança Uzumaki: ao ser mordida, transfere chakra vital que cura ferimentos graves na hora — foi assim que manteve Sasuke vivo em várias batalhas." },
      { categoria: "Cadeias de Chakra", texto: "Também é capaz de manifestar as Correntes de Chakra do Clã Uzumaki pra prender e imobilizar." }
    ],
    tecnicas: [
      { nome: "Mente do Olho de Kagura", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Cura por Mordida",        classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Cadeias de Chakra",       classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "Eu sinto o chakra de qualquer um, a quilômetros de distância.",
      "Basta uma mordida minha pra curar até um ferimento mortal."
    ],
    galeria: [
      "/assets/images/galeria/karin-1.jpg",
      "/assets/images/galeria/karin-2.jpg",
      "/assets/images/galeria/karin-3.jpg"
    ],
    bioFases: [
      { titulo: "Clã Uzumaki", texto: "Parente distante do Naruto, com o dom de cura e de sensoriamento típico do clã. Foi assistente do Orochimaru." },
      { titulo: "Membro do Taka", texto: "Entra no grupo do Sasuke como sensora; é apaixonada (de um jeito bem exagerado) por ele." }
    ],
    aparencia: "Cabelo vermelho cortado de um jeito assimétrico (curto de um lado, comprido do outro) e óculos. Personalidade explosiva.",
    arcos: [
      { nome: "Caça ao Itachi (Taka)", desc: "Rastreia alvos e inimigos com o sensoriamento apurado dela." }
    ],
    relacionamentos: [
      { nome: "Sasuke Uchiha", texto: "Por quem é obcecada (e que chega a feri-la, o que abala a relação)." },
      { nome: "Suigetsu", texto: "Colega de Taka com quem vive trocando farpas." }
    ]
  },

  "jugo": {
    nomeJapones: "重吾",
    apelidos: "—",
    status: "Vivo",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Transformação Sábia (linhagem própria)",
    ocupacao: "Ninja da Taka",
    dubladores: "Shūhei Sakaguchi (JP)",
    habilidadesCat: [
      { categoria: "Transformação Sábia", texto: "Absorve energia natural passivamente e transforma o corpo, ganhando força monstruosa — foi dele que Orochimaru extraiu a base dos Selos Amaldiçoados." },
      { categoria: "Fúria Descontrolada", texto: "Sofre de surtos de violência incontroláveis; só conseguia se acalmar perto de Kimimaro, e depois passou a depender de Sasuke pra isso." },
      { categoria: "Modificação Corporal", texto: "Reconfigura partes do corpo em armas e propulsores, adaptando-se a qualquer situação de combate." }
    ],
    tecnicas: [
      { nome: "Transformação Sábia",        classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Propulsores Corporais",      classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Absorção de Energia Natural", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "Eu não controlo minha própria fúria... por isso preciso do Sasuke.",
      "Kimimaro foi o único que me entendeu de verdade."
    ],
    galeria: [
      "/assets/images/galeria/jugo-1.jpg",
      "/assets/images/galeria/jugo-2.jpg",
      "/assets/images/galeria/jugo-3.jpg"
    ],
    bioFases: [
      { titulo: "A origem da Marca Amaldiçoada", texto: "Tem uma habilidade natural de absorver energia que o deixa instável e violento. Foi a base pro Orochimaru criar a Marca." },
      { titulo: "Membro do Taka", texto: "Entra no grupo porque o Sasuke é uma das pouquíssimas pessoas capazes de acalmá-lo." }
    ],
    aparencia: "Bem alto e forte, cabelo laranja. No estado normal é calmo; quando surta, partes do corpo se deformam e ganham marcas.",
    transformacoes: [
      { nome: "Absorção natural de senjutsu", desc: "Absorve energia do ambiente e transforma o corpo em armas, muitas vezes sem querer." }
    ],
    arcos: [
      { nome: "Formação do Taka", desc: "Acompanha o Sasuke desde a libertação do covil do Orochimaru." }
    ],
    relacionamentos: [
      { nome: "Sasuke Uchiha", texto: "A única pessoa que consegue acalmá-lo." },
      { nome: "Kimimaro", texto: "Amigo do passado dele." }
    ]
  },

  "kimimaro": {
    nomeJapones: "君麻呂",
    apelidos: "O mais forte dos Cinco do Som",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Pulso de Osso Morto (Shikotsumyaku)",
    ocupacao: "Líder dos Cinco do Som (servo de Orochimaru)",
    dubladores: "Toshiyuki Morikawa (JP)",
    habilidadesCat: [
      { categoria: "Pulso de Osso Morto", texto: "Kekkei genkai do Clã Kaguya: controla o próprio esqueleto, endurecendo os ossos além do aço e transformando-os em lâminas, lanças e armaduras." },
      { categoria: "As Danças", texto: "Combina o taijutsu com os ossos em sequências letais chamadas 'danças'; até Rock Lee o reconheceu como um mestre que não desperdiça um só movimento." },
      { categoria: "Devoção", texto: "O membro mais forte dos Cinco do Som (sozinho, superava os outros quatro juntos); vivia unicamente para servir a Orochimaru." }
    ],
    equipamentos: ["Os próprios ossos como armas"],
    tecnicas: [
      { nome: "Dança da Camélia",                          classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Dança da Trepadeira",                       classe: "Taijutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Dança da Samambaia (Floresta de Ossos)",    classe: "Taijutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Balas de Dedo (ossos)",                     classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 3.5, "Taijutsu": 4.5, "Genjutsu": 1.5, "Inteligência": 3.0,
      "Força": 4.0, "Velocidade": 4.0, "Estamina": 3.0, "Selos de mão": 2.5
    },
    citacoes: [
      "Meus ossos são mais duros que aço temperado.",
      "Servir ao Orochimaru é a única razão da minha existência."
    ],
    galeria: [
      "/assets/images/galeria/kimimaro-1.jpg",
      "/assets/images/galeria/kimimaro-2.jpg",
      "/assets/images/galeria/kimimaro-3.jpg"
    ],
    bioFases: [
      { titulo: "Último dos Kaguya", texto: "Sobrevivente de um clã violento e extinto. Possui o Shikotsumyaku, que controla os próprios ossos." },
      { titulo: "O recipiente do Orochimaru", texto: "Vivia só pra servir ao Orochimaru, que pretendia usar o corpo dele. Adoeceu antes que isso acontecesse." },
      { titulo: "Morte", texto: "Na missão pra recuperar o Sasuke, derrota o Lee e o Gaara à beira da morte, mas tomba pela própria doença no último instante." }
    ],
    aparencia: "Cabelo branco com dois fios na frente do rosto e duas marcas vermelhas na testa. Traços calmos e gélidos.",
    transformacoes: [
      { nome: "Shikotsumyaku", desc: "Manipula os próprios ossos como armas, podendo arrancá-los e endurecê-los; cria florestas de ossos pontiagudos." }
    ],
    arcos: [
      { nome: "Resgate do Sasuke", desc: "O último e mais forte obstáculo do esquadrão do Som." }
    ],
    relacionamentos: [
      { nome: "Orochimaru", texto: "O mestre por quem ele daria (e dá) tudo." },
      { nome: "Jugo", texto: "Amigo do passado." }
    ]
  },

  "guren": {
    nomeJapones: "紅蓮",
    apelidos: "A usuária do Estilo Cristal",
    status: "—",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Estilo Cristal (Shōton) — exclusivo do anime",
    ocupacao: "Subordinada de Orochimaru (arco filler das Três Caudas)",
    dubladores: "Yūko Kaida (JP)",
    habilidadesCat: [
      { categoria: "Estilo Cristal", texto: "Kekkei genkai exclusivo do anime: cristaliza qualquer coisa que toca, inclusive o próprio chakra e adversários inteiros." },
      { categoria: "Cristalização", texto: "Cria armas, prisões e labirintos de cristal, alternando entre ataque e defesa com fluidez." },
      { categoria: "Lealdade", texto: "Extremamente devotada a Orochimaru, que enxergava como sua única razão de existir." }
    ],
    naturezas: ["Cristal"],
    tecnicas: [
      { nome: "Cristalização",         classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Labirinto de Cristal",  classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Borboletas de Cristal", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Tudo o que eu toco vira cristal.",
      "Eu daria minha vida por Orochimaru sem hesitar."
    ],
    galeria: [
      "/assets/images/galeria/guren-1.jpg",
      "/assets/images/galeria/guren-2.jpg",
      "/assets/images/galeria/guren-3.jpg"
    ],
    bioFases: [
      { titulo: "Usuária do Cristal", texto: "Seguidora do Orochimaru com o raríssimo kekkei genkai de manipular cristal." },
      { titulo: "Arco do Yuukimaru", texto: "Cria um vínculo quase materno e inesperado com o garoto Yuukimaru durante uma missão." }
    ],
    aparencia: "Cabelo azul curto e roupa de combate. (Personagem exclusiva do anime.)",
    transformacoes: [
      { nome: "Estilo Cristal", desc: "Cria armas, paredes e prisões de cristal, e cristaliza o que toca." }
    ],
    arcos: [
      { nome: "Arco do Yuukimaru (anime)", desc: "A trama em que ela se afeiçoa ao garoto." }
    ],
    relacionamentos: [
      { nome: "Yuukimaru", texto: "O garoto por quem ela passa a se importar de verdade." },
      { nome: "Orochimaru", texto: "O líder que ela servia." }
    ]
  },

  "hagoromo-otsutsuki": {
    nomeJapones: "大筒木 ハゴロモ",
    apelidos: "O Sábio dos Seis Caminhos",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Rinnegan, Sharingan",
    ocupacao: "Fundador do Ninshū (o precursor do ninjutsu)",
    dubladores: "Naoki Tatsuta (JP)",
    habilidadesCat: [
      { categoria: "O Sábio dos Seis Caminhos", texto: "Filho de Kaguya, foi o primeiro a nascer com chakra e a espalhá-lo pelo mundo, criando o Ninshū — a filosofia que deu origem a todo o ninjutsu." },
      { categoria: "Poderes Divinos", texto: "Dominava o Rinnegan e o Sharingan, separou a Deusa Coelho em nove Bestas com Cauda e selou o Dez Caudas dentro da lua." },
      { categoria: "Legado", texto: "Dividiu seu poder entre os filhos Indra e Ashura; milênios depois, concedeu poderes a Naruto e Sasuke pra deter Kaguya." }
    ],
    naturezas: ["Fogo", "Vento", "Raio", "Terra", "Água", "Yin", "Yang"],
    tecnicas: [
      { nome: "Rinnegan",                    classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Criação de Todas as Coisas",  classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Selamento do Dez Caudas",     classe: "Ninjutsu", rank: "S", tipo: "Suplementar" }
    ],
    citacoes: [
      "O chakra foi feito para unir as pessoas, não para separá-las.",
      "A verdadeira paz nasce do entendimento, não da força."
    ],
    galeria: [
      "/assets/images/galeria/hagoromo-1.jpg",
      "/assets/images/galeria/hagoromo-2.jpg",
      "/assets/images/galeria/hagoromo-3.jpg"
    ],
    bioFases: [
      { titulo: "O Sábio dos Seis Caminhos", texto: "Filho da Kaguya, é o criador do ninjutsu e considerado o pai do mundo shinobi." },
      { titulo: "Derrota da Kaguya", texto: "Junto com o irmão Hamura, sela a própria mãe quando ela se transforma no Juubi." },
      { titulo: "Criador dos Biju", texto: "Divide o chakra do Dez Caudas e cria as nove Bestas com Cauda, espalhando o chakra pelo mundo." }
    ],
    aparencia: "Idoso de túnica, cabelos longos, chifres pequenos e o Rinnegan com a marca dos Seis Caminhos no peito. Carrega um cajado.",
    transformacoes: [
      { nome: "Senjutsu dos Seis Caminhos", desc: "A forma mais elevada de poder da série, base de tudo que veio depois." }
    ],
    arcos: [
      { nome: "Quarta Guerra Ninja", desc: "Aparece em espírito e cede parte do poder dele pro Naruto e o Sasuke enfrentarem a Kaguya." }
    ],
    relacionamentos: [
      { nome: "Kaguya Otsutsuki", texto: "Mãe, que ele acaba tendo que selar." },
      { nome: "Hamura Otsutsuki", texto: "Irmão e parceiro de batalha." },
      { nome: "Ashura e Indra", texto: "Filhos, cuja rivalidade ecoa séculos depois em Naruto e Sasuke." }
    ]
  },

  "hamura-otsutsuki": {
    nomeJapones: "大筒木 ハムラ",
    apelidos: "O ancestral do Clã Hyūga",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Byakugan, Tenseigan (potencial)",
    ocupacao: "Guardião da Lua, irmão de Hagoromo",
    dubladores: "Daisuke Namikawa (JP)",
    habilidadesCat: [
      { categoria: "Irmão do Sábio", texto: "Irmão gêmeo de Hagoromo; juntos derrotaram Kaguya e o Dez Caudas. Enquanto Hagoromo cuidou da Terra, Hamura foi viver na lua." },
      { categoria: "Byakugan Poderoso", texto: "Ancestral do Clã Hyūga; seu Byakugan era muito além dos descendentes, base do que viria a ser o Tenseigan." },
      { categoria: "Guardião da Lua", texto: "Fundou o Clã Ōtsutsuki da lua e deixou a missão de vigiar Kaguya e proteger a Terra de qualquer ameaça vinda de cima." }
    ],
    naturezas: ["Yin", "Yang"],
    tecnicas: [
      { nome: "Byakugan",              classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Punho Gentil (origem)", classe: "Taijutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Vou vigiar nossa mãe pela eternidade, para que a Terra viva em paz.",
      "O dever de um guardião nunca termina."
    ],
    galeria: [
      "/assets/images/galeria/hamura-1.jpg",
      "/assets/images/galeria/hamura-2.jpg",
      "/assets/images/galeria/hamura-3.jpg"
    ],
    bioFases: [
      { titulo: "Irmão do Sábio", texto: "Ajuda o Hagoromo a selar a Kaguya." },
      { titulo: "Guardião da Lua", texto: "Leva o seu ramo da família pra Lua pra vigiar o corpo selado da mãe. É o ancestral do Clã Hyuga." }
    ],
    aparencia: "Parecido com o Hagoromo, mas com o Byakugan no lugar do Rinnegan. Túnica longa e chifres pequenos.",
    transformacoes: [
      { nome: "Tenseigan", desc: "Evolução do Byakugan, com poder comparável ao do Rinnegan." }
    ],
    arcos: [
      { nome: "Filme 'O Último'", desc: "Aparece em espírito pra Hinata, por ela ser descendente da linhagem dele." }
    ],
    relacionamentos: [
      { nome: "Hagoromo", texto: "Irmão." },
      { nome: "Kaguya", texto: "Mãe." }
    ]
  },

  "kaguya-otsutsuki": {
    nomeJapones: "大筒木 カグヤ",
    apelidos: "A Deusa Coelho, a Mãe do Chakra",
    status: "Selada",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Rinne Sharingan, Byakugan",
    ocupacao: "Progenitora do chakra no mundo shinobi",
    dubladores: "Mami Koyama (JP)",
    habilidadesCat: [
      { categoria: "Origem do Chakra", texto: "A primeira a obter chakra ao comer o fruto da Árvore Divina; tornou-se a fonte de todo o poder ninja que existiria depois." },
      { categoria: "Rinne Sharingan", texto: "Terceiro olho na testa capaz de lançar o Tsukuyomi Infinito, prendendo o mundo inteiro num genjutsu eterno." },
      { categoria: "Poder Absoluto", texto: "Manipula todas as naturezas, abre portais entre dimensões e altera o próprio terreno; foi necessário o esforço combinado de Naruto, Sasuke, Sakura e Kakashi pra selá-la." }
    ],
    naturezas: ["Fogo", "Vento", "Raio", "Terra", "Água", "Yin", "Yang"],
    tecnicas: [
      { nome: "Tsukuyomi Infinito",                 classe: "Genjutsu",  rank: "S", tipo: "Suplementar" },
      { nome: "Portais Dimensionais",               classe: "Ninjutsu",  rank: "S", tipo: "Suplementar" },
      { nome: "Ossos Totais da Verdade Absoluta",   classe: "Ninjutsu",  rank: "S", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Todo o chakra deste mundo pertence a mim.",
      "Meus filhos ousaram se voltar contra a própria mãe."
    ],
    galeria: [
      "/assets/images/galeria/kaguya-1.jpg",
      "/assets/images/galeria/kaguya-2.jpg",
      "/assets/images/galeria/kaguya-3.jpg"
    ],
    bioFases: [
      { titulo: "A primeira a ter chakra", texto: "Chegou à Terra e comeu o fruto da Árvore Divina, virando o primeiro ser com chakra do mundo." },
      { titulo: "A Coelha Divina", texto: "Com o tempo se tornou tirana e se fundiu à árvore, virando o Juubi, o Dez Caudas." },
      { titulo: "Selada", texto: "Derrotada pelos próprios filhos, Hagoromo e Hamura. Volta como a vilã final da série, trazida de novo pelo Zetsu Negro." }
    ],
    aparencia: "Pele muito clara, cabelo branco longuíssimo, dois chifres na cabeça e um terceiro olho (o Rinne-Sharingan) na testa. Aparência fria e quase divina.",
    transformacoes: [
      { nome: "Todos os dōjutsu e elementos", desc: "Possui todos os tipos de chakra e poderes oculares ao mesmo tempo." },
      { nome: "Dimensões", desc: "Abre portais (Yomotsu Hirasaka) pra mundos alternativos, cada um com regras próprias." }
    ],
    arcos: [
      { nome: "Clímax da Quarta Guerra Ninja", desc: "A ameaça final, derrotada só com o esforço conjunto do Naruto, Sasuke, Sakura e Kakashi." }
    ],
    relacionamentos: [
      { nome: "Hagoromo e Hamura", texto: "Filhos que a selam." },
      { nome: "Zetsu Negro", texto: "A manifestação da vontade dela, que arma todo o retorno." }
    ]
  },

  "ashura-otsutsuki": {
    nomeJapones: "大筒木 アシュラ",
    apelidos: "O ancestral de Naruto e dos Senju",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Filho mais novo do Sábio dos Seis Caminhos",
    dubladores: "Yūki Kaji (JP)",
    habilidadesCat: [
      { categoria: "Poder do Trabalho Duro", texto: "Filho caçula de Hagoromo; nasceu sem talento, mas alcançou grande poder com esforço e com a ajuda dos que amava — a origem da filosofia de Naruto." },
      { categoria: "Escolhido do Sábio", texto: "Hagoromo o escolheu como sucessor por acreditar que o amor e a cooperação, não a força, trariam a paz. Sua vontade renasce em Hashirama e depois em Naruto." },
      { categoria: "Chakra do Corpo", texto: "Herdou a energia física e vital do Sábio, base do poder de cura e vitalidade do Clã Senju e dos Uzumaki." }
    ],
    naturezas: ["Yang"],
    tecnicas: [
      { nome: "Chakra dos Seis Caminhos",    classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Poder do Corpo (vitalidade)", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "A força de verdade não vem de um só, mas de todos que caminham juntos.",
      "Mesmo sem talento, o esforço pode alcançar qualquer coisa."
    ],
    galeria: [
      "/assets/images/galeria/ashura-1.jpg",
      "/assets/images/galeria/ashura-2.jpg",
      "/assets/images/galeria/ashura-3.jpg"
    ],
    bioFases: [
      { titulo: "Filho mais novo do Sábio", texto: "Não tinha talento nato, mas conquistou tudo no esforço e contando com a ajuda dos outros." },
      { titulo: "O herdeiro escolhido", texto: "O Hagoromo o escolheu como sucessor por acreditar que cooperação e amor, e não poder, levam à paz. É o ancestral do Clã Senju e a primeira encarnação do Naruto." }
    ],
    aparencia: "Jovem de túnica antiga e cabelo escuro repartido. Lembra muito o Naruto no jeito de ser.",
    transformacoes: [
      { nome: "Poder do Sábio", desc: "O Hagoromo concedeu a ele parte do próprio poder, marcando-o como herdeiro." }
    ],
    relacionamentos: [
      { nome: "Hagoromo", texto: "Pai, que o escolhe como sucessor." },
      { nome: "Indra", texto: "Irmão mais velho e rival; o conflito dos dois ecoa por gerações." },
      { nome: "Naruto Uzumaki", texto: "A reencarnação dele." }
    ]
  },

  "indra-otsutsuki": {
    nomeJapones: "大筒木 インドラ",
    apelidos: "O ancestral de Sasuke e dos Uchiha",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Sharingan, Mangekyō Sharingan",
    ocupacao: "Filho mais velho do Sábio dos Seis Caminhos",
    dubladores: "Daisuke Namikawa (JP)",
    habilidadesCat: [
      { categoria: "Gênio Absoluto", texto: "Filho mais velho de Hagoromo; nasceu com talento e poder imensos, sendo o primeiro a despertar o Sharingan e depois o Mangekyō." },
      { categoria: "O Poder Sozinho", texto: "Acreditava que a força individual era o caminho da paz — filosofia oposta à do irmão, que originou o eterno conflito Uchiha × Senju." },
      { categoria: "Chakra da Mente", texto: "Herdou a energia espiritual do Sábio, base do poder ocular e do gênio do Clã Uchiha. Sua vontade renasce em Madara e depois em Sasuke." }
    ],
    naturezas: ["Fogo", "Yin"],
    tecnicas: [
      { nome: "Sharingan / Mangekyō",     classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Chakra dos Seis Caminhos", classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    citacoes: [
      "O verdadeiro poder pertence a quem é forte o bastante para carregá-lo sozinho.",
      "Meu pai escolheu o irmão errado como sucessor."
    ],
    galeria: [
      "/assets/images/galeria/indra-1.jpg",
      "/assets/images/galeria/indra-2.jpg",
      "/assets/images/galeria/indra-3.jpg"
    ],
    bioFases: [
      { titulo: "Filho mais velho do Sábio", texto: "Gênio absoluto, criou o ninjutsu de combate. Acreditava que poder individual era o único caminho." },
      { titulo: "O preterido", texto: "O Hagoromo escolheu o Ashura como herdeiro, e a amargura do Indra deu origem ao ciclo de ódio que atravessa toda a saga. É o ancestral dos Uchiha e a primeira encarnação do Sasuke." }
    ],
    aparencia: "Jovem de túnica antiga e cabelo escuro, portador do primeiro Sharingan (depois Mangekyou) da história. Lembra o Sasuke.",
    transformacoes: [
      { nome: "Sharingan / Mangekyou original", desc: "O primeiro a despertar o dōjutsu que definiria todo o Clã Uchiha." }
    ],
    relacionamentos: [
      { nome: "Hagoromo", texto: "Pai, que não o escolhe como herdeiro." },
      { nome: "Ashura", texto: "Irmão mais novo e rival eterno." },
      { nome: "Sasuke Uchiha", texto: "A reencarnação dele." }
    ]
  },

  "toneri-otsutsuki": {
    nomeJapones: "大筒木 トネリ",
    apelidos: "O último dos Ōtsutsuki da Lua",
    status: "Vivo",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "Tenseigan, Byakugan",
    ocupacao: "Descendente de Hamura, guardião da lua",
    dubladores: "Jun Fukuyama (JP)",
    habilidadesCat: [
      { categoria: "Tenseigan", texto: "Desperta o Tenseigan (a evolução do Byakugan) ao combinar o dōjutsu Hyūga com o chakra Ōtsutsuki, ganhando poder comparável ao Rinnegan." },
      { categoria: "Modo Chakra Tenseigan", texto: "Assume uma forma dourada com orbes de verdade e controle de gravidade, chegando a partir a própria lua ao meio." },
      { categoria: "Herdeiro da Lua", texto: "Último Ōtsutsuki da linhagem de Hamura; tentou destruir a Terra por acreditar cumprir a vontade dos ancestrais, sendo detido por Naruto." }
    ],
    naturezas: ["Yin", "Yang"],
    tecnicas: [
      { nome: "Tenseigan",             classe: "Dōjutsu",  rank: "—", tipo: "Suplementar" },
      { nome: "Modo Chakra Tenseigan", classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Controle de Gravidade", classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    citacoes: [
      "A vontade dos meus ancestrais será cumprida, custe o que custar.",
      "A Terra pecou, e eu serei o seu julgamento."
    ],
    galeria: [
      "/assets/images/galeria/toneri-1.jpg",
      "/assets/images/galeria/toneri-2.jpg",
      "/assets/images/galeria/toneri-3.jpg"
    ],
    bioFases: [
      { titulo: "Descendente do Hamura", texto: "Cresceu sozinho na Lua, guardando o legado do ramo da família que ficou lá." },
      { titulo: "Vilão de 'O Último'", texto: "Movido pela solidão e por uma leitura errada do legado dos antepassados, tenta destruir a Terra. Sequestra a Hanabi e quase a Hinata." }
    ],
    aparencia: "Jovem de cabelo branco e pele pálida, com os olhos vazios (até despertar o Tenseigan). Trajes cerimoniais Otsutsuki.",
    transformacoes: [
      { nome: "Tenseigan", desc: "Combina o Byakugan roubado com o chakra Otsutsuki, concedendo um poder enorme." }
    ],
    arcos: [
      { nome: "Filme 'O Último'", desc: "O antagonista central, derrotado pelo Naruto." }
    ],
    relacionamentos: [
      { nome: "Hamura Otsutsuki", texto: "Ancestral cujo legado ele interpreta de forma equivocada." },
      { nome: "Hinata e Hanabi", texto: "A quem ele sequestra — o estopim que aproxima de vez o Naruto e a Hinata." }
    ]
  },

  // ====== NOVOS LOTES: personagens sem bioFases ainda, só metadados e técnicas ======

  "minato-namikaze": {
    nomeJapones: "波風 ミナト",
    apelidos: "O Relâmpago Amarelo de Konoha",
    status: "Morto",
    idade: "—",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Quarto Hokage",
    dubladores: "Toshiyuki Morikawa (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu Espaço-Tempo", texto: "Criador do Hiraishin, que o teleporta instantaneamente pra qualquer marca que deixe — a base da sua fama de ninja mais rápido do mundo." },
      { categoria: "Senjutsu e Fūinjutsu", texto: "Aprendeu senjutsu com os sapos e dominava selos de altíssimo nível, incluindo o Selo do Ceifador da Morte." },
      { categoria: "Velocidade", texto: "Considerado o shinobi mais veloz de todos; inimigos tinham ordem de fugir só de avistá-lo." }
    ],
    naturezas: ["Vento", "Raio"],
    invocacoes: ["Sapos do Monte Myōboku (Gamabunta)"],
    equipamentos: ["Kunai de três pontas (marca do Hiraishin)"],
    tecnicas: [
      { nome: "Rasengan",                            classe: "Ninjutsu",  rank: "A", tipo: "Ofensivo" },
      { nome: "Hiraishin (Deus do Trovão Voador)",   classe: "Ninjutsu",  rank: "A", tipo: "Suplementar" },
      { nome: "Selo do Ceifador da Morte",           classe: "Fūinjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Modo Sábio (Senpō)",                  classe: "Ninjutsu",  rank: "—", tipo: "Suplementar" }
    ],
    citacoes: [
      "Um verdadeiro ninja não é medido pela quantidade de jutsus, mas por nunca desistir.",
      "Eu acredito em você. Encontre o seu próprio caminho."
    ],
    galeria: [
      "/assets/images/galeria/minato-1.jpg",
      "/assets/images/galeria/minato-2.jpg",
      "/assets/images/galeria/minato-3.jpg"
    ]
  },

  "obito-uchiha": {
    nomeJapones: "うちは オビト",
    apelidos: "Tobi, o Madara mascarado",
    status: "Morto",
    idade: "31 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Sharingan, Mangekyō Sharingan, Rinnegan",
    ocupacao: "Ninja da Akatsuki (ex-Konoha)",
    dubladores: "Wataru Takagi · Nobuyuki Hiyama (JP)",
    habilidadesCat: [
      { categoria: "Kamui (Espaço-Tempo)", texto: "O Mangekyō dele permite atravessar ataques ficando intangível e teleportar tudo pra outra dimensão — quase impossível de acertar." },
      { categoria: "Mokuton", texto: "Com as células de Hashirama enxertadas, usa o Elemento Madeira e sustenta o corpo artificial." },
      { categoria: "Jinchūriki das Dez Caudas", texto: "Chegou a se tornar o Jinchūriki da Besta de Dez Caudas, alcançando poder próximo ao de um deus." }
    ],
    naturezas: ["Fogo", "Água", "Vento", "Terra", "Raio", "Yin", "Yang"],
    equipamentos: ["Máscara", "Bastão / Gunbai"],
    tecnicas: [
      { nome: "Kamui",                          classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Katon: Gōkakyū no Jutsu",        classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" },
      { nome: "Mokuton (Elemento Madeira)",     classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Invocação: Estátua Demoníaca",   classe: "Ninjutsu", rank: "S", tipo: "Suplementar" }
    ],
    citacoes: [
      "Enquanto ela estava comigo, eu conseguia suportar qualquer inferno.",
      "Aquele que não tem mais esperança... não teme mais nada."
    ],
    galeria: [
      "/assets/images/galeria/obito-1.jpg",
      "/assets/images/galeria/obito-2.jpg",
      "/assets/images/galeria/obito-3.jpg"
    ]
  },

  "orochimaru": {
    nomeJapones: "大蛇丸",
    apelidos: "A Cobra Branca, um dos Três Sannin",
    status: "Vivo",
    idade: "50+ (Parte II)",
    tipoSanguineo: "B",
    kekkeiGenkai: "—",
    ocupacao: "Cientista, um dos Três Sannin",
    dubladores: "Kujira (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu", texto: "Domina praticamente todas as naturezas de chakra e um arsenal gigantesco de técnicas — sua obsessão é aprender todos os jutsus do mundo." },
      { categoria: "Imortalidade", texto: "Transfere a própria alma pra corpos novos, prolongando a vida indefinidamente em busca do conhecimento absoluto." },
      { categoria: "Ciência", texto: "Gênio da experimentação; criou o Selo Amaldiçoado, o Edo Tensei aperfeiçoado e incontáveis modificações corporais." }
    ],
    naturezas: ["Vento", "Terra", "Água", "Fogo", "Raio", "Yin", "Yang"],
    invocacoes: ["Cobras (Manda)"],
    equipamentos: ["Espada Kusanagi (Grama Ceifadora)"],
    tecnicas: [
      { nome: "Edo Tensei (Reencarnação Impura)", classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Transferência de Corpo",           classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Cobras Ocultas nas Mãos",          classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" },
      { nome: "Invocação: Manda",                 classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 3.5, "Genjutsu": 5.0, "Inteligência": 5.0,
      "Força": 2.5, "Velocidade": 4.0, "Estamina": 3.5, "Selos de mão": 5.0
    },
    citacoes: [
      "Os humanos são criaturas que nunca podem ser satisfeitas.",
      "Eu quero dominar todos os jutsus deste mundo."
    ],
    galeria: [
      "/assets/images/galeria/orochimaru-1.jpg",
      "/assets/images/galeria/orochimaru-2.jpg",
      "/assets/images/galeria/orochimaru-3.jpg"
    ]
  },

  "deidara": {
    nomeJapones: "デイダラ",
    apelidos: "O Artista Explosivo",
    status: "Morto",
    idade: "19 (Parte II)",
    tipoSanguineo: "AB",
    kekkeiGenkai: "Estilo Explosivo (Bakuton)",
    ocupacao: "Ninja da Akatsuki (ex-Iwagakure)",
    dubladores: "Katsuhiko Kawamoto (JP)",
    habilidadesCat: [
      { categoria: "Argila Explosiva", texto: "Bocas nas palmas das mãos mastigam argila e a moldam em esculturas que ele detona ao gritar 'Katsu!'." },
      { categoria: "Estilo Explosivo (Bakuton)", texto: "Kekkei genkai que infunde chakra explosivo na argila, criando bombas de escalas cada vez maiores (C1 a C4)." },
      { categoria: "Arte", texto: "Encara cada explosão como uma obra de arte efêmera — pra ele, a beleza está no instante em que tudo se desfaz." }
    ],
    naturezas: ["Terra", "Raio", "Explosão"],
    invocacoes: ["Aves de argila gigantes"],
    equipamentos: ["Bolsas de argila explosiva", "Luneta no olho esquerdo"],
    tecnicas: [
      { nome: "C1 (Aves-bomba)",         classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "C2 (Dragão de Argila)",   classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "C3 (Bomba Aérea)",        classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "C0 (Auto-destruição)",    classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 3.5, "Genjutsu": 3.5, "Inteligência": 4.5,
      "Força": 3.5, "Velocidade": 4.5, "Estamina": 4.0, "Selos de mão": 3.5
    },
    citacoes: [
      "A arte é uma explosão!",
      "A verdadeira arte dura só um instante — é o auge da beleza que desaparece."
    ],
    galeria: [
      "/assets/images/galeria/deidara-1.jpg",
      "/assets/images/galeria/deidara-2.jpg",
      "/assets/images/galeria/deidara-3.jpg"
    ]
  },

  "kabuto-yakushi": {
    nomeJapones: "薬師 カブト",
    apelidos: "O Espião, mão direita de Orochimaru",
    status: "Vivo",
    idade: "20 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Ninja médico, espião",
    dubladores: "Nobutoshi Canna (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu Médico", texto: "Um dos maiores médicos do mundo ninja; usa o Bisturi de Chakra tanto pra curar quanto pra cortar por dentro." },
      { categoria: "Espionagem", texto: "Mestre do disfarce e da manipulação; passou anos infiltrado, servindo a vários lados ao mesmo tempo." },
      { categoria: "Modo Sábio das Serpentes", texto: "Depois de absorver o poder de Orochimaru, aprendeu o senjutsu do Covil Ryūchi, ganhando reflexos e resistência sobre-humanos." }
    ],
    naturezas: ["Água", "Fogo", "Yin", "Yang"],
    invocacoes: ["Cobras (Modo Sábio)"],
    equipamentos: ["Kunai", "Óculos"],
    tecnicas: [
      { nome: "Bisturi de Chakra",             classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Ninjutsu Médico",               classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Edo Tensei (aperfeiçoado)",     classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Modo Sábio das Serpentes",      classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 4.0, "Genjutsu": 3.5, "Inteligência": 5.0,
      "Força": 3.0, "Velocidade": 4.0, "Estamina": 3.5, "Selos de mão": 4.0
    },
    citacoes: [
      "Eu finalmente descobri quem eu sou — e agora sou mais forte que nunca.",
      "Não existe verdade absoluta neste mundo. É por isso que vale a pena buscá-la."
    ],
    galeria: [
      "/assets/images/galeria/kabuto-1.jpg",
      "/assets/images/galeria/kabuto-2.jpg",
      "/assets/images/galeria/kabuto-3.jpg"
    ]
  },

  "konan": {
    nomeJapones: "小南",
    apelidos: "O Anjo de Papel, a Deusa de Amegakure",
    status: "Morta",
    idade: "35 (Parte II)",
    tipoSanguineo: "O",
    kekkeiGenkai: "—",
    ocupacao: "Líder de Amegakure, membro da Akatsuki",
    dubladores: "Atsuko Tanaka (JP)",
    habilidadesCat: [
      { categoria: "Estilo de Papel", texto: "Transforma o próprio corpo em incontáveis folhas de papel, usando-as pra voar, atacar, se defender e se espalhar como um enxame." },
      { categoria: "Fūinjutsu Explosivo", texto: "Combina o papel com selos explosivos, criando armadilhas devastadoras — como o mar de bilhões de tags que quase matou Tobi." },
      { categoria: "Lealdade", texto: "Companheira de infância de Nagato e Yahiko; tudo o que faz é movido pelo sonho dos três por um mundo em paz." }
    ],
    naturezas: ["Água", "Vento"],
    equipamentos: ["Papel infinito", "Flor de origami no cabelo"],
    tecnicas: [
      { nome: "Dança dos Shikigami",         classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Anjo de Papel (asas)",        classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Mar de Papéis Explosivos",    classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Eu sou apenas um anjo em busca de um mundo sem dor.",
      "Nós vamos acreditar em Nagato... e no futuro que ele sonhou."
    ],
    galeria: [
      "/assets/images/galeria/konan-1.jpg",
      "/assets/images/galeria/konan-2.jpg",
      "/assets/images/galeria/konan-3.jpg"
    ]
  },

  "killer-bee": {
    nomeJapones: "キラービー",
    apelidos: "O Jinchūriki de Oito Caudas, o Rapper Ninja",
    status: "Vivo",
    idade: "34 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Shinobi de Kumogakure, Jinchūriki de Gyūki",
    dubladores: "Hisao Egawa (JP)",
    habilidadesCat: [
      { categoria: "Jinchūriki de Gyūki", texto: "Fez as pazes com a Besta de Oito Caudas e controla o poder dela por completo, alternando entre parcial e transformação total." },
      { categoria: "Kenjutsu das Sete Espadas", texto: "Estilo próprio e imprevisível: empunha sete espadas ao mesmo tempo, com movimentos que confundem qualquer adversário." },
      { categoria: "Estamina", texto: "Reservas de chakra imensas, típicas de um jinchūriki, sustentando batalhas longas sem cansar." }
    ],
    naturezas: ["Raio", "Água"],
    equipamentos: ["Sete espadas"],
    tecnicas: [
      { nome: "Kenjutsu das Sete Espadas",   classe: "Kenjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Manto de Chakra do Biju",     classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Lariat (Rajadão)",            classe: "Taijutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Bijūdama (Bola da Besta)",    classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    citacoes: [
      "Yeah! Eu sou o homem de oito caudas, o mestre do rap ninja!",
      "Um jinchūriki não precisa carregar o ódio sozinho."
    ],
    galeria: [
      "/assets/images/galeria/killer-bee-1.jpg",
      "/assets/images/galeria/killer-bee-2.jpg",
      "/assets/images/galeria/killer-bee-3.jpg"
    ]
  },

  "sasori": {
    nomeJapones: "サソリ",
    apelidos: "Sasori da Areia Vermelha",
    status: "Morto",
    idade: "35 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Marionetista, Akatsuki (ex-Sunagakure)",
    dubladores: "Takahiro Sakurai (JP)",
    habilidadesCat: [
      { categoria: "Marionetes", texto: "Mestre marionetista capaz de controlar centenas de bonecos ao mesmo tempo, cada um armado com lâminas, venenos e até jutsus." },
      { categoria: "Corpo de Marionete", texto: "Transformou o próprio corpo numa marionete humana, ganhando quase imortalidade e um núcleo vivo como único ponto fraco." },
      { categoria: "Venenos", texto: "Suas armas são untadas com venenos letais que ele mesmo desenvolveu — um toque já é o suficiente." }
    ],
    equipamentos: ["Marionetes humanas", "Ferrão venenoso"],
    tecnicas: [
      { nome: "Marionete: Hiruko",                classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Marionete: Terceiro Kazekage",     classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Exército de 100 Marionetes",       classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 4.0, "Genjutsu": 3.5, "Inteligência": 4.5,
      "Força": 3.0, "Velocidade": 3.5, "Estamina": 5.0, "Selos de mão": 4.0
    },
    citacoes: [
      "A verdadeira arte é a beleza que dura para sempre.",
      "Eu vou te transformar em mais uma peça da minha coleção."
    ],
    galeria: [
      "/assets/images/galeria/sasori-1.jpg",
      "/assets/images/galeria/sasori-2.jpg",
      "/assets/images/galeria/sasori-3.jpg"
    ]
  },

  "kisame-hoshigaki": {
    nomeJapones: "干柿 鬼鮫",
    apelidos: "O Monstro sem Cauda",
    status: "Morto",
    idade: "32 (Parte II)",
    tipoSanguineo: "AB",
    kekkeiGenkai: "—",
    ocupacao: "Akatsuki (ex-Kirigakure, Sete Espadachins da Névoa)",
    dubladores: "Tomoyuki Dan (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu de Água", texto: "Um dos maiores usuários do elemento Água; cria domos e tubarões de água colossais, invencível dentro do próprio ambiente aquático." },
      { categoria: "Samehada", texto: "Empunha a espada viva Samehada, que devora o chakra do adversário e o transfere pra ele — quanto mais luta, mais forte fica." },
      { categoria: "Reservas de Chakra", texto: "Chakra tão vasto que foi apelidado de 'Besta com Cauda sem cauda'." }
    ],
    naturezas: ["Água"],
    equipamentos: ["Samehada (espada viva)"],
    tecnicas: [
      { nome: "Prisão de Água",               classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Grande Tubarão de Água",       classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Fusão Homem-Tubarão",          classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Domo de Água",                 classe: "Ninjutsu", rank: "A", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 4.0, "Genjutsu": 1.0, "Inteligência": 3.5,
      "Força": 5.0, "Velocidade": 4.0, "Estamina": 5.0, "Selos de mão": 3.5
    },
    citacoes: [
      "Enquanto houver água, eu sou praticamente invencível.",
      "Nós dois somos monstros. Então vamos agir como monstros."
    ],
    galeria: [
      "/assets/images/galeria/kisame-1.jpg",
      "/assets/images/galeria/kisame-2.jpg",
      "/assets/images/galeria/kisame-3.jpg"
    ]
  },

  "hidan": {
    nomeJapones: "飛段",
    apelidos: "O Imortal, seguidor de Jashin",
    status: "Vivo (imobilizado)",
    idade: "22 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Akatsuki (ex-Yugakure)",
    dubladores: "Masaki Terasoma (JP)",
    habilidadesCat: [
      { categoria: "Imortalidade", texto: "Graças à fé em Jashin, não pode morrer: continua lutando mesmo decapitado ou em pedaços." },
      { categoria: "Ritual da Maldição", texto: "Ao provar o sangue do alvo e ficar dentro do seu símbolo, transfere ao inimigo qualquer dano que causa a si mesmo — uma verdadeira boneca de vodu." },
      { categoria: "Combate com Foice", texto: "Luta com uma foice de três lâminas presa a um cabo, imprevisível e brutal em curta e média distância." }
    ],
    equipamentos: ["Foice de três lâminas", "Lança retrátil"],
    tecnicas: [
      { nome: "Maldição da Morte de Jashin",  classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" },
      { nome: "Imortalidade",                 classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Combate com Foice",            classe: "Kenjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 2.0, "Taijutsu": 4.5, "Genjutsu": 1.0, "Inteligência": 2.0,
      "Força": 4.0, "Velocidade": 3.5, "Estamina": 4.0, "Selos de mão": 2.0
    },
    citacoes: [
      "A dor é o maior presente que Jashin pode oferecer.",
      "Eu não posso morrer. Então pare de perder tempo tentando."
    ],
    galeria: [
      "/assets/images/galeria/hidan-1.jpg",
      "/assets/images/galeria/hidan-2.jpg",
      "/assets/images/galeria/hidan-3.jpg"
    ]
  },

  "kakuzu": {
    nomeJapones: "角都",
    apelidos: "O Tesoureiro da Akatsuki, o dos Cinco Corações",
    status: "Morto",
    idade: "91 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Akatsuki (ex-Takigakure)",
    dubladores: "Takaya Hashi (JP)",
    habilidadesCat: [
      { categoria: "Cinco Corações", texto: "Rouba os corações dos inimigos e os guarda no corpo; cada coração dá uma vida extra e domínio de uma natureza de chakra diferente." },
      { categoria: "Todas as Naturezas", texto: "Por causa dos corações roubados, usa fogo, vento, raio, terra e água — versátil pra qualquer combate." },
      { categoria: "Longevidade", texto: "Com quase um século de idade e décadas de experiência, já enterrou incontáveis ninjas 'invencíveis'." }
    ],
    naturezas: ["Fogo", "Vento", "Raio", "Terra", "Água"],
    equipamentos: ["Máscaras dos corações", "Fios do próprio corpo"],
    tecnicas: [
      { nome: "Manto da Terra: Cinco Máscaras", classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Katon: Grande Bola de Fogo",     classe: "Ninjutsu", rank: "C", tipo: "Ofensivo" },
      { nome: "Raiton: Falso Escuro",           classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Fios de Costura",                classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 4.0, "Genjutsu": 3.0, "Inteligência": 4.0,
      "Força": 4.0, "Velocidade": 3.5, "Estamina": 5.0, "Selos de mão": 4.5
    },
    citacoes: [
      "Dinheiro e coração são as duas únicas coisas em que se pode confiar.",
      "Eu já vi muitos ninjas 'invencíveis'... e enterrei todos eles."
    ],
    galeria: [
      "/assets/images/galeria/kakuzu-1.jpg",
      "/assets/images/galeria/kakuzu-2.jpg",
      "/assets/images/galeria/kakuzu-3.jpg"
    ]
  },

  "nagato": {
    nomeJapones: "長門",
    apelidos: "Pain, o Deus de Amegakure",
    status: "Morto",
    idade: "35 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Rinnegan",
    ocupacao: "Líder da Akatsuki",
    dubladores: "Junpei Morita (JP)",
    habilidadesCat: [
      { categoria: "Rinnegan", texto: "Um dos poucos a despertar o lendário Rinnegan, que dá acesso aos Seis Caminhos e a técnicas divinas de gravidade, invocação e controle de almas." },
      { categoria: "Seis Caminhos de Pain", texto: "Comanda seis corpos ao mesmo tempo, cada um com uma habilidade única, controlando-os à distância pelos bastões receptores." },
      { categoria: "Poder Massivo", texto: "Capaz de arrasar uma vila inteira com uma única técnica (Shinra Tensei) e de recriar a lua com o Chibaku Tensei." }
    ],
    naturezas: ["Fogo", "Vento", "Raio", "Terra", "Água", "Yin", "Yang"],
    invocacoes: ["Animais do Caminho Animal"],
    equipamentos: ["Bastões receptores de chakra"],
    tecnicas: [
      { nome: "Shinra Tensei (Repulsão Divina)",   classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Banshō Ten'in (Atração Universal)", classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Chibaku Tensei",                    classe: "Ninjutsu", rank: "S", tipo: "Suplementar" },
      { nome: "Seis Caminhos de Pain",             classe: "Ninjutsu", rank: "S", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 5.0, "Taijutsu": 2.0, "Genjutsu": 3.0, "Inteligência": 5.0,
      "Força": 2.0, "Velocidade": 3.0, "Estamina": 5.0, "Selos de mão": 4.0
    },
    citacoes: [
      "Conheça a dor, aceite a dor... só então poderemos entender a verdadeira paz.",
      "Enquanto existir amor, existirá ódio. Esse é o ciclo que o mundo carrega."
    ],
    galeria: [
      "/assets/images/galeria/nagato-1.jpg",
      "/assets/images/galeria/nagato-2.jpg",
      "/assets/images/galeria/nagato-3.jpg"
    ]
  },

  "sai": {
    nomeJapones: "サイ",
    apelidos: "—",
    status: "Vivo",
    idade: "17 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Ninja de Konoha (ex-Raiz / Anbu)",
    dubladores: "Satoshi Hino (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu de Tinta", texto: "Desenha animais e objetos que ganham vida e saltam do papel — pássaros pra voar, feras pra atacar, tudo criado na hora com pincel e tinta." },
      { categoria: "Espionagem", texto: "Treinado desde criança na Raiz de Danzō pra missões secretas; frio, discreto e eficiente." },
      { categoria: "Kenjutsu", texto: "Usa um tantō curto em combate próximo, combinando com as criações de tinta." }
    ],
    equipamentos: ["Pincel e tinta", "Pergaminhos", "Tantō"],
    tecnicas: [
      { nome: "Desenhos Vivos (Chōjū Giga)",  classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Aves de Tinta (voo)",          classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Feras de Tinta",               classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 3.5, "Genjutsu": 2.5, "Inteligência": 4.0,
      "Força": 3.0, "Velocidade": 3.5, "Estamina": 3.0, "Selos de mão": 4.0
    },
    citacoes: [
      "Estou tentando aprender o que significa ter laços... e amigos.",
      "Um sorriso pode esconder muita coisa."
    ],
    galeria: [
      "/assets/images/galeria/sai-1.jpg",
      "/assets/images/galeria/sai-2.jpg",
      "/assets/images/galeria/sai-3.jpg"
    ]
  },

  "yamato": {
    nomeJapones: "ヤマト",
    apelidos: "Tenzō, o usuário do Elemento Madeira",
    status: "Vivo",
    idade: "26 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Elemento Madeira (Mokuton, implantado)",
    ocupacao: "Capitão Anbu, líder substituto do Time 7",
    dubladores: "Rikiya Koyama (JP)",
    habilidadesCat: [
      { categoria: "Elemento Madeira", texto: "Graças às células de Hashirama enxertadas por Orochimaru, é o único além do Primeiro Hokage a usar o Mokuton — cria construções e florestas inteiras." },
      { categoria: "Supressão de Chakra", texto: "Consegue conter o chakra da Raposa de Nove Caudas quando Naruto perde o controle, usando um selo especial em forma de cabeças de Hashirama." },
      { categoria: "Capitão Anbu", texto: "Veterano de operações secretas, disciplinado e estratégico, com técnicas de espionagem e captura." }
    ],
    naturezas: ["Terra", "Água", "Madeira"],
    equipamentos: ["Kunai", "Capacete Anbu"],
    tecnicas: [
      { nome: "Mokuton: Nascimento de Árvores",  classe: "Ninjutsu", rank: "B", tipo: "Suplementar" },
      { nome: "Casa-Cúpula de Madeira",           classe: "Ninjutsu", rank: "—", tipo: "Defensivo" },
      { nome: "Pilares de Madeira",              classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Selo Supressor da Raposa",        classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 4.5, "Taijutsu": 3.5, "Genjutsu": 3.0, "Inteligência": 4.0,
      "Força": 3.5, "Velocidade": 3.5, "Estamina": 3.5, "Selos de mão": 4.5
    },
    citacoes: [
      "Eu uso o medo pra manter a disciplina... mas só porque me importo com a equipe.",
      "O Elemento Madeira é uma herança pesada de se carregar."
    ],
    galeria: [
      "/assets/images/galeria/yamato-1.jpg",
      "/assets/images/galeria/yamato-2.jpg",
      "/assets/images/galeria/yamato-3.jpg"
    ]
  },

  "zabuza-momochi": {
    nomeJapones: "桃地 再不斬",
    apelidos: "O Demônio da Névoa Oculta",
    status: "Morto",
    idade: "26 (Parte I)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Ninja renegado (ex-Kirigakure, Sete Espadachins da Névoa)",
    dubladores: "Unshō Ishizuka (JP)",
    habilidadesCat: [
      { categoria: "Kenjutsu", texto: "Empunha a Kubikiribōchō, a Espada Decapitadora, um dos sete sabres lendários da Névoa — pesada, enorme e capaz de se regenerar com o ferro do sangue." },
      { categoria: "Técnica da Névoa Oculta", texto: "Cobre o campo de batalha numa névoa densa que cega o adversário, preparando o terreno pro seu golpe." },
      { categoria: "Assassinato Silencioso", texto: "Especialista em abater alvos na névoa sem fazer o menor som — a marca dos assassinos de Kiri." }
    ],
    naturezas: ["Água"],
    equipamentos: ["Kubikiribōchō (Espada Decapitadora)"],
    tecnicas: [
      { nome: "Técnica da Névoa Oculta",  classe: "Ninjutsu", rank: "D", tipo: "Suplementar" },
      { nome: "Assassinato Silencioso",   classe: "Kenjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Prisão de Água",           classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Dragão de Água",           classe: "Ninjutsu", rank: "B", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 3.5, "Taijutsu": 3.5, "Genjutsu": 2.0, "Inteligência": 3.5,
      "Força": 3.0, "Velocidade": 3.0, "Estamina": 3.0, "Selos de mão": 3.5
    },
    citacoes: [
      "Um ninja é apenas uma ferramenta. Nada mais que isso.",
      "Haku... eu queria poder ir para o mesmo lugar que você."
    ],
    galeria: [
      "/assets/images/galeria/zabuza-1.jpg",
      "/assets/images/galeria/zabuza-2.jpg",
      "/assets/images/galeria/zabuza-3.jpg"
    ]
  },

  "haku": {
    nomeJapones: "白",
    apelidos: "—",
    status: "Morto",
    idade: "15 (Parte I)",
    tipoSanguineo: "—",
    kekkeiGenkai: "Elemento Gelo (Hyōton)",
    ocupacao: "Companheiro e 'ferramenta' de Zabuza",
    dubladores: "Mayumi Asano (JP)",
    habilidadesCat: [
      { categoria: "Elemento Gelo (Hyōton)", texto: "Kekkei genkai que combina água e vento pra criar gelo; sua técnica máxima são os Espelhos de Gelo Cristalino, que o refletem em todos e o tornam quase impossível de acertar." },
      { categoria: "Velocidade", texto: "Um dos personagens mais rápidos da primeira parte; move-se entre os espelhos rápido demais pra olho humano acompanhar." },
      { categoria: "Selos com uma mão", texto: "Capaz de formar selos com apenas uma mão, algo raríssimo, o que acelera muito suas técnicas." }
    ],
    naturezas: ["Água", "Vento", "Gelo"],
    equipamentos: ["Senbon (agulhas)"],
    tecnicas: [
      { nome: "Espelhos de Gelo Cristalino",      classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Mil Agulhas de Água Voadoras",     classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Selos com uma mão",                classe: "Ninjutsu", rank: "—", tipo: "Suplementar" }
    ],
    estatisticas: {
      "Ninjutsu": 3.0, "Taijutsu": 2.5, "Genjutsu": 1.0, "Inteligência": 3.0,
      "Força": 1.5, "Velocidade": 3.5, "Estamina": 2.0, "Selos de mão": 4.0
    },
    citacoes: [
      "Quando alguém tem algo precioso pra proteger, aí encontra a verdadeira força.",
      "Eu quero ser a ferramenta do Zabuza até o último instante."
    ],
    galeria: [
      "/assets/images/galeria/haku-1.jpg",
      "/assets/images/galeria/haku-2.jpg",
      "/assets/images/galeria/haku-3.jpg"
    ]
  },

  "temari": {
    nomeJapones: "テマリ",
    apelidos: "—",
    status: "Viva",
    idade: "17 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Kunoichi de Sunagakure, embaixadora",
    dubladores: "Romi Park (JP)",
    habilidadesCat: [
      { categoria: "Ninjutsu de Vento", texto: "Com o leque gigante nas costas, cria rajadas cortantes capazes de arrasar florestas inteiras a média e longa distância." },
      { categoria: "Estratégia", texto: "Fria e calculista em combate; lê o campo de batalha e posiciona os ataques pra encurralar o adversário." },
      { categoria: "Liderança", texto: "Irmã mais velha de Gaara, é uma das kunoichis mais respeitadas de Suna e peça-chave na aliança entre as vilas." }
    ],
    naturezas: ["Vento"],
    invocacoes: ["Kamatari (a doninha das foices)"],
    equipamentos: ["Leque de guerra gigante (Tessen)"],
    tecnicas: [
      { nome: "Foice de Vento",           classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Grande Lâmina de Vento",   classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" },
      { nome: "Invocação: Kamatari",      classe: "Ninjutsu", rank: "A", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 2.5, "Genjutsu": 2.5, "Inteligência": 3.5,
      "Força": 3.0, "Velocidade": 3.5, "Estamina": 3.5, "Selos de mão": 3.5
    },
    citacoes: [
      "Um único golpe do meu leque pode arrasar uma floresta inteira.",
      "Homens... sempre subestimando as mulheres."
    ],
    galeria: [
      "/assets/images/galeria/temari-1.jpg",
      "/assets/images/galeria/temari-2.jpg",
      "/assets/images/galeria/temari-3.jpg"
    ]
  },

  "kankuro": {
    nomeJapones: "カンクロウ",
    apelidos: "—",
    status: "Vivo",
    idade: "17 (Parte II)",
    tipoSanguineo: "—",
    kekkeiGenkai: "—",
    ocupacao: "Marionetista de Sunagakure",
    dubladores: "Yasuyuki Kase (JP)",
    habilidadesCat: [
      { categoria: "Marionetes", texto: "Controla marionetes de combate cheias de armadilhas, lâminas e venenos, movendo-as com fios de chakra invisíveis." },
      { categoria: "Venenos", texto: "As armas das marionetes vêm untadas com venenos letais; até um arranhão pode ser fatal." },
      { categoria: "Estratégia", texto: "Tático astuto, confunde o adversário controlando várias marionetes ao mesmo tempo antes do golpe final." }
    ],
    equipamentos: ["Marionetes (Karasu, Kuroari, Sanshouo)", "Venenos"],
    tecnicas: [
      { nome: "Marionete: Karasu (Corvo)",       classe: "Ninjutsu", rank: "—", tipo: "Ofensivo" },
      { nome: "Marionete: Kuroari (Formiga)",    classe: "Ninjutsu", rank: "—", tipo: "Suplementar" },
      { nome: "Marionetes de Sasori (herdadas)", classe: "Ninjutsu", rank: "S", tipo: "Ofensivo" }
    ],
    estatisticas: {
      "Ninjutsu": 4.0, "Taijutsu": 2.0, "Genjutsu": 2.0, "Inteligência": 3.0,
      "Força": 2.5, "Velocidade": 3.0, "Estamina": 3.5, "Selos de mão": 3.5
    },
    citacoes: [
      "Minhas marionetes fazem o trabalho sujo por mim.",
      "Eu vou proteger meus irmãos, custe o que custar."
    ],
    galeria: [
      "/assets/images/galeria/kankuro-1.jpg",
      "/assets/images/galeria/kankuro-2.jpg",
      "/assets/images/galeria/kankuro-3.jpg"
    ]
  }

};

module.exports = expandidos;
