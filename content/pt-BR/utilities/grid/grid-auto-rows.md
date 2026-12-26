---
title: "Altura de linhas implícitas da grade"
description: "Defina a altura das linhas que a grade cria fora do seu modelo."
---

# Altura de linhas implícitas da grade

As classes `auto-rows-*` definem o `grid-auto-rows`, a altura das linhas que a grade cria fora do seu modelo, como itens são adicionados. Use-as para dar às linhas alturas iguais ou impedi-as de esticar para preencher o contêiner.

## Exemplo

### Altura da linha

Esta grade de três colunas tem uma altura fixa. O segundo item tem duas linhas de texto. A etiqueta acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:auto-rows`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- As linhas de tamanhos `auto-rows` para o conteúdo e distribuem entre eles a altura livre do contêiner. Este é o padrão.
- As linhas de tamanho `auto-rows-min` e `auto-rows-max` para o conteúdo sem esticá-las. O espaço livre permanece abaixo.
- O `auto-rows-fr` dá a todas as linhas a altura da linha mais alta.

### Cartões de altura igual

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>Cartão curto</article>
  <article>Cartão com uma descrição longa que ocupa várias linhas</article>
  <article>Cartão</article>
</div>
```

## Limitações

- Estas classes aplicam-se apenas a linhas fora do modelo [`grid-row-*`](/pt-br/utilities/grid/grid-template-rows/).

## Veja também

- [Largura de colunas implícitas da grade](/pt-br/utilities/grid/grid-auto-columns/)
- [Modelo de linhas da grade](/pt-br/utilities/grid/grid-template-rows/)
- [Posicionamento automático na grade](/pt-br/utilities/grid/grid-auto-flow/)
