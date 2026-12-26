---
title: "Decoração da caixa nas quebras de linha"
description: "Escolha se o fundo, a borda, o espaçamento interno e os cantos de um elemento em linha continuam entre as linhas ou se repetem em cada uma."
---

# Decoração da caixa nas quebras de linha

`box-slice` e `box-clone` definem `box-decoration-break`. Quando um elemento em linha se divide em várias linhas, o navegador divide-o em fragmentos. A classe determina se cortar a decoração em cada linha quebra ou repete-o em cada fragmento. Use-o para texto, etiquetas ou links destacados com um fundo e borda que podem envolver.

## Exemplo

O mesmo elemento em linha envolve três linhas com um fundo, borda, espaçamento interno e cantos arredondados. A etiqueta acima de cada amostra identifica a sua classe.

:::example {id="utilities/layout/box-decoration-break" label="box-slice e box-clone"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

O `box-slice` é o navegador padrão. O navegador desenha a decoração como se o elemento estivesse intacto, depois corta-a em quebras de linha. Apenas o início da primeira linha e o fim da última têm uma borda e cantos arredondados. As quebras de linha não adicionam espaçamento interno horizontal.

O `box-clone` decora cada fragmento separadamente. Cada linha tem a sua própria borda completa, raio de canto, espaçamento interno, sombra e fundo pintado recentemente.

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    Texto destacado que ocupa várias linhas
  </span>
</p>
```

O espaçamento interno vertical em um elemento inline não afasta as linhas. Ao usar um fundo e borda, aumente a altura da linha, por exemplo com o [`line-loose`](/pt-br/utilities/typography/line-height/), para evitar que os fragmentos se superponham.

## Limitações

- A diferença aparece apenas quando um elemento se rompe em fragmentos, como texto inline que enrola. Ambas as classes parecem iguais em uma linha.
- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Altura da linha](/pt-br/utilities/typography/line-height/)
- [Espaçamento interno](/pt-br/utilities/indents/padding/)
