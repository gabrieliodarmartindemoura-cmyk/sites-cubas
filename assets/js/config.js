/* =====================================================================
   ARQUIVO DE CONFIGURAÇÃO DO SITE
   ---------------------------------------------------------------------
   Edite SOMENTE este arquivo para trocar os dados da empresa.
   Tudo o que estiver entre aspas pode ser alterado livremente.
   Campos deixados vazios ("") são ocultados automaticamente no site.
   ===================================================================== */

window.SITE_CONFIG = {

  /* ---------- EMPRESA ---------- */
  empresa: {
    nome: "Nome da Empresa",            // Ex.: "Atelier Pedra Viva"
    slogan: "Cubas esculpidas e acabamentos em pedra",
    logo: "",                           // Caminho da imagem, ex.: "assets/img/logo.svg". Vazio = usa o nome em texto.
    cidade: "",                         // Ex.: "São Paulo – SP" (usado no SEO e no rodapé)
    site: "https://bright-skyblue-mongoose-68.hostingersite.com" // Domínio final (usado no SEO)
  },

  /* ---------- CONTATO ---------- */
  contato: {
    // Somente números: 55 + DDD + número. Ex.: "5511987654321"
    whatsapp: "5500000000000",
    telefone: "(00) 00000-0000",        // Como deve aparecer no site
    telefoneLink: "+5500000000000",     // Para o link de ligação (tel:)
    instagram: "seuinstagram",          // Somente o usuário, sem @
    email: "",                          // Opcional
    endereco: "",                       // Opcional. Vazio = não aparece
    mapsLink: "",                       // Opcional. Link do Google Maps
    horarios: [
      { dias: "Segunda a sexta", horas: "00h às 00h" },
      { dias: "Sábado",          horas: "00h às 00h" }
    ]
  },

  /* ---------- MENSAGENS DO WHATSAPP ---------- */
  mensagens: {
    padrao:   "Olá! Conheci o trabalho de vocês pelo site e gostaria de mais informações.",
    orcamento:"Olá! Conheci o trabalho de vocês pelo site e gostaria de solicitar um orçamento para uma cuba esculpida.",
    flutuante:"Olá! Vim pelo site e gostaria de falar com vocês.",
    contato:  "Olá! Vim pelo site e gostaria de tirar algumas dúvidas.",
    servico:  "Olá! Conheci o trabalho de vocês pelo site e gostaria de um orçamento para: {servico}.",
    projeto:  "Olá! Vi o projeto \"{projeto}\" no site e gostaria de algo parecido. Podemos conversar?"
  },

  /* ---------- TEXTOS PRINCIPAIS ---------- */
  hero: {
    titulo: "Transformamos pedras em peças únicas.",
    subtitulo: "Elegância, precisão e acabamento em cada detalhe. Conheça nossos projetos e solicite seu orçamento."
  },

  sobre: {
    titulo: "Cada peça nasce de um projeto pensado para o seu espaço.",
    paragrafos: [
      "Somos especializados em cubas esculpidas, pias e acabamentos em pedra. Do primeiro contato à entrega, acompanhamos cada etapa com atenção ao desenho, ao encaixe e ao toque final.",
      "Trabalhamos com cuidado na escolha dos materiais e na execução de cada corte, para que o resultado seja durável, funcional e bonito por muitos anos."
    ],
    // Etapas do atendimento (edite, remova ou adicione)
    etapas: [
      { titulo: "Conversa",  texto: "Entendemos o ambiente, as medidas e o estilo que você procura." },
      { titulo: "Projeto",   texto: "Definimos formato, dimensões e acabamento da peça." },
      { titulo: "Produção",  texto: "A peça é cortada, esculpida e acabada com precisão." },
      { titulo: "Entrega",   texto: "Conferimos cada detalhe antes de a peça chegar até você." }
    ]
  },

  /* ---------- SERVIÇOS ---------- */
  servicos: [
    { titulo: "Cubas esculpidas",      texto: "Cubas esculpidas na própria pedra, com formato e caimento planejados para o seu banheiro ou lavabo." },
    { titulo: "Pias personalizadas",   texto: "Pias desenhadas sob medida, pensadas para o uso diário e para a harmonia do ambiente." },
    { titulo: "Bancadas",              texto: "Bancadas com recortes, frontões e acabamentos ajustados às medidas do seu projeto." },
    { titulo: "Projetos sob medida",   texto: "Peças especiais desenvolvidas a partir da sua ideia, do seu arquiteto ou do seu projeto de interiores." },
    { titulo: "Acabamentos em pedras", texto: "Detalhes e arremates em pedra que valorizam o conjunto e elevam o padrão do ambiente." }
  ],

  /* ---------- PROJETOS (VÍDEOS) ---------- */
  projetos: [
    {
      titulo: "Cuba esculpida com torneira dourada",
      descricao: "Cuba esculpida em acabamento marmorizado, combinada com metais dourados.",
      video: "assets/video/cuba-torneira-dourada.mp4",
      poster: "assets/img/poster-torneira-dourada.jpg"
    },
    {
      titulo: "Cuba esculpida branca marmorizada",
      descricao: "Peça branca com veios marmorizados, linhas retas e acabamento polido.",
      video: "assets/video/cuba-marmorizada-branca.mp4",
      poster: "assets/img/poster-marmorizada-branca.jpg"
    },
    {
      titulo: "Da fabricação ao acabamento",
      descricao: "Detalhes da produção de uma cuba esculpida, antes da instalação.",
      video: "assets/video/cuba-fabricacao.mp4",
      poster: "assets/img/poster-fabricacao.jpg"
    }
  ],

  /* ---------- FORMULÁRIO DE AGENDAMENTO ---------- */
  agendamento: {
    periodos: ["Manhã", "Tarde", "Qualquer horário"],
    diasFechados: [0]   // Dias sem atendimento: 0 = domingo, 6 = sábado. Ex.: [0, 6]
  },

  /* ---------- SEO ---------- */
  seo: {
    titulo: "Cubas esculpidas, pias e acabamentos em pedra",
    descricao: "Cubas esculpidas, pias personalizadas, bancadas e acabamentos em pedra sob medida. Veja nossos projetos e agende pelo WhatsApp."
  }
};
