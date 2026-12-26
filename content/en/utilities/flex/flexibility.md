---
title: "Flex shorthand"
description: "Control growth, shrinking, and initial size with one class."
---

# Flex shorthand

The `flex-*` classes set the `flex` shorthand, which controls a flex item’s growth, shrinking, and base size together. Use them in place of separate `grow`, `shrink`, and `basis-*` classes for common combinations.

## Example

### Growth

Each of the three items has a different text length and uses the same class. With `flex-1`, the items have equal widths. With `flex-auto`, the item with longer text stays wider. With `flex-initial`, the items keep their sizes and leave free space.

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto, and flex-initial"}
:::

### Shrinking

The items together are wider than the container. An item with `flex-none` or `flex-content` retains the width of its text. An item with `flex-initial` shrinks and its text wraps.

:::example {id="utilities/flex/flexibility-none" label="flex-none, flex-content, and flex-initial in a narrow container"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:flex-1`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

| Class | Grows | Shrinks | Starting size |
| :--- | :--- | :--- | :--- |
| `flex-1` | Yes | Yes | Zero, so items share space equally |
| `flex-auto` | Yes | Yes | Own size |
| `flex-content` | Yes | No | Own size |
| `flex-initial` | No | Yes | Own size |
| `flex-none` | No | No | Own size |

`flex-initial` restores the default for a flex item. Use it to reset the item at a different viewport width.

### Equal-width columns

```html
<div class="flex gap-2">
  <div class="flex-1">Column</div>
  <div class="flex-1">Column with long text</div>
  <div class="flex-1">Column</div>
</div>
```

### Sidebar and main content

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">Fixed-width panel</aside>
  <main class="flex-1 min-w-0">Main area</main>
</div>
```

## Limitations

- These classes apply only to direct children of a flex container.
- `flex-1` cannot shrink an item below the width of its longest word or image. Add `min-w-0` to allow this.
- On this page, `flex` is a property value on an item. The `flex` class that creates a flex container is documented under [Display](/en/utilities/layout/display/).

## See also

- [Flex grow](/en/utilities/flex/flex-grow/)
- [Flex shrink](/en/utilities/flex/flex-shrink/)
- [Flex basis](/en/utilities/flex/flex-basis/)
- [Display](/en/utilities/layout/display/)
