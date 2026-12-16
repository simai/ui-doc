---
title: "Grid column end"
description: "Set the grid line where an item ends."
---

# Grid column end

The `col-end-*` classes set `grid-column-end`, the grid line where an item ends. Use them with [`col-start-*`](/en/utilities/grid/grid-column-start/) when it is easier to specify start and end lines than a width.

## Example

### Line number

The grid has six columns, numbered in the top row. Line `7` marks the right edge of the sixth column, so `col-start-1 col-end-7` spans the entire row.

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:col-end-1`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `col-end-1` through `col-end-13` specify the line where the item ends. Without `col-start-*`, the item occupies the column immediately before that line.
- `col-end-auto` lets the grid choose the end line. Use it to override `col-end-*` at a different viewport width.

### Start and end

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">Columns two through five</div>
</div>
```

## Limitations

- A line number beyond the template adds columns to its right.
- Line numbers follow the writing direction. With `dir="rtl"`, the last line is the left edge of the grid.

## See also

- [Grid column start](/en/utilities/grid/grid-column-start/)
- [Grid column span](/en/utilities/grid/grid-column/)
- [Grid row end](/en/utilities/grid/grid-row-end/)
