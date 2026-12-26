---
title: "Columns"
description: "Flows the contents of a block into a specified number of columns, like newspaper text."
---

# Columns

The `layout-col-*` classes set `column-count`, letting content flow from one column to the next like newspaper text. Use them for long text, lists, and cards of different heights. Use [grid](/en/utilities/grid/grid-template-columns/) for cells arranged in rows.

## Example

### Column count

Six identical items are arranged in two, three, or four columns. The browser balances the column heights.

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### Viewport width

A breakpoint prefix applies the class from that viewport width upward. Resize the viewport. The text uses one column on narrow screens, two from `md` upward, and three from `xl` upward.

:::example {id="utilities/layout-break/column-responsive" label="Column count by viewport width"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:layout-col-1`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Columns and gaps

Set column spacing with [`col-gap-*`](/en/utilities/layout-break/column-gap/). Control breaks with [`break-before-*`](/en/utilities/layout-break/break-before/), [`break-after-*`](/en/utilities/layout-break/break-after/), and [`break-inside-*`](/en/utilities/layout-break/break-inside/).

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">Card 1</article>
  <article class="break-inside-avoid">Card 2</article>
</div>
```

### Reset columns

`layout-col-1` restores a single column. For example, apply it with a breakpoint prefix to override a narrow-screen class.

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- paragraphs -->
</div>
```

## Limitations

- `layout-col-auto` sets `column-count: auto`. Without a column width (`column-width`, which has no utility), the browser keeps the content in a single column.
- Reading order runs down each column before moving to the next. Use grid for cards that should be read across rows.
- This family has no state prefixes.

## See also

- [Column gap](/en/utilities/layout-break/column-gap/)
- [Break inside an element](/en/utilities/layout-break/break-inside/)
- [Grid template columns](/en/utilities/grid/grid-template-columns/)
