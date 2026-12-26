---
title: "Anchor positioning"
description: "Use SF.Position to align a floating panel with a button or field, flip it near a viewport edge, and keep it in view."
---

# Anchor positioning

Framework dropdowns, menus, date pickers, and tooltips open on the requested side of their trigger. They can flip at a viewport edge and shift inward to stay on screen. `SF.Position` gives project panels the same behavior and keeps them anchored during scrolling and resizing.

## Usage

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update();   // recalculate now
anchored.side;             // the side where the panel was placed
anchored.stop();           // release the panel
```

| Option | Behavior |
|:---|:---|
| `side` | Anchor side: `block-end` (below, the default), `block-start`, `inline-start`, or `inline-end`. Inline sides mirror in right-to-left text. |
| `align` | Alignment along the anchor: `start` (default), `center`, or `end`. |
| `offset` | Distance from the anchor as a pixel count or CSS length, including a CSS variable. Defaults to `var(--sf-space-1\/4)`. |
| `alignmentOffset` | Offset along the anchor’s edge. |
| `padding` | Space from the viewport edges. Defaults to `var(--sf-space-1\/2)`. |
| `flip`, `shift` | Flip to the other side if the panel does not fit, and shift it into the viewport. Both are enabled by default. |
| `matchWidth` | Match the panel width to the anchor width. |
| `fitHeight` | Limit the panel height to the available viewport space. Enabled by default. |
| `autoUpdate` | Track scrolling and size changes. Enabled by default. |
| `topLayer` | Move the panel to the page’s top layer while anchored. Enabled by default. |
| `onPosition({side, placement, x, y})` | Called after each position calculation. |

`anchor` returns `{update(), stop(), side}`. While anchored, the panel’s `data-sf-side` attribute identifies its current side. `stop()` restores styles modified by positioning and removes the panel from the top layer.

Use `resolveLength(value, context)` to convert a CSS length to pixels. `logicalSide` and `physicalPlacement` convert between logical sides and physical placement. The `anchor` implementation uses `anchorReference`, `referenceRect`, and `liftToTopLayer`.

## Availability

Available from Core as soon as `core.js` runs.

## Example

The panel is anchored to the button once. Scroll the frame to see it follow the button, flip above it near the bottom, and shift inward near the right edge. The panel displays the side chosen by the latest calculation. The JavaScript tab shows the single `SF.Position.anchor` call.

:::example {id="guide/functions/position" label="Anchor positioning" preview=sandbox log_console=true}
:::

## Special cases

- An anchor without a bounding box of its own, such as an `sf-button` with `display: contents`, is measured using its rendered content.
- `anchor` throws a `TypeError` if the anchor is not an element or the panel is not an HTML element. An unknown side or alignment causes `update()` to reject with a `TypeError`.
- Positioning respects the panel’s CSS height and width limits. It can reduce them further to fit the viewport.

## See also

- [Windows and panels](/en/guide/smart-components/layers/) explains the top layer and panel order.
- [Popover](/en/smart/overlays/popover/) provides a ready-made anchored panel.
