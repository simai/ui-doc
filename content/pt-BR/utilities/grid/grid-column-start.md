---
title: "Início da coluna na grade"
description: "Coloque um item de grade em uma coluna numerada."
---

# Início da coluna na grade

As classes `col-start-*` configuram o `grid-column-start`, a linha de grade onde um item começa. Use-as para mover um item para a direita e deixar colunas vazias à esquerda, ou colocá-lo em uma coluna específica independentemente da ordem de marcação.

## Exemplo

### Número de linha

A grade tem seis colunas, numeradas na linha superior. A linha `1` marca a borda esquerda da primeira coluna, por isso o `col-start-3` coloca o item na terceira coluna.

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:col-start-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `col-start-1` até `col-start-13` especifica a linha onde o item começa. Uma grade de doze colunas tem treze linhas.
- O `col-start-auto` permite que a grade escolha uma posição. Use-a para sobrepor o `col-start-*` em uma largura da janela diferente.

Use o `col-span-*` para especificar uma linha de início e um intervalo, ou o [`col-end-*`](/pt-br/utilities/grid/grid-column-end/) para especificar linhas de início e fim.

### Centro de um bloco em uma grade

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">Texto do artigo</article>
</div>
```

## Limitações

- Um número de linha além do modelo adiciona colunas à direita.
- Os números de linhas seguem a direção de escrita. Com `dir="rtl"`, a linha `1` é a borda direita da grade.

## Veja também

- [Fim da coluna na grade](/pt-br/utilities/grid/grid-column-end/)
- [Extensão em colunas da grade](/pt-br/utilities/grid/grid-column/)
- [Início da linha na grade](/pt-br/utilities/grid/grid-row-start/)
