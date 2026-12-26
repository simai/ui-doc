---
title: "Inline-axis grid item alignment"
description: "Align all grid items horizontally within their cells."
---

# Inline-axis grid item alignment

The `items-main-*` classes set `justify-items`, which positions each grid item at the start, center, or end of its cell horizontally, or stretches it to fill the width. Use them when items are narrower than their columns and should keep their widths.

## Example

### Values

The grid has three columns. Each item is as wide as its text. The label above each example shows the container class.

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:items-main-start`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `items-main-stretch` stretches items to fill the cell width. This is the default. Use the class to restore it at a different viewport width.
- `items-main-start`, `items-main-center`, and `items-main-end` place items at the start, center, or end of their cells and preserve their widths.

### Centering buttons in columns

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">One</button>
  <button type="button">Two</button>
  <button type="button">Three</button>
</div>
```

Use the [`self-main-*`](/en/utilities/grid-and-flexbox-utilities/justify-self/) classes to align one item, or [`items-*`](/en/utilities/grid-and-flexbox-utilities/place-items/) to align on both axes at once.

## Limitations

- These classes apply only to grids. Flex containers ignore `justify-items`. Use the [`justify-*`](/en/utilities/grid-and-flexbox-utilities/justify-content/) classes to position flex items along the main axis.
- The start of a cell follows the writing direction. With `dir="rtl"`, `items-main-start` aligns items at the right edge.

## See also

- [Inline-axis alignment for one grid item](/en/utilities/grid-and-flexbox-utilities/justify-self/)
- [Cross-axis item alignment](/en/utilities/grid-and-flexbox-utilities/align-items/)
- [Item alignment on both axes](/en/utilities/grid-and-flexbox-utilities/place-items/)
