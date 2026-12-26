---
title: "Grid column span"
description: "Set the number of columns a grid item spans."
---

# Grid column span

The `col-span-*` classes set `grid-column`, the number of grid columns an item spans. Use them to extend a card, form field, or page region across several columns.

## Example

### Number of columns

The grid has six columns. Each item shows its class.

:::example {id="utilities/grid/grid-column" label="col-span-2 through col-span-full and col-auto"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. Each item spans the entire row on narrow screens and two of the six columns from `md` up.

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:col-auto`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `col-span-1` through `col-span-12` specify how many columns the item spans from the position the grid assigns it.
- `col-span-full` spans the first through the last template column.
- `col-auto` resets the span to one column.

Use [`col-start-*`](/en/utilities/grid/grid-column-start/) and [`col-end-*`](/en/utilities/grid/grid-column-end/) to set the item’s start and end lines.

### Full-width form field

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>First name <input type="text"></label>
  <label>Last name <input type="text"></label>
  <label class="md:col-span-full">Comment <textarea></textarea></label>
</form>
```

## Limitations

- A `col-span-*` value larger than the number of template columns adds columns to the right and makes the grid wider than intended.
- `col-span-full` spans only the columns in the [`grid-col-*`](/en/utilities/grid/grid-template-columns/) template. In a grid without a template, the item occupies one column.

## See also

- [Grid column template](/en/utilities/grid/grid-template-columns/)
- [Grid column start](/en/utilities/grid/grid-column-start/)
- [Grid column end](/en/utilities/grid/grid-column-end/)
- [Grid row span](/en/utilities/grid/grid-row/)
