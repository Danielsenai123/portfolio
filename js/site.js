// Interface compartilhada: ano no rodapé, menu mobile e frases rotativas.
(function () {
    var ano = document.getElementById("ano-atual");
    if (ano) ano.textContent = new Date().getFullYear();

    var nav = document.querySelector(".nav");
    var btn = document.querySelector(".menu-btn");
    if (nav && btn) {
        btn.addEventListener("click", function () {
            var aberto = nav.classList.toggle("open");
            btn.setAttribute("aria-expanded", aberto);
        });
    }

    var el = document.getElementById("frase-rotativa");
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var frases = [
            "Transformando ideias em resultados.",
            "Aprendendo hoje, evoluindo sempre.",
            "Unindo criatividade, lógica e inovação.",
            "Desenvolvendo habilidades, criando oportunidades."
        ];
        var i = 0;
        setInterval(function () {
            el.style.opacity = 0;
            setTimeout(function () {
                i = (i + 1) % frases.length;
                el.textContent = frases[i];
                el.style.opacity = 1;
            }, 450);
        }, 4000);
    }

    // Visualizador: abre a imagem na própria página, com X para voltar.
    var links = [].slice.call(document.querySelectorAll(".galeria-container a, .favorita-container a"));
    if (!links.length) return;
    var lb = document.createElement("div");
    lb.className = "lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Imagem ampliada");
    lb.innerHTML = '<button type="button" class="lb-x" aria-label="Fechar imagem">&times;</button>' +
        '<button type="button" class="lb-prev" aria-label="Imagem anterior">&#8249;</button>' +
        '<img alt=""><button type="button" class="lb-next" aria-label="Próxima imagem">&#8250;</button>' +
        '<p class="lb-cap"></p>';
    document.body.appendChild(lb);
    var img = lb.querySelector("img"), cap = lb.querySelector(".lb-cap");
    var prev = lb.querySelector(".lb-prev"), next = lb.querySelector(".lb-next");
    var atual = 0, origem = null;

    function mostrar(i) {
        atual = (i + links.length) % links.length;
        var a = links[atual], mini = a.querySelector("img");
        img.alt = mini ? mini.alt : "";
        img.src = mini ? mini.currentSrc || mini.src : a.href;
        var grande = new Image();
        grande.onload = function () { if (links[atual] === a) img.src = a.href; };
        grande.src = a.href;
        var fig = a.closest("figure");
        var legenda = fig && fig.querySelector("p");
        cap.textContent = legenda ? legenda.textContent : "";
    }
    function abrir(i) {
        origem = document.activeElement;
        mostrar(i);
        lb.classList.add("aberto");
        document.body.classList.add("lb-aberto");
        prev.style.display = next.style.display = links.length > 1 ? "" : "none";
        lb.querySelector(".lb-x").focus();
    }
    function fechar() {
        lb.classList.remove("aberto");
        document.body.classList.remove("lb-aberto");
        img.removeAttribute("src");
        if (origem) origem.focus();
    }
    links.forEach(function (a, i) {
        a.addEventListener("click", function (e) { e.preventDefault(); abrir(i); });
    });
    lb.querySelector(".lb-x").addEventListener("click", fechar);
    prev.addEventListener("click", function () { mostrar(atual - 1); });
    next.addEventListener("click", function () { mostrar(atual + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) fechar(); });
    document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("aberto")) return;
        if (e.key === "Escape") fechar();
        else if (e.key === "ArrowLeft") mostrar(atual - 1);
        else if (e.key === "ArrowRight") mostrar(atual + 1);
    });
})();
