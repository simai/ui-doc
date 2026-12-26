---
title: "Break inside an element"
description: "Allows or prevents an element from splitting across columns or pages."
---

# Break inside an element

The `break-inside-*` classes set `break-inside` to allow or avoid splitting an element across columns or pages. Use them to keep cards, tables, and figures together in a multicolumn block ([`layout-col-*`](/en/utilities/layout-break/column/)) or in print.

## Example

### Keep a card together

Without a class, tall card 2 splits across columns. With `break-inside-avoid` or `break-inside-avoid-column`, it moves to the next column in one piece.

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid and break-inside-avoid-column"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:break-inside-auto`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose a value

- `break-inside-avoid` keeps the element together across both columns and pages.
- `break-inside-avoid-column` avoids column breaks inside the element. A printed page break can still split it.
- `break-inside-avoid-page` avoids page breaks inside the element when printing. A column break can still split it.
- `break-inside-auto` lets the browser decide, just as it does without a class.

### Cards in columns

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">Card 1</article>
  <article class="break-inside-avoid">Card 2</article>
  <article class="break-inside-avoid">Card 3</article>
</div>
```

### Print a table

```html
<table class="break-inside-avoid-page">
  <!-- table rows -->
</table>
```

## Limitations

- These classes apply only inside a multicolumn block or in print.
- The browser may still split an element that is taller than the column or page.
- This family has no state prefixes.

## See also

- [Break before an element](/en/utilities/layout-break/break-before/)
- [Break after an element](/en/utilities/layout-break/break-after/)
- [Columns](/en/utilities/layout-break/column/)
