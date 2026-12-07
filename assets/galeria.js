/* Galeria das páginas de obra: clicou, ampliou; clicou (ou Esc), fechou. */
(function () {
  var links = document.querySelectorAll("a[data-ampliar]");
  if (!links.length) return;

  var caixa = null;
  var anterior = null;

  function fechar() {
    if (!caixa) return;
    var c = caixa;
    caixa = null;
    c.classList.remove("ampliada--aberta");
    document.body.style.overflow = "";
    setTimeout(function () { c.remove(); }, 200);
    if (anterior) anterior.focus();
  }

  function abrir(link) {
    anterior = link;
    caixa = document.createElement("div");
    caixa.className = "ampliada";
    caixa.setAttribute("role", "dialog");
    caixa.setAttribute("aria-modal", "true");

    var img = document.createElement("img");
    img.src = link.getAttribute("href");
    var mini = link.querySelector("img");
    img.alt = mini ? mini.alt : "";

    var botao = document.createElement("button");
    botao.className = "ampliada__fechar";
    botao.type = "button";
    botao.setAttribute("aria-label", document.documentElement.lang.indexOf("pt") === 0 ? "Fechar" :
      (document.documentElement.lang === "es" ? "Cerrar" : "Close"));
    botao.innerHTML = "&times;";

    caixa.appendChild(img);
    caixa.appendChild(botao);
    caixa.addEventListener("click", fechar);
    document.body.appendChild(caixa);
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { caixa.classList.add("ampliada--aberta"); });
    botao.focus();
  }

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function (e) {
      e.preventDefault();
      abrir(this);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fechar();
  });
})();
