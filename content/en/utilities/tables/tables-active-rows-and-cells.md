---
title: "Active rows and cells"
description: "Highlight the selected row or cell and the row under the pointer."
---

# Active rows and cells

`table-active` gives a row or cell the selection background. `table-hover` highlights the row under the pointer. Use them in tables where users click a row to select or open it.

## Example

### Selected row and cell

Applying `table-active` to a `tr` highlights the row. Applying it to a `td` highlights one cell.

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active on a row and on a cell"}
:::

### Row under the pointer

Move the pointer over a row in the table with `table-hover`.

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-table-active-bg` | Set by the theme |
| `--sf-table-active-color` | Set by the theme |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | Set by the theme |
| `--sf-table-hover-color` | Set by the theme |

## Usage

Both classes work inside a table with the `table` class. That class paints the cell background, while the highlight classes change its `--sf-table-accent-bg` variable.

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

Apply `table-hover` to the table to highlight `tbody` rows on hover. The header stays the same. Apply `table-active` to the currently selected row or cell.

These table variables set the colors:

| Variable | Value in the `table` class |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## Limitations

- The selection background matches the stripe background in [Alternating rows and columns](/en/utilities/tables/tables-alternating-rows-and-columns/), so a selected row looks like a stripe. Stripes and hover highlights also set the background on cells, overriding `table-active` on a row. Apply `table-active` directly to the cells in these tables.
- Highlighting communicates selection visually. Expose it to screen readers as well, for example with `aria-selected="true"` in a table with the `grid` role.
- There are no breakpoint or state prefixes. `table-hover` responds to the pointer directly.

## See also

- [Alternating rows and columns](/en/utilities/tables/tables-alternating-rows-and-columns/)
- [Default table styles](/en/utilities/tables/tables-default-parameters/)
