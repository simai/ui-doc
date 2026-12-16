---
title: "Break before an element"
description: "Controls whether an element starts a new column or page."
---

# Break before an element

The `break-before-*` classes set `break-before` to allow, avoid, or force a column or page break before an element. Use them in a multicolumn block ([`layout-col-*`](/en/utilities/layout-break/column/)) or in print when a section should start a new column or page.

## Example

### Column break

On the left, columns fill automatically. On the right, item 2 has `break-before-column`, so the second column starts with item 2 and the following items flow after it.

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:break-before-auto`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Columns

`break-before-column` starts a new column at the element even if the previous column still has room.

```html
<div class="layout-col-2">
  <section>First part</section>
  <section class="break-before-column">The second part starts in a new column</section>
</div>
```

### Print

`break-before-page` starts the element on a new page. For double-sided printing, `break-before-left` and `break-before-right` advance one or two pages so the element starts on a left-hand or right-hand page. `break-before-all` breaks all nested contexts at once, including both the column and the page. View the result in print preview.

```html
<section>Chapter 1</section>
<section class="break-before-page">Chapter 2 starts on a new page</section>
```

### Avoid a break

`break-before-avoid` asks the browser to avoid both column and page breaks before the element, for example before a figure caption. `break-before-avoid-page` only avoids page breaks. `break-before-auto` lets the browser decide.

```html
<figure>
  <img src="chart.png" alt="Chart">
  <figcaption class="break-before-avoid">Chart caption</figcaption>
</figure>
```

## Limitations

- These classes apply only inside a multicolumn block or in print. They do not create breaks in flex or grid containers.
- The browser may still insert a break if the element does not fit. Browser support for `avoid` in columns is incomplete.
- This family has no state prefixes.

## See also

- [Break after an element](/en/utilities/layout-break/break-after/)
- [Break inside an element](/en/utilities/layout-break/break-inside/)
- [Columns](/en/utilities/layout-break/column/)
- [Display in print](/en/utilities/print/display-print/)
