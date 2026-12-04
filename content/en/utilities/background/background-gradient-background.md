---
title: "Background gradient"
description: "Set gradient stop colors from theme roles using the gr1-, gr2-, and gr3- classes."
---

# Background gradient

`gr1-*`, `gr2-*`, and `gr3-*` set the first, second, and third background gradient colors. A type class draws the gradient: `gr-line-*`, `gr-radial-*`, `gr-conic-*`, or `bg-gradient-to-*`. Use these classes to take the stop colors from theme roles.

## Example

### Two stops

Each sample shows a `gr-line-2` linear gradient with a different color pair. The classes appear below it.

:::example {id="utilities/background/background-gradient-background" label="gr1- and gr2- with gr-line-2"}
:::

### Three stops

The same three colors in linear, radial, and conic gradients.

:::example {id="utilities/background/background-gradient-background-three" label="gr1-, gr2-, and gr3- with three-stop gradients"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: none.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Usage

### How it works

The color class sets a variable that the gradient type reads:

| Color class | Variable | Stop |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | First |
| `gr2-*` | `--sf-gradient--color-2` | Second |
| `gr3-*` | `--sf-gradient--color-3` | Third |

`from-*`, `via-*`, and `to-*` write to the same variables. Choose one notation and use it consistently on the page.

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### Available colors

Available values include `transparent`, `current`, `inherit`, the `surface-0` through `surface-2` surfaces, `on-surface`, the `primary`, `secondary`, and `tertiary` accents and their containers, and the `success` and `warning` statuses.

## Limitations

- A color class requires a gradient type to draw a gradient.
- Gradient variables inherit. A nested element with a gradient type but no colors uses its parent’s colors.
- This family has no breakpoint or state prefixes.

## See also

- [Gradient type](/en/utilities/background/background-gradient-type/)
- [Gradient stops](/en/utilities/background/background-gradient-stops/)
- [Background clip](/en/utilities/background/background-clip/)
