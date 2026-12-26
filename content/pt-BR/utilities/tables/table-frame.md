---
title: "Tabela com moldura"
description: "Coloque uma tabela em uma moldura arredondada com rolagem horizontal, divisórias entre células e fundo de cabeçalho."
---

# Tabela com moldura

Aplicar o `table-frame` na quebra de linha da tabela. Rodeia os cantos, adiciona divisores de células e um fundo de cabeçalho, e rola horizontalmente quando as colunas excedem a largura disponível. Use-o para tabelas de referência de parâmetros, propriedades ou comparações em vez de escrever regras personalizadas do `.table`.

## Exemplo

:::example {id="utilities/tables/table-frame" label="table-frame em torno de uma tabela"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `table-frame` | `a partir de md: --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background); .table-frame > .table { a partir de md: width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame > .table > :not(caption) > * > * { a partir de md: min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { a partir de md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :has(> .sr-only:only-child) { a partir de md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :first-child { a partir de md: padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > :last-child { a partir de md: padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > .text-center { a partir de md: text-align: center }; .table-frame > .table > :not(caption) > * > .text-end { a partir de md: text-align: end }; .table-frame > .table > :not(caption) > * > .table-numeric { a partir de md: text-align: end }; .table-frame > .table > :not(caption) > tr > :first-child { a partir de md: position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame > .table > :is(tbody, tfoot) > tr > :first-child { a partir de md: background-color: var(--sf-table-frame-background) }; .table-frame > .table > :not(caption) > * > *:last-child { a partir de md: border-inline-end-width: var(--sf-0) }; .table-frame > .table > :last-child > tr:last-child > * { a partir de md: border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame > .table > thead > tr > * { a partir de md: padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) { a partir de md: --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table { a partir de md: width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > * { a partir de md: min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { a partir de md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> .sr-only:only-child) { a partir de md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :first-child { a partir de md: padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :last-child { a partir de md: padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-center { a partir de md: text-align: center }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-end { a partir de md: text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .table-numeric { a partir de md: text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > tr > :first-child { a partir de md: position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :is(tbody, tfoot) > tr > :first-child { a partir de md: background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > *:last-child { a partir de md: border-inline-end-width: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :last-child > tr:last-child > * { a partir de md: border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > thead > tr > * { a partir de md: padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-surface-place` | `var(--sf-surface-page)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); a partir de lg: var(--sf-b6)` |
| `--sf-e0` | `5rem` |
| `--sf-focus-room` | `var(--sf-space-1\/4)` |
| `--sf-0` | `0` |
| `--sf-table-frame-head-background` | Definido pelo tema |
| `--sf-weight--medium` | `500` |

## Como usar

Enrole uma tabela que tenha a classe `table` em um elemento com `table-frame`:

```html
<div class="table-frame">
  <table class="table">
    <thead>…</thead>
    <tbody>…</tbody>
  </table>
</div>
```

A classe expõe variáveis para dimensões e cores de quadro. Defina uma variável no envoltório para alterar um quadro ou no tema do projeto para alterar todos os quadros:

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-table-frame-border-color` | `var(--sf-outline-variant)` | Cor do divisor de quadros e células |
| `--sf-table-frame-radius` | `var(--sf-radius--surface)` | Raio de canto do quadro |
| `--sf-table-frame-background` | `var(--sf-surface-place)`, o fundo da superfície atrás do quadro | Quadro e fundo de célula |
| `--sf-table-frame-head-background` | `var(--sf-surface-container)` | Fundo do cabeçalho |
| `--sf-table-frame-head-color` | `var(--sf-on-surface)` | Cor do texto do cabeçalho |
| `--sf-table-frame-head-padding-block` | `var(--sf-space-1)` | Acolchoamento de cabeçalho superior e inferior |
| `--sf-table-frame-cell-padding-block` | `var(--sf-space-1/2)` | Acolchoamento de células de topo e de baixo |
| `--sf-table-frame-cell-padding-inline` | `var(--sf-space-1)` | Acolchoamento de células esquerda e direita |
| `--sf-table-frame-cell-min-inline-size` | `var(--sf-e0)` | Largura mínima da célula |

## Limitações

- O envoltório desenhe o quadro e a tabela usa bordas separadas. Com bordas colapsadas, a linha externa da tabela sobrepõe-se ao quadro e ao quadrado dos cantos.
- Os estilos aplicam-se apenas a uma tabela que é uma filha direta do envoltório. As tabelas nested mantêm os seus próprios estilos.
- A última coluna e linha omitem o seu divisor externo. O quadro fornece essa borda.
- Não há prefixos de ponto de quebra ou estado.

## Veja também

- [Estilos padrão da tabela](/pt-br/utilities/tables/tables-default-parameters/)
- [Bordas da tabela](/pt-br/utilities/tables/table-border/)
