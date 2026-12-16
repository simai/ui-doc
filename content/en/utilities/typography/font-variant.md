---
title: "Small caps"
description: "Displays lowercase letters as small capitals."
---

# Small caps

`small-caps` displays lowercase letters as capitals about the height of a lowercase letter. Use it for abbreviations in running text, captions, or headings in book typography. `small-caps-none` removes small caps.

## Example

`small-caps-none` restores regular lowercase letters within text set in small caps.

:::example {id="utilities/typography/font-variant" label="small-caps and small-caps-none"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

```html
<p>The document was approved by the <span class="small-caps">mvd</span> and the Ministry of Finance.</p>
```

If the font lacks small caps, the browser scales down uppercase letters. These can look thinner than the surrounding text.

## Limitations

- `small-caps-none` also disables kerning (`font-feature-settings: "kern" off`). Letter pairs receive no spacing adjustments.
- This family has no screen width or state prefixes.

## See also

- [Text formatting](/en/utilities/text-formatting/text-formatting-text/)
- [Numeric variants](/en/utilities/typography/font-variant-numeric/)
