---
title: "Implicit grid row height"
description: "Set the height of rows the grid creates outside its template."
---

# Implicit grid row height

The `auto-rows-*` classes set `grid-auto-rows`, the height of rows the grid creates outside its template as items are added. Use them to give rows equal heights or keep them from stretching to fill the container.

## Example

### Row height

This three-column grid has a fixed height. The second item has two lines of text. The label above each example shows the container class.

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:auto-rows`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `auto-rows` sizes rows to their content and distributes the container’s free height among them. This is the default.
- `auto-rows-min` and `auto-rows-max` size rows to their content without stretching them. Free space remains below.
- `auto-rows-fr` gives all rows the height of the tallest row.

### Equal-height cards

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>Short card</article>
  <article>Card with a long description that spans several lines</article>
  <article>Card</article>
</div>
```

## Limitations

- These classes apply only to rows outside the [`grid-row-*`](/en/utilities/grid/grid-template-rows/) template.

## See also

- [Implicit grid column width](/en/utilities/grid/grid-auto-columns/)
- [Grid row template](/en/utilities/grid/grid-template-rows/)
- [Grid auto-placement](/en/utilities/grid/grid-auto-flow/)
