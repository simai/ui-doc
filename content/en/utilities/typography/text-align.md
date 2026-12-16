---
title: "Text alignment"
description: "Aligns text to the start, center, or end of a line, or justifies it."
---

# Text alignment

These classes align lines of text within a block. `text-start` and `text-end` follow the writing direction. In a right-to-left document, the line starts at the right. Use these classes for direction-aware alignment.

## Example

### Values

The label above each example shows its class.

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### Writing direction

Compare the same class in left-to-right and right-to-left blocks.

:::example {id="utilities/typography/text-align-direction" label="text-start and text-end with dir=ltr and dir=rtl"}
:::

### Screen width

Resize the viewport. At `md` and wider the text aligns to the start of the line.

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. Example: `sm:text-start`.

The classes and variables come from the release CSS and update with each release.

## Usage

Alignment affects inline content within the block, including text, links, icons, and inline blocks. To position the block itself, use flex layout or margins.

```html
<td class="text-end num-tabular">1,204.50</td>
<p class="text-center md:text-start">Caption below the card</p>
```

End-align numbers in tables and use `num-tabular` so digits line up by place value.

## Limitations

- `text-justify` stretches the spaces between words. This can leave conspicuous gaps in narrow columns and when words cannot break (`hyphens`).
- Long passages of centered text are hard to read. Reserve `text-center` for headings and short labels.

## See also

- [Writing direction](/en/guide/size-and-type/directions/)
- [Numeric variants](/en/utilities/typography/font-variant-numeric/)
