---
title: "Estilos padrão da tabela"
description: "Use table para definir a largura, o espaçamento interno das células, as divisórias e as cores. Use table-sm para reduzir o espaçamento."
---

# Estilos padrão da tabela

O `table` aplica os estilos de tabela Framework, incluindo a largura completa, o espaçamento interno de células, um divisor abaixo de cada linha e papéis de cores do tema. As outras classes de tabelas contam com ele para listras, destaques e bordas. O `table-sm` metade do espaçamento interno de células.

## Exemplo

### Tabela com e sem a classe

A tabela esquerda não tem classe. A tabela direita usa o `table`.

:::example {id="utilities/tables/tables-default-parameters" label="Tabelas com e sem tabela"}
:::

### Recolagem de células menores

O `table-sm` reduz o espaçamento interno celular de 8px para 4px. O [Densidade](/pt-br/guide/size-and-type/density/) aplica-se a uma região inteira da página. O `table-sm` afeta apenas este espaçamento interno da tabela.

:::example {id="utilities/tables/tables-default-parameters-small" label="table and table table-sm"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `table` | `--sf-table-color: var(--sf-on-surface); --sf-table-head-color: var(--sf-on-surface-variant); --sf-table-border-color: var(--sf-outline-variant); --sf-table-accent-bg: var(--sf-transparent); --sf-table-stripe-color: var(--sf-on-surface); --sf-table-stripe-bg: var(--sf-surface-state-hover); --sf-table-active-color: var(--sf-on-surface); --sf-table-active-bg: var(--sf-surface-state-select); --sf-table-hover-color: var(--sf-on-surface); --sf-table-hover-bg: var(--sf-surface-state-select); width: 100%; inline-size: 100%; margin-bottom: var(--sf-b6); -webkit-margin-after: var(--sf-b6); margin-block-end: var(--sf-b6); color: var(--sf-table-color); vertical-align: top; border-color: var(--sf-table-border-color); text-align: start; null { :where(.table) { caption-side: bottom; border-collapse: collapse }; :where(.table) :where(tbody, td, tfoot, th, thead, tr) { border-color: inherit; border-style: solid; border-width: 0 } }; .table > :not(caption) > * > * { height: var(--sf-ui-1--control-height); block-size: var(--sf-ui-1--control-height); padding: calc(calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)) / 2) calc(var(--sf-space-1) / 2); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); background-image: linear-gradient(var(--sf-table-accent-bg), var(--sf-table-accent-bg)) }; .table > :not(caption) > * > :where(:first-child) { padding-inline-start: var(--sf-space-1) }; .table > :not(caption) > * > :where(:last-child) { padding-inline-end: var(--sf-space-1) }; .table > thead { vertical-align: middle }; .table > tbody { vertical-align: middle }; .table > tfoot { vertical-align: middle }; .table > thead > tr > th { text-align: start }; .table > tbody > tr > th[scope=row] { text-align: start }; .table > thead > tr > th { color: var(--sf-table-head-color); font-weight: var(--sf-weight--medium) }; .table > tbody > tr > th[scope=row] { font-weight: var(--sf-font-weight-bold) }; .table > tbody > tr:where(:hover) > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > * { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }; .table > :not(caption) > * > :where(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)) { width: 0; inline-size: 0; white-space: nowrap }; .table .table-key-line { display: none }; .table > tbody > tr > * > a:where([href]:not(.sf-button)) { color: var(--sf-link); text-decoration-color: currentColor; text-underline-offset: var(--sf-a3) }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):hover { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)).focus-visible { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):focus-visible { text-decoration-line: underline }; .table > :not(caption) > * > * > .line-clamp-2 { margin-bottom: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); -webkit-margin-after: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); margin-block-end: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px) }; .table > caption { padding-top: var(--sf-space-1/2); padding-bottom: var(--sf-space-1/2); padding-block: var(--sf-space-1/2); color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-align: start }; .table > caption.sr-only { padding: 0 }; .table .table-numeric { font-feature-settings: "tnum"; font-variant-numeric: tabular-nums; text-align: end; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) { a partir de md: word-break: normal; word-wrap: normal }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > :not(.table-key):not(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)):not(:has(> .sr-only:only-child)) { a partir de md: display: none }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key { a partir de md: white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) { a partir de md: width: 100%; inline-size: 100%; max-width: 0; max-inline-size: 0 }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) > a[href] { a partir de md: display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> .table-key-line) { a partir de md: height: var(--sf-ui-2--control-height); block-size: var(--sf-ui-2--control-height) }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) .table-key-line { a partir de md: display: block; overflow: hidden; color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-overflow: ellipsis; white-space: nowrap }` | — |

Para nomes de classe anteriores e suas substituições, consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-surface-state-hover` | `light-dark(var(--sf-neutral-50--alfa-4), var(--sf-neutral-90--alfa-4))` |
| `--sf-surface-state-select` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-b6` | `1rem` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-ui-2--control-height` | `calc(var(--sf-text--height-2) + 2 * var(--sf-ui-2--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); a partir de lg: var(--sf-b6)` |
| `--sf-weight--medium` | `500` |
| `--sf-font-weight-bold` | `var(--sf-weight--bold)` |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-link` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-space-1/2` | `0.5rem; a partir de lg: 0.75rem` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-ui-1/2--control-height` | `calc(var(--sf-text--height-1\/2) + 2 * var(--sf-ui-1\/2--space-y-tightness-default))` |
| `--sf-b2` | `0.75rem` |

Escapar da barra em CSS como em `var(--sf-space-1\/2)`.

## Como usar

```html
<table class="table">
  <thead>
    <tr><th>Cidade</th><th>País</th></tr>
  </thead>
  <tbody>
    <tr><td>Moscou</td><td>Rússia</td></tr>
  </tbody>
</table>
```

Os conjuntos de classe `table`:

- Uma largura de `100%` e uma margem de `1rem` abaixo da tabela.
- `0.5rem` de espaçamento interno em cada célula e uma linha `1px` abaixo dela.
- Alinhamento de texto no início da linha, alinhamento superior em células e alinhamento inferior no cabeçalho.
- Variáveis de cor usadas pelas outras classes da tabela.

| Variável | Padrão | Aplica-se ao |
| :--- | :--- | :--- |
| `--sf-table-color` | `var(--sf-on-surface)` | Texto |
| `--sf-table-border-color` | `var(--sf-outline-variant)` | Linhas |
| `--sf-table-accent-bg` | Transparente | Fundo celular, substituído por listras e destaques |
| `--sf-table-stripe-bg`, `--sf-table-stripe-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | Linhas `table-stripe` |
| `--sf-table-active-bg`, `--sf-table-active-color` | `var(--sf-surface-state-select)`, `var(--sf-on-surface)` | `table-active` |
| `--sf-table-hover-bg`, `--sf-table-hover-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | `table-hover` |

Defina a variável em uma tabela para alterar as suas cores ou no tema do projeto para alterar todas as tabelas.

Use o `m-bottom-0` para remover a margem abaixo da tabela.

## Limitações

- Carregando a classe também aplica `border-collapse: collapse` a cada `table` na página e coloca o seu `caption` abaixo da tabela.
- Centro de navegadores das células de cabeçalho `th`. A classe `table` estabelece o alinhamento na tabela, mas `th` não herda. Aplique `text-start` nas células `th` para alinhar os cabeçalhos com os seus dados.
- Não há prefixos de ponto de quebra ou estado.

## Veja também

- [Linhas e colunas alternadas](/pt-br/utilities/tables/tables-alternating-rows-and-columns/)
- [Linhas e células ativas](/pt-br/utilities/tables/tables-active-rows-and-cells/)
- [Bordas da tabela](/pt-br/utilities/tables/table-border/)
- [Layout da tabela](/pt-br/utilities/tables/table-layout/)
- [Bordas e espaçamento da tabela](/pt-br/utilities/tables/table-border-spacing/)
