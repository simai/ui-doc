---
title: "Alternating rows and columns"
description: "Shade every other row or column to help readers follow the data."
---

# Alternating rows and columns

`table-stripe` shades odd-numbered body rows. `table-stripe-col` shades even-numbered columns. Use them in long or wide tables where readers can easily lose their place.

## Example

The left table has striped rows. The right table has striped columns.

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe and table-stripe-col"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-table-stripe-bg` | Set by the theme |
| `--sf-table-stripe-color` | Set by the theme |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## Usage

Apply these classes to the table alongside `table`. The `table` class paints the cell background and the stripe classes change its variable.

```html
<table class="table table-stripe">…</table>
```

| Class | Shaded cells |
| :--- | :--- |
| `table-stripe` | First, third, fifth, and subsequent odd `tbody` rows. The header stays unshaded. |
| `table-stripe-col` | Second, fourth, and subsequent even columns in every row, including the header |

`--sf-table-stripe-bg` sets the stripe background. Its default, `var(--sf-surface-state-hover)`, is a 4% hover overlay. `--sf-table-stripe-color` sets the text color. The translucent background works on any surface in either theme.

## Limitations

- Stripes override `table-active` on a row and use the same color. See [Active rows and cells](/en/utilities/tables/tables-active-rows-and-cells/).
- Row counting starts over in each `tbody`.
- There are no breakpoint or state prefixes.

## See also

- [Active rows and cells](/en/utilities/tables/tables-active-rows-and-cells/)
- [Default table styles](/en/utilities/tables/tables-default-parameters/)
