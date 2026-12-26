---
title: "Flex grow"
description: "Control whether a flex item can take up free space in its container."
---

# Flex grow

The `grow` and `grow-none` classes set `flex-grow`, which determines whether a flex item can grow to fill free space along the main axis. Use `grow` when one item should fill the space left by its neighbors.

## Example

### grow and grow-none

The label above each example shows which items have the class.

:::example {id="utilities/flex/flex-grow" label="grow and grow-none"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. The middle item grows from `md` up.

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:grow`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `grow` lets the item take up free space. When several items have `grow`, they share the extra space equally in addition to their own content widths.
- `grow-none` keeps the item at its own size. This is the default. Use the class to override `grow` at a different viewport width.

### Field and button on one row

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="Search">
  <button type="button">Find</button>
</div>
```

To make items equally wide regardless of their content, use [`flex-1`](/en/utilities/flex/flexibility/). It combines growth with a zero flex basis.

## Limitations

- The class applies only to direct children of a flex container.
- `grow` sets no upper limit on width. Add `max-w-*` to cap the item’s width.

## See also

- [Flex shorthand](/en/utilities/flex/flexibility/)
- [Flex shrink](/en/utilities/flex/flex-shrink/)
- [Flex basis](/en/utilities/flex/flex-basis/)
