---
title: "Word breaking"
description: "Allows or prevents breaks within long words and links that do not fit on a line."
---

# Word breaking

These classes control whether a word can break to fit the width of a block. Use them for links, email addresses, identifiers, and other long strings without spaces in narrow columns.

## Example

Each block has the same width and contains the same text with a long link.

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

For previous class names and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

| Class | Effect |
|:---|:---|
| `text-break-word` | breaks a word only if the whole word cannot fit on a line |
| `text-break-all` | breaks any word at the line end to fill the line |
| `text-break-normal` | keeps words intact, allowing long words to overflow |

Framework base styles already break words that overflow in paragraphs, lists, tables, and block quotes. `text-break-normal` disables this behavior. `text-break-word` enables it on other elements:

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## Limitations

- `text-break-all` breaks short words too, which makes text harder to read. Reserve it for code and identifiers.
- These classes do not insert hyphens. For language-aware hyphenation, set the `hyphens` property and the `lang` attribute.
- This family has no screen width or state prefixes.

## See also

- [Text wrapping](/en/utilities/typography/text-wrap/)
- [White space](/en/utilities/typography/white-space/)
