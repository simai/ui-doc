---
title: "Inline-axis alignment for one grid item"
description: "Align one grid item horizontally within its cell."
---

# Inline-axis alignment for one grid item

The `self-main-*` classes set `justify-self`, which positions one grid item horizontally within its cell independently of the container’s [`items-main-*`](/en/utilities/grid-and-flexbox-utilities/justify-items/) setting. Use them to align an item differently from its neighbors.

## Example

### Values

The grid has one column. The item is as wide as its text. The label above each example shows the item class.

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:self-main-auto`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `self-main-auto` follows the container’s alignment setting. This is the default. Use it to override `self-main-*` at a different viewport width.
- `self-main-start`, `self-main-center`, and `self-main-end` place the item at the start, center, or end of its cell and preserve its width.
- `self-main-stretch` stretches the item to fill the cell width.

### Button at the end of a form

```html
<form class="grid gap-2">
  <label>First name <input type="text"></label>
  <button class="self-main-end" type="submit">Send</button>
</form>
```

## Limitations

- The class applies only to grids. Flex containers ignore `justify-self`. Use a `m-inline-start-auto` margin to push a single flex item to the end of a row.
- The start of a cell follows the writing direction. With `dir="rtl"`, `self-main-start` aligns items at the right edge.

## See also

- [Inline-axis grid item alignment](/en/utilities/grid-and-flexbox-utilities/justify-items/)
- [Cross-axis alignment for one item](/en/utilities/grid-and-flexbox-utilities/align-self/)
- [Alignment for one item on both axes](/en/utilities/grid-and-flexbox-utilities/place-self/)
