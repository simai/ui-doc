---
title: "Moving and inserting blocks"
description: "Move nodes on the canvas and insert blocks from the library using a mouse, touch, or the keyboard."
---

# Moving and inserting blocks

**Move a node** by dragging the toolbar handle with the `drag_indicator` icon. If there is no handle, drag the label on the selection outline. To move a node from the structure tree with the keyboard, press Space to pick it up, use the arrow keys to choose a destination, then press Enter to drop it or Escape to cancel. The overlay emits `sf-editor-overlay-move` with the new parent, slot, and position.

**Build the block library** with `<sf-sortable mode="copy">`. The card stays in the library, and the canvas receives an insertion event with the library card in `item`. The application decides whether to insert a node or a project block (a Recipe template) for that card. Set `accepts="blocks"` on the overlay so its insertion points accept the cards.

The following example shows how the application handles moves and insertions:

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item is a card from the library
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

The application supplies `applyAndSave`. Use `setDropFilter` to hide destinations the application would reject, such as the header of a shared template. The application makes the final decision by validating the Document and saving it with the expected revision.
