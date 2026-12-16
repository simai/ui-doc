---
title: "Box shadow color"
description: "Colored element shadows are being retired on 2027-01-01. Learn how to use neutral shadows instead."
---

# Box shadow color

SIMAI Framework is retiring `shadow-{color}` after **2027-01-01** without a replacement. The shadow system uses neutral shadows. A colored glow suggests focus or status, so use a [ring](/en/utilities/outline/ring/) for focus and the element’s own color for status. Until that date, the class still colors both shadow layers drawn by [element shadow](/en/utilities/shadows/element-shadow/) classes. Avoid these color classes in new markup.

## Example

### Color over a surface shadow

Each sample lists its color class underneath. The `shadow-overlay` class draws the shadow.

:::example {id="utilities/shadows/element-color" label="Shadow colors"}
:::

### States

A prefix changes the shadow color only in the matching state. Hover over the button, then press and hold it.

:::example {id="utilities/shadows/element-color-states" label="hover: and active:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: `active:`, `hover:`. Example: `active:shadow-primary`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## Usage

Choose a treatment for the purpose the colored shadow served:

| Purpose | Treatment |
| :--- | :--- |
| Highlight a selected card | `primary-container` fill or a border in a role color |
| Indicate focus | [Ring](/en/utilities/outline/ring/) |
| Indicate status (error or success) | Color the element’s background, border, or icon |
| Raise an accent button | Neutral `shadow-raised` shadow |

For the shadow class migration table, see [How to update a project](/en/guide/connection/updating/#new-shadow-names).

## Limitations

- This class only changes `--sf-shadow-key-color` and `--sf-shadow-ambient-color` on the element. Pair it with a shadow class to draw the shadow.
- This color does not affect [drop shadows](/en/utilities/shadows/drop-shadow/). Their separate color classes are being retired on the same date.

## See also

- [Box shadow](/en/utilities/shadows/element-shadow/)
- [Surfaces and shadows](/en/guide/colour/elevation/)
