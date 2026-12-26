---
title: "Main-axis content alignment"
description: "Align flex items or grid columns at the start, center, or end, or distribute free space between them."
---

# Main-axis content alignment

The `justify-*` classes set `justify-content`, which positions flex items along the main axis and distributes free space between them. In a grid, they position columns when the columns are narrower than the container. Use them for toolbars, headers, and navigation.

## Example

### Values

The flex container has three items. The label above each example shows the container class.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. Items are centered on narrow screens and spread to the edges from `md` up.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

For previous class names in this module and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:justify-start`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `justify-start`, `justify-center`, and `justify-end` group items at the start, center, or end.
- `justify-between` puts the outer items at the edges and distributes free space equally between items.
- `justify-around` leaves equal space on each side of every item. Each outer gap is half the gap between items.
- `justify-evenly` makes the gaps between items and at both edges equal.

### Header with a logo on the left and a menu on the right

```html
<header class="flex justify-between items-cross-center">
  <a href="/">Logo</a>
  <nav>Menu</nav>
</header>
```

The main axis follows the flex direction. With [`flex-col`](/en/utilities/flex/flex-direction/), these classes align items vertically. Use [`items-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-items/) to align along the other axis, or [`start-start` through `end-end`](/en/utilities/grid-and-flexbox-utilities/flex-align/) for both axes at once.

### Aliases

Each class has an equivalent alias: `content-main-start`, `content-main-center`, `content-main-end`, `content-main-between`, `content-main-around`, and `content-main-evenly`. Use `justify-*` in markup.

## Limitations

- These classes distribute only free space. If an item grows to fill it (`grow`, `flex-1`), alignment has no visible effect.
- `justify-start` and `justify-end` follow the writing direction. With `dir="rtl"`, the start of the row is on the right.

## See also

- [Cross-axis item alignment](/en/utilities/grid-and-flexbox-utilities/align-items/)
- [Two-axis flex alignment](/en/utilities/grid-and-flexbox-utilities/flex-align/)
- [Content alignment on both axes](/en/utilities/grid-and-flexbox-utilities/place-content/)
- [Flex direction](/en/utilities/flex/flex-direction/)
