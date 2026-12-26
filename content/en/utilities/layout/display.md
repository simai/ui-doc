---
title: "Display"
description: "Set how an element participates in layout: block, inline, flex or grid container, table part, or hidden."
---

# Display

Display classes set `display` to a block, inline element, flex or grid container, table part, or hidden element. Use them to change the layout behavior of a tag or to show and hide elements at different viewport widths.

## Example

### Block and inline

The same element is placed inside a paragraph with a specified width and padding. The label above each sample identifies its class.

:::example {id="utilities/layout/display" label="inline, inline-block, and block"}
:::

### Flex and grid

`flex` and `grid` lay out direct children. Their `inline-` variants do the same while the container itself participates in a line of text.

:::example {id="utilities/layout/display-flex-grid" label="Flex and grid containers"}
:::

### Floats and wrappers

`flow-root` contains a float. `content` removes the wrapper’s box so its children participate in the parent’s layout. The red border identifies a wrapper that would otherwise remain one flex item.

:::example {id="utilities/layout/display-flow" label="flow-root and content"}
:::

### Table

Table display classes arrange ordinary blocks in rows and columns. The widest cell determines its column width.

:::example {id="utilities/layout/display-table" label="Table layout"}
:::

### Visibility by viewport width

`hidden` removes the element from layout. A viewport prefix applies from the specified width upward. Resize the viewport: from `md`, some samples appear, others disappear, and the last changes to a row.

:::example {id="utilities/layout/display-responsive" label="hidden and viewport prefixes"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `block` | `display: block` | — |
| `inline-{value}` | `display: inline-{value}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{value}` | `display: table-{value}` | `caption`, `cell`, `column`, `row` |
| `table-{value}-group` | `display: table-{value}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:block`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Block and inline

`block` starts a new line and fills its width. `inline` flows with text, ignores explicit width, and does not expand line spacing for vertical padding. `inline-block` flows inline while accepting block dimensions and spacing. `list-item` creates a block with a list marker.

```html
<span class="inline-block p-1">Inline, with padding</span>
```

### Flex and grid

Separate utility families set direction, wrapping, alignment, and columns. `flex` and `grid` enable their respective layouts.

```html
<div class="flex gap-1">
  <span class="flex-1">Element 1</span>
  <span class="flex-1">Element 2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- grid items -->
</div>
```

### Table layout

`table`, `table-row-group`, `table-row`, `table-cell`, and related classes arrange ordinary elements like a table. `display-table` is an alias for `table`. Use `<table>` for tabular data because these display classes change appearance without adding table semantics.

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Cell 1</div>
      <div class="table-cell">Cell 2</div>
    </div>
  </div>
</div>
```

### Wrapper without a box

`content` sets `display: contents`. The wrapper no longer generates its own box, and its children participate directly in the parent’s layout.

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### Show and hide at a breakpoint

Combine a base class with a viewport-prefixed class to change visibility at a breakpoint.

```html
<nav class="hidden md:block">Visible from md</nav>
<button type="button" class="md:hidden">Visible below md</button>
```

## Limitations

- An element with `content` has no box, so its background, border, and padding are not drawn. Avoid applying it to semantic elements such as buttons, lists, and table headers because assistive technology may lose their roles.
- `hidden` also hides the element from screen readers. To hide only the visual text, use [`sr-only`](/en/utilities/interactivity/sr-only/).
- This family has no state prefixes such as `hover:hidden`.

## See also

- [Flex sizing](/en/utilities/flex/flexibility/)
- [Grid template columns](/en/utilities/grid/grid-template-columns/)
- [Float wrapping](/en/utilities/layout/float/)
- [Visibility](/en/utilities/layout/visibility/)
- [Visually hidden content](/en/utilities/interactivity/sr-only/)
