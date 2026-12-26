---
title: "Stroke joins"
description: "Set the shape of corners where SVG stroke segments meet."
---

# Stroke joins

`linejoin-*` classes set `stroke-linejoin`, the shape of a corner joining SVG stroke segments. Use `linejoin-round` for soft line icons or `linejoin-bevel` to cut off protruding sharp corners.

## Example

### Shapes

The same acute angle with a thick stroke.

:::example {id="utilities/svg/svg-stroke-line-join" label="Stroke join shapes"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose a shape

| Class | Corner |
| :--- | :--- |
| `linejoin-miter` | Sharp (default) |
| `linejoin-round` | Rounded |
| `linejoin-bevel` | Beveled |
| `linejoin-miter-clip` | Sharp, clipped if the point extends too far |
| `linejoin-arcs` | Extends the curves of the segments with arcs |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

The property is inherited. Apply the class to `<svg>` to affect every shape inside it.

## Limitations

- Browser support for `linejoin-miter-clip` and `linejoin-arcs` varies. In Chromium they have no effect and the corner renders as `linejoin-miter`.
- This family has no viewport or state prefixes.

## See also

- [Stroke caps](/en/utilities/svg/svg-stroke-line-cap/)
- [Stroke width](/en/utilities/svg/svg-stroke-width/)
