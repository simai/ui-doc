---
title: "Grid column start"
description: "Place a grid item in a numbered column."
---

# Grid column start

The `col-start-*` classes set `grid-column-start`, the grid line where an item starts. Use them to move an item to the right and leave empty columns on the left, or to place it in a specific column regardless of markup order.

## Example

### Line number

The grid has six columns, numbered in the top row. Line `1` marks the left edge of the first column, so `col-start-3` places the item in the third column.

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:col-start-1`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `col-start-1` through `col-start-13` specify the line where the item starts. A twelve-column grid has thirteen lines.
- `col-start-auto` lets the grid choose a position. Use it to override `col-start-*` at a different viewport width.

Use `col-span-*` to specify a start line and span, or [`col-end-*`](/en/utilities/grid/grid-column-end/) to specify start and end lines.

### Centering a block in a grid

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">Article text</article>
</div>
```

## Limitations

- A line number beyond the template adds columns to its right.
- Line numbers follow the writing direction. With `dir="rtl"`, line `1` is the right edge of the grid.

## See also

- [Grid column end](/en/utilities/grid/grid-column-end/)
- [Grid column span](/en/utilities/grid/grid-column/)
- [Grid row start](/en/utilities/grid/grid-row-start/)
