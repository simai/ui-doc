---
title: "Scale"
description: "Scale an element uniformly or along one axis for hover feedback and entrance effects."
---

# Scale

`scale-*` classes shrink or enlarge an element about its center, preserving its space in the layout. Use them for hover feedback on cards and buttons, entrance effects, or compression along one axis.

## Example

### Scale

The dashed outline shows the unscaled element. Each sample is labeled with its class.

:::example {id="utilities/transform/transform-scale" label="Scale steps"}
:::

### Single axis

`scale-x-*` changes only the width. `scale-y-*` changes only the height.

:::example {id="utilities/transform/transform-scale-axis" label="Scale along one axis"}
:::

### On hover

The `hover:` prefix scales the element while the pointer is over it. Hover over the samples. `transition-transform` smooths the motion.

:::example {id="utilities/transform/transform-scale-hover" label="Scale on hover"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — `hover:`. Example: `hover:scale-0`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Scale

The step number identifies a preset rather than a multiplier. Steps below 1 shrink the element. Steps above 1 enlarge it.

| Step | Scaling |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

`scale-*`, `scale-x-*`, and `scale-y-*` use the same steps. `scale-2` or `scale-3` is enough for hover feedback. `scale-1/2` works for a pressed effect.

```html
<div class="transition-transform hover:scale-2">Card</div>
```

### Hide and show

`scale-0` shrinks the element to a point while retaining its layout space and exposing it to screen readers. Combine the transform with [visibility](/en/utilities/layout/visibility/) when you need to hide it completely.

## Limitations

- Rotation, scale, skew, and translation classes each set the entire `transform` property. Only one takes effect on an element, so `rotate-45 scale-2` cannot apply both rotation and scaling. Only `x` and `y` translations combine.
- Transforms preserve the original layout positions. An enlarged or rotated element can overlap its neighbors.
- Enlarging stretches the rendered element. At `scale-4`, small text and fine lines can appear blurry.
- Only the `hover:` prefix is available. There are no viewport prefixes.

## See also

- [Transform origin](/en/utilities/transform/transform-origin/)
- [Rotate](/en/utilities/transform/transform-rotate/)
- [Transition property](/en/utilities/animation/animation-transition-property/)
