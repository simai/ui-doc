---
title: "Text decoration style"
description: "Sets a solid, double, dotted, dashed, or wavy text decoration line."
---

# Text decoration style

These classes set the pattern of a text decoration line. Use a wavy underline for an error or a dashed one for a term with a tooltip.

## Example

Compare underline styles. The label above each example shows its class.

:::example {id="utilities/text-formatting/text-decoration-style" label="Line styles"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

Apply the style to a link or an element with an existing `underline`, `overline`, or `line-through`. Lines are solid by default. Use `decoration-solid` to restore that style.

```html
<abbr class="underline decoration-dotted" title="Cascading Style Sheets">CSS</abbr>
<span class="underline decoration-wavy decoration-error">typo</span>
```

## Limitations

- Thin dotted and dashed lines are hard to see. Use `decoration-2` or thicker.
- Provide another cue alongside the line pattern to convey meaning.

## See also

- [Text decoration lines](/en/utilities/text-formatting/text-decoration/)
- [Text decoration thickness](/en/utilities/text-formatting/text-formatting-thickness/)
- [Text decoration color](/en/utilities/text-formatting/text-decoration-color/)
