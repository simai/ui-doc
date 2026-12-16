---
title: "Cross-axis item alignment"
description: "Align flex or grid items at the start, center, end, or baseline of the cross axis, or stretch them to fill the available height."
---

# Cross-axis item alignment

The `items-cross-*` classes set `align-items`, which aligns items along the cross axis. In a flex row, items align vertically. In a grid, items align vertically inside their cells. Use these classes to center an icon beside its label or keep cards from stretching to the height of their neighbors.

## Example

### Values

This flex container has a fixed height. The second item contains two lines of text. The label above each example shows the container class.

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### Baseline

The text has different font sizes. Center alignment lines up the centers of the items. Baseline alignment lines up the text within them.

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center and items-cross-baseline"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:items-cross-start`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `items-cross-stretch` stretches items to fill the line height. This is the default. Use the class to restore it at a different viewport width.
- `items-cross-start`, `items-cross-center`, and `items-cross-end` place items at the start, center, or end and preserve their heights.
- `items-cross-baseline` lines up text baselines. Use it for a label beside a large number or form fields whose labels use different font sizes.

### Icon and label

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  Profile
</a>
```

Use the [`self-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-self/) classes to align one item. Use the [`items-*`](/en/utilities/grid-and-flexbox-utilities/place-items/) classes to set alignment on both axes at once.

## Limitations

- With [`flex-col`](/en/utilities/flex/flex-direction/), the cross axis is horizontal and these classes align items across the width.
- `items-cross-stretch` cannot stretch an item with an explicit height.

## See also

- [Cross-axis alignment for one item](/en/utilities/grid-and-flexbox-utilities/align-self/)
- [Main-axis content alignment](/en/utilities/grid-and-flexbox-utilities/justify-content/)
- [Item alignment on both axes](/en/utilities/grid-and-flexbox-utilities/place-items/)
