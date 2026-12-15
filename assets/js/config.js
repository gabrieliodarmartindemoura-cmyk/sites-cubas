/* =====================================================================
   ARQUIVO DE CONFIGURAÇÃO DO SITE — JC PORCELANATARIA
   ---------------------------------------------------------------------
   Edite SOMENTE este arquivo para trocar os dados da empresa.
   Tudo o que estiver entre aspas pode ser alterado livremente.
   Campos deixados vazios ("") são ocultados automaticamente no site.
   ===================================================================== */

window.SITE_CONFIG = {

  /* ---------- EMPRESA ---------- */
  empresa: {
    nome: "JC Porcelanataria",
    slogan: "Precisão em cada detalhe, excelência em cada projeto.",
    // Logotipos oficiais (extraídos da arte da marca)
    logoSimbolo:  "assets/img/marca/logo-jc-simbolo-transparente.svg",        // usado no cabeçalho
    logoCompleto: "assets/img/marca/logo-jc-porcelanataria-transparente.svg", // usado na abertura e no rodapé
    cidade: "Ceará-Mirim – RN",          // Usado no SEO e na abertura
    areaAtendimento: "Entregamos e instalamos em Natal – RN e região.", // Vazio = não aparece
    site: "https://bright-skyblue-mongoose-68.hostingersite.com" // Domínio final (usado no SEO)
  },

  /* ---------- CONTATO ---------- */
  contato: {
    // Somente números: 55 + DDD + número. Ex.: "5511987654321"
    whatsapp: "5500000000000",
    telefone: "",                       // Como deve aparecer no site. Ex.: "(11) 98765-4321". Vazio = não aparece
    telefoneLink: "",                   // Para o link de ligação. Ex.: "+5511987654321"
    instagram: "",                      // Somente o usuário, sem @. Vazio = não aparece
    email: "",                          // Opcional
    endereco: "Rua Padre Pio, 1914 – Terra da Santa, Ceará-Mirim – RN", // Vazio = não aparece
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Rua+Padre+Pio%2C+1914%2C+Terra+da+Santa%2C+Cear%C3%A1-Mirim+-+RN", // Link do Google Maps
    // Horários de atendimento. Vazio = não aparece. Exemplo de preenchimento:
    // horarios: [ { dias: "Segunda a sexta", horas: "8h às 18h" }, { dias: "Sábado", horas: "8h às 12h" } ]
    horarios: []
  },

  /* ---------- MENSAGENS DO WHATSAPP ---------- */
  mensagens: {
    padrao:   "Olá, JC Porcelanataria! Conheci o trabalho de vocês pelo site e gostaria de mais informações.",
    orcamento:"Olá, JC Porcelanataria! Conheci o trabalho de vocês pelo site e gostaria de solicitar um orçamento.",
    flutuante:"Olá, JC Porcelanataria! Vim pelo site e gostaria de falar com vocês.",
    contato:  "Olá, JC Porcelanataria! Vim pelo site e gostaria de tirar algumas dúvidas.",
    servico:  "Olá, JC Porcelanataria! Conheci o trabalho de vocês pelo site e gostaria de um orçamento para: {servico}.",
    projeto:  "Olá, JC Porcelanataria! Vi o projeto \"{projeto}\" no site e gostaria de algo parecido. Podemos conversar?"
  },

  /* ---------- TEXTOS PRINCIPAIS ---------- */
  hero: {
    titulo: "Precisão em cada detalhe, excelência em cada projeto.",
    subtitulo: "Pias de porcelanato, nichos e bancadas feitos sob medida. Conheça nossos projetos e solicite seu orçamento."
  },

  /* ---------- VALORES ---------- */
  valores: [
    { titulo: "Profissionalismo", texto: "Atendimento sério e organizado, do primeiro contato à entrega.", icone: "escudo" },
    { titulo: "Qualidade",        texto: "Cuidado com o corte, o encaixe e o acabamento de cada peça.",  icone: "diamante" },
    { titulo: "Confiança",        texto: "Clareza em cada etapa, para você saber exatamente o que esperar.", icone: "aperto" }
  ],

  sobre: {
    titulo: "Porcelanato trabalhado com precisão, peça por peça.",
    paragrafos: [
      "A JC Porcelanataria executa pias de porcelanato, nichos e bancadas sob medida. Cada projeto começa pelas medidas e pelo estilo do seu ambiente, e termina em um acabamento limpo e bem resolvido.",
      "Trabalhamos com atenção a cada corte e a cada encaixe, para que o resultado seja durável, funcional e bonito por muitos anos."
    ],
    // Etapas do atendimento (edite, remova ou adicione)
    etapas: [
      { titulo: "Conversa",  texto: "Entendemos o ambiente, as medidas e o estilo que você procura." },
      { titulo: "Projeto",   texto: "Definimos formato, dimensões e acabamento da peça." },
      { titulo: "Produção",  texto: "A peça é cortada, montada e acabada com precisão." },
      { titulo: "Entrega e instalação", texto: "Levamos e instalamos a peça em Natal e região, conferindo cada detalhe." }
    ]
  },

  /* ---------- SERVIÇOS ---------- */
  // icone: "pia", "nicho" ou "bancada"
  servicos: [
    { titulo: "Pia de porcelanato", texto: "Pias esculpidas em porcelanato, com formato, medidas e caimento planejados para o seu banheiro, lavabo ou cozinha.", icone: "pia" },
    { titulo: "Nichos",             texto: "Nichos embutidos que organizam o ambiente e dão continuidade ao revestimento, com arremates precisos.", icone: "nicho" },
    { titulo: "Bancadas",           texto: "Bancadas sob medida, com recortes e acabamentos ajustados ao seu projeto.", icone: "bancada" }
  ],

  /* ---------- PROJETOS (VÍDEOS) ---------- */
  // O primeiro aparece em destaque. Os 6 primeiros aparecem logo de início;
  // os demais surgem ao tocar em "Ver mais projetos" (ajuste em galeria.inicial).
  projetos: [
    {
      titulo: "Pia esculpida com torneira dourada",
      descricao: "Pia esculpida com acabamento marmorizado, combinada com metais dourados.",
      video: "assets/video/cuba-torneira-dourada.mp4",
      poster: "assets/img/poster-torneira-dourada.jpg"
    },
    {
      titulo: "Pia esculpida com metais dourados",
      descricao: "Pia esculpida em peça marmorizada com veios dourados e torneira dourada.",
      video: "assets/video/pia-torneira-dourada-2.mp4",
      poster: "assets/img/poster-pia-torneira-dourada-2.jpg"
    },
    {
      titulo: "Bancada preta marmorizada",
      descricao: "Bancada de cozinha em porcelanato preto com veios dourados e cuba de inox.",
      video: "assets/video/bancada-preta-marmorizada.mp4",
      poster: "assets/img/poster-bancada-preta-marmorizada.jpg"
    },
    {
      titulo: "Pia esculpida branca marmorizada",
      descricao: "Peça branca com veios marmorizados, linhas retas e acabamento polido.",
      video: "assets/video/cuba-marmorizada-branca.mp4",
      poster: "assets/img/poster-marmorizada-branca.jpg"
    },
    {
      titulo: "Pia esculpida com torneira rosé",
      descricao: "Pia esculpida com frontão e torneira em tom rosé.",
      video: "assets/video/pia-torneira-rose.mp4",
      poster: "assets/img/poster-pia-torneira-rose.jpg"
    },
    {
      titulo: "Pia esculpida com gabinete",
      descricao: "Pia esculpida com gabinete revestido e puxadores dourados.",
      video: "assets/video/pia-gabinete-puxadores-dourados.mp4",
      poster: "assets/img/poster-pia-gabinete-puxadores-dourados.jpg"
    },
    {
      titulo: "Pia esculpida com torneira preta",
      descricao: "Pia esculpida marmorizada com frontão e metais pretos.",
      video: "assets/video/pia-torneira-preta.mp4",
      poster: "assets/img/poster-pia-torneira-preta.jpg"
    },
    {
      titulo: "Bancada de cozinha com cooktop",
      descricao: "Bancada de cozinha com recorte para cooktop e cuba de inox.",
      video: "assets/video/bancada-cozinha-cooktop.mp4",
      poster: "assets/img/poster-bancada-cozinha-cooktop.jpg"
    },
    {
      titulo: "Pia esculpida com frontão",
      descricao: "Pia esculpida branca com frontão e torneira cromada.",
      video: "assets/video/pia-frontao-torneira-cromada.mp4",
      poster: "assets/img/poster-pia-frontao-torneira-cromada.jpg"
    },
    {
      titulo: "Pia esculpida com bancada estendida",
      descricao: "Pia esculpida branca com bancada que se estende sobre o vaso sanitário.",
      video: "assets/video/pia-branca-bancada-estendida.mp4",
      poster: "assets/img/poster-pia-branca-bancada-estendida.jpg"
    },
    {
      titulo: "Bancada de banheiro com prateleira",
      descricao: "Bancada com pia esculpida e prateleira inferior.",
      video: "assets/video/bancada-banheiro-prateleira.mp4",
      poster: "assets/img/poster-bancada-banheiro-prateleira.jpg"
    },
    {
      titulo: "Da produção ao acabamento",
      descricao: "Detalhes da produção de uma pia esculpida, antes da instalação.",
      video: "assets/video/cuba-fabricacao.mp4",
      poster: "assets/img/poster-fabricacao.jpg"
    }
  ],
  galeria: { inicial: 6 },

  /* ---------- FORMULÁRIO DE AGENDAMENTO ---------- */
  agendamento: {
    periodos: ["Manhã", "Tarde", "Qualquer horário"],
    diasFechados: [0]   // Dias sem atendimento: 0 = domingo, 6 = sábado. Ex.: [0, 6]
  },

  /* ---------- SEO ---------- */
  seo: {
    titulo: "JC Porcelanataria | Pias de porcelanato, nichos e bancadas",
    descricao: "JC Porcelanataria em Ceará-Mirim – RN: pias de porcelanato, nichos e bancadas sob medida, com entrega e instalação em Natal e região. Agende pelo WhatsApp."
  }
};
