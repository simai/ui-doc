---
title: "Text decoration color"
description: "Colors underlines and other text decoration lines with a theme role."
---

# Text decoration color

`decoration-*` classes set the line color independently of the text color. Use them to highlight the line with an accent or status role while keeping the regular text color.

## Example

### Roles

Accent and status roles on underlined text.

:::example {id="utilities/text-formatting/text-decoration-color" label="Accent and status roles"}
:::

### Special values

`decoration-current` uses the text color for the line. `decoration-transparent` hides the line without changing the layout.

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### States

A prefix changes the line color only in that state. Hover over the first link, focus the second with Tab, then press and hold the third.

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, focus:, and active:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width prefixes are unavailable. State prefixes are `active:`, `focus:`, and `hover:`, as in `active:decoration-inherit`.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Usage

Apply the color class to an existing line, such as an underlined link or an element with `underline`. These roles come from the `outline` group for lines and graphics.

```html
<a class="underline decoration-primary hover:decoration-current" href="/en/">Documentation</a>
<span class="underline decoration-wavy decoration-error">typo</span>
```

Pair `decoration-transparent` with `hover:decoration-*` to reveal the line only on hover.

## Limitations

- `decoration-inherit` uses the text color. The `--sf-inherit` variable with the value `inherit` does not pass the parent line color to the property.
- `decoration-current` reads `--sf-currentColor`, which the theme does not declare. The line still uses the text color, the property's default.
- Use text or an icon alongside the line color to indicate an error.

## See also

- [Text decoration lines](/en/utilities/text-formatting/text-decoration/)
- [Text color](/en/utilities/text-formatting/text-color/)
- [Color roles](/en/guide/colour/colour-roles/)
