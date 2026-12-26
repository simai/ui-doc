---
title: "Text wrapping"
description: "Controls wrapping for balanced headings and readable paragraphs."
---

# Text wrapping

These classes control how the browser wraps text. Use `text-balance` for headings with lines of similar length, `text-pretty` for paragraphs to avoid a lone word on the last line, and `text-nowrap` to keep text on one line.

## Example

The label above each example shows its class. The classes preserve the markup and copied text without inserting line break characters.

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

| Class | Use case |
|:---|:---|
| `text-wrap` | normal wrapping at the block edge |
| `text-balance` | short headings and introductory text spanning a few lines |
| `text-pretty` | paragraphs |
| `text-nowrap` | buttons, labels, commands, and lines of code |

```html
<h2 class="text-balance">Long heading spanning several lines</h2>
<p class="text-pretty">Paragraph with a balanced final line…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

Handle overflow on lines with `text-nowrap` by adding scrolling with `overflow-auto` or truncation with `truncate`.

## Limitations

- Browsers apply `text-balance` only to blocks spanning a few lines. They do not balance long passages.
- Browsers that support `text-balance` and `text-pretty` apply them. Other browsers wrap text normally.
- This family has no screen width or state prefixes.

## See also

- [White space](/en/utilities/typography/white-space/)
- [Word breaking](/en/utilities/typography/word-break/)
- [Text overflow](/en/utilities/typography/text-overflow/)
