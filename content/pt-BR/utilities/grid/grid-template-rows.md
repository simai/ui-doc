---
title: "Modelo de linhas da grade"
description: "Dê a um contêiner de grade um número especificado de linhas de altura igual."
---

# Modelo de linhas da grade

As classes `grid-row-*` definem o `grid-template-rows`, definindo o número de linhas de altura igual em um contêiner de grade. Use-as quando colocar itens por coluna (`grid-flow-col`) ou dividir um bloco de altura fixa em faixas iguais.

## Exemplo

### Número de linhas

Com o `grid-flow-col`, os itens preenchem uma coluna de cima para baixo. O modelo de linha determina quando a próxima coluna começa. Num bloco de altura fixa, as linhas compartilham a altura igualmente, mesmo quando um contém mais texto.

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:grid-row-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `grid-row-1` até `grid-row-6` criar linhas de altura igual.
- O `grid-row-none` remove o modelo. A grade cria linhas para se adaptar ao seu conteúdo, e as classes [`auto-rows-*`](/pt-br/utilities/grid/grid-auto-rows/) controlam a sua altura.
- O `grid-row-subgrid` permite que um bloco aninhado herde linhas de sua grade pai. O bloco deve abranger várias linhas no pai.

### Lista de colunas múltiplas

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
  <li>Item 4</li>
  <li>Item 5</li>
</ul>
```

## Limitações

- `grid-row-2` define o modelo da linha do contêiner. O nome similar `row-span-2` define o número de linhas que um item tem em seu espaço. Veja [Extensão em linhas da grade](/pt-br/utilities/grid/grid-row/).
- As linhas usam o `minmax(0, 1fr)`. Se o bloco tem uma altura fixa, o conteúdo que precisa de mais espaço transborda a sua linha.

## Veja também

- [Modelo de colunas da grade](/pt-br/utilities/grid/grid-template-columns/)
- [Extensão em linhas da grade](/pt-br/utilities/grid/grid-row/)
- [Posicionamento automático na grade](/pt-br/utilities/grid/grid-auto-flow/)
