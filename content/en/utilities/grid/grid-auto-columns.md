---
title: "Implicit grid column width"
description: "Set the width of columns the grid creates outside its template."
---

# Implicit grid column width

The `auto-cols-*` classes set `grid-auto-columns`, the width of columns the grid creates outside its template. Use them with `grid-flow-col` when the number of items determines the number of columns, as in a toolbar, a tab list, or a row of cards.

## Example

### Column width

This grid uses `grid-flow-col` without a column template, so each item gets its own column. The label above each example shows the container class.

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:auto-cols`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `auto-cols` sizes columns to their content and distributes free space among them. This is the default.
- `auto-cols-min` sizes columns to the longest word. Text wraps, giving columns their narrowest width.
- `auto-cols-max` sizes columns to unwrapped text and leaves excess space unused.
- `auto-cols-fr` makes all columns equally wide, regardless of how many there are.

### Equal-width buttons

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">Back</button>
  <button type="button">Save draft</button>
  <button type="button">Next</button>
</div>
```

## Limitations

- These classes apply only to columns outside the template. With `grid-col-*`, they affect columns that items add to the right of the template.

## See also

- [Grid auto-placement](/en/utilities/grid/grid-auto-flow/)
- [Implicit grid row height](/en/utilities/grid/grid-auto-rows/)
- [Grid column template](/en/utilities/grid/grid-template-columns/)
