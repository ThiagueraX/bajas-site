/**
 * Motion do Bajas — Web Animations API + IntersectionObserver, sem dependência externa.
 * (A alternativa do brief, Motion One via CDN, foi descartada de propósito: abrir o
 * index.html com duplo clique não pode depender de rede/CDN respondendo a tempo.)
 * Só anima transform/opacity. Duração, delay e curva ficam centralizados aqui —
 * nenhum outro arquivo deve escrever um número de animação solto.
 */
window.Bajas = window.Bajas || {};

Bajas.motion = (() => {
  const EASING_SUAVE = "cubic-bezier(0.22, 1, 0.36, 1)";
  const DURACAO_RAPIDA = 200;
  const DURACAO_MEDIA = 300;
  const DURACAO_ENTRADA = 700;
  const DESLOCAMENTO_SCROLL = 20; // px — dentro da faixa 16–24px pedida

  const reduzido = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Fade + leve deslocamento vertical. Usado tanto no scroll-reveal quanto na entrada do hero. */
  function revelar(el, { atraso = 0, duracao = DURACAO_ENTRADA, distancia = DESLOCAMENTO_SCROLL } = {}) {
    if (reduzido()) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }
    el.animate(
      [
        { opacity: 0, transform: `translateY(${distancia}px)` },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: duracao, delay: atraso, easing: EASING_SUAVE, fill: "both" }
    );
  }

  /**
   * Observa `[data-revelar]` na página e dispara `revelar()` uma única vez por elemento,
   * com stagger de 40ms entre irmãos que entram juntos no viewport.
   */
  function observarRevelacoes(seletor = "[data-revelar]") {
    const elementos = document.querySelectorAll(seletor);
    if (!elementos.length) return;

    // Reivindica cada elemento removendo o atributo que o selecionou: cardapio.html carrega
    // main.js e cardapio.js, cada um chamando observarRevelacoes() na sua própria carga — sem
    // isso, se a ordem/timing dos <script> mudar e os dois acharem os mesmos elementos, cada um
    // criaria seu próprio IntersectionObserver watching o mesmo nó, revelando tudo em dobro.
    elementos.forEach((el) => el.removeAttribute("data-revelar"));

    if (reduzido()) {
      elementos.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    let indiceGrupo = 0;
    const observer = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const atraso = (indiceGrupo % 4) * 40;
          indiceGrupo += 1;
          revelar(entrada.target, { atraso });
          obs.unobserve(entrada.target);
        });
      },
      { rootMargin: "-100px", threshold: 0.1 }
    );

    elementos.forEach((el) => {
      el.style.opacity = reduzido() ? "1" : "0";
      observer.observe(el);
    });
  }

  /** Sequência orquestrada do hero: kicker → título → CTA, único lugar do site com esse destaque. */
  function orquestrarHero({ kicker, titulo, acoes }) {
    if (reduzido()) {
      [kicker, titulo, acoes].forEach((el) => el && (el.style.opacity = "1"));
      return;
    }
    const passo = 140;
    if (kicker) revelar(kicker, { atraso: 0, duracao: 600, distancia: 12 });
    if (titulo) revelar(titulo, { atraso: passo, duracao: 800, distancia: 24 });
    if (acoes) revelar(acoes, { atraso: passo * 2, duracao: 600, distancia: 16 });
  }

  return {
    EASING_SUAVE,
    DURACAO_RAPIDA,
    DURACAO_MEDIA,
    DURACAO_ENTRADA,
    reduzido,
    revelar,
    observarRevelacoes,
    orquestrarHero,
  };
})();
