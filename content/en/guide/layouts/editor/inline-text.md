---
title: "Inline text editing"
description: "Edit headings and paragraphs directly on the page."
---

# Inline text editing

Authors can edit headings and paragraphs in place. The inline editor uses the same [structured text model](/en/guide/layouts/content-and-data/structured-text/) as the Document. It **returns a `content` array** that the application can write directly to the node.

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // application model
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: 'Paragraph'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

To load the editor:

- Include `<sf-editor-inline>` on the editor page. Loader uses this tag to load the editing code.
- Wait for the component before calling `startInlineEdit`. Calling it before it loads throws `inline_editor_not_loaded`.

The editor supports these actions:

- Press Ctrl+B, Ctrl+I, or Ctrl+E for bold, italic, or code. Press Ctrl+K to add a link with URL validation. On macOS use Cmd in place of Ctrl.
- Each [inline component](/en/guide/layouts/content-and-data/structured-text/#inline-components) (`badge`, `kbd`, `icon`, or `button`) occupies one cursor position. Arrow keys step over it, Backspace and Delete remove it as a unit, and copying and pasting preserve it.
- The editor returns unknown entries unchanged.
- Inline edits have their own undo history.
- Press Enter or move focus away to save. Press Escape to cancel and restore the original markup.
- When pasting from Word or a web page, the editor keeps only supported formatting and safe links.

After either saving or canceling, the canvas returns to the HTML rendered by the application.
