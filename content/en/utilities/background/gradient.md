---
title: "Gradients"
description: "Six gradients for page elements, including glows, tints, banners, covers, caption scrims, and fading edges."
---

# Gradients

Use gradients to highlight parts of a page while keeping text readable. Add a glow behind a hero, a subtle tint under a section header, a colorful pricing banner, a placeholder cover, a scrim behind a photo caption, or a fading edge on long text. Each treatment takes one `gradient-<type>` class. Its palette tones and opacity steps adapt to light and dark themes. The gradient sits over the element’s solid background.

For gradients with custom stops, see [Gradient type](/en/utilities/background/background-gradient-type/) and [Gradient stops](/en/utilities/background/background-gradient-stops/).

## Example

### Six types

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### Color and direction

Set the main color with `gradient-color-<hue>`, the second color with `gradient-to-<hue>`, and the direction with `gradient-dir-<side>`. The default colors are the theme’s primary and tertiary colors.

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### Strength

The translucent treatments (`gradient-glow` and `gradient-tint`) have four opacity levels: 8, 12, 16 (the default), and 24. Use 8 or 12 behind text.

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### Caption over an image

`gradient-scrim` gradually darkens the bottom of a photo to keep a white caption readable. `gradient-scrim-plate` provides a solid dark background for a short caption.

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim and gradient-scrim-plate"}
:::

## Classes

| Class | Behavior |
|:---|:---|
| `gradient-glow` | Two soft, translucent patches of color in the upper corners for heroes and empty states |
| `gradient-glow-spot` | With `gradient-glow`, draws one round spot (`--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size`) |
| `gradient-tint` | Translucent tint that starts at an edge and fades over `--sf-gradient--tint-size` |
| `gradient-duo` | Opaque gradient between two tones. Text, icons, and buttons inside automatically use white |
| `gradient-cover` | Single-hue gradient with text in a matching tone for placeholder covers. Light in the light theme and dark in the dark theme |
| `gradient-scrim` | Darkens the area behind a white caption on an image |
| `gradient-scrim-plate` | With `gradient-scrim`, draws a solid dark plate in place of the gradient |
| `gradient-fade` | Mask that fades an element’s edge over `--sf-gradient--fade-size` |
| `gradient-text` | Fills text with a gradient |
| `gradient-color-<hue>` | Main color: `primary`, `secondary`, `tertiary`, or a palette hue (`red` through `gray`). Equivalent to `sf-hue-<hue>` |
| `gradient-to-<hue>` | Second gradient color |
| `gradient-strength-8`, `-12`, `-16`, `-24` | Strength of translucent treatments |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Gradient direction |

## Variables

| Variable | Controls |
|:---|:---|
| `--sf-gradient--angle` | Gradient angle. The `gradient-dir-*` classes change this value |
| `--sf-gradient--strength` | Strength of translucent treatments, default 16 |
| `--sf-gradient--tint-size` | Distance over which `gradient-tint` fades |
| `--sf-gradient--fade-size` | Width of the fading edge for `gradient-fade` |
| `--sf-gradient--scrim-ramp` | Height of the gradual transition in `gradient-scrim` |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | Position and size of the `gradient-glow-spot` patch |

## Usage

| Use case | Class |
|:---|:---|
| Hero or empty state | `gradient-glow` |
| Section header or settings card | `gradient-tint` |
| Colorful pricing or call-to-action banner | `gradient-duo` |
| Cover without a photo or placeholder at least 64 px wide | `gradient-cover` |
| Caption over a photo | `gradient-scrim` |
| Hint that truncated text continues | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## Limitations

- A gradient sets `background-image`, replacing any background image on the same element. Put the photo in a separate element beneath `gradient-scrim`.
- Translucent treatments draw over the element’s background. Give it a solid background such as `bg-surface-page` or `bg-surface-container`.
- Keep avatars flat. Use `gradient-cover` for placeholders 64 px or larger.

## See also

- [Gradient type](/en/utilities/background/background-gradient-type/)
- [Gradient stops](/en/utilities/background/background-gradient-stops/)
- [Background color](/en/utilities/background/background-color/)
