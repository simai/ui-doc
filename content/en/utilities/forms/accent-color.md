---
title: "Accent color"
description: "Use a theme role to color a checked checkbox, selected radio button, or filled slider track."
---

# Accent color

`accent-*` classes set `accent-color`, which browsers use for checked checkboxes, selected radio buttons, filled slider tracks, and progress bars. Use them to match native form controls to the interface.

## Example

### Color roles

Each caption shows the class on the checkbox and radio button above it. `accent-current` uses the control’s text color, so the example also includes a text color class.

:::example {id="utilities/forms/accent-color" label="Accent colors by role"}
:::

### Hover

The `hover:` prefix changes the color while the pointer is over the control. Hover over the checkbox and slider.

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: `hover:`. For example: `hover:accent-transparent`.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Usage

This property is inherited. A class on a control affects that control, while a class on a wrapper affects all checkboxes and radio buttons inside. The browser chooses a legible checkmark color for the accent.

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  Receive notifications
</label>
```

Use status roles for actions such as accepting terms (`accent-success`) or confirming a dangerous action (`accent-error`). Use `accent-primary` for ordinary selections. Roles adapt to the theme, so one class works in light and dark themes.

## Limitations

- `accent-color` applies to browser-rendered controls: `checkbox`, `radio`, `range`, and `progress`. Controls with `appearance-none` and Framework components with custom markup need their own color styles.
- The browser determines the mark shape, border thickness, and size. The class changes only the color.
- `accent-transparent` makes the checkmark transparent, hiding the checked state. Provide another visible selection cue if you use it.

## See also

- [Native appearance](/en/utilities/forms/appearance/)
- [Caret color](/en/utilities/forms/caret-color/)
- [Text color](/en/utilities/text-formatting/text-color/)
- [Checkbox](/en/components/forms/checkbox/)
