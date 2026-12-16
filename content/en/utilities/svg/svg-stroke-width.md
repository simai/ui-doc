---
title: "Stroke width"
description: "Set SVG stroke width on a scale from 0 to 10px."
---

# Stroke width

`stroke-0` through `stroke-10` set `stroke-width` on SVG shapes. Use them for line icons, diagrams, and charts.

## Example

### Scale

Each step number gives the width in pixels when `1rem = 16px`. In the example, one drawing pixel equals one screen pixel.

:::example {id="utilities/svg/svg-stroke-width" label="Stroke width scale"}
:::

### Viewport width

A viewport prefix applies at the specified width and above. Resize the viewport: the stroke gets thicker at `md` and again at `xl`.

:::example {id="utilities/svg/svg-stroke-width-responsive" label="Responsive stroke width"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:stroke-1`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Usage

### Scale

| Class | Token | Width |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px … 9px |
| `stroke-10` | `--sf-b0` | 10px |

### Drawing scale

Stroke width uses CSS units but renders in the SVG coordinate system. If the `viewBox` is half the element’s rendered size, the stroke appears twice as thick. A 48px icon with `viewBox="0 0 24 24"` and `stroke-2` renders a 4px line.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limitations

- This family has no state prefixes.

## See also

- [Stroke color](/en/utilities/svg/svg-stroke-color/)
- [Stroke caps](/en/utilities/svg/svg-stroke-line-cap/)
- [Stroke joins](/en/utilities/svg/svg-stroke-line-join/)
