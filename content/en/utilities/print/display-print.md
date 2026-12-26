---
title: "Print display"
description: "Hide an element on screen and show it only in print."
---

# Print display

`print-{value}` classes hide an element on screen (`display: none`) and apply the chosen `display` value in print. Use them for print-only content such as a page URL, business details, or a signature line.

## Example

### Print-only content

On screen, each frame shows only an explanation. Open print preview (`Ctrl`+`P` or `Cmd`+`P`). The explanations with `print-hidden` disappear and the elements with `print-block`, `print-inline`, `print-flex`, and `print-table` appear.

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `print-visible` | `in print: visibility: visible` | — |
| `print-hidden` | `in print: display: none` | — |
| `print-invisible` | `in print: visibility: hidden` | — |
| `print-only` | `on screen: display: none` | — |

For previous class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a value

The value after `print-` determines the printed element’s `display`. Use `print-block` for a block, `print-inline` or `print-inline-block` for part of a line, `print-flex` or `print-inline-flex` for a row of elements, and `print-table` for a table layout.

```html
<footer class="print-block">Document printed from example.com</footer>

<p>Page address<span class="print-inline">: https://example.com/order/42</span></p>
```

### Hide content in print

The related `print-visible`, `print-invisible`, and `print-visible-none` classes set `visibility` only in print and leave the screen view unchanged. See [Print visibility](/en/utilities/print/display-visibility/).

```html
<nav class="print-hidden">Site menu</nav>
```

## Limitations

- These display classes always hide the element on screen. They cannot display the same element on screen and in print with different `display` values.
- Use `print-hidden` to remove an element from the printed layout. Use `print-invisible` to leave its space empty.
- Content hidden on screen is also unavailable to screen readers.
- This family has no breakpoint or state prefixes.

## See also

- [Print visibility](/en/utilities/print/display-visibility/)
- [Display](/en/utilities/layout/display/)
- [Break before an element](/en/utilities/layout-break/break-before/)
