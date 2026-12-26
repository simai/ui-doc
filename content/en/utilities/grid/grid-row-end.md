---
title: "Grid row end"
description: "Set the horizontal grid line where an item ends."
---

# Grid row end

The `row-end-*` classes set `grid-row-end`, the horizontal grid line where an item ends. Use them with [`row-start-*`](/en/utilities/grid/grid-row-start/) when it is easier to specify start and end lines than a height.

## Example

### Start and end

The grid has three columns. The item with `row-start-1 row-end-3` spans the first two rows. Line `3` marks the bottom edge of the second row.

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 and row-start-2 row-end-4"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:row-end-1`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `row-end-1` through `row-end-7` specify the line where the item ends. Without `row-start-*`, the item occupies the row immediately before that line.
- `row-end-auto` lets the grid choose the end line. Use it to override `row-end-*` at a different viewport width.

### Sidebar spanning three rows

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">Sidebar</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### Aliases

Each class also has an alias with the `grid-` prefix, such as `grid-row-end-3` or `grid-row-end-auto`. The values are identical. Use the short names in markup to match the column classes `col-end-*`.

## Limitations

- A line number beyond the rows in the template adds empty rows up to that line.

## See also

- [Grid row start](/en/utilities/grid/grid-row-start/)
- [Grid row span](/en/utilities/grid/grid-row/)
- [Grid column end](/en/utilities/grid/grid-column-end/)
