---
title: "Text decoration lines"
description: "Adds an underline, overline, or strikethrough, or removes decoration from text such as a link."
---

# Text decoration lines

These classes underline, overline, or strike through text, or remove the line. Use them to remove a link underline, show it only on hover, or mark an outdated value.

## Example

### Line types

The label above each example shows its class.

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### States

A prefix applies the line only in that state. Hover over the first link, focus the second with Tab, then press and hold the third.

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, focus:, and active:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width prefixes are unavailable. State prefixes are `active:`, `focus:`, and `hover:`, as in `active:underline`.

The classes and variables come from the release CSS and update with each release.

## Usage

The class sets the type of line. Add separate classes to an element with an existing line to set its color, style, thickness, and offset:

```html
<a class="decoration-none hover:underline" href="/en/">Documentation</a>
<p class="underline decoration-wavy decoration-error decoration-2">Misspelled word</p>
<span class="line-through color-on-surface-variant">₽1,990</span>
```

`decoration-none` removes the element's own line. To remove a line drawn by an ancestor, remove it from that ancestor.

## Limitations

- `underline`, `overline`, and `line-through` each set the entire `text-decoration-line` property. The last one in the cascade wins.
- An underline helps readers recognize a link. If you remove it from an inline link, keep a visible cue, such as a distinct color and an underline on hover and focus.

## See also

- [Text decoration color](/en/utilities/text-formatting/text-decoration-color/)
- [Text decoration style](/en/utilities/text-formatting/text-decoration-style/)
- [Text decoration thickness](/en/utilities/text-formatting/text-formatting-thickness/)
- [Underline offset](/en/utilities/text-formatting/text-decoration-offset/)
- [Links](/en/utilities/links/links-formatting/)
