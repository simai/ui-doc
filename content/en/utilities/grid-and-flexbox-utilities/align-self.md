---
title: "Cross-axis alignment for one item"
description: "Align one flex or grid item independently of its neighbors along the cross axis."
---

# Cross-axis alignment for one item

The `self-cross-*` classes set `align-self`, which positions one item along the cross axis independently of the container’s [`items-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-items/) setting. Use them to position one item differently, such as a button at the bottom of a card or an icon in a top corner.

## Example

### Values

The container uses `items-cross-stretch`. The outer items stretch to the full height, while the middle item uses its own alignment class.

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:self-cross-auto`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `self-cross-auto` follows the container’s alignment setting. This is the default. Use it to override `self-cross-*` at a different viewport width.
- `self-cross-start`, `self-cross-center`, and `self-cross-end` place the item at the start, center, or end and preserve its height.
- `self-cross-stretch` stretches the item to fill the line height.
- `self-cross-baseline` aligns the item’s text baseline with that of its baseline-aligned neighbors.

### Button that keeps its size

```html
<div class="flex gap-2">
  <p>Long description that spans several lines.</p>
  <button class="self-cross-start" type="button">Learn more</button>
</div>
```

## Limitations

- The class applies to a direct child of a flex or grid container.
- With [`flex-col`](/en/utilities/flex/flex-direction/), the cross axis is horizontal and the class aligns the item across the width.

## See also

- [Cross-axis item alignment](/en/utilities/grid-and-flexbox-utilities/align-items/)
- [Inline-axis alignment for one grid item](/en/utilities/grid-and-flexbox-utilities/justify-self/)
- [Alignment for one item on both axes](/en/utilities/grid-and-flexbox-utilities/place-self/)
