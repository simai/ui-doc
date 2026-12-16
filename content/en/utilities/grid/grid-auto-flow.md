---
title: "Grid auto-placement"
description: "Place grid items automatically in rows or columns, with optional gap filling."
---

# Grid auto-placement

The `grid-flow-*` classes set `grid-auto-flow`, which determines the direction in which the grid places items without explicit positions and whether it fills gaps. Use them to arrange items in columns or pack cards of different widths tightly together.

## Example

### Rows and columns

With `grid-flow-row`, items fill a row before moving to the next. With `grid-flow-col`, items fill a column from top to bottom, as shown here in a two-row grid.

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row and grid-flow-col"}
:::

### Filling gaps

Items 2 and 3 span multiple columns. Without dense placement, they leave empty cells. With `grid-flow-row-dense`, later items fill the gaps, changing the visual order.

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row and grid-flow-row-dense"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:grid-flow-row`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `grid-flow-row` places items in rows. This is the grid container default. Use the class to restore it at a different viewport width.
- `grid-flow-col` places items in columns. Set the number of rows with [`grid-row-*`](/en/utilities/grid/grid-template-rows/) or all items will appear in one row.
- `grid-flow-row-dense` and `grid-flow-col-dense` work the same way, but later items fill gaps left by wider items.

### Dense gallery

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">Wide photo</figure>
  <figure class="col-span-3">Panorama</figure>
  <figure>Photo</figure>
  <figure>Photo</figure>
</div>
```

## Limitations

- With dense placement, visual order can differ from the markup order that keyboard focus and screen readers follow. Avoid dense placement where order matters, such as link lists, forms, and steps.

## See also

- [Grid column template](/en/utilities/grid/grid-template-columns/)
- [Grid row template](/en/utilities/grid/grid-template-rows/)
- [Implicit grid column width](/en/utilities/grid/grid-auto-columns/)
