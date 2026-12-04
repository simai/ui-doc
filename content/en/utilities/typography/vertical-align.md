---
title: "Vertical alignment"
description: "Aligns an inline element with the baseline, top, middle, or bottom of a line of text."
---

# Vertical alignment

These classes set the vertical position of an inline element or table cell. Align it with the baseline, top, middle, or bottom, or use superscript or subscript positioning. Use them for inline icons and images or for table cells.

## Example

### Position in a line

The square is an inline element in a line of text. The background shows the line height.

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### Superscripts and subscripts

`text-sup` raises an element like a superscript. `text-sub` lowers it like a subscript.

:::example {id="utilities/typography/vertical-align-indices" label="text-sup and text-sub"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

Apply the class directly to the inline element:

```html
<p>Saved <span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">Cell aligned to the top of the table row</td>
```

Use `sup` and `sub` for meaningful superscripts and subscripts in formulas or units. Use `text-sup` and `text-sub` for visual positioning.

## Limitations

- These classes apply to inline elements and table cells. Use `items-*` and `self-*` to align items in flex and grid containers.
- `text-sup` and `text-sub` preserve the font size. Add `text-1/2` to make the text smaller.
- This family has no screen width or state prefixes.

## See also

- [Text alignment](/en/utilities/typography/text-align/)
