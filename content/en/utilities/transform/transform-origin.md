---
title: "Transform origin"
description: "Set the point around which an element rotates, scales, or skews: its center, a side, or a corner."
---

# Transform origin

`origin-*` classes set `transform-origin`, the point that stays fixed during rotation, scaling, or skewing. The default origin is the center. Use these classes to rotate an element around a corner or expand it from an edge, such as a dropdown opening from its trigger.

## Example

### Rotation

Each sample is rotated 15° (`rotate-15`). The dashed outline marks its original position. Each label gives the origin class for the corner or side that stays fixed.

:::example {id="utilities/transform/transform-origin" label="Rotation origin"}
:::

### Scaling

Each sample scales down (`scale-1/4`) toward a different origin.

:::example {id="utilities/transform/transform-origin-scale" label="Scaling origin"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose an origin

| Class | Origin |
| :--- | :--- |
| `origin-center` | Center (default) |
| `origin-top`, `origin-bottom` | Midpoint of the top or bottom edge |
| `origin-inline-start`, `origin-inline-end` | Midpoint of the left or right edge |
| `origin-top-inline-start`, `origin-top-inline-end` | Top left or top right corner |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | Bottom left or bottom right corner |

### Expand a menu from its trigger

Scale a menu below its trigger from the top edge so it grows downward from the button:

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## Limitations

- `inline-start` and `inline-end` use the physical sides `left` and `right`. They keep those positions in right-to-left layouts.
- An origin alone does not move the element. Combine it with rotation, scaling, or skewing.
- This family has no viewport or state prefixes.

## See also

- [Rotate](/en/utilities/transform/transform-rotate/)
- [Scale](/en/utilities/transform/transform-scale/)
- [Skew](/en/utilities/transform/transform-skew/)
