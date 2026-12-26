---
title: "Caret color"
description: "Use a theme role to color the blinking text insertion caret in inputs and text areas."
---

# Caret color

`caret-*` classes set `caret-color`, the color of the blinking text insertion indicator. Use them to match the field’s accent or highlight a field with an error.

## Example

Click in a field to see the caret blink in its assigned color. `caret-transparent` hides it.

:::example {id="utilities/forms/caret-color" label="Caret color"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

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

The caret typically matches the field’s focus border or status color:

```html
<input class="border border-error caret-error" aria-invalid="true">
```

By default, the caret uses the field’s text color. Set `caret-current` to request that color explicitly, for example inside a block with a custom caret color.

## Limitations

- This family has no breakpoint or state prefixes. The caret appears only in the focused field, so it needs no `focus:` prefix.
- `caret-transparent` hides the insertion point. Use it only when another indicator shows the position, such as in a field with a custom caret.

## See also

- [Accent color](/en/utilities/forms/accent-color/)
- [Placeholder color](/en/utilities/forms/placeholder-color/)
- [Input fields](/en/components/forms/inputs/)
