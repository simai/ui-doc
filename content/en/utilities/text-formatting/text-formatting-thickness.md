---
title: "Text decoration thickness"
description: "Sets the thickness of underlines and other text decoration lines."
---

# Text decoration thickness

Numeric `decoration-*` classes set the line thickness. Use them for a heavier line on an active menu item or highlighted term, or for a thinner line.

## Example

Compare underline thicknesses. The label above each example shows its class.

:::example {id="utilities/text-formatting/text-formatting-thickness" label="Thickness scale"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Usage

Apply the class to a link or an element with an existing `underline`, `overline`, or `line-through`. `decoration-auto` lets the browser choose the thickness. `decoration-font` uses the font's value.

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/en/">Active section</a>
```

## Limitations

- `decoration-0` sets a zero thickness. Use `decoration-none` to remove the line entirely.
- The scale uses `rem` units and does not grow with the element's font size.

## See also

- [Text decoration lines](/en/utilities/text-formatting/text-decoration/)
- [Text decoration style](/en/utilities/text-formatting/text-decoration-style/)
- [Underline offset](/en/utilities/text-formatting/text-decoration-offset/)
