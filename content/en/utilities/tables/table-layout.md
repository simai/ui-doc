---
title: "Table layout"
description: "Choose whether the browser calculates column widths from all cells or from the first row."
---

# Table layout

`table-auto` and `table-fixed` set `table-layout`, which controls how the browser divides the table width among columns. Use `table-fixed` for predictable column widths regardless of the data.

## Example

These tables differ only in their layout class. With `table-auto`, the column with long text takes up nearly the entire width. With `table-fixed`, the columns share the width equally and the text wraps.

:::example {id="utilities/tables/table-layout" label="table-auto and table-fixed"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

| Class | Column width |
| :--- | :--- |
| `table-auto` | Based on all cell contents. This is the default. |
| `table-fixed` | Based on first-row or `col` widths. The remaining space is shared equally. |

With `table-fixed`, set a column’s width on its first-row cell:

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">Code</th><th>Description</th><th class="w-f0">Status</th></tr>
  </thead>
  …
</table>
```

`table-fixed` speeds up rendering for large tables because the browser can determine column widths before reading every row.

## Limitations

- `table-fixed` requires an explicit table width. The `table` class sets `width: 100%`.
- An unbroken word can overflow a narrow `table-fixed` cell. Enable word wrapping on that cell.
- There are no breakpoint or state prefixes.

## See also

- [Default table styles](/en/utilities/tables/tables-default-parameters/)
- [Table borders and spacing](/en/utilities/tables/table-border-spacing/)
