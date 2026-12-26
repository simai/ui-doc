---
title: "Início da linha na grade"
description: "Coloque um item de grade em uma linha numerada."
---

# Início da linha na grade

As classes `row-start-*` definem o `grid-row-start`, a linha de grade horizontal onde um item começa. Use-as para colocar um item em uma linha específica independentemente da ordem de marcação.

## Exemplo

### Número de linha

A grade tem três colunas. A linha `1` marca o topo da primeira linha, por isso o `row-start-2` coloca o item na segunda linha. Outros itens fluem ao redor dela.

:::example {id="utilities/grid/grid-row-start" label="row-start-2 e row-start-3 col-start-2"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:row-start-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `row-start-1` até `row-start-7` especifica a linha onde o item começa.
- O `row-start-auto` permite que a grade escolha uma posição. Use-a para sobrepor o `row-start-*` em uma largura da janela diferente.

Use o `row-span-*` para especificar uma linha de início e um intervalo, ou o [`row-end-*`](/pt-br/utilities/grid/grid-row-end/) para especificar linhas de início e fim. Combine-o com o [`col-start-*`](/pt-br/utilities/grid/grid-column-start/) para colocar um item em uma célula específica.

### Colocando um item por linha e coluna

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">Segunda linha, terceira coluna</div>
</div>
```

### Aliás

Cada classe também tem um alias com o prefixo `grid-`, como `grid-row-start-2` ou `grid-row-start-auto`. Os valores são idênticos. Use os nomes curtos no marcador para combinar com as classes de coluna `col-start-*`.

## Limitações

- Um número de linha além das linhas no modelo adiciona linhas vazias até essa linha.
- A grade coloca um item com uma linha explícita antes de outros itens. Ordem visual pode, portanto, diferir da ordem de marcação que os leitores de teclado focam e de tela seguem.

## Veja também

- [Fim da linha na grade](/pt-br/utilities/grid/grid-row-end/)
- [Extensão em linhas da grade](/pt-br/utilities/grid/grid-row/)
- [Início da coluna na grade](/pt-br/utilities/grid/grid-column-start/)
