---
title: "Stroke color"
description: "Set SVG stroke colors using theme border roles."
---

# Stroke color

`stroke-*` classes set `stroke`, the outline color of SVG shapes, using theme border roles. Use them for line icons, diagrams, and charts.

## Example

### Roles

:::example {id="utilities/svg/svg-stroke-color" label="Stroke colors"}
:::

### On hover

Hover over the circle to change its stroke to the `primary` color.

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — `hover:`. Example: `hover:stroke-transparent`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Usage

### Choose a role

| Class | Role |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | Subtle border: `--sf-outline-variant` |
| `stroke-outline` | Prominent border: `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | Accent role border, such as `--sf-primary-outline` |
| `stroke-error`, `stroke-warning`, `stroke-success` | Status role border |
| `stroke-current` | Text color |
| `stroke-transparent` | No visible stroke |

Stroke colors use border roles (`--sf-outline-*`). For example, `stroke-primary` matches the border of an accent field, which can differ from `fill-primary`.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limitations

- This family has no viewport prefixes.

## See also

- [Stroke width](/en/utilities/svg/svg-stroke-width/)
- [Fill color](/en/utilities/svg/svg-fill-color/)
- [Border color](/en/utilities/border/border-color/)
