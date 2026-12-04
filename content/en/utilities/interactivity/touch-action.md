---
title: "Touch actions"
description: "Choose which touchscreen gestures the browser handles, including scrolling on either axis and zooming."
---

# Touch actions

`touch-*` classes set `touch-action` to specify which gestures the browser handles itself, such as horizontal scrolling, vertical scrolling, or pinch zoom. Page scripts receive the remaining gestures. Use these classes for maps, carousels, drawing areas, and sliders.

## Example

Swipe across the area in different directions on a touchscreen or in touch emulation mode in developer tools. These classes do not affect the mouse.

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

| Class | Gestures handled by the browser |
| :--- | :--- |
| `touch-auto` | All gestures |
| `touch-none` | None. The script receives all gestures. |
| `touch-pan-x` | Horizontal scrolling |
| `touch-pan-y` | Vertical scrolling |
| `touch-pan-left`, `touch-pan-right` | Scrolling that starts to the left or right |
| `touch-pan-up`, `touch-pan-down` | Scrolling that starts upward or downward |
| `touch-pinch-zoom` | Pinch zoom |
| `touch-manipulation` | Scrolling and pinch zoom, without double-tap zoom |

Horizontal carousel with vertical page scrolling:

```html
<div class="touch-pan-y">…slides advanced by the script…</div>
```

Map or drawing area where a script handles every gesture:

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation` removes the delay the browser uses to detect a double tap.

## Limitations

- Applying `touch-none` to a large block prevents users from scrolling or zooming the page while touching that block.
- Browser support varies for `pan-left`, `pan-right`, `pan-up`, `pan-down`, and `pinch-zoom`. Test on your target devices.
- This family has no breakpoint or state prefixes.

## See also

- [Pointer events](/en/utilities/forms/pointer-events/)
- [Overscroll behavior](/en/utilities/overscroll/overscroll-behavior/)
