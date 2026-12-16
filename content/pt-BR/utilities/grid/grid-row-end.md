---
title: "Fim da linha na grade"
description: "Defina a linha de grade horizontal onde um item termina."
---

# Fim da linha na grade

As classes `row-end-*` definem o `grid-row-end`, a linha de grade horizontal onde um item termina. Use-as com o [`row-start-*`](/pt-br/utilities/grid/grid-row-start/) quando for mais fácil especificar linhas de início e fim do que uma altura.

## Exemplo

### Iniciar e terminar

A grade tem três colunas. O item com `row-start-1 row-end-3` abrange as duas primeiras linhas. A linha `3` marca a borda inferior da segunda linha.

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 e row-start-2 row-end-4"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:row-end-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `row-end-1` até `row-end-7` especifica a linha onde o item termina. Sem `row-start-*`, o item ocupa a linha imediatamente antes dessa linha.
- O `row-end-auto` permite que a grade escolha a linha final. Use-a para sobrepor o `row-end-*` em uma largura da janela diferente.

### Barra lateral em três linhas

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">Barra lateral</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### Aliás

Cada classe também tem um alias com o prefixo `grid-`, como `grid-row-end-3` ou `grid-row-end-auto`. Os valores são idênticos. Use os nomes curtos no marcador para combinar com as classes de coluna `col-end-*`.

## Limitações

- Um número de linha além das linhas no modelo adiciona linhas vazias até essa linha.

## Veja também

- [Início da linha na grade](/pt-br/utilities/grid/grid-row-start/)
- [Extensão em linhas da grade](/pt-br/utilities/grid/grid-row/)
- [Fim da coluna na grade](/pt-br/utilities/grid/grid-column-end/)
