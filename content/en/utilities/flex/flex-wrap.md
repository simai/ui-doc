---
title: "Flex wrap"
description: "Allow flex items to wrap onto new lines when they no longer fit."
---

# Flex wrap

The `flex-wrap`, `flex-wrap-reverse`, and `flex-nowrap` classes set `flex-wrap`, which determines whether flex items stay on one line or wrap onto additional lines. Use `flex-wrap` for groups of tags, buttons, or cards with a variable item count.

## Example

### Wrapping and single-line layouts

Seven equal-width items share a narrow container. The label above each example shows the container class. Without wrapping, the items overflow and the container scrolls.

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. Items wrap on narrow screens and stay on one line from `md` up.

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:flex-wrap`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `flex-nowrap` keeps items on one line. This is the flex container default. Items shrink or overflow if they cannot shrink enough.
- `flex-wrap` adds lines below the first line.
- `flex-wrap-reverse` adds lines above the first line.

### Group of tags

```html
<ul class="flex flex-wrap gap-1">
  <li>Design</li>
  <li>Development</li>
  <li>Documentation</li>
</ul>
```

Use the [`gap-*`](/en/utilities/grid-and-flexbox-utilities/gap/) classes to set gaps between items and lines. Use [`content-cross-*`](/en/utilities/grid-and-flexbox-utilities/align-content/) to align lines within the container.

## Limitations

- The line alignment classes `content-cross-*` require wrapping. A container without wrapping has only one line to lay out.
- `flex-wrap-reverse` changes the visual order. Keyboard focus and screen readers follow markup order.

## See also

- [Flex direction](/en/utilities/flex/flex-direction/)
- [Flex basis](/en/utilities/flex/flex-basis/)
- [Gaps between items](/en/utilities/grid-and-flexbox-utilities/gap/)
