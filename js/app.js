(function () {
  "use strict";

  var app = document.getElementById("app");
  var LIVROS = window.LIVROS || [];
  var SOBRE = window.SOBRE_MIM || {};
  var NOME_BLOG = "Páginas Empoeiradas";

  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Separa cada letra em um span para animar uma a uma, mantendo cada palavra inteira
  function letras(texto, atrasoBase) {
    var base = atrasoBase || 0;
    var contador = 0;
    return texto.split(" ").map(function (palavra) {
      var miolo = Array.from(palavra).map(function (ch) {
        var atraso = (base + contador * 0.045).toFixed(3);
        contador += 1;
        return '<span class="letra" style="animation-delay:' + atraso + 's">' + escapar(ch) + "</span>";
      }).join("");
      return '<span class="palavra">' + miolo + "</span>";
    }).join(" ");
  }

  function paragrafos(lista) {
    return lista.map(function (p) {
      return "<p>" + escapar(p) + "</p>";
    }).join("");
  }

  function cardLivro(livro, i) {
    return (
      '<a href="#/livro/' + livro.id + '" class="card revelar" style="--cor:' + livro.cor + ";--atraso:" + (i * 0.08).toFixed(2) + 's">' +
        '<div class="capa-wrap">' +
          '<img src="' + livro.capa + '" alt="Capa do livro ' + escapar(livro.titulo) + '" loading="lazy" width="300" height="450">' +
          '<span class="selo">' + String(i + 1).padStart(2, "0") + "</span>" +
        "</div>" +
        "<h3>" + escapar(livro.titulo) + "</h3>" +
        '<p class="autor-linha">' + escapar(livro.autor) + "</p>" +
      "</a>"
    );
  }

  function paginaInicio() {
    var primeiro = LIVROS[0];
    var capas = LIVROS.slice(0, 3).map(function (l, i) {
      return '<img class="capa-flutuante cf' + i + '" src="' + l.capa + '" alt="">';
    }).join("");

    return (
      '<section class="heroi">' +
        '<div class="heroi-texto">' +
          '<span class="etiqueta">Blog de literatura</span>' +
          '<h1 class="titulo-animado">' + letras(NOME_BLOG) + "</h1>" +
          '<p class="subtitulo">Resumos com linguagem simples, capas, autores e um pouco de poeira de estante para cada história que vale a pena ler.</p>' +
          '<div class="acoes">' +
            '<a class="botao" href="#/livro/' + primeiro.id + '">Começar por ' + escapar(primeiro.titulo) + "</a>" +
            '<a class="botao secundario" href="#/livros">Ver todos os livros</a>' +
          "</div>" +
        "</div>" +
        '<div class="heroi-estante" aria-hidden="true">' + capas + "</div>" +
      "</section>" +
      '<section class="secao">' +
        '<h2 class="titulo-secao revelar">Os livros desta estante</h2>' +
        '<div class="grade">' + LIVROS.map(cardLivro).join("") + "</div>" +
      "</section>"
    );
  }

  function paginaLivros() {
    return (
      '<section class="secao">' +
        '<span class="etiqueta revelar">Estante completa</span>' +
        '<h1 class="titulo-secao grande revelar">Todos os livros</h1>' +
        '<p class="texto-intro revelar">Toque em um livro para ler o resumo e conhecer a biografia do autor.</p>' +
        '<div class="grade">' + LIVROS.map(cardLivro).join("") + "</div>" +
      "</section>"
    );
  }

  function conteudoAba(livro, aba) {
    if (aba === "autor") {
      return (
        '<div class="bio-cabeca">' +
          '<img class="avatar" src="' + livro.autorImagem + '" alt="Ilustração de ' + escapar(livro.autor) + '">' +
          '<div><span class="etiqueta">Biografia</span><h2>' + escapar(livro.autor) + "</h2></div>" +
        "</div>" +
        paragrafos(livro.bio)
      );
    }
    return paragrafos(livro.resumo);
  }

  function paginaLivro(id) {
    var idx = LIVROS.findIndex(function (l) { return l.id === id; });
    if (idx === -1) return paginaNaoEncontrada();

    var livro = LIVROS[idx];
    var anterior = LIVROS[idx - 1];
    var proximo = LIVROS[idx + 1];

    return (
      '<section class="pagina-livro" style="--cor:' + livro.cor + '">' +
        '<a href="#/livros" class="voltar">← Voltar para a estante</a>' +
        '<div class="livro-topo">' +
          '<div class="capa-grande revelar"><img src="' + livro.capa + '" alt="Capa do livro ' + escapar(livro.titulo) + '"></div>' +
          '<div class="livro-info revelar">' +
            '<span class="etiqueta">Livro ' + (idx + 1) + " de " + LIVROS.length + "</span>" +
            '<h1 class="titulo-livro">' + escapar(livro.titulo) + "</h1>" +
            '<p class="autor-linha">por ' + escapar(livro.autor) + " · publicado em " + livro.ano + "</p>" +
          "</div>" +
        "</div>" +
        '<div class="abas" role="tablist" aria-label="Conteúdo do livro">' +
          '<button class="aba ativa" role="tab" aria-selected="true" data-aba="resumo">📝 Resumo</button>' +
          '<button class="aba" role="tab" aria-selected="false" data-aba="autor">✒️ Sobre o autor</button>' +
        "</div>" +
        '<div class="paineis" id="painel" role="tabpanel">' + conteudoAba(livro, "resumo") + "</div>" +
        '<nav class="pagina-navegacao">' +
          (anterior ? '<a class="botao secundario" href="#/livro/' + anterior.id + '">← ' + escapar(anterior.titulo) + "</a>" : "<span></span>") +
          (proximo ? '<a class="botao" href="#/livro/' + proximo.id + '">' + escapar(proximo.titulo) + " →</a>" : "<span></span>") +
        "</nav>" +
      "</section>"
    );
  }

  function paginaSobre() {
    var secoes = (SOBRE.secoes || []).map(function (s, i) {
      return (
        '<article class="cartao-sobre revelar" style="--atraso:' + (i * 0.1).toFixed(1) + 's">' +
          "<h2>" + escapar(s.titulo) + "</h2>" +
          "<p>" + escapar(s.texto) + "</p>" +
        "</article>"
      );
    }).join("");

    return (
      '<section class="secao sobre">' +
        '<div class="sobre-cabeca revelar">' +
          '<div class="avatar-moldura"><div class="avatar-vazio">Sua foto aqui</div></div>' +
          '<span class="etiqueta">Sobre mim</span>' +
          "<h1>" + escapar(SOBRE.nome || "") + "</h1>" +
          '<p class="autor-linha">' + escapar(SOBRE.subtitulo || "") + "</p>" +
        "</div>" +
        secoes +
      "</section>"
    );
  }

  function paginaNaoEncontrada() {
    return (
      '<section class="secao">' +
        '<h1 class="titulo-secao">Página não encontrada</h1>' +
        '<a class="botao" href="#/">Voltar ao início</a>' +
      "</section>"
    );
  }

  function ligarAbas(livro) {
    if (!livro) return;
    var painel = document.getElementById("painel");
    var botoes = document.querySelectorAll(".aba");

    botoes.forEach(function (botao) {
      botao.addEventListener("click", function () {
        botoes.forEach(function (b) {
          var ativo = b === botao;
          b.classList.toggle("ativa", ativo);
          b.setAttribute("aria-selected", String(ativo));
        });
        painel.innerHTML = conteudoAba(livro, botao.dataset.aba);
        painel.classList.remove("trocar-painel");
        void painel.offsetWidth;
        painel.classList.add("trocar-painel");
      });
    });
  }

  function marcarMenu(pagina) {
    document.querySelectorAll("[data-rota]").forEach(function (a) {
      a.classList.toggle("ativo", a.dataset.rota === pagina);
    });
  }

  function ativarRevelar() {
    var itens = document.querySelectorAll(".revelar");
    if (!("IntersectionObserver" in window)) {
      itens.forEach(function (el) { el.classList.add("visivel"); });
      return;
    }
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (el) { observador.observe(el); });
  }

  function rota() {
    var partes = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    var pagina = partes[0] || "inicio";
    var livro = pagina === "livro" ? LIVROS.find(function (l) { return l.id === partes[1]; }) : null;
    var html;

    if (pagina === "livros") html = paginaLivros();
    else if (pagina === "livro") html = paginaLivro(partes[1]);
    else if (pagina === "sobre") html = paginaSobre();
    else if (pagina === "inicio") html = paginaInicio();
    else html = paginaNaoEncontrada();

    app.innerHTML = html;
    app.classList.remove("trocar");
    void app.offsetWidth;
    app.classList.add("trocar");

    marcarMenu(pagina === "livro" ? "livros" : pagina);
    window.scrollTo(0, 0);

    if (livro) {
      document.title = livro.titulo + " | " + NOME_BLOG;
      ligarAbas(livro);
    } else {
      document.title = NOME_BLOG + " | Blog de Literatura";
    }

    ativarRevelar();
  }

  document.getElementById("logo-texto").innerHTML = letras(NOME_BLOG);
  window.addEventListener("hashchange", rota);
  rota();
})();
