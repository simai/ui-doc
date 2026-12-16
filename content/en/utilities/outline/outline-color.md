---
title: "Outline color"
description: "Set the outline color with a theme role, including on hover, focus, and press."
---

# Outline color

The `outline-{color}` classes set `outline-color`. The outline draws outside the border without taking up layout space. Pair an outline color with width and style classes to highlight an element without shifting its neighbors.

## Example

### Roles

Each sample lists its color class underneath. The `outline outline-2` classes enable the outline and `outline-offset-2` moves it away from the border.

:::example {id="utilities/outline/outline-color" label="Outline color roles"}
:::

### States

A prefix applies the color only in the matching state. Hover over the first button, press Tab to focus the second, and press and hold the third.

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible:, and active:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: `active:`, `focus-visible:`, `focus:`, `hover:`. Example: `active:outline-transparent`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## Usage

| Use case | Class |
| :--- | :--- |
| Subtle outline | `outline-outline-variant` |
| Prominent neutral outline | `outline-outline` |
| Highlight or selection | `outline-primary` |
| Status | `outline-error`, `outline-warning`, `outline-success` |
| Text color | `outline-current` |
| Invisible outline | `outline-transparent` |

An element’s default outline style is `none`. The core `outline` class enables a solid 1px `outline-variant` outline. Use a color class to override its color and a [width](/en/utilities/outline/outline-width/) class to change its width.

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">Selected card</div>
```

### Focus

The core draws keyboard focus (`:focus-visible`) with an outline based on the `--sf-focus--*` tokens. Use `focus-visible:outline-*` to change this color on one element. Change the tokens for a project-wide adjustment.

## Limitations

- `focus:` also responds to mouse clicks. Use `focus-visible:` for keyboard focus.
- This family has no viewport-width prefixes.
- In modern browsers the outline follows the element’s rounded corners. In older browsers it stays rectangular.

## See also

- [Outline width](/en/utilities/outline/outline-width/)
- [Outline style](/en/utilities/outline/outline-style/)
- [Outline offset](/en/utilities/outline/outline-offset/)
- [Focus](/en/guide/size-and-type/focus/)
