---
title: "Table borders"
description: "Draw a border around each cell and around the table."
---

# Table borders

`table-border` adds vertical lines between columns and a border around the table. Rows receive top and bottom borders. Cells receive left and right borders. Use it in dense data tables where readers need to distinguish adjacent columns.

## Example

The table on the left uses `table`, with horizontal lines below each row. The table on the right adds `table-border`, giving each cell a border.

:::example {id="utilities/tables/table-border" label="table and table table-border"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## Usage

Apply the class to a `table` element alongside `table`, which sets the border color and cell padding:

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

Lines use `--sf-table-border-color` from the `table` class. Its default color role is `outline-variant`. To change the lines in a single table, set the following:

## Limitations

- The table outline combines row and cell borders. The full outline appears only when borders collapse, the default for tables on a page that uses the `table` class. With `border-separate`, browsers do not draw row borders.
- The class applies to the table’s direct children (`thead`, `tbody`, and `tfoot`) and their rows. The `caption` has no border.
- There are no breakpoint or state prefixes.

## See also

- [Default table styles](/en/utilities/tables/tables-default-parameters/)
- [Table borders and spacing](/en/utilities/tables/table-border-spacing/)
