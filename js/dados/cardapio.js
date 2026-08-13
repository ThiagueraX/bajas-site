/**
 * Cardápio completo do Bajas.
 * Fonte: MEMORIA.md, capturado de bajas.qrpedir.com em 11/08/2026 + seção "EXTRA-extra"
 * transcrita da foto do cardápio impresso (imagens/google-maps/03_cardapio-origemincerta.png).
 * `descricao: null` = o site de origem não fornece descrição pra esse item (bebida, dose, vinho),
 * não é falha de coleta. Nunca preencha esses campos com texto inventado — ver CLAUDE.md.
 * @typedef {{ nome: string, gramatura?: string, preco: number, descricao?: string|null, pais?: string }} ItemCardapio
 * @typedef {{ id: string, nome: string, itens: ItemCardapio[] }} CategoriaCardapio
 */
window.Bajas = window.Bajas || {};

/** @type {CategoriaCardapio[]} */
Bajas.cardapio = [
  {
    id: "almoco-executivo",
    nome: "Almoço Executivo",
    itens: [
      { nome: "Bife a Cavalo do Baja", gramatura: "300g", preco: 40.90, descricao: "bombonzinho de alcatra grelhado na broiler, faz cama pro ovo..." },
      { nome: "Frango com Creme de Milho", preco: 42.00, descricao: "filé de frango grelhado com cremoso creme de milho..." },
      { nome: "Parmegiana no Ferro", gramatura: "315g", preco: 55.90, descricao: null },
      { nome: "Penne al Pesto", gramatura: "275g", preco: 38.80, descricao: "penne ao pesto..." },
      { nome: "Porco à Milanesa com Risoto Siciliano", gramatura: "315g", preco: 46.80, descricao: "lombo suíno empanado na panko..." },
      { nome: "Ragu de Costela", preco: 43.00, descricao: "spaghetti com ragu de costela bovina lentamente..." },
      { nome: "Strogonoff Brasileiro", preco: 40.00, descricao: "gente, estamos em Mococa, no Brasil..." },
      { nome: "Tilápia com Purê de Batatas", gramatura: "290g", preco: 39.60, descricao: "tilápia grelhada sem gosto de rio, acompanha purê..." },
    ],
  },
  {
    id: "entradas",
    nome: "Entradas Que Não Te Deixam Saída",
    itens: [
      { nome: "Arancini de Queijos", gramatura: "320g", preco: 49.00, descricao: "entrada de respeito..." },
      { nome: "Burrata Milenar", gramatura: "425g", preco: 79.00, descricao: "búfala com tomatim confit, azeite..." },
      { nome: "Carpaccio Delicado", preco: 75.00, descricao: "fatias finas de carne bovina crua temperada com azeite..." },
      { nome: "Couvert Artesanal", preco: 14.00, descricao: "focaccia artesanal..." },
      { nome: "Croqueta de Costela", preco: 54.00, descricao: "8 pelotinhas de costela desfiada, cozida por horas..." },
      { nome: "Dadim de Tapioca com Geleia de Goiabada", preco: 36.00, descricao: null },
      { nome: "Mignon Tartare", gramatura: "350g", preco: 74.00, descricao: null },
      { nome: "Picotes de Picanha", gramatura: "400g", preco: 109.00, descricao: "tábua de picanha..." },
      { nome: "Salmão Tartare", preco: 70.00, descricao: null },
      { nome: "Sanduba de Mignon", gramatura: "255g", preco: 44.00, descricao: "mignon na brasa, mix de queijos, rúcula orgânica..." },
      { nome: "Seleção de Camarões", preco: 94.00, descricao: "prato que se come frio mas servimos quente" },
      { nome: "The Bruschetta", preco: 50.00, descricao: "4 fatias de pão com mussarela de búfala..." },
      { nome: "Torresmito", gramatura: "250g", preco: 40.00, descricao: "barriga suína crocante por fora..." },
    ],
  },
  {
    id: "saladas",
    nome: "No Princípio, Deus Fez a Salada",
    itens: [
      { nome: "Salada Caesar com ou sem Frango", gramatura: "215g", preco: 36.00, descricao: "alface, croutons, parmesão, sal, pimenta..." },
      { nome: "Salada Caprese", gramatura: "180g", preco: 35.00, descricao: "queijo de búfala, tomatinhos confit adocicados..." },
      { nome: "Salada de Quinoa com ou sem Manga", gramatura: "220g", preco: 38.00, descricao: "quinoa cozida..." },
    ],
  },
  {
    id: "risotos",
    nome: "Não à Toa Risoto Começa com Riso",
    itens: [
      { nome: "Risoto de Alho Poró com Camarões", gramatura: "275g", preco: 86.00, descricao: null },
      { nome: "Risoto de Cogumelitos", gramatura: "235g", preco: 72.00, descricao: null },
      { nome: "Risoto de Parmesão com Costela", gramatura: "300g", preco: 68.00, descricao: null },
      { nome: "Risoto de Siciliano com Salmão em Crosta", gramatura: "300g", preco: 80.00, descricao: null },
      { nome: "Risoto de Vinho Tinto com Mignon Alto Lindo", gramatura: "300g", preco: 89.00, descricao: null },
      { nome: "Risoto de Parmesão com Salmão", gramatura: "300g", preco: 78.00, descricao: null },
      { nome: "Risoto de Parmesão com Mignon", gramatura: "300g", preco: 80.00, descricao: null },
    ],
  },
  {
    id: "carnes",
    nome: "As Quatro Estações da Carne",
    itens: [
      { nome: "Ancho Clássico", preco: 84.00, descricao: null },
      { nome: "Arroz de Costela Original", gramatura: "300g", preco: 89.00, descricao: "costela suculenta..." },
      { nome: "Costela Prensada com Batata Mil Folhas", gramatura: "300g", preco: 90.00, descricao: "desfiada, quatro queijos..." },
      { nome: "Fralda Red", preco: 89.00, descricao: "corte contra a fibra..." },
      { nome: "Parmegiana no Ferro (pra um)", preco: 87.00, descricao: null },
      { nome: "Parmegianas nos Ferros (pra dois)", preco: 158.00, descricao: null },
    ],
  },
  {
    id: "massas",
    nome: "Massa-geia o Estômago da Gente",
    itens: [
      { nome: "Nhoque Alfredo com Escalope de Mignon", gramatura: "350g", preco: 79.00, descricao: "molho cremoso de parmesão..." },
      { nome: "Sofiatelli de Brie com Damasco", gramatura: "290g", preco: 81.00, descricao: "massa artesanal, queijo brie e damasco..." },
      { nome: "Spaghetti a Carbonara", gramatura: "250g", preco: 64.00, descricao: "creme de gemas, pancetta dourada..." },
    ],
  },
  {
    id: "peixes",
    nome: "Um Olho no Peixe e Outro no Gasto",
    itens: [
      { nome: "Tilápia à Belle Meunière", gramatura: "290g", preco: 76.00, descricao: null },
    ],
  },
  {
    id: "camaroes",
    nome: "Camarão Que Dorme o Bajas Leva",
    itens: [
      { nome: "Camarão Nacional Individual", gramatura: "300g", preco: 91.00, descricao: null },
      { nome: "Camarão Nacional pra Dois", gramatura: "550g", preco: 169.00, descricao: null },
    ],
  },
  {
    id: "kids",
    nome: "Kids-antichoro",
    subtitulo: "*até 12 anos* / não vá vc adulto chorar por isto",
    itens: [
      { nome: "Biotônico Fontoura", gramatura: "190g", preco: 38.00, descricao: "arroz branco, fritas crocantes e tirinhas de filé mignon bem passadas e bem montadas pra você não ter que implorar por mais uma colherinha." },
      { nome: "Spaghetim com Mignon", gramatura: "180g", preco: 37.00, descricao: "acima de tudo, é bom pros pais; pois o filhotinho não vai ficar choramingando com este mignon bem passadinho e macio picado com macarrão." },
    ],
  },
  {
    id: "extra",
    nome: "EXTRA-extra",
    itens: [
      { nome: "Ancho", gramatura: "180g", preco: 29.00, descricao: null },
      { nome: "Mignon", gramatura: "150g", preco: 31.00, descricao: null },
      { nome: "Salmão", gramatura: "170g", preco: 28.00, descricao: null },
      { nome: "Camarão", gramatura: "150g", preco: 34.00, descricao: null },
      { nome: "Costela", gramatura: "150g", preco: 25.00, descricao: null },
      { nome: "Fralda Red", gramatura: "150g", preco: 28.00, descricao: null },
      { nome: "Arroz", gramatura: "170g", preco: 9.00, descricao: null },
      { nome: "Pão", gramatura: "100g", preco: 7.00, descricao: null },
    ],
  },
  {
    id: "feijuca",
    nome: "Feijuca",
    itens: [
      { nome: "Feijuca Individual", preco: 68.00, descricao: "feijão preto, costelinha, pernil, calabresa" },
      { nome: "Feijuca pra Dois", preco: 109.00, descricao: null },
    ],
  },
  {
    id: "sobremesas",
    nome: "Quer Ir Pode Ir, Mas Vá com Sobremesa",
    itens: [
      { nome: "Torta de Chocolate com Caramelo Salgado", gramatura: "95g", preco: 27.00, descricao: null },
      { nome: "Tortinha Desconstruída", gramatura: "100g", preco: 24.00, descricao: "limão siciliano" },
      { nome: "Verrine de Frutas Vermelhas", gramatura: "120g", preco: 25.00, descricao: null },
    ],
  },
  {
    id: "cervejas",
    nome: "Bar-jas",
    itens: [
      { nome: "Amstel Ultra Normal", gramatura: "330ml", preco: 12.00, descricao: null },
      { nome: "Canecão Chopp Antarctica Claro", gramatura: "473ml", preco: 16.90, descricao: null },
      { nome: "Chopp Antarctica Claro", gramatura: "290ml", preco: 12.00, descricao: null },
      { nome: "Chopp Brahma Black", gramatura: "473ml", preco: 18.00, descricao: null },
      { nome: "Corona Long Neck", gramatura: "330ml", preco: 14.00, descricao: null },
      { nome: "Heineken Long Neck Normal", gramatura: "330ml", preco: 14.00, descricao: null },
      { nome: "Heineken Long Neck Zero", gramatura: "330ml", preco: 15.00, descricao: null },
      { nome: "Stella Artois Pure Gold Long Neck", gramatura: "330ml", preco: 14.00, descricao: null },
    ],
  },
  {
    id: "cocktails",
    nome: "Carta de Cocktails",
    itens: [
      { nome: "Caipirinha", gramatura: "400ml", preco: 35.00, descricao: "cachaça — para puristas, conservadores, indecisos" },
      { nome: "Don Guilhermo", gramatura: "250ml", preco: 39.00, descricao: "cachaça mutuca, mel, limão" },
      { nome: "Macunaíma", gramatura: "200ml", preco: 31.00, descricao: "cachaça mutuca, fernet branca, limão, toque doce" },
      { nome: "Três Limões com Rapadura", gramatura: "400ml", preco: 42.00, descricao: "cachaça mutuca, tahiti, siciliano, cravo" },
      { nome: "Aquarela", gramatura: "360ml", preco: 42.00, descricao: "gin beefeater, maracujá, gengibre, espuma" },
      { nome: "Basil Smash", gramatura: "360ml", preco: 38.00, descricao: "gin tanqueray, limão, manjericão" },
      { nome: "Dry Martini", gramatura: "250ml", preco: 39.00, descricao: "gin tanqueray, martini extra dry, azeitonas" },
      { nome: "Fitzgerald", gramatura: "360ml", preco: 44.00, descricao: "gin tanqueray, siciliano, toque doce, limão" },
      { nome: "Negroni Alfa", gramatura: "360ml", preco: 45.00, descricao: "gin tanqueray, vermouth cinzano, campari, angostura" },
      { nome: "Veneza", gramatura: "260ml", preco: 41.00, descricao: "gin bombay, amaretto, morango, cranberry" },
      { nome: "Carajillo", preco: 41.00, descricao: "café, licor 43" },
      { nome: "Manava Tiki", gramatura: "400ml", preco: 39.00, descricao: "mix de rums, abacaxi, hortelã, limão" },
      { nome: "Mojito", gramatura: "400ml", preco: 35.00, descricao: "bacardi, tahiti, hortelã, açúcar" },
      { nome: "Aperol Spritz", gramatura: "460ml", preco: 39.00, descricao: null },
      { nome: "Limoncello Spritz", gramatura: "460ml", preco: 48.00, descricao: "licor de limão, brut, siciliano, água com gás" },
      { nome: "Caipiroska Absolut", gramatura: "400ml", preco: 39.00, descricao: "vodka, morango, limão, abacaxi, uva verde, maracujá, caju" },
      { nome: "Caju Amigo", gramatura: "400ml", preco: 44.00, descricao: "vodka, compota de caju artesanal, grey goose, limão" },
      { nome: "Cosmopolitan", gramatura: "250ml", preco: 38.00, descricao: "vodka absolut, licor de laranja, tahiti, cranberry" },
      { nome: "Moscou Mule", gramatura: "400ml", preco: 37.00, descricao: "vodka smirnoff, limão, gengibre, açúcar, copo Stanley" },
      { nome: "Valentino Rouge", gramatura: "360ml", preco: 42.00, descricao: "vodka absolut, pitaya, morango, gengibre, limão" },
      { nome: "Bourbas", gramatura: "400ml", preco: 39.00, descricao: "whiskey jim beam, maracujá, gengibre" },
      { nome: "Horse's Neck", preco: 35.00, descricao: "whiskey jim beam, siciliano, ginger ale" },
      { nome: "New Old Fashioned", gramatura: "360ml", preco: 45.00, descricao: "whiskey jim beam, tahiti, rapadura, angostura" },
      { nome: "Shelby", gramatura: "250ml", preco: 43.00, descricao: "whiskey jack daniels, fernet branca, toque doce" },
    ],
  },
  {
    id: "sem-alcool",
    nome: "Mocktails y Não Alcoólicos",
    itens: [
      { nome: "Água Prata", gramatura: "300ml", preco: 7.00, descricao: null },
      { nome: "Café Expresso", gramatura: "50ml", preco: 9.00, descricao: null },
      { nome: "Coca-Cola KS", gramatura: "350ml", preco: 9.00, descricao: null },
      { nome: "Guaraná Antarctica", gramatura: "350ml", preco: 8.00, descricao: null },
      { nome: "H2O Citrus", gramatura: "500ml", preco: 10.00, descricao: null },
      { nome: "Limonada Suíça", gramatura: "300ml", preco: 15.00, descricao: null },
      { nome: "Mocktail Caju Santo Sem Álcool", gramatura: "360ml", preco: 25.00, descricao: null },
      { nome: "Mocktail Mojito Sóbrio Sem Álcool", gramatura: "350ml", preco: 19.00, descricao: null },
      { nome: "Mocktail Scarlet Sem Álcool", gramatura: "360ml", preco: 23.00, descricao: "hibisco, laranja, framboesa" },
      { nome: "Mocktail Solar Presh Sem Álcool", gramatura: "420ml", preco: 23.00, descricao: "pêssego, hortelã, morango" },
      { nome: "Mocktail Tropical Zero Sem Álcool", gramatura: "420ml", preco: 24.00, descricao: null },
      { nome: "Sucos Naturais", descricao: "morango, limão, orange, maracujá, abacaxi c/ hortelã", preco: 14.00 },
      { nome: "Tônica", preco: 7.00, descricao: null },
    ],
  },
  {
    id: "doses",
    nome: "Doses — Umas Doses de Coragem Líquida",
    itens: [
      { nome: "Black Label 12 anos", gramatura: "50ml", preco: 26.00, descricao: null },
      { nome: "Cachaça Mutuca com Folhas de Ouro Especial", gramatura: "50ml", preco: 35.00, descricao: null },
      { nome: "Cachaça Mutuca Ouro", preco: 25.00, descricao: null },
      { nome: "Cachaça Mutuca Prata", preco: 18.00, descricao: null },
      { nome: "Campari Nacional", gramatura: "50ml", preco: 19.00, descricao: null },
      { nome: "Chivas Regal 12 anos", gramatura: "50ml", preco: 28.00, descricao: null },
      { nome: "Ciroc", gramatura: "50ml", preco: 30.00, descricao: null },
      { nome: "Gold Label 15 anos", gramatura: "50ml", preco: 32.00, descricao: null },
      { nome: "Grey Goose", preco: 33.00, descricao: null },
      { nome: "Jack Daniels", gramatura: "50ml", preco: 27.00, descricao: null },
      { nome: "Licor 43", gramatura: "50ml", preco: 27.00, descricao: null },
      { nome: "Red Label 8 anos", gramatura: "50ml", preco: 22.00, descricao: null },
      { nome: "Tequila José Cuervo", gramatura: "50ml", preco: 25.00, descricao: null },
      { nome: "The Macallan Raridade 12 anos", gramatura: "50ml", preco: 99.00, descricao: null },
    ],
  },
  {
    id: "vinhos-brancos",
    nome: "Adega — Brancos",
    itens: [
      { nome: "Viñas Argentinas Torrontés/Chardonnay", pais: "ARG", preco: 99.00 },
      { nome: "Estrada Real Chardonnay", pais: "BRA", preco: 185.00 },
      { nome: "Lídio Carraro Faces Sauvignon Blanc", pais: "BRA", preco: 106.00 },
      { nome: "Luiz Argenta Riesling", pais: "BRA", preco: 277.00 },
      { nome: "Borgo dei Trulli Vermentino", pais: "ITA", preco: 128.00 },
    ],
  },
  {
    id: "vinhos-espumantes",
    nome: "Adega — Espumantes",
    itens: [
      { nome: "Carvalho Branco Brut", pais: "BRA", preco: 162.00 },
      { nome: "Casaeva de Noir Brut", pais: "BRA", preco: 243.00 },
      { nome: "Luiz Argenta Brut", pais: "BRA", preco: 198.00 },
      { nome: "Salton Brut", pais: "BRA", preco: 99.00 },
    ],
  },
  {
    id: "vinhos-roses",
    nome: "Adega — Rosés",
    itens: [
      { nome: "Terraoro Charmat Malbec", pais: "BRA", preco: 172.00 },
      { nome: "Pink Rabbit Syrah", pais: "FRA", preco: 108.00 },
      { nome: "Vila de Frades Aragonez e Trincadeira", pais: "POR", preco: 99.00 },
    ],
  },
  {
    id: "vinhos-tintos",
    nome: "Adega — Tintos",
    itens: [
      { nome: "Alma Negra Mysterio", pais: "ARG", preco: 299.00 },
      { nome: "Barrabás Cabernet Franc", pais: "ARG", preco: 289.00 },
      { nome: "DV Catena Cabernet/Malbec", pais: "ARG", preco: 259.00 },
      { nome: "El Enemigo Cabernet Franc", pais: "ARG", preco: 319.00 },
      { nome: "Pilatos Malbec", pais: "ARG", preco: 244.00 },
      { nome: "Pirata Mil Demônios Cabernet Sauvignon", pais: "ARG", preco: 279.00 },
      { nome: "Primus Cabernet Sauvignon", pais: "ARG", preco: 230.00 },
      { nome: "Domans Cabernet Franc", pais: "BRA", preco: 192.00 },
      { nome: "Estrada Real Gran Reserva Syrah", pais: "BRA", preco: 299.00 },
      { nome: "Fabian Cabernet Franc/Malbec", pais: "BRA", preco: 250.00 },
      { nome: "Luiz Argenta Syrah", pais: "BRA", preco: 288.00 },
      { nome: "Viapiana Viognier", pais: "BRA", preco: 286.00 },
      { nome: "Go Up Cabernet Sauvignon", pais: "CHI", preco: 98.00 },
      { nome: "Masseria Borgo dei Trulli Primitivo", pais: "ITA", preco: 209.00 },
      { nome: "3 Autores Douro", pais: "POR", preco: 99.00 },
      { nome: "Herdade do Gamyto Syrah", pais: "POR", preco: 175.00 },
      { nome: "Pedra Cancela Dão", pais: "POR", preco: 139.00 },
    ],
  },
];

/**
 * Pratos usados na seção "Destaques" do index.html — categoria + nome precisam existir em Bajas.cardapio.
 * `origemConfirmada: false` = foto do Google Maps ainda sem validação do dono (ver Bajas.imagens).
 */
Bajas.destaques = [
  { categoriaId: "camaroes", nome: "Camarão Nacional Individual", imagem: "imagens/instagram/10_camarao-copa-1.webp", largura: 1440, altura: 1800, alt: "Camarões empanados servidos sobre risoto", origemConfirmada: true },
  { categoriaId: "risotos", nome: "Risoto de Alho Poró com Camarões", imagem: "imagens/instagram/08_risoto-1.jpg", largura: 1080, altura: 1350, alt: "Risoto cremoso com camarões grelhados", origemConfirmada: true },
  { categoriaId: "entradas", nome: "Burrata Milenar", imagem: "imagens/instagram/07_burrata-caprese.webp", largura: 1440, altura: 1800, alt: "Burrata fresca com tomates confit e manjericão", origemConfirmada: true },
  { categoriaId: "entradas", nome: "Carpaccio Delicado", imagem: "imagens/instagram/16_carpaccio.jpg", largura: 1080, altura: 1350, alt: "Carpaccio de carne bovina com rúcula, alcaparras e parmesão", origemConfirmada: true },
  { categoriaId: "carnes", nome: "Fralda Red", imagem: "imagens/google-maps/01_do-proprietario.jpg", largura: 1600, altura: 900, alt: "Fralda fatiada ao ponto sobre tábua de servir", origemConfirmada: true },
  { categoriaId: "entradas", nome: "Arancini de Queijos", imagem: "imagens/google-maps/11_arancino-origemincerta.jpg", largura: 1600, altura: 1280, alt: "Arancini empanados servidos com molho", origemConfirmada: false },
];
