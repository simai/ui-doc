---
title: "Grid row template"
description: "Give a grid container a specified number of equal-height rows."
---

# Grid row template

The `grid-row-*` classes set `grid-template-rows`, defining the number of equal-height rows in a grid container. Use them when placing items by column (`grid-flow-col`) or dividing a fixed-height block into equal bands.

## Example

### Number of rows

With `grid-flow-col`, items fill a column from top to bottom. The row template determines when the next column starts. In a fixed-height block, rows share the height equally, even when one contains more text.

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:grid-row-1`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `grid-row-1` through `grid-row-6` create equal-height rows.
- `grid-row-none` removes the template. The grid creates rows to fit their content, and the [`auto-rows-*`](/en/utilities/grid/grid-auto-rows/) classes control their height.
- `grid-row-subgrid` lets a nested block inherit rows from its parent grid. The block must span multiple rows in the parent.

### Multi-column list

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
  <li>Item 4</li>
  <li>Item 5</li>
</ul>
```

## Limitations

- `grid-row-2` defines the container’s row template. The similarly named `row-span-2` sets the number of rows an item spans. See [Grid row span](/en/utilities/grid/grid-row/).
- Rows use `minmax(0, 1fr)`. If the block has a fixed height, content that needs more room overflows its row.

## See also

- [Grid column template](/en/utilities/grid/grid-template-columns/)
- [Grid row span](/en/utilities/grid/grid-row/)
- [Grid auto-placement](/en/utilities/grid/grid-auto-flow/)
