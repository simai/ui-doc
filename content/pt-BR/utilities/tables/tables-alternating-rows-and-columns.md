---
title: "Linhas e colunas alternadas"
description: "Alterne a cor de fundo de linhas ou colunas para facilitar a leitura dos dados."
---

# Linhas e colunas alternadas

A classe `table-stripe` destaca as linhas ímpares do corpo da tabela. Já `table-stripe-col` destaca as colunas pares. Use essas classes em tabelas longas ou largas para facilitar o acompanhamento dos dados.

## Exemplo

A tabela esquerda tem linhas listradas. A tabela direita tem colunas listradas.

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe e table-stripe-col"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-table-stripe-bg` | Definido pelo tema |
| `--sf-table-stripe-color` | Definido pelo tema |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## Como usar

Aplicar estas classes na tabela ao lado do `table`. A classe `table` pinta o fundo da célula e as classes de listras mudam a sua variável.

```html
<table class="table table-stripe">…</table>
```

| Classe | Celdas sombreadas |
| :--- | :--- |
| `table-stripe` | Primeiro, terceiro, quinto e subsequentemente, linhas impares do `tbody`. O cabeçalho permanece sem sombra. |
| `table-stripe-col` | Segundo, quarto e subsequente até colunas em cada linha, incluindo o cabeçalho |

O `--sf-table-stripe-bg` define o fundo da listra. O seu padrão, o `var(--sf-surface-state-hover)`, é uma superposição de 4% do painel de pair. O `--sf-table-stripe-color` define a cor do texto. O fundo translúcido funciona em qualquer superfície em qualquer tema.

## Limitações

- As listras sobrepõem o `table-active` em uma linha e usam a mesma cor. Veja o [Linhas e células ativas](/pt-br/utilities/tables/tables-active-rows-and-cells/).
- A contagem de linhas começa em cada `tbody`.
- Não há prefixos de ponto de quebra ou estado.

## Veja também

- [Linhas e células ativas](/pt-br/utilities/tables/tables-active-rows-and-cells/)
- [Estilos padrão da tabela](/pt-br/utilities/tables/tables-default-parameters/)
