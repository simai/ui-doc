---
title: "Item alignment on both axes"
description: "Align grid items horizontally and vertically within their cells with one class."
---

# Item alignment on both axes

The `items-*` classes set `place-items`, assigning a single value to `align-items` and `justify-items` to align each item inside its grid cell. Use `items-center` to center cell contents.

## Example

### Values

This fixed-height grid has three columns. The label above each example shows the container class.

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:items-start`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `items-start`, `items-center`, and `items-end` place items at the start, center, or end of their cells along both axes and preserve their sizes.
- `items-stretch` stretches items to fill their cells. This is the grid default.

### Centering icons in cells

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="First">
  <img src="2.svg" alt="Second">
  <img src="3.svg" alt="Third">
  <img src="4.svg" alt="Fourth">
</div>
```

Use the [`items-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-items/) and [`items-main-*`](/en/utilities/grid-and-flexbox-utilities/justify-items/) classes for single-axis alignment.

## Limitations

- In a flex container, only the cross-axis part takes effect. `flex items-center` aligns items along the cross axis like `items-cross-center`. Use the [`justify-*`](/en/utilities/grid-and-flexbox-utilities/justify-content/) classes to position items along the main axis.

## See also

- [Cross-axis item alignment](/en/utilities/grid-and-flexbox-utilities/align-items/)
- [Inline-axis grid item alignment](/en/utilities/grid-and-flexbox-utilities/justify-items/)
- [Alignment for one item on both axes](/en/utilities/grid-and-flexbox-utilities/place-self/)
