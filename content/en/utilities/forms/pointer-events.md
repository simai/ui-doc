---
title: "Pointer events"
description: "Let mouse and touch events pass through an element or restore its response to the pointer."
---

# Pointer events

`pointer-events-none` and `pointer-events-auto` set `pointer-events`. An element either passes clicks, hover, and touch through to the element below or receives those events itself. Use these classes for decorative layers over buttons and links.

## Example

Each button has a translucent overlay. Hover over it. The layer with `pointer-events-none` lets the pointer reach the button. The one with `pointer-events-auto` intercepts it.

:::example {id="utilities/forms/pointer-events" label="Overlay above a button"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

For previous class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

Let pointer events pass through decorative layers such as gradients, highlights, and borders so the links and buttons below still work:

```html
<div class="relative">
  <a href="/catalog/">Catalog</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none` is inherited. Apply `pointer-events-auto` to a descendant to let that element receive pointer events again.

The class name matches the CSS property: `pointer-events-*`. The old names `pointer-event-none` and `pointer-event-auto` work until 2027-01-01.

## Limitations

- The element remains keyboard-accessible with Tab and Enter. Use `disabled` for a disabled button or `inert` for a block.
- An element with `pointer-events-none` also loses its `hover:` styles and `cursor-*` cursor.
- This family has no breakpoint or state prefixes.

## See also

- [Cursor](/en/utilities/interactivity/cursor/)
- [Touch actions](/en/utilities/interactivity/touch-action/)
- [Opacity](/en/utilities/filters/opacity/)
