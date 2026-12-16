---
title: "Overscroll behavior"
description: "Prevent scrolling from passing from a nested area to the page or parent when the area reaches its edge."
---

# Overscroll behavior

`scroll-over-*` classes set `overscroll-behavior`, which controls what happens when a user keeps scrolling after reaching an edge. Use them in modal windows, side panels, chats, and dropdowns to keep the page behind them in place.

## Example

Scroll the inner block to the end with the wheel or your finger and keep scrolling. With `scroll-over-auto`, the parent starts scrolling. With `contain` and `none`, scrolling stops. The button moves the inner block directly to the end. The counters show both scroll positions.

:::example {id="utilities/overscroll/overscroll-behavior" label="Scroll chaining"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a value

| Class | At the edge |
| :--- | :--- |
| `scroll-over-auto` | Scrolling passes to the parent, the browser default |
| `scroll-over-contain` | Scrolling stays in the area. Edge feedback such as bouncing or glowing remains visible. |
| `scroll-over-none` | Scrolling stays in the area with no edge feedback |

`scroll-over-contain` is usually sufficient. The page behind the window stays in place and the browser retains its familiar edge feedback.

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- panel content -->
</div>
```

### One axis

`scroll-over-x-*` and `scroll-over-y-*` set behavior only on the horizontal or vertical axis. For example, this horizontal strip prevents sideways scrolling of the page but allows vertical scrolling to pass through:

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- feed cards -->
</div>
```

`scroll-over-none` on the root element disables pull-to-refresh in mobile browsers.

## Limitations

- The class applies only to scrollable elements. Without `overflow-auto` or `overflow-scroll`, there is no scrolling to contain.
- This property allows scripts and anchor links to scroll the area.
- This family has no breakpoint or state prefixes.

## See also

- [Scroll behavior](/en/utilities/overscroll/overscroll-behavior-smooth/)
- [Overflow](/en/utilities/layout/overflow/)
