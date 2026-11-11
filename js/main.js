/* =========================================================
   Horta na Rede — comportamento de interface
   Progressivo: o conteúdo e a navegação funcionam sem JS.
   ========================================================= */
(function () {
  "use strict";

  var CABECALHO_SEL = ".cabecalho";
  var BOTAO_SEL = ".menu-botao";
  var MENU_SEL = ".menu";

  var cabecalho = document.querySelector(CABECALHO_SEL);
  var botao = document.querySelector(BOTAO_SEL);
  var menu = document.querySelector(MENU_SEL);

  /* ---------- Menu móvel ---------- */
  if (botao && menu) {
    function menuAberto() {
      return botao.getAttribute("aria-expanded") === "true";
    }

    function definirMenu(aberto, focarNoBotao) {
      botao.setAttribute("aria-expanded", String(aberto));
      menu.classList.toggle("aberto", aberto);
      if (aberto) {
        var primeiroLink = menu.querySelector("a");
        if (primeiroLink && focarNoBotao !== false) {
          primeiroLink.focus();
        }
      } else if (focarNoBotao === true) {
        botao.focus();
      }
    }

    botao.addEventListener("click", function () {
      definirMenu(!menuAberto(), false);
    });

    /* Fecha ao escolher um destino */
    menu.addEventListener("click", function (evento) {
      if (evento.target.closest("a") && menuAberto()) {
        definirMenu(false, false);
      }
    });

    /* Fecha com Esc e devolve o foco para o botão */
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && menuAberto()) {
        definirMenu(false, true);
      }
    });

    /* Fecha ao clicar fora */
    document.addEventListener("click", function (evento) {
      if (
        menuAberto() &&
        !menu.contains(evento.target) &&
        !botao.contains(evento.target)
      ) {
        definirMenu(false, false);
      }
    });

    /* Ao voltar para o desktop, reseta o estado */
    var mediaDesktop = window.matchMedia("(min-width: 56rem)");
    mediaDesktop.addEventListener("change", function (evento) {
      if (evento.matches) {
        definirMenu(false, false);
      }
    });
  }

  /* ---------- Sombra do cabeçalho ao rolar ---------- */
  if (cabecalho) {
    var aoRolar = function () {
      cabecalho.classList.toggle("rolado", window.scrollY > 8);
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
  }

  /* ---------- Ano no rodapé ---------- */
  var ano = String(new Date().getFullYear());
  document.querySelectorAll("[data-ano]").forEach(function (elemento) {
    elemento.textContent = ano;
  });

  /* ---------- Filtros do guia de plantas (opcional, progressivo) ----------
     Sem JavaScript todos os cards ficam visíveis e os botões não aparecem. */
  var filtros = document.querySelector("[data-filtros]");
  if (filtros) {
    var botoes = Array.prototype.slice.call(
      filtros.querySelectorAll("[data-filtro]")
    );
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("[data-categoria]")
    );

    botoes.forEach(function (botao) {
      botao.addEventListener("click", function () {
        var valor = botao.getAttribute("data-filtro");

        botoes.forEach(function (outro) {
          outro.setAttribute("aria-pressed", String(outro === botao));
        });

        cards.forEach(function (card) {
          var categoria = card.getAttribute("data-categoria");
          card.hidden = !(valor === "todos" || categoria === valor);
        });
      });
    });
  }
})();
