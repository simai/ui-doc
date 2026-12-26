---
title: "How the editor and canvas work"
description: "The editor emits intents. The application applies each change to its Document, validates it, and saves it."
---

# How the editor and canvas work

The page editor adds editing controls to a canvas that displays the rendered Document.

## Editing through intents

The application owns the Document that describes the page. The visual editor **keeps no separate copy of the page and does not modify its HTML**. It shows which nodes an author can select, move, insert, or edit. Each action produces an **intent**, an event describing the requested change.

Every edit follows the same sequence:

1. The author acts on the canvas.
2. The editor emits an intent event.
3. The application applies the intent to its copy of the Document.
4. The application validates the result with `SF.Composition.validate()` and saves it using the expected revision.
5. The application renders the page again.

If the resulting Document is invalid or the server rejects the change, the page stays as it was and the author sees a message explaining the problem.

The editor combines the [canvas overlay](/en/smart/editor/composition-overlay/) (`<sf-editor-overlay>`), [drag-and-drop component](/en/smart/editor/sortable/) (`<sf-sortable>`), [inline text editor](/en/smart/editor/inline-editor/) (`<sf-editor-inline>`), and [docked drawers](/en/smart/overlays/drawer/) (`<sf-drawer docked>`). Their code loads only on the editor page. Other site pages avoid the additional JavaScript, and the published HTML is the same whether the editor is open or closed.

Use the editor when a CMS author needs to rearrange sections, insert library blocks, or edit headings and paragraphs. A page generated entirely from a Recipe and settings can be built without an editor.

## Canvas and overlay

`<sf-editor-overlay for="canvas">` draws hover and selection outlines over the rendered Document. It displays an action toolbar above the selected block and a single insertion point between the blocks under the pointer. Authors can move a block with the toolbar handle or the keyboard. After the Document changes, the blocks animate into their new positions. The overlay locates canvas nodes by `data-sf-composition-id` and leaves the canvas itself untouched.

The application supplies the overlay with the Document, node labels, and available actions. The overlay reports selections, actions, insertions, and moves through `sf-editor-overlay-select`, `sf-editor-overlay-apply`, `sf-editor-overlay-insert`, and `sf-editor-overlay-move`.

The overlay provides a structure tree for keyboard navigation. Use the arrow keys to move between nodes, Enter to reach the actions, and Escape to clear the selection. Place the overlay before the canvas inside the same scrollable region. This places the tree first in the Tab order and lets outlines and the toolbar scroll with the content.

## Example

The block library in this example is an `sf-sortable` list in copy mode. An `sf-editor-overlay` sits above the canvas, and double-clicking starts the inline editor. The application checks every change with `SF.Composition.validate()` before applying it to the displayed page. If the Document is invalid, the previous page stays visible.

:::internal_preview {size="tall" title="Live page editor"}
[Open the demo](/en/demos/guide/page-editor/)
:::

:::code {src="../../../../../examples/guide/page-editor/index.en.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/page-editor/index.en.js" lang="javascript" title="index.js"}
:::
