---
title: "Cursor"
description: "Set the mouse cursor over an element to indicate actions such as clicking, waiting, dragging, or resizing, or to signal an unavailable action."
---

# Cursor

`cursor-*` classes set the `cursor` property, which controls the mouse cursor over an element. Use them when the tag alone does not suggest that an element is clickable, draggable, resizable, or temporarily unavailable.

## Example

### Actions and states

Hover over a tile to see the cursor set by its class.

:::example {id="utilities/interactivity/cursor" label="Action and state cursors"}
:::

### Resizing

Use these cursors on draggable edges, corners, and dividers between columns or rows.

:::example {id="utilities/interactivity/cursor-resize" label="Resize cursors"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `cursor-{value}` | `cursor: {value}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{value}-resize` | `cursor: {value}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

| Class | When |
| :--- | :--- |
| `cursor-pointer` | A clickable element other than a link or button |
| `cursor-not-allowed` | The action is currently unavailable |
| `cursor-wait`, `cursor-progress` | Loading is in progress. With `progress`, the interface remains interactive. |
| `cursor-grab`, `cursor-grabbing` | An element can be dragged. Use the second cursor while dragging. |
| `cursor-move` | An element can move in any direction |
| `cursor-text` | Text can be selected or edited |
| `cursor-help` | Help is available for the element |
| `cursor-zoom-in`, `cursor-zoom-out` | Click to zoom an image in or out |
| `cursor-col-resize`, `cursor-row-resize` | A column or row divider |
| `cursor-{direction}-resize` | A draggable edge or corner: `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`, `ew`, `ns`, `nesw`, or `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">Open card</div>
<img src="photo.jpg" alt="Product photo" class="cursor-zoom-in">
```

The Framework base layer already sets the hand cursor for links with `href` and enabled buttons. A button with a `cursor-*` class uses the cursor from that class.

## Limitations

- Only a mouse or stylus displays a cursor. On a touchscreen, the class gives no visible feedback. Provide another cue for information all users need.
- `cursor-not-allowed` changes the cursor but still allows clicks. Add `disabled` or a handler that takes no action.
- An element that ignores [Pointer events](/en/utilities/forms/pointer-events/) does not display its own cursor.
- This family has no breakpoint or state prefixes.

## See also

- [Pointer events](/en/utilities/forms/pointer-events/)
- [Text selection](/en/utilities/interactivity/user-select/)
- [Resizing](/en/utilities/forms/resize/)
