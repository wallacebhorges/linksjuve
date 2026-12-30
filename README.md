# Página de Links — Juventus do Imperial

Página de links da bio do Instagram (@juveimperial), hospedada no GitHub Pages
e editável pelo Pages CMS (gratuito): https://pagescms.org/

## Estrutura

```
index.html        página
style.css         visual (grená #580520 + dourado #c69c6d, Poppins)
script.js         lê data/links.json e monta os botões
data/links.json   conteúdo editável (título + lista de links)
.pages.yml        configuração do Pages CMS
assets/escudo.png escudo oficial da Academia
```

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `juventus-links`) e suba todos estes
   arquivos na raiz, mantendo as pastas `data/` e `assets/` e o arquivo
   oculto `.pages.yml`.
2. No repositório: **Settings → Pages → Build and deployment → Source:
   Deploy from a branch**, branch `main`, pasta `/ (root)`. Salve.
3. Em 1–2 minutos a página fica em
   `https://SEU-USUARIO.github.io/juventus-links/`.
4. Cole esse endereço na bio do Instagram como link único.

## Como editar os links (Pages CMS)

1. Acesse https://pagescms.org/ e entre com sua conta do GitHub.
2. Selecione o repositório `juventus-links`.
3. Abra **Página de Links**: adicione, remova, reordene (arrastando) ou
   desative links (campo "Visível na página"). "Destaque" deixa o botão grená.
4. Salve: o Pages CMS faz o commit e o GitHub Pages republica sozinho
   (leva cerca de 1 minuto para refletir).

Sem o CMS, também dá para editar `data/links.json` direto no GitHub.

## Links da primeira versão (30/12/2026)

1. Inscrição Academia 2027 (Google Forms)
2. Rematrícula 2027 (Google Forms)
3. DOE BOLA PARA A JUVENTUS (destaque — página de doação no muse.ai)
4. Apoie / Patrocine (Google Forms)
5. Loja Oficial (muse.ai)
6. Rifa Solidária (rifa321) — sempre por último
