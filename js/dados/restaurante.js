/**
 * Dados do Bajas Restaurante & Bar.
 * Fonte: CLAUDE.md / MEMORIA.md (Google Maps, bajas.qrpedir.com, Instagram @gastrobajas — capturado 11/08/2026).
 * Nenhum valor aqui é inventado. Campos sem dado confirmado ficam como `null` e o HTML
 * deve renderizar o marcador visível `[dado a confirmar]` em vez de esconder o campo.
 */
window.Bajas = window.Bajas || {};

Bajas.restaurante = {
  nome: "Bajas Restaurante & Bar",
  bioCurta: "é restaurante porém bar",

  endereco: {
    logradouro: "Alameda Marina Lerro Barretto, 92",
    bairro: "Terras de Santa Marina",
    cidade: "Mococa",
    uf: "SP",
    cep: "13737-052",
    completo: "Alameda Marina Lerro Barretto, 92 - Terras de Santa Marina, Mococa/SP, 13737-052",
    // Sem coordenadas confirmadas (Plus Code "GXFQ+3P Mococa, SP" não foi decodificado —
    // decodificar Plus Code errado manda cliente pro pino errado no mapa, risco maior que não ter pino).
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Alameda Marina Lerro Barretto, 92 - Terras de Santa Marina, Mococa/SP, 13737-052"),
  },

  contato: {
    telefone: "(19) 99608-1229",
    telefoneE164: "+5519996081229",
    // MEMORIA.md lista este número como "Telefone/WhatsApp" — mesmo número assumido para as duas coisas.
    whatsappUrl: "https://wa.me/5519996081229",
    instagramUrl: "https://www.instagram.com/gastrobajas/",
    instagramHandle: "@gastrobajas",
  },

  // Só existe canal de WhatsApp/telefone identificado — sem sistema de reserva formal encontrado.
  acaoPrincipal: {
    rotulo: "chamar no whatsapp",
    url: "https://wa.me/5519996081229",
  },
  linkReserva: null, // {{FALTA: link_reserva}} — não há sistema de reserva online identificado

  horario: {
    almoco: { dias: "quarta a domingo", abertura: "11:30", fechamento: null }, // {{FALTA}} horário de fechamento do almoço
    jantar: { dias: "quarta a sábado", abertura: null, fechamento: null }, // {{FALTA}} horário de abertura/fechamento do jantar
    fechado: "segunda e terça-feira",
  },

  modalidades: ["Refeição no local", "Retirada na porta", "Entrega sem contato / delivery"],
  selo: "Empresa que acolhe a comunidade LGBTQ+",

  avaliacoes: {
    notaGoogle: 4.8,
    totalAvaliacoes: 252,
    faixaPreco: { min: 80, max: 200, baseAmostra: 142 },
  },

  equipe: [
    { nome: "Lucas", funcao: "garçom" },
    { nome: "Fernando", funcao: "garçom" },
  ],

  cnpj: null, // {{FALTA}} não encontrado nas fontes capturadas
  historia: null, // {{FALTA: historia_do_restaurante}}
};

/**
 * Depoimentos usados na seção "O que dizem de nós" do index.html.
 * Fonte: MEMORIA.md → "Avaliações completas capturadas" (Google Maps, 11/08/2026).
 * Só entram aqui avaliações com texto completo (não truncado) ou frases de destaque
 * literais do próprio Google — nunca uma frase parafraseada ou inventada.
 */
Bajas.depoimentos = [
  {
    autor: "Mauricio Bouskela",
    contexto: "Local Guide · 74 avaliações · 7 meses atrás",
    texto: "Muito agradável local e saborosa comida. Atendimento impecável! Ambiente combinando plantas nas paredes e móveis de madeira ecológicas. Vindo de São Paulo e parando em Mococa e escolhido o Bajas foi um excelente opção! Voltarei 🤩",
  },
  {
    autor: "Stella Vergueiro",
    contexto: "5 avaliações · 4 meses atrás",
    texto: "Incrível.... Uma delícia de almoço. Local muitíssimo agradável, comida excelente, o atendimento...nota 10.",
  },
  {
    autor: "Destaque do Google",
    contexto: "frase recorrente nas avaliações",
    texto: "Os garçons Lucas e Fernando são excepcionalmente bons e atenciosos.",
  },
];

/**
 * Inventário de imagens usadas no site. `origemConfirmada: false` = foto do Google Maps
 * sem confirmação do dono no Google Business Profile (ver CLAUDE.md) — troque a foto ou
 * marque true assim que confirmar, sem precisar mexer no HTML/CSS.
 */
const fachada = {
  src: "imagens/google-maps/02_destaque-origemincerta.jpg",
  largura: 1600,
  altura: 1067,
  alt: "Fachada do Bajas: tijolo aparente rosado com o logotipo em letras cursivas, portão de madeira e muro coberto por vegetação",
  legenda: "a fachada",
  origemConfirmada: false,
  origem: "Google Maps — origem não confirmada, aguardando validação no Google Business Profile",
};

Bajas.imagens = {
  heroPrincipal: {
    src: "imagens/google-maps/01_do-proprietario.jpg",
    largura: 1600,
    altura: 900,
    alt: "Tábua com fatias de carne assada, pão artesanal e farofa dourada servida em mini panela de ferro, sobre mesa de madeira escura",
    origemConfirmada: true,
    origem: "Google Maps — marcada 'Do proprietário'",
  },
  fachada, // reaparece na galeria de Ambiente logo abaixo — mesma foto, dois lugares, um dado só
  // As 3 fotos da seção Ambiente vêm daqui, nunca hardcoded no HTML — CLAUDE.md proíbe usar as fotos
  // do Instagram marcadas "ambiente" (05/17-19_ambiente-confraternizacao*.jpg) nesta seção porque são
  // retratos de convidados em eventos, não o salão vazio. Estas 3 são Google Maps sem confirmação de
  // origem (mesma badge ?revisar-fotos=1 das outras), mas nenhuma delas retrata clientes.
  ambiente: [
    {
      src: "imagens/google-maps/06_ambiente-origemincerta.jpg",
      largura: 1600,
      altura: 1067,
      alt: "Salão do Bajas com luminárias de vime pendentes, parede de plantas viva e adega retroiluminada ao fundo",
      legenda: "o salão",
      origemConfirmada: false,
      origem: "Google Maps — origem não confirmada, aguardando validação no Google Business Profile",
    },
    {
      src: "imagens/google-maps/14_ambiente-noite-origemincerta.jpg",
      largura: 900,
      altura: 1600,
      alt: "Salão do Bajas à noite, com iluminação baixa e ambiente aconchegante — quadro extraído de vídeo da ficha do Google",
      legenda: "à noite",
      origemConfirmada: false,
      origem: "Google Maps — origem não confirmada, quadro extraído de vídeo da ficha",
    },
    fachada,
  ],
  bar: [
    {
      src: "imagens/google-maps/09_cosmopolitan-origemincerta.jpg",
      largura: 1600, altura: 900,
      alt: "Bartender servindo um drinque rosa sobre bancada de granito preto",
      origemConfirmada: false,
      origem: "Google Maps — origem não confirmada",
    },
    {
      src: "imagens/google-maps/12_negroni-origemincerta.jpg",
      largura: 1600, altura: 900,
      alt: "Negroni sendo servido em copo baixo com gelo, garrafa de Campari e laranjas ao lado",
      origemConfirmada: false,
      origem: "Google Maps — origem não confirmada",
    },
    {
      src: "imagens/google-maps/13_gim-origemincerta.jpg",
      largura: 1600, altura: 900,
      alt: "Dry martini servido no bar escuro, com garrafas de gin ao fundo",
      origemConfirmada: false,
      origem: "Google Maps — origem não confirmada",
    },
  ],
};
