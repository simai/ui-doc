---
title: "Linhas e células ativas"
description: "Ressalte a linha ou célula selecionada e a linha sob o ponteiro."
---

# Linhas e células ativas

O `table-active` dá uma linha ou célula ao fundo da seleção. O `table-hover` destaca a linha sob o ponteiro. Use-as nas tabelas onde os usuários clicam em uma linha para selecioná-la ou abri-la.

## Exemplo

### Fila e célula selecionadas

A aplicação do `table-active` a um `tr` realça a linha. Aplicando-o a um `td` realça uma célula.

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active em uma linha e em uma célula"}
:::

### Rema sob o ponteiro

Mova o ponteiro sobre uma linha na tabela com `table-hover`.

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-table-active-bg` | Definido pelo tema |
| `--sf-table-active-color` | Definido pelo tema |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | Definido pelo tema |
| `--sf-table-hover-color` | Definido pelo tema |

## Como usar

Ambas as classes trabalham dentro de uma tabela com a classe `table`. Essa classe pinta o fundo da célula, enquanto as classes de destaque mudam sua variável `--sf-table-accent-bg`.

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

Aplicar `table-hover` na tabela para realçar as linhas `tbody` no painel. O cabeçalho permanece o mesmo. Aplicar `table-active` na linha ou célula atualmente selecionada.

Estas variáveis da tabela configuram as cores:

| Variável | Valor na classe `table` |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## Limitações

- O fundo de seleção corresponde ao fundo de listra em [Linhas e colunas alternadas](/pt-br/utilities/tables/tables-alternating-rows-and-columns/), por isso uma linha selecionada parece uma listra. As listras e os destaques do hover também definem o fundo nas células, superando `table-active` em uma linha. Aplicar `table-active` diretamente nas células nestas tabelas.
- Destacar comunica a seleção visualmente. Exponha-a para os leitores de tela também, por exemplo com o `aria-selected="true"` em uma tabela com o papel do `grid`.
- Não há prefixos de ponto de quebra ou estado. O `table-hover` responde diretamente ao ponteiro.

## Veja também

- [Linhas e colunas alternadas](/pt-br/utilities/tables/tables-alternating-rows-and-columns/)
- [Estilos padrão da tabela](/pt-br/utilities/tables/tables-default-parameters/)
