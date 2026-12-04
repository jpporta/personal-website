/* joaoporta.com — o mínimo de JavaScript: luz, menu, foto ampliada */
(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "jp-luz";
  var toggle = document.getElementById("theme-toggle");

  function stored() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    var dia = theme !== "noite";
    var ceu = document.querySelector(".hero__sky");
    if (ceu) {
      ceu.setAttribute("aria-label", dia
        ? "Cumulus grandes atrás de um ipê florido, com fios elétricos atravessando o topo do quadro"
        : "Nuvens altas iluminadas pelo sol baixo, com fios e um poste em silhueta");
    }
    if (toggle) toggle.setAttribute("aria-pressed", String(!dia));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dia ? "#e9eae4" : "#0f1620");
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* janela privada */ }
    }
  }

  /* o <head> já escolheu o tema antes do CSS; aqui só sincronizamos o botão */
  var inicio = root.getAttribute("data-theme") === "noite" ? "noite" : "dia";
  applyTheme(inicio, false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "noite" ? "dia" : "noite", true);
    });
  }

  /* borda do cabeçalho ao rolar */
  var top = document.querySelector(".top");
  var preso = false;
  function aoRolar() {
    var agora = window.scrollY > 16;
    if (agora !== preso) {
      top.classList.toggle("is-stuck", agora);
      preso = agora;
    }
  }
  if (top) {
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
  }

  /* menu em telas estreitas */
  var burger = document.getElementById("nav-toggle");
  var menu = document.getElementById("mobile-nav");

  if (burger && menu) {
    var fecharMenu = function () {
      if (menu.hidden) return;
      menu.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    };

    burger.addEventListener("click", function () {
      var abrir = menu.hidden;
      menu.hidden = !abrir;
      burger.setAttribute("aria-expanded", String(abrir));
    });
    menu.addEventListener("click", function (evento) {
      if (evento.target.tagName === "A") fecharMenu();
    });
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") fecharMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 640) fecharMenu();
    });
  }

  /* foto ampliada */
  var caixa = document.getElementById("lightbox");
  var foto = document.getElementById("lb-img");
  var legenda = document.getElementById("lb-cap");
  var fechar = document.getElementById("lb-close");
  var grade = document.getElementById("gallery");

  if (caixa && foto && grade && typeof caixa.showModal === "function") {
    grade.addEventListener("click", function (evento) {
      var botao = evento.target.closest(".print__btn");
      if (!botao) return;
      var imagem = botao.querySelector("img");
      foto.src = botao.getAttribute("data-src");
      foto.alt = imagem ? imagem.alt : "";
      legenda.textContent = botao.getAttribute("data-cap") || "";
      caixa.showModal();
    });

    fechar.addEventListener("click", function () { caixa.close(); });
    caixa.addEventListener("click", function (evento) {
      if (evento.target === caixa) caixa.close();
    });
  }

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
