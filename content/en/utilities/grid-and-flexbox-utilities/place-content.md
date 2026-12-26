---
title: "Content alignment on both axes"
description: "Position content horizontally and vertically in a grid or wrapping flex container with one class."
---

# Content alignment on both axes

The `content-*` classes set `place-content`, assigning a single value to `align-content` and `justify-content`. In a grid, they position columns and rows. In a wrapping flex container, they position both the items within a line and the lines themselves. Use `content-center` to center content in a fixed-height block.

## Example

### Values

This fixed-height flex container uses `flex-wrap`. The label above each example shows the container class.

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:content-center`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `content-start`, `content-center`, and `content-end` group content at the start, center, or end on both axes.
- `content-between`, `content-around`, and `content-evenly` distribute free space between items and lines on both axes.
- `content-stretch` stretches lines to share the available height. Horizontally, flex items stay at the start.

### Centering content in a block

```html
<div class="grid content-center h-f0">
  <p>Centered on both axes</p>
</div>
```

Use the [`justify-*`](/en/utilities/grid-and-flexbox-utilities/justify-content/) and [`content-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-content/) classes for single-axis alignment.

## Limitations

- Without [`flex-wrap`](/en/utilities/flex/flex-wrap/), the vertical part of the class has no effect in a flex container.
- Vertical alignment requires extra height. Without a specified height, the block has no free space to distribute vertically.
- `content-*` and `content` serve different purposes. The latter sets `display: contents` and is documented under [Display](/en/utilities/layout/display/).

## See also

- [Main-axis content alignment](/en/utilities/grid-and-flexbox-utilities/justify-content/)
- [Cross-axis content alignment](/en/utilities/grid-and-flexbox-utilities/align-content/)
- [Item alignment on both axes](/en/utilities/grid-and-flexbox-utilities/place-items/)
