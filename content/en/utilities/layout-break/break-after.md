---
title: "Break after an element"
description: "Controls whether a new column or page starts after an element."
---

# Break after an element

The `break-after-*` classes set `break-after` to allow, avoid, or force a column or page break immediately after an element. Use them in a multicolumn block ([`layout-col-*`](/en/utilities/layout-break/column/)) or in print when a section should end a column or page.

## Example

### Column break

On the left, columns fill automatically. On the right, item 2 has `break-after-column`, so item 3 starts the second column.

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:break-after-auto`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Columns

`break-after-column` ends the column after the element. The next element starts a new column even if the current one still has room.

```html
<div class="layout-col-2">
  <section class="break-after-column">First part</section>
  <section>The second part starts in a new column</section>
</div>
```

### Print

`break-after-page` starts a new page after the element. For double-sided printing, `break-after-left` and `break-after-right` advance one or two pages so the next page is a left-hand or right-hand page. `break-after-all` breaks all nested contexts at once, including both the column and the page. View the result in print preview.

```html
<section class="break-after-page">Chapter 1</section>
<section>Chapter 2 starts on a new page</section>
```

### Avoid a break

`break-after-avoid` asks the browser to avoid both column and page breaks after the element. Use it after a heading to keep the heading with its text. `break-after-avoid-page` only avoids page breaks. `break-after-auto` lets the browser decide.

```html
<h2 class="break-after-avoid">Section heading</h2>
<p>First paragraph of the section</p>
```

## Limitations

- These classes apply only inside a multicolumn block or in print. They do not create breaks in flex or grid containers.
- The browser may still insert a break if the element does not fit. Browser support for `avoid` in columns is incomplete.
- This family has no state prefixes.

## See also

- [Break before an element](/en/utilities/layout-break/break-before/)
- [Break inside an element](/en/utilities/layout-break/break-inside/)
- [Columns](/en/utilities/layout-break/column/)
- [Display in print](/en/utilities/print/display-print/)
