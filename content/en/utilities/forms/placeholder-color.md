---
title: "Placeholder color"
description: "Use a theme role to color placeholder text in an empty field, including on hover and focus."
---

# Placeholder color

`placeholder-*` classes set the color of the `::placeholder` text that appears in an empty field. Use them to keep placeholders legible on a custom background or to reflect field status.

## Example

### Color roles

The caption below each field shows its placeholder class. A field with `bg-primary` uses the matching `placeholder-on-primary` role.

:::example {id="utilities/forms/placeholder-color" label="Placeholder colors by role"}
:::

### Hover and focus

A state prefix limits the color to that state. Hover over the first field. Click the second field to hide its placeholder.

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* and focus:placeholder-*"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `placeholder-{value}` | `.placeholder-{value}::-webkit-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-moz-placeholder { color: var(--sf-{value}) }; .placeholder-{value}:-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::placeholder { color: var(--sf-{value}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}` | `.placeholder-on-{value}::-webkit-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-moz-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}:-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::placeholder { color: var(--sf-on-{value}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{value}` | `.placeholder-on-surface-{value}::-webkit-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-moz-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}:-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::placeholder { color: var(--sf-on-surface-{value}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{value}-container` | `.placeholder-on-{value}-container::-webkit-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-moz-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container:-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::placeholder { color: var(--sf-on-{value}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}-container-graphic` | `.placeholder-on-{value}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-moz-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::placeholder { color: var(--sf-on-{value}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

For previous class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: `focus:`, `hover:`. For example: `focus:placeholder-transparent`.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## Usage

Placeholder text is secondary content. Use `placeholder-on-surface-variant` on a standard surface. Choose the matching `placeholder-on-*` role for a filled field or container, such as `placeholder-on-primary` on `bg-primary` or `placeholder-on-error-container` on `bg-error-container`.

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="Full name">
```

`focus:placeholder-transparent` hides the placeholder when the field receives focus. To set opacity separately, see [Placeholder opacity](/en/utilities/forms/placeholder-opacity/).

## Limitations

- A placeholder disappears as the user types, and screen readers may skip it. Give the field a label with `label` or `aria-label`.
- Light placeholder text on a light field can fall below a contrast ratio of 4.5:1. Check both themes.
- This family has no breakpoint prefixes.

## See also

- [Placeholder opacity](/en/utilities/forms/placeholder-opacity/)
- [Text color](/en/utilities/text-formatting/text-color/)
- [Input fields](/en/components/forms/inputs/)
