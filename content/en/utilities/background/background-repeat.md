---
title: "Background repeat"
description: "Choose whether a background image repeats horizontally, vertically, in both directions, or not at all."
---

# Background repeat

`bg-repeat*` sets `background-repeat`. Use these classes to repeat a tile or display a single image without repetition.

## Example

The samples use the same tile. Its width does not divide evenly into the sample width. `bg-repeat` clips the edge tiles, `bg-repeat-space` spaces whole tiles apart, and `bg-repeat-round` scales them.

:::example {id="utilities/background/background-repeat" label="Repeat classes"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:bg-repeat`.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

### Choosing a utility

| Class | Tiling behavior |
| :--- | :--- |
| `bg-repeat` | Repeat on both axes, clipping edge tiles (browser default) |
| `bg-repeat-x` | One horizontal row |
| `bg-repeat-y` | One vertical column |
| `bg-repeat-none` | One image without repetition |
| `bg-repeat-space` | Whole tiles with equal gaps |
| `bg-repeat-round` | Whole tiles scaled to fill the element |

### Single image

For an illustration or icon, combine `bg-repeat-none` with position and size classes:

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

A breakpoint prefix applies from that width upward, for example `md:bg-repeat-none`.

## Limitations

- If an image is larger than the element, `bg-repeat` and `bg-repeat-space` both produce a single clipped tile.
- This family has no state prefixes.

## See also

- [Background size](/en/utilities/background/background-size/)
- [Background position](/en/utilities/background/background-position/)
- [Background pattern](/en/utilities/background/background-pattern/)
