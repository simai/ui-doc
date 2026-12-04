---
title: "Grid row span"
description: "Set the number of rows a grid item spans."
---

# Grid row span

The `row-span-*` classes set `grid-row`, the number of grid rows an item spans. Use them to extend a card, image, or sidebar to the height of several adjacent items.

## Example

### Number of rows

The grid has three columns. The highlighted item shows its class. Use `row-span-full` in a grid with a row template, such as `grid-row-3` in this example.

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3, and row-span-full"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

For previous class names in this module and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:row-auto`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `row-span-1` through `row-span-6` specify how many rows the item spans from the position the grid assigns it.
- `row-span-full` spans the first through the last row in the [`grid-row-*`](/en/utilities/grid/grid-template-rows/) template.
- `row-auto` resets the span to one row.

Use [`row-start-*`](/en/utilities/grid/grid-row-start/) and [`row-end-*`](/en/utilities/grid/grid-row-end/) to set the item’s start and end lines.

### Large gallery card

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">Main photo</figure>
  <figure>Photo</figure>
  <figure>Photo</figure>
  <figure>Photo</figure>
  <figure>Photo</figure>
</div>
```

### Aliases

Each class also has an alias with the `grid-` prefix, such as `grid-row-span-2`, `grid-row-span-full`, or `grid-row-auto`. The values are identical. Use the short names in markup to match the column classes `col-span-*`.

## Limitations

- `row-span-full` spans only the rows in the template. In a grid without a template, the item occupies one row.
- `row-span-2` sets the span of an item. The similarly named `grid-row-2` sets the row template on the container.

## See also

- [Grid row template](/en/utilities/grid/grid-template-rows/)
- [Grid row start](/en/utilities/grid/grid-row-start/)
- [Grid row end](/en/utilities/grid/grid-row-end/)
- [Grid column span](/en/utilities/grid/grid-column/)
