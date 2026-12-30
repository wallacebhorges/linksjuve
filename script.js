// Página de links da Juventus do Imperial.
// Os links vivem em data/links.json e são editados pelo Pages CMS
// (https://pagescms.org/) — cada salvamento vira um commit no GitHub
// e o GitHub Pages republica a página automaticamente.

(function () {
  var container = document.getElementById("links");

  function texto(id, valor) {
    if (valor) document.getElementById(id).textContent = valor;
  }

  fetch("data/links.json", { cache: "no-cache" })
    .then(function (resposta) {
      if (!resposta.ok) throw new Error("HTTP " + resposta.status);
      return resposta.json();
    })
    .then(function (dados) {
      texto("titulo", dados.titulo);
      texto("subtitulo", dados.subtitulo);
      texto("descricao", dados.descricao);
      texto("slogan", dados.slogan);
      if (dados.titulo) document.title = dados.titulo + " — Links";

      container.innerHTML = "";

      (dados.links || [])
        .filter(function (link) { return link.ativo !== false && link.url; })
        .forEach(function (link) {
          var a = document.createElement("a");
          a.className = "botao" + (link.destaque ? " destaque" : "");
          a.href = link.url;
          a.target = "_blank";
          a.rel = "noopener";

          var rotulo = document.createElement("span");
          rotulo.className = "rotulo";
          rotulo.textContent = link.rotulo || link.url;
          a.appendChild(rotulo);

          if (link.descricao) {
            var detalhe = document.createElement("span");
            detalhe.className = "detalhe";
            detalhe.textContent = link.descricao;
            a.appendChild(detalhe);
          }

          container.appendChild(a);
        });

      if (!container.children.length) {
        container.innerHTML = '<p class="erro">Nenhum link disponível no momento.</p>';
      }
    })
    .catch(function () {
      container.innerHTML =
        '<p class="erro">Não foi possível carregar os links. ' +
        'Fale com a gente no Instagram <a href="https://www.instagram.com/juveimperial">@juveimperial</a>.</p>';
    });
})();
