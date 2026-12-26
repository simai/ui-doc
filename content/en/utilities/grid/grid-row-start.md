---
title: "Grid row start"
description: "Place a grid item in a numbered row."
---

# Grid row start

The `row-start-*` classes set `grid-row-start`, the horizontal grid line where an item starts. Use them to place an item in a specific row regardless of markup order.

## Example

### Line number

The grid has three columns. Line `1` marks the top of the first row, so `row-start-2` places the item in the second row. Other items flow around it.

:::example {id="utilities/grid/grid-row-start" label="row-start-2 and row-start-3 col-start-2"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:row-start-1`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `row-start-1` through `row-start-7` specify the line where the item starts.
- `row-start-auto` lets the grid choose a position. Use it to override `row-start-*` at a different viewport width.

Use `row-span-*` to specify a start line and span, or [`row-end-*`](/en/utilities/grid/grid-row-end/) to specify start and end lines. Combine it with [`col-start-*`](/en/utilities/grid/grid-column-start/) to place an item in a specific cell.

### Placing an item by row and column

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">Second row, third column</div>
</div>
```

### Aliases

Each class also has an alias with the `grid-` prefix, such as `grid-row-start-2` or `grid-row-start-auto`. The values are identical. Use the short names in markup to match the column classes `col-start-*`.

## Limitations

- A line number beyond the rows in the template adds empty rows up to that line.
- The grid places an item with an explicit row before other items. Visual order can therefore differ from the markup order that keyboard focus and screen readers follow.

## See also

- [Grid row end](/en/utilities/grid/grid-row-end/)
- [Grid row span](/en/utilities/grid/grid-row/)
- [Grid column start](/en/utilities/grid/grid-column-start/)
