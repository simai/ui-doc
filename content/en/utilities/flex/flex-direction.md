---
title: "Flex direction"
description: "Arrange flex items in a row or column, in forward or reverse order."
---

# Flex direction

The `flex-row` and `flex-col` classes set `flex-direction`, the main axis of a flex container, to a row or column. Variants with `-reverse` reverse the item order. Use them with [`flex`](/en/utilities/layout/display/) to set the direction or change it at different viewport widths.

## Example

### Row and column

All three items have the same markup order in each example. The label above each example shows the container class.

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. Items form a column on narrow screens and a row from `md` up.

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:flex-row`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `flex-row` is the default direction for a flex container. Use it to restore a row after `flex-col` at a different viewport width.
- `flex-col` stacks items vertically, as in a form, a menu, or a card list on a phone.
- `flex-row-reverse` and `flex-col-reverse` reverse the visual order. Markup order stays the same.

### Column on phones, row on wider screens

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">Filters</aside>
  <main class="md:basis-3/4">List</main>
</div>
```

Direction also determines how other classes work. With `flex-col`, the [`justify-*`](/en/utilities/grid-and-flexbox-utilities/justify-content/) classes align items vertically and the [`items-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-items/) classes align them horizontally.

## Limitations

- `flex-row` follows the writing direction. With `dir="rtl"`, a row runs right to left, and `flex-row-reverse` runs left to right.
- Variants with `-reverse` change the visual order. Keyboard focus and screen readers follow markup order. If order affects meaning, change the markup.

## See also

- [Display](/en/utilities/layout/display/)
- [Flex wrap](/en/utilities/flex/flex-wrap/)
- [Order](/en/utilities/grid-and-flexbox-utilities/order/)
- [Main-axis content alignment](/en/utilities/grid-and-flexbox-utilities/justify-content/)
