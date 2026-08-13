/**
 * cardapio.html: renderiza o cardápio completo a partir de js/dados/cardapio.js e filtra
 * por categoria sem recarregar a página, refletindo a categoria ativa em ?categoria= via
 * history.replaceState (deep-link: dá pra mandar o link já filtrado pra alguém).
 */
window.Bajas = window.Bajas || {};

function montarItemHtml(item) {
  const gramatura = Bajas.envolverSeExistir(item.gramatura, "span", "item-cardapio__gramatura");
  const origemPais = item.pais ? ` <span class="item-cardapio__gramatura">${Bajas.formatarTexto(item.pais)}</span>` : "";
  const desc = Bajas.envolverSeExistir(item.descricao, "p", "item-cardapio__desc");
  return `
    <li class="item-cardapio">
      <span class="item-cardapio__nome">${Bajas.formatarTexto(item.nome)}${gramatura}${origemPais}</span>
      <span class="item-cardapio__preco">${Bajas.formatarPreco(item.preco)}</span>
      ${desc}
    </li>`;
}

function montarCategoriaHtml(categoria) {
  const subtitulo = Bajas.envolverSeExistir(categoria.subtitulo, "p", "pagina-cardapio__subtitulo");
  return `
    <section class="pagina-cardapio" data-categoria-id="${categoria.id}" data-revelar
             aria-labelledby="titulo-${categoria.id}">
      <header class="pagina-cardapio__cabecalho">
        <h2 class="pagina-cardapio__titulo" id="titulo-${categoria.id}">${Bajas.formatarTexto(categoria.nome)}</h2>
        ${subtitulo}
      </header>
      <ul class="pagina-cardapio__lista">
        ${categoria.itens.map(montarItemHtml).join("")}
      </ul>
    </section>`;
}

function renderizarCardapio() {
  const alvo = document.querySelector("[data-cardapio-conteudo]");
  if (!alvo) return;
  alvo.innerHTML = Bajas.cardapio.map(montarCategoriaHtml).join("");
}

function montarFiltros() {
  const alvo = document.querySelector("[data-filtros-categoria]");
  if (!alvo) return;

  const botaoTudo = `<button type="button" class="filtro-categoria" data-categoria="todas" aria-pressed="true">tudo</button>`;
  const botoes = Bajas.cardapio
    .map((c) => `<button type="button" class="filtro-categoria" data-categoria="${c.id}" aria-pressed="false">${Bajas.escaparHtml(c.nome)}</button>`)
    .join("");

  alvo.innerHTML = botaoTudo + botoes;
}

function aplicarFiltro(categoriaId) {
  const secoes = document.querySelectorAll("[data-categoria-id]");
  let algumaVisivel = false;

  secoes.forEach((secao) => {
    const visivel = categoriaId === "todas" || secao.dataset.categoriaId === categoriaId;
    secao.hidden = !visivel;
    if (visivel) algumaVisivel = true;
  });

  document.querySelectorAll(".filtro-categoria").forEach((botao) => {
    botao.setAttribute("aria-pressed", String(botao.dataset.categoria === categoriaId));
  });

  const vazio = document.querySelector("[data-cardapio-vazio]");
  if (vazio) vazio.hidden = algumaVisivel;

  const url = new URL(location.href);
  if (categoriaId === "todas") {
    url.searchParams.delete("categoria");
  } else {
    url.searchParams.set("categoria", categoriaId);
  }
  history.replaceState(null, "", url);
}

function iniciarFiltros() {
  const alvo = document.querySelector("[data-filtros-categoria]");
  if (!alvo) return;

  alvo.addEventListener("click", (evento) => {
    const botao = evento.target.closest(".filtro-categoria");
    if (!botao) return;
    aplicarFiltro(botao.dataset.categoria);
  });

  const categoriaInicial = new URLSearchParams(location.search).get("categoria") || "todas";
  const existe = Bajas.cardapio.some((c) => c.id === categoriaInicial);
  aplicarFiltro(existe ? categoriaInicial : "todas");
}

/** JSON-LD do cardápio completo — gerado a partir da mesma fonte de dados, sem duplicar preço em lugar nenhum. */
function injetarJsonLdCardapio() {
  const menu = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Cardápio — Bajas Restaurante & Bar",
    hasMenuSection: Bajas.cardapio.map((categoria) => ({
      "@type": "MenuSection",
      name: categoria.nome,
      hasMenuItem: categoria.itens.map((item) => ({
        "@type": "MenuItem",
        name: item.nome,
        description: item.descricao || undefined,
        offers: {
          "@type": "Offer",
          price: item.preco.toFixed(2),
          priceCurrency: "BRL",
        },
      })),
    })),
  };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(menu);
  document.head.appendChild(script);
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarCardapio();
  montarFiltros();
  iniciarFiltros();
  injetarJsonLdCardapio();
  Bajas.motion.observarRevelacoes();
});
