# Blog do Dresch

Blog de literatura em formato de site, com cor principal marrom, feito para ser bonito e fluido no celular.

## O que tem no site

- **Início**: apresentação animada e a estante com os livros.
- **Livros**: todos os livros da estante, na ordem em que foram adicionados.
- **Cada livro** tem duas abas:
  - **Resumo**: um resumo em linguagem simples, escrito na primeira pessoa.
  - **Sobre o autor**: a biografia do autor, em uma aba separada.
- **Sobre mim**: uma página para se apresentar (ainda com textos de exemplo entre colchetes).

## Ordem dos livros

1. Vidas Secas (Graciliano Ramos)
2. O Menino do Dedo Verde (Maurice Druon)
3. Terra Sonâmbula (Mia Couto)
4. Admirável Mundo Novo (Aldous Huxley)
5. O Cortiço (Aluísio Azevedo)
6. Quarto de Despejo (Carolina Maria de Jesus)

## Como editar o conteúdo

Todo o conteúdo fica em `js/data.js`:

- `window.LIVROS` guarda os livros, com título, autor, ano, cor, capa, imagem do autor, resumo e biografia.
- `window.SOBRE_MIM` guarda o texto da aba "Sobre mim".

Para adicionar um livro novo, copie um bloco existente, mude o `id` (sem espaços e sem acentos), e coloque a capa em `images/capas/` e a imagem do autor em `images/autores/`.

## Imagens

- Capas em `images/capas/`, no formato PNG, com proporção próxima de 2 por 3.
- Imagens dos autores em `images/autores/`.

As capas são as que foram enviadas pelo dono do blog, e os retratos dos autores também foram enviados pelo dono do blog. Se quiser usar capas reais ou fotos dos autores, substitua os arquivos mantendo o mesmo nome, e confirme que você tem direito de uso dessas imagens.

## Como ver o site

Basta abrir o arquivo `index.html` no navegador. Também é possível publicar no GitHub Pages, que deixa o site acessível por um link.
