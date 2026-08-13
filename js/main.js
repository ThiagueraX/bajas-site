/**
 * Orquestra o index.html: header ao rolar, grades de Destaques/Bar/Ambiente/Depoimentos e a
 * foto de fachada em Onde-Fica (todas renderizadas a partir de js/dados/*, porque são conteúdo
 * repetido — a Hero fica fixa no HTML de propósito, pra não atrasar o LCP com uma imagem
 * injetada por JS), dados de contato/rodapé e motion.
 */
window.Bajas = window.Bajas || {};

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
Bajas.formatarPreco = formatarPreco; // compartilhado com js/cardapio.js — não duplicar essa função lá

const ENTIDADES_HTML = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function escaparHtml(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ENTIDADES_HTML[c]);
}
Bajas.escaparHtml = escaparHtml; // compartilhado com js/cardapio.js — todo texto de dados (avaliação,
// nome de prato, alt) passa por aqui antes de virar innerHTML, nunca interpolado cru

function aplicarEnfase(textoEscapado) {
  // *palavra* -> <em>palavra</em> — convenção de marca do cardápio impresso (ver CLAUDE.md, tom de voz).
  // Roda depois do escape (não antes), então um "<" real no texto já virou "&lt;" e não interfere.
  return textoEscapado.replace(/\*([^*]+)\*/g, "<em>$1</em>");
}
Bajas.aplicarEnfase = aplicarEnfase;

function formatarTexto(texto) {
  return aplicarEnfase(escaparHtml(texto));
}
Bajas.formatarTexto = formatarTexto;

function atributoOrigem(item) {
  return item.origemConfirmada ? "" : 'data-origem-confirmada="false"';
}
Bajas.atributoOrigem = atributoOrigem;

function envolverSeExistir(valor, tag, classe) {
  return valor ? `<${tag} class="${classe}">${formatarTexto(valor)}</${tag}>` : "";
}
Bajas.envolverSeExistir = envolverSeExistir;

function buscarItemCardapio(categoriaId, nome) {
  const categoria = Bajas.cardapio.find((c) => c.id === categoriaId);
  return categoria?.itens.find((item) => item.nome === nome);
}

function renderizarDestaques() {
  const grade = document.querySelector("[data-grade-destaques]");
  if (!grade) return;

  const html = Bajas.destaques
    .map((destaque) => {
      const item = buscarItemCardapio(destaque.categoriaId, destaque.nome);
      if (!item) return "";
      const gramatura = envolverSeExistir(item.gramatura, "span", "card-prato__gramatura");
      const desc = envolverSeExistir(item.descricao, "p", "card-prato__desc");
      return `
        <article class="card-prato" data-revelar>
          <div class="card-prato__figura" ${atributoOrigem(destaque)}>
            <img src="${destaque.imagem}" width="${destaque.largura}" height="${destaque.altura}"
                 alt="${escaparHtml(destaque.alt)}" loading="lazy" decoding="async">
          </div>
          <div class="card-prato__linha">
            <span class="card-prato__nome">${formatarTexto(item.nome)}${gramatura}</span>
            <span class="card-prato__preco">${formatarPreco(item.preco)}</span>
          </div>
          ${desc}
        </article>`;
    })
    .join("");

  grade.innerHTML = html;
}

function renderizarBar() {
  const grade = document.querySelector("[data-grade-bar]");
  if (!grade || !Bajas.imagens?.bar) return;

  grade.innerHTML = Bajas.imagens.bar
    .map(
      (foto) => `
      <figure class="card-bar" data-revelar ${atributoOrigem(foto)}>
        <img src="${foto.src}" width="${foto.largura}" height="${foto.altura}" alt="${escaparHtml(foto.alt)}"
             loading="lazy" decoding="async">
      </figure>`
    )
    .join("");
}

function renderizarAmbiente() {
  const grade = document.querySelector("[data-grade-ambiente]");
  if (!grade || !Bajas.imagens?.ambiente) return;

  grade.innerHTML = Bajas.imagens.ambiente
    .map(
      (foto) => `
      <figure class="card-foto-legenda" data-revelar ${atributoOrigem(foto)}>
        <img src="${foto.src}" width="${foto.largura}" height="${foto.altura}" alt="${escaparHtml(foto.alt)}"
             loading="lazy" decoding="async">
        <figcaption>${escaparHtml(foto.legenda)}</figcaption>
      </figure>`
    )
    .join("");
}

function renderizarFachadaOndeFica() {
  const alvo = document.querySelector("[data-figura-fachada]");
  const foto = Bajas.imagens?.fachada;
  if (!alvo || !foto) return;

  alvo.innerHTML = `<img src="${foto.src}" width="${foto.largura}" height="${foto.altura}"
    alt="${escaparHtml(foto.alt)}" loading="lazy" decoding="async">`;
  if (!foto.origemConfirmada) alvo.dataset.origemConfirmada = "false";
}

function renderizarDepoimentos() {
  const grade = document.querySelector("[data-grade-depoimentos]");
  if (!grade || !Bajas.depoimentos) return;

  grade.innerHTML = Bajas.depoimentos
    .map(
      (d) => `
      <blockquote class="card-depoimento" data-revelar>
        <p class="card-depoimento__texto">"${escaparHtml(d.texto)}"</p>
        <footer class="card-depoimento__autor"><strong>${escaparHtml(d.autor)}</strong>${escaparHtml(d.contexto)}</footer>
      </blockquote>`
    )
    .join("");
}

function popularContato() {
  const r = Bajas.restaurante;

  document.querySelectorAll("[data-whatsapp-href]").forEach((el) => {
    el.href = r.contato.whatsappUrl;
  });
  document.querySelectorAll("[data-telefone-texto]").forEach((el) => {
    el.textContent = r.contato.telefone;
  });
  document.querySelectorAll("[data-telefone-href]").forEach((el) => {
    el.href = `tel:${r.contato.telefoneE164}`;
  });
  document.querySelectorAll("[data-instagram-href]").forEach((el) => {
    el.href = r.contato.instagramUrl;
    if (!el.textContent.trim()) el.textContent = r.contato.instagramHandle;
  });
  document.querySelectorAll("[data-endereco-texto]").forEach((el) => {
    el.textContent = r.endereco.completo;
  });
  document.querySelectorAll("[data-maps-href]").forEach((el) => {
    el.href = r.endereco.googleMapsUrl;
  });

  // Frases montadas só com o que é confirmado — nunca cravar um horário de fechamento
  // que a gente não tem. O que falta vira uma nota separada, não um remendo no meio da frase.
  const almoco = r.horario.almoco;
  const jantar = r.horario.jantar;

  const almocoTexto = almoco.abertura
    ? `${almoco.dias} · a partir das ${almoco.abertura}`
    : almoco.dias;
  const jantarTexto = jantar.abertura
    ? `${jantar.dias} · a partir das ${jantar.abertura}`
    : jantar.dias;

  document.querySelectorAll("[data-horario-almoco]").forEach((el) => {
    el.textContent = almocoTexto;
  });
  document.querySelectorAll("[data-horario-jantar]").forEach((el) => {
    el.textContent = jantarTexto;
  });
  document.querySelectorAll("[data-horario-fechado]").forEach((el) => {
    el.textContent = `fechado ${r.horario.fechado}`;
  });

  const faltaFechamento = !almoco.fechamento || !jantar.abertura || !jantar.fechamento;
  document.querySelectorAll("[data-horario-nota]").forEach((el) => {
    el.innerHTML = faltaFechamento
      ? '<span class="marcador-falta">horário de fechamento a confirmar com a casa</span>'
      : "";
  });
  document.querySelectorAll("[data-cnpj]").forEach((el) => {
    el.innerHTML = r.cnpj ?? '<span class="marcador-falta">CNPJ a confirmar</span>';
  });
}

function iniciarHeaderAoRolar() {
  const header = document.querySelector(".header");
  if (!header) return;
  // cardapio.html começa com header--solido já no HTML (não tem hero/foto atrás pra justificar
  // fundo transparente) — sempreSolido preserva isso; sem ele, essa função removia a classe no
  // primeiro frame (scrollY 0 > 32 é falso) e o header nascia transparente por cima do conteúdo.
  const sempreSolido = header.classList.contains("header--solido");
  const alternar = () => header.classList.toggle("header--solido", sempreSolido || window.scrollY > 32);
  alternar();
  window.addEventListener("scroll", alternar, { passive: true });
}

function iniciarEnderecoCopiavel() {
  const botao = document.querySelector("[data-copiar-endereco]");
  if (!botao) return;
  // Nunca sobrescrever textContent/innerHTML aqui — o botão só tem um <svg>, e um clique já
  // apagou esse ícone pra sempre uma vez (virava texto solto num box de 32px). Feedback visual
  // vem do tooltip via [data-estado]::after (componentes.css); aria-label muda pra leitor de tela.
  let timeoutId;
  const definirEstado = (estado, label) => {
    clearTimeout(timeoutId);
    if (estado) botao.dataset.estado = estado;
    else delete botao.dataset.estado;
    botao.setAttribute("aria-label", label);
  };
  botao.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(Bajas.restaurante.endereco.completo);
      definirEstado("copiado", "Endereço copiado");
    } catch {
      definirEstado("erro", "Não foi possível copiar o endereço");
    }
    timeoutId = setTimeout(() => definirEstado(null, "Copiar endereço"), 2500);
  });
}

/** Mapa embutido direto na página — loading="lazy" no próprio iframe já poupa a requisição
 *  até o usuário rolar até perto dele, sem precisar escondê-lo atrás de um clique. */
function iniciarMapaEmbutido() {
  const alvo = document.querySelector("[data-mapa-embutido]");
  if (!alvo) return;

  const endereco = encodeURIComponent(Bajas.restaurante.endereco.completo);
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.google.com/maps?q=${endereco}&output=embed`;
  iframe.title = "Mapa com a localização do Bajas Restaurante & Bar";
  iframe.loading = "lazy";
  iframe.referrerPolicy = "no-referrer-when-downgrade";
  alvo.appendChild(iframe);
}

/** Vídeo em loop sobre a foto estática do hero. Sem seção própria em cardapio.html, então o
 *  seletor simplesmente não existe lá e a função não faz nada. preload="none" no HTML garante
 *  que o navegador só baixa o vídeo se play() for chamado — quem prefere menos movimento nunca
 *  gasta esse dado, só vê a foto estática. */
function iniciarHeroVideo() {
  const video = document.querySelector("#videoHeroFrames");
  if (!video || Bajas.motion.reduzido()) return;
  video.playbackRate = 1.7; // giro mais rápido que o vídeo original, sem reprocessar arquivo
  video.play().catch(() => { }); // autoplay pode ser bloqueado pelo navegador; falha silenciosa, foto estática cobre
}

/** Modo de revisão: acrescente ?revisar-fotos=1 na URL pra ver, visualmente, quais fotos ainda
 *  dependem de confirmação de origem no Google Business Profile. Não aparece pra quem visita normal. */
function iniciarModoRevisaoFotos() {
  if (new URLSearchParams(location.search).get("revisar-fotos") !== "1") return;
  document.querySelectorAll('[data-origem-confirmada="false"]').forEach((figura) => {
    const aviso = document.createElement("span");
    aviso.className = "aviso-origem";
    aviso.textContent = "origem não confirmada";
    figura.style.position = "relative";
    figura.appendChild(aviso);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarDestaques();
  renderizarBar();
  renderizarAmbiente();
  renderizarFachadaOndeFica();
  renderizarDepoimentos();
  popularContato();
  iniciarHeaderAoRolar();
  iniciarEnderecoCopiavel();
  iniciarMapaEmbutido();
  iniciarHeroVideo();
  iniciarModoRevisaoFotos();

  Bajas.motion.orquestrarHero({
    kicker: document.querySelector("[data-hero-kicker]"),
    titulo: document.querySelector("[data-hero-titulo]"),
    acoes: document.querySelector("[data-hero-acoes]"),
  });
  Bajas.motion.observarRevelacoes();
});
