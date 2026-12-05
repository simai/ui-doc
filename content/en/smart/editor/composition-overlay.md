---
title: "Editor overlay"
description: "Display outlines, labels, an action toolbar, insertion points, and a structure tree over the rendered page in the page editor."
---

# Editor overlay

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

The editor overlay lets users edit a page in place. Over a page rendered from a Composition Document, it displays hover and selection outlines, a block label and badges, an action toolbar, an insertion point between blocks, and a structure tree for keyboard navigation. The overlay leaves the rendered page intact, so the published page is the same whether the editor is open or closed.

## Example

:::example {id="smart-components/composition-overlay/overview" label="Select a block"}
:::

## Markup

Place the overlay before the canvas and identify the canvas with the `for` attribute:

```html
<sf-editor-overlay for="canvas" label="Page structure"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">About us</h3>
  </section>
</div>
```

The canvas contains HTML produced by `SF.Composition.render`. Each Document node has a `data-sf-composition-id` attribute. Set `for` to the canvas `id`, or pass the canvas explicitly with `attach({canvas})`. The SIMAI Framework loader loads the overlay on demand only on pages containing `sf-editor-overlay`. Wait for `customElements.whenDefined('sf-editor-overlay')` before calling its methods.

Place the overlay before the canvas inside the same scrollable region. The tree then comes first in the `Tab` order, and the outlines and toolbar scroll along with the content. The overlay is a zero-size block. A flex or grid parent with `gap` still adds a gap for it, so a regular block makes a better parent.

Pass the Document with `setDocument({document, options: {describe}})`. Return the node’s label and badges from `describe(node)` as `{label, badges}`. For example, use `{label: 'Header', badges: ['Shared']}` for a block reused across pages. Without a label, the overlay displays the node’s `id`. It displays up to four badges.

## Behavior

### Actions

Use `setActions({actions})` to specify up to 16 actions for the selected node. Each action requires only a `label` and an `id` matching `^[a-z][a-z0-9-]{0,63}$`.

The toolbar starts with the selected block’s icon and name from `describe(node)` (`{label, icon}`). Long names end in an ellipsis. The outline has no label above it. The application opens block settings in its side panel in response to an action such as “Settings.”

- `icon` selects an icon for a size `1/2` `sf-icon-button` (32 px, or 44 px on phones). The button takes its accessible name from `label`, and its tooltip shows the label and shortcut. Actions without an icon appear in the More menu.
- `priority` determines which groups move into More when space is limited. Entire groups move together. Groups without a number move first, followed by numbered groups in descending order. A group with `"pin"` and the drag handle always stay visible.
- `shortcut` sets the keys shown in the tooltip, such as `⌥↑`, `⌥↓`, `⌘D`, `⌫`, or `Enter`. While focus is in the tree, toolbar, or frame, the shortcut invokes the corresponding action for the selected node. `⌘` means Command or Control, and `⌫` means Backspace or Delete.
- `disabled` dims a button in place and disables its shortcut. Adjacent buttons keep their positions.
- `tone: 'danger'` changes the hover color only.
- An action with the `drag_indicator` icon acts as the block’s drag handle (see “Insertion and moving”).

On phones (below `sm`, 32rem), the toolbar becomes a strip at the bottom of the screen with 44 px buttons and a “+” that adds a block after the selection. This strip has no drag handle.

Activating a button sends `sf-editor-overlay-apply` with `{action, scope: 'entry', ids}`. The application decides how to apply the action to the node. The toolbar updates buttons in place by `id`. Repeated `setActions` calls preserve focus and the tooltip, so you can call it after every change.

The `placement` attribute positions the toolbar. With `top` (default), it sits above the block, aligned to the right. This works at any width and keeps the block visible. To leave room above the first block, give the scrollable region top padding at least equal to the toolbar height (40 px) plus the gap. Otherwise the toolbar sits below that block. Use `side` when the application generally has space beside the block. If the toolbar does not fit there, it moves above the block. For a block taller than the screen, the toolbar sticks to the region’s edge while the block remains visible.

Select a paragraph and use the toolbar to move, duplicate, or delete it. The corresponding keyboard shortcuts are `⌥↑`, `⌥↓`, `⌘D`, and `⌫`. A move button dims in place when the paragraph cannot move further in that direction.

:::example {id="smart-components/composition-overlay/actions" label="Action toolbar for the selected block" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### Node selection

Selecting a node with a mouse, keyboard, or `select({id})` sends `sf-editor-overlay-select` with `{ids, id}`. The composition host also receives `node_id`. A `null` selection clears the selection. Use `select({id, options: {emit: false}})` to select a node silently, for example when the application’s side panel initiates the selection.

Hovering shows a 1 px outline. Selecting shows a 2 px outline. Neither adds a fill or tint, so the content looks as it will when published.

Clicking a selected node again, double-clicking a node, or pressing `Enter` on a selected tree node sends `sf-editor-overlay-open` with a `trigger` of `click`, `dblclick`, or `enter`. The application can then open the node’s properties or its editor.

The [first example](#example) shows how selection is set and cleared.

### Insertion and moving

A single insertion point appears at the block boundary under the pointer. Its thin line and 24 px “+” button remain for 140 ms after the pointer leaves, giving the user time to reach the button. Only the button intercepts pointer input, so the blocks beneath the line remain clickable. For keyboard users, a single insertion point after the selected block follows the toolbar in the focus order. Choosing a location sends `sf-editor-overlay-insert` with `{parent, slot, index}` and, for the composition host, `parent_id`. A library drop also includes `{item, from, mode}`, identifying the item, source list, and operation. The `accepts` attribute lists the [`sf-sortable`](/en/smart/editor/sortable/) groups that can drop items onto the canvas.

Drag a block by its `drag_indicator` action. The block dims, a line marks the destination, and the canvas scrolls near its edges. `Escape` cancels. If no such action is present on a canvas attached with `for`, drag the selected node’s label. Moving sends `sf-editor-overlay-move` with `{ids, id, parent, position, slot}`. The `position` is measured among the remaining siblings with the block excluded. For the composition host, the event also retains `node_id`, `parent_id`, and `index`. Pressing and releasing without moving sends nothing.

When a new Document or node list reorders, adds, or removes a node, the blocks and outline move into place over 180 ms. With `prefers-reduced-motion`, the change is immediate.

Use `setDropFilter({filter: (place, item) => boolean})` to hide destinations the application would reject. The Document performs the final validation. `setInsertionTarget({target: {parent_id, slot, index}})` marks the location on the canvas where the application will insert a block. Pass `{target: null}` to clear the mark.

Hover between two paragraphs and click “+” to insert a paragraph, or select a paragraph and drag its handle. The log shows the insertion location and move.

:::example {id="smart-components/composition-overlay/insert-move" label="Insert and move paragraphs" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### Canvas in a frame

For a canvas in a same-origin frame, set `frame` to the frame’s `id` instead of setting `for`, or call `attachFrame({iframe})`. The overlay does not read the Document in the frame. The application supplies a flat node list via `setNodes({nodes, options: {describe}})`, with `describe(node)` returning a label and badges. The outlines, toolbar, insertion points, and keyboard tree appear over the frame as they do on an ordinary canvas. For a top-level list, `sf-editor-overlay-insert` has an empty `parent_id` and the `default` slot.

A node marked editable supports in-place editing via `Enter` in the tree or `edit({id})`. This editor handles a plain string. `Enter` saves and `Escape` cancels. On save, `sf-editor-overlay-change` carries `id`, `value`, and `previous`. Cancel the event to restore the original text. If the application updates the frame document in place, call `setNodes` after the change. Nodes move smoothly into place without a frame reload. Space inside the frame does not start a move. Use the movement shortcuts assigned by the application (`⌥↑`, `⌥↓`).

Documentation examples run in an isolated frame, so the overlay cannot access a nested frame for a live demonstration. Apart from frame access, behavior matches the examples above.

### Applying changes in the application

Events report intents. The application applies changes to the Document and renders the result.

After updating the Document, save it with the expected revision, validate it, render the canvas again, and pass the Document back to the overlay.

Once loaded, `SF.CompositionOverlay` exposes `OVERLAY_EVENTS` (event names), `overlayNodes(document)` (Document nodes in document order), and `checkOverlayActions(actions)` (validation before passing actions to the overlay).

### Labels

The overlay reads labels for the tree, toolbar, and announcements in the page language (English or Russian). Override them with `setMessages({messages})`.

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['Shared'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: 'Move', icon: 'drag_indicator'},
  {id: 'move-up', label: 'Move up', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: 'Delete', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## Accessibility

- The structure tree (`role="tree"`) provides keyboard access to the canvas. Give it a name with `label`, such as “Page structure.”
- Up and Down move through nodes in document order. Left moves to the parent and Right to the first child. `Home` and `End` move to the first and last nodes. `Enter` opens the toolbar. `Escape` returns to the previous location or clears the selection.
- `Space` starts moving the selected node. Use the arrows to choose a location, `Enter` to drop, and `Escape` to cancel. The overlay announces the selection and each step of the move.
- The toolbar is one `Tab` stop. Returning with `Tab` focuses the most recently used action. `Home` and `End` move to the first and last actions, and the arrow keys move along the toolbar.
- Action shortcuts (`shortcut`) take precedence over these keys.
- The overlay sits below drawers and modal dialogs, uses theme color tokens, and disables animation when `prefers-reduced-motion` is active.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `for` | string | empty | — | ID of the canvas element beneath the overlay. |
| `frame` | string | empty | — | ID of a same-origin canvas iframe. Supply nodes with `setNodes`. |
| `accepts` | string | empty | — | Space-separated `sf-sortable` groups whose items may be dropped onto the canvas. |
| `label` | string | empty | — | Name of the structure tree. Defaults to `runtime.tree` in the language file. |
| `placement` | string | `top` | `top`, `side` | Toolbar placement. The default, `top`, aligns it above the block at the right edge. With `side`, it sits beside the block when space permits and above it otherwise. |
| `passive` | boolean | false | — | Pass canvas input through to the page, including clicks, double-clicks, keyboard input, hover, and dragging. This lets an editor placed by the application in the selected block receive input. The selection and its outline remain. The toolbar, insertion points, and move handle disappear, and the tree leaves the Tab order. Disable passive mode to restore input handling. |
| `actions` | list | `[]` | — | Up to 16 actions for the selected node. Each `{id, label}` entry can have `icon`, `shortcut`, `disabled`, `tone`, and `priority`. Entries undergo the same validation as `setActions`. The toolbar groups adjacent actions with the same priority and shows up to five icon actions. The `drag_indicator` handle forms a separate group. Other actions and actions without icons appear in ⋯ More. Under C155, `priority` is an integer starting at 1 (higher values move into More first, after unnumbered groups), or `"pin"` to keep the group visible. |
| `messages` | object | `{}` | — | Application labels that override the language file. Set through `setMessages`. |
| `insertion-target` | object | `{}` | — | Insertion location the application keeps marked (`{parent_id, slot, index}`). Set through `setInsertionTarget`. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `attach(args: object)` | — | Draw over the canvas element while leaving the canvas intact. |
| `attachFrame(args: object)` | — | Draw over a canvas in a same-origin iframe supplied with `set-nodes`. |
| `setDocument(args: object)` | — | Read blocks from the page document. |
| `setNodes(args: object)` | — | Read a flat node list in frame mode. |
| `setDropFilter(args: object)` | — | Use `filter({parent_id, slot, index}, item)` to hide invalid drop locations. |
| `setActions(args: object)` | — | Set the selected node’s actions (the actions setting). |
| `setMessages(args: object)` | — | Set application-specific labels (the messages setting). |
| `setInsertionTarget(args: object)` | — | Set the marked insertion location (the insertion-target setting). |
| `select(args: object)` | — | Select a node with `{focus, emit}` options. |
| `edit(args: object)` | boolean | Start editing a plain string in an editable node. |
| `refresh()` | — | Measure the canvas again. |

### Events

Events bubble from the element. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See [Base interface](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | A node was selected or the selection was cleared. The `detail` includes `node_id`. |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | The user chose a toolbar action for the selected node. The action belongs to that entry. |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | The user chose an insertion point or dropped a library item onto the canvas. The event contains the location `{parent, slot, index}`, the dragged item if present, and `parent_id` in `detail`. |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | The user moved a node by mouse or keyboard. The move is described by `{id, parent, position}`, with `node_id`, `parent_id`, and `index` also in `detail`. |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | A plain-text edit was accepted. Canceling restores the previous text. |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | The user requested that a node open by clicking the selected node again, double-clicking a node, or pressing Enter on the selected node in the tree. The event fires once per gesture and only outside passive mode. An editable node on a framed canvas opens its own plain-text editor. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-editor-overlay>`, contract `smart.editor-overlay` version `1.12.12` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Works in Studio and may change in future releases. Product use has yet to be verified. |
| Before code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a tree. Supply a label or `aria-label`. Keyboard controls: `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Space`, and `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-overlay` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-overlay` |

## See also

- [Drag and drop](/en/smart/editor/sortable/) provides the block library from which users drag items onto the canvas.
- [Inline editor](/en/smart/editor/inline-editor/) edits the selected node’s text.
- [How the page editor works](/en/guide/layouts/editor/overview/#editing-through-intents) explains how the editor’s parts work together.
