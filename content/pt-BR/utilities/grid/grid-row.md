---
title: "Extensão em linhas da grade"
description: "Defina quantas linhas da grade um item ocupa."
---

# Extensão em linhas da grade

As classes `row-span-*` definem o `grid-row`, o número de linhas de grades que um item abrange. Use-as para estender uma carta, imagem ou barra lateral à altura de vários itens adjacentes.

## Exemplo

### Número de linhas

A grade tem três colunas. O item destacado mostra a sua classe. Use o `row-span-full` em uma grade com um modelo de linha, como o `grid-row-3` neste exemplo.

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3 e row-span-full"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

Para nomes de classes anteriores neste módulo e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:row-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `row-span-1` até `row-span-6` especificar quantas linhas o item se estende a partir da posição que a grade lhe atribui.
- O `row-span-full` abrange a primeira até a última linha do modelo [`grid-row-*`](/pt-br/utilities/grid/grid-template-rows/).
- O `row-auto` redefiniu a extensão para uma linha.

Use [`row-start-*`](/pt-br/utilities/grid/grid-row-start/) e [`row-end-*`](/pt-br/utilities/grid/grid-row-end/) para definir as linhas de início e fim do item.

### Cartão de galeria grande

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">Foto principal</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
</div>
```

### Aliás

Cada classe também tem um alias com o prefixo `grid-`, como `grid-row-span-2`, `grid-row-span-full` ou `grid-row-auto`. Os valores são idênticos. Use os nomes curtos no marcador para combinar com as classes de coluna `col-span-*`.

## Limitações

- O `row-span-full` abrange apenas as linhas do modelo. Numa grade sem modelo, o item ocupa uma linha.
- `row-span-2` define a extensão de um item. O nome similar `grid-row-2` configura o modelo de linha no contêiner.

## Veja também

- [Modelo de linhas da grade](/pt-br/utilities/grid/grid-template-rows/)
- [Início da linha na grade](/pt-br/utilities/grid/grid-row-start/)
- [Fim da linha na grade](/pt-br/utilities/grid/grid-row-end/)
- [Extensão em colunas da grade](/pt-br/utilities/grid/grid-column/)
