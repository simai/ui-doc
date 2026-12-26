---
title: "Cross-axis content alignment"
description: "Position lines in a wrapping flex container or rows in a grid when there is extra space along the cross axis."
---

# Cross-axis content alignment

The `content-cross-*` classes set `align-content`, which positions lines in a wrapping flex container or rows in a grid, and distributes extra space when the container is taller than its contents. Use them for fixed-height blocks with wrapping items.

## Example

### Values

This fixed-height flex container uses `flex-wrap`. Five items wrap onto two lines. The label above each example shows the container class.

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:content-cross-start`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `content-cross-start`, `content-cross-center`, and `content-cross-end` group lines at the start, center, or end.
- `content-cross-between`, `content-cross-around`, and `content-cross-evenly` distribute space between lines in the same way as [`justify-between`, `justify-around`, and `justify-evenly`](/en/utilities/grid-and-flexbox-utilities/justify-content/).
- `content-cross-stretch` stretches lines to share the available height. This is the flex container default.

### Tags in a fixed-height block

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>Label</span>
  <span>Label</span>
  <span>Label</span>
</div>
```

## Limitations

- In a flex container, the class requires [`flex-wrap`](/en/utilities/flex/flex-wrap/) or `flex-wrap-reverse`.
- Alignment requires extra height. Without a specified height, the container fits its lines with no free space to distribute.
- The `content-cross-*` classes move entire lines. Use the [`items-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-items/) classes to align items within a line.

## See also

- [Cross-axis item alignment](/en/utilities/grid-and-flexbox-utilities/align-items/)
- [Content alignment on both axes](/en/utilities/grid-and-flexbox-utilities/place-content/)
- [Flex wrap](/en/utilities/flex/flex-wrap/)
