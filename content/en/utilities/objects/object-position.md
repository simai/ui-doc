---
title: "Object position"
description: "Selects the visible part of an image or video when its dimensions differ from the element’s box."
---

# Object position

The `object-*` classes set `object-position`, the point where an image or video aligns within its box. Combine them with `object-cover` or `object-none` to keep the desired part of the frame visible when cropping.

## Example

### Anchor points

The same image appears at its original size (`object-none`) in identical boxes. The position class selects the visible part. The label above each example shows the position class.

:::example {id="utilities/objects/object-position" label="Nine anchor points"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:object-bottom`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

The default position is the center of the box, equivalent to `object-center`. The position becomes apparent when the image exceeds the box along at least one axis. With `object-cover`, it selects which edge to crop. With `object-none`, it selects the visible portion.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Portrait">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="Map">
```

A breakpoint prefix changes the position from that width upward, as in `object-center md:object-top`.

## Limitations

- `inline-start` and `inline-end` are logical sides. They correspond to the left and right edges in left-to-right text and switch sides with `dir="rtl"`. `object-inline-start` aligns the image to the start of the line.
- These classes apply to replaced elements such as `<img>` and `<video>`. With `object-fill`, position has no effect because the image fills the entire box.
- This family has no state prefixes.

## See also

- [Object fit](/en/utilities/objects/object-fit/)
