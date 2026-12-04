---
title: "Email canvas"
description: "Display the rendered email in a frame with scripting disabled, choose a preview width, read notices, and select blocks in an overlay."
---

# Email canvas

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

The canvas previews the email as recipients will see it. It shows the rendered email in a frame with scripting disabled, a width selector above it, and notices for an outdated preview or a large email. An `sf-editor-overlay` provides block outlines, a toolbar, and a keyboard-accessible tree. `<sf-mail-canvas>` has no dependency on the email model or renderer. The application supplies the rendered HTML and its metadata, and the component reports the user’s actions.

**Part of the `mail` set.** This component ships separately from the SIMAI Framework release in [SIMAI Mail](/en/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) under the [Pro license](/en/sets/licence/). See the [Mail set release](/en/sets/mail/#set-release) for component versions.

## Example

:::example {id="smart-components/mail-canvas/overview" label="Email at 600 px wide"}
:::

These examples run in the documentation sandbox. Its nested frame cannot access the email document, so the examples omit block selection and overlay outlines. Both appear automatically in the application.

## Markup

The markup needs only the tag and its attributes. A script supplies data in the user’s language through properties.

## Variants

### Phone width

:::example {id="smart-components/mail-canvas/phone" label="Phone width"}
:::

### Notices for an outdated or large email

:::example {id="smart-components/mail-canvas/notes" label="Outdated preview and large email"}
:::

## Behavior

### Data

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: 'Desktop 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: 'Phone 375', icon: 'smartphone'},
  {value: '320', label: 'Narrow 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: 'Header · Logo'},
  {id: 'b2', label: 'Heading'},
];
canvas.actions = [{id: 'up', label: 'Move up'}, {id: 'remove', label: 'Delete'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| Setting | Description |
|:---|:---|
| `html` | Email HTML as a string. Set the property. The attribute is read until the property is assigned. |
| `mark-attribute` | Attribute marking a block in the email. Defaults to `data-block`. Its value is the item’s `id`. |
| `box-attribute` | Attribute marking the box inside a block that the overlay outlines. If empty, the overlay outlines the block itself. |
| `paper` | Selector for the email paper inside the frame. The paper casts a shadow when the frame is wider than the email. |
| `widths`, `width` | Available widths `{value, label, icon, frame, icon-only, aria-label}` and the current width. Set `frame` if the frame width differs from `value`. |
| `selected` | Selected block. An empty value clears the selection. |
| `stale` | Show the outdated-preview notice and keep the existing preview. |
| `weight` | Size warning: `{bytes, max}` in kilobytes. An empty value hides the notice. |
| `items` | Email items exposed to the overlay: `{id, label, kind, parent, editable, rect}`. |
| `actions` | Selected block toolbar: up to 16 actions shaped as `{id, label, icon, shortcut, disabled, tone}`. See the `sf-editor-overlay` documentation. |
| `accepts` | Space-separated `sf-sortable` groups whose items can be dropped on the email. |
| `overlay-target` | The `id` of an overlay the host has placed elsewhere on the page. |

The host supplies `widths` and their labels and decides whether a phone button uses only an icon (`icon-only`). The frame label, notices, and overlay names come from the component’s `lang/` resources in the page language.

### Treat email as untrusted content

The frame has only `sandbox="allow-same-origin"`. Email scripts cannot run or reach the page. The page can read the email to measure and mark it. A probe tests this behavior. A mark counts as a block only when its `id` is in `items`, so the email cannot supply an arbitrary selection to the host.

The host controls email styling through `html`, including the background and block padding. The component adds one stylesheet to the frame for the pointer over a block and the paper shadow. Overlay outlines mark hover and selection without tinting the email or changing its appearance. Selecting a block does not reload the email.

### Block-by-block updates

New `html` updates the frame document in place. The component finds blocks by `mark-attribute`, moves them as needed, and leaves unchanged blocks alone. The frame retains its scroll position without reloading or flickering, and moved blocks animate into place. Only a change to the document header (doctype, `<html>` attributes, or `<head>`) requires a full rewrite. Text currently being edited in the email remains untouched.

### Last successful preview

Empty `html` preserves the last preview. During a full rewrite, the previous preview remains visible and the element carries `data-sf-drawing` until the new document loads. `stale` displays a notice only. If rendering fails, the host simply omits the new `html`. The component preserves scrolling across redraws and width changes. To clear the canvas, pass an empty HTML document as a string.

### Events

| Event | When it fires | `detail` |
|:---|:---|:---|
| `sf-mail-canvas-select` | Click a block or the space around it, or select in the overlay tree. An empty `id` clears selection. | `{ids, id}` |
| `sf-mail-canvas-hover` | The pointer moved to a different block. An empty `id` means no block is under it. | `{id}` |
| `change` | The user changed widths. The component has already applied the new width. | `{value, previous}` |
| `sf-mail-canvas-apply` | Choose a toolbar action. | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | Select + on the email or drop an item from a group in `accepts`. | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | Move a node with the overlay handle. | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | Edit text directly on the email. Canceling the event restores the previous text. | `{id, value, previous}` |
| `sf-mail-canvas-draw` | The new email was loaded or patched. The frame has yet to be measured. | `{}` |

On `draw`, the host can adjust the document through `canvas.frameDocument` before frame height is measured. The overlay’s own events continue to bubble. Listen to the canvas component’s events.

### Actions

| Action | Behavior | Result |
|:---|:---|:---|
| `select {id}` | Select as from a click. Omit `id` to clear selection. | `applied`; `refused unknown` |
| `set-width {value}` | Change the width as from its button. | `applied`; `refused unknown`, `unchanged` |
| `reveal {id}` | Bring a block into view. Without `id`, reveal the selected block. | `applied`; `refused unknown`, `unchanged` |
| `refresh` | Remeasure the frame and update the overlay, for example after a `transform` on an ancestor. | `applied` |

Getters expose the frame (`canvas.frame`), its document (`canvas.frameDocument`), and the overlay (`canvas.overlay`) for `setDropFilter`, `setMessages`, `setInsertionTarget`, and `edit`.

### Overlay placement

The built-in overlay sits inside the scrolling region before the frame, so the outlines and toolbar scroll with the email. Space above the email lets the toolbar sit above even the first block. An ancestor with `contain: layout` does not interfere.

An overlay elsewhere on the page tracks scrolling through a script, with a one-frame lag. Use `overlay-target` only if the overlay must live outside the component.

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="Editor overlay above the email">
  <sf-editor-overlay id="canvas-overlay" label="Preview"></sf-editor-overlay>
</section>
```

With `overlay-target`, the component omits its built-in overlay. It connects the host’s overlay to the frame, supplies its nodes, actions, and selection, and forwards its events as canvas events. If the page has no matching `id`, the component logs a warning and looks again on the next render.

## Accessibility

The width selector comes first in the Tab order, then the overlay tree. The frame and email links are skipped. The tree and toolbar use the `sf-editor-overlay` keys (see its documentation): arrows, Home and End, Enter to reach the toolbar or edit, and Escape. After clicking the email, these keys also work inside the frame. The size notice is a status region. The frame and overlay have names in the page language.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `html` | string | empty | — | Rendered email as an HTML string. An empty value preserves the last successful preview. |
| `selected` | string | empty | — | Selected block. An empty value clears selection. |
| `width` | string | empty | — | Current width by value. An empty or unknown value uses the first entry in widths. The component updates it when the user clicks a width. |
| `stale` | boolean | false | — | Mark the preview as outdated. The preview remains visible. |
| `accepts` | string | empty | — | Space-separated sf-sortable groups whose items can be dropped on the email (the overlay’s accepts). |
| `mark-attribute` | string | `data-block` | — | Attribute that marks a block. Its value is the item id. The name must begin with data-. |
| `box-attribute` | string | empty | — | Attribute marking the box inside the block that the overlay outlines. If empty, use the block itself. Use a `data-` attribute name. |
| `paper` | string | empty | — | Selector for the email paper inside the frame. The paper casts a shadow when the frame is wider than the email. Otherwise the frame casts the shadow. |
| `overlay-target` | string | empty | — | The id of an sf-editor-overlay the application places elsewhere on the page outside an ancestor with contain (simai/ui-source#58). If empty, the overlay lives in the component’s own markup. |
| `widths` | array of objects | `[]` | — | Width choices in `sf-segmented` format: `{value, label, icon, icon-only, aria-label}`. `value` is the email width. Set `frame` to the frame width in pixels if different. If empty, there is no selector and the frame fills the available space. |
| `weight` | object | `{}` | — | Email HTML size, {bytes, max} in kilobytes, for the warning when the email approaches the clipping threshold. If empty, no notice appears. |
| `items` | array of objects | `[]` | — | Overlay items defining which email nodes are blocks: {id, label, kind, parent, editable, rect}. A mark without a matching id is ignored. |
| `actions` | array of objects | `[]` | — | Up to 16 toolbar actions for the selected block, each `{id, label, icon, shortcut, disabled, tone}`. The overlay validates them. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. The built-in template is `default`. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `select(id: any)` | object | Select a block as from a click. Omit id to clear selection. Returns refused unknown if the block is absent from items. |
| `setWidth(value: string)` | object | Switch widths as from a button. Returns refused unknown if the width is unavailable or unchanged if already selected. |
| `reveal(id: any)` | object | Bring a block into view, defaulting to the selected block when id is omitted. Returns refused unknown or unchanged if already visible. |
| `refresh()` | object | Remeasure the frame and update the overlay after an unreported change such as a transform on an ancestor. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | Block selected: {ids, id}. An empty id means no selection. |
| `sf-mail-canvas-hover` | `{ id: any }` | Pointer over a block: {id}. An empty id means no block is under the pointer. |
| `change` | `{ value: string, previous: string }` | The width changed: {value, previous}. |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | Toolbar action chosen for the block: {action, scope, ids}. |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | Block requested at a position: {parent, slot, index, item, from, mode}. |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | Move the block to a position: {ids, id, parent, position, slot}. |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | Node text changed: {id, value, previous}. Cancel to restore the previous text. |
| `sf-mail-canvas-draw` | empty object | The frame contains a new email that has yet to be measured. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-mail-canvas>`, contract `smart.mail-canvas` version `1.1.10` |
| Distribution | Package `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Requires an application connected through the port and may change in future releases. |
| Accessibility | Announced as a page region. The component supplies its own name. Keyboard controls: `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Esc`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| Class rule | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
