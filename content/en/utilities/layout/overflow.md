---
title: "Overflow"
description: "Controls whether content that overflows an element remains visible, is clipped, or can scroll."
---

# Overflow

The `overflow-*` classes set `overflow` for both axes, or `overflow-x` and `overflow-y` for individual axes. Use them on lists, tables, panels, and cards with a constrained width or height when their content may exceed the available space.

## Example

### Both axes

All examples use the same height and text. The label above each one shows its class.

:::example {id="utilities/layout/overflow" label="overflow-visible, overflow-hidden, overflow-auto, and overflow-scroll"}
:::

### Single axis

The `-x-` and `-y-` classes control a single axis. These examples show a wide row that scrolls horizontally and a list that scrolls vertically.

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* and overflow-y-*"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:overflow-auto`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose a value

- `overflow-visible` is the default. Content extends beyond the element and can overlap its neighbors.
- `overflow-hidden` clips excess content without showing scrollbars. Use it for rounded image cards or to clip decorative layers.
- `overflow-auto` shows a scrollbar only when the content overflows. Use it for most scrollable areas.
- `overflow-scroll` always provides scrollbars, even when the content fits. Reserving scrollbar space keeps the layout stable as content changes. On systems with overlay scrollbars, such as macOS by default, the scrollbar appears only while scrolling.

### Scroll a wide table

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### Scrollable fixed-height panel

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### Scroll at selected breakpoints

A viewport prefix applies at the specified width and above:

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## Limitations

- If one axis uses a value other than `visible`, the browser computes `visible` on the other axis as `auto`. Combining `overflow-x-hidden overflow-y-visible` therefore enables vertical scrolling and clips overflowing content.
- Clipping and scrolling require a constrained dimension. Set a height or width on the area.
- Make a scrollable area keyboard-accessible when it has no focusable descendants. Add `tabindex="0"` and an accessible label.
- Any value other than `overflow-visible` clips shadows and protruding parts of descendants at the element’s edges, including absolutely positioned tooltips and menus.
- This family has no state prefixes.

## See also

- [Scroll behavior](/en/utilities/overscroll/overscroll-behavior/)
- [Text truncation](/en/utilities/typography/text-overflow/)
- [Aspect ratio](/en/utilities/layout/aspect-ratio/)
