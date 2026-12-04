---
title: "Order"
description: "Change the visual order of a flex or grid item while preserving markup order."
---

# Order

The `order-*` classes set `order`, which determines an item’s visual position among its flex or grid neighbors. Items with smaller numbers appear first. Use the classes to rearrange items at different viewport widths while preserving markup order.

## Example

### Item order

Items are numbered in markup order. Each item shows its class beside its number. An item without a class has an order of `0`.

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 through order-last and order-none"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. Item 1 appears last on narrow screens and first from `md` up.

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:order-1`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `order-1` through `order-12` set the order relative to neighboring items. Items with the same number appear in markup order.
- `order-first` places the item first. `order-last` places it last.
- `order-none` restores the default order (`0`). Use it to override `order-*` at a different viewport width.

### Image below text on phones

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="Photo">
  <p>Text that appears first on phones</p>
</div>
```

## Limitations

- These classes change the visual order. Keyboard focus and screen readers follow markup order, so rearrange links and form fields in the markup.
- The class applies only to direct children of a flex or grid container.

## See also

- [Flex direction](/en/utilities/flex/flex-direction/)
- [Grid auto-placement](/en/utilities/grid/grid-auto-flow/)
