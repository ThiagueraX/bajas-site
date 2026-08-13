/** Menu mobile: abre/fecha, aria-expanded, fecha no Esc e ao clicar num link, inert quando
 *  fechado (nunca alcançável por Tab fora de tela) e trava o foco dentro dele quando aberto. */
window.Bajas = window.Bajas || {};

(function iniciarMenuMobile() {
  const botaoAbrir = document.querySelector(".header__toggle");
  const botaoFechar = document.querySelector(".menu-mobile__fechar");
  const menu = document.querySelector(".menu-mobile");
  if (!botaoAbrir || !menu) return;

  menu.inert = true; // estado inicial: fechado

  function itensFocaveis() {
    return Array.from(menu.querySelectorAll("a, button"));
  }

  function abrir() {
    menu.dataset.aberto = "true";
    menu.inert = false;
    botaoAbrir.setAttribute("aria-expanded", "true");
    botaoAbrir.setAttribute("aria-label", "Fechar menu");
    document.body.style.overflow = "hidden";
    menu.querySelector("a")?.focus();
  }

  function fechar() {
    menu.dataset.aberto = "false";
    menu.inert = true;
    botaoAbrir.setAttribute("aria-expanded", "false");
    botaoAbrir.setAttribute("aria-label", "Abrir menu");
    document.body.style.overflow = "";
    botaoAbrir.focus();
  }

  botaoAbrir.addEventListener("click", abrir);
  botaoFechar?.addEventListener("click", fechar);

  menu.addEventListener("click", (evento) => {
    if (evento.target.tagName === "A") fechar();
  });

  document.addEventListener("keydown", (evento) => {
    if (menu.dataset.aberto !== "true") return;

    if (evento.key === "Escape") {
      fechar();
      return;
    }

    // Trava o foco dentro do menu: sem isso, Tab a partir do último link saía pro <main>
    // encoberto (só visualmente) pelo overlay opaco — foco ficava em algo invisível.
    if (evento.key === "Tab") {
      const focaveis = itensFocaveis();
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    }
  });
})();
