---
title: "White space"
description: "Controls whether spaces and line breaks from markup are preserved and whether text wraps."
---

# White space

These classes set `white-space` to control whether consecutive spaces collapse, line breaks from the markup are preserved, and text wraps to fit the block. Use them for addresses, poetry, code, or user-entered text.

## Example

Each example contains the same text with extra spaces, a line break, and an indented second line.

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

For previous class names and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

| Class | Spaces | Line breaks | Wraps to fit |
|:---|:---|:---|:---|
| `whitespace-normal` | collapse | become spaces | yes |
| `wrap-none` | collapse | become spaces | no |
| `pre` | preserved | preserved | no |
| `pre-line` | collapse | preserved | yes |
| `pre-wrap` | preserved | preserved | yes |

Use `pre-line` or `pre-wrap` for user-entered text such as a comment or address to preserve line breaks:

```html
<p class="pre-line">{{ comment }}</p>
```

## Limitations

- `wrap-none` and `pre` keep text on one line, so a long line can extend beyond the block. Add scrolling with `overflow-auto` or truncation with `truncate`.
- `pre` and `pre-wrap` also preserve leading indentation in the markup. Start the text at the beginning of the line.
- This family has no screen width or state prefixes.

## See also

- [Text wrapping](/en/utilities/typography/text-wrap/)
- [Word breaking](/en/utilities/typography/word-break/)
- [Text overflow](/en/utilities/typography/text-overflow/)
