---
title: "Alignment for one item on both axes"
description: "Align one grid item horizontally and vertically within its cell with one class."
---

# Alignment for one item on both axes

The `self-*` classes set `place-self`, assigning a single value to `align-self` and `justify-self` to position one grid item independently of the container’s [`items-*`](/en/utilities/grid-and-flexbox-utilities/place-items/) setting. Use them to place an item in a corner or in the center of its cell.

## Example

### Values

The grid has a single fixed-height cell. The label above each example shows the item class.

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:self-auto`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `self-auto` follows the container’s alignment setting. This is the default. Use it to override `self-*` at a different viewport width.
- `self-start`, `self-center`, and `self-end` place the item at the start, center, or end on both axes and preserve its size.
- `self-stretch` stretches the item to fill its cell.

### Tag in the corner of a card

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="Photo">
  <span class="row-start-1 col-start-1 self-start">New</span>
</div>
```

## Limitations

- In a flex container, only the `align-self` part takes effect. The class aligns the item along the cross axis like [`self-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-self/).
- Apply the class to the item itself.

## See also

- [Item alignment on both axes](/en/utilities/grid-and-flexbox-utilities/place-items/)
- [Cross-axis alignment for one item](/en/utilities/grid-and-flexbox-utilities/align-self/)
- [Inline-axis alignment for one grid item](/en/utilities/grid-and-flexbox-utilities/justify-self/)
