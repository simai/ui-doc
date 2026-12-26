---
title: "Flex shrink"
description: "Control whether a flex item can shrink when space is tight."
---

# Flex shrink

The `shrink` and `shrink-none` classes set `flex-shrink`, which determines whether an item can shrink below its base size when items do not fit. Use `shrink-none` for icons, avatars, buttons, and other items that need to keep their size.

## Example

### shrink and shrink-none

The three items each have a width of `w-f0` and together exceed the container width. With `shrink`, all three shrink equally. An item with `shrink-none` keeps its width, leaving its neighbors to shrink.

:::example {id="utilities/flex/flex-shrink" label="shrink and shrink-none"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:shrink`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- `shrink` allows the item to shrink. This is the default for flex items. Use the class to restore shrinking at a different viewport width.
- `shrink-none` prevents the item from shrinking below its base size.

### Icon beside long text

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">A long username that wraps</span>
</div>
```

## Limitations

- By default, a flex item cannot shrink below the width of its longest word or image. Add `min-w-0` to let it shrink below its content width. In `flex-col`, use `min-h-0`.
- The class applies only to direct children of a flex container.

## See also

- [Flex grow](/en/utilities/flex/flex-grow/)
- [Flex shorthand](/en/utilities/flex/flexibility/)
- [Flex basis](/en/utilities/flex/flex-basis/)
