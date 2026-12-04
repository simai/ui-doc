---
title: "Drag and drop"
description: "Reorder items, move them between lists, or copy them from a library using a mouse, touch, or the keyboard."
---

# Drag and drop

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

Users can reorder list items, move them between lists in the same group, and copy them from a library using a mouse, pen, touch, or the keyboard. The component reports the user’s intent. The application updates the page and data.

## Example

:::example {id="smart-components/sortable/overview" label="Two task columns"}
:::

## Markup

Give the list a group, a name for announcements, and items with IDs:

```html
<sf-sortable id="todo" group="tasks" label="To do">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Gather requirements</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Design the layout</div>
</sf-sortable>
```

Each list item is a descendant with `data-sf-sortable-item="<id>"`. Events include this `id`. Add `data-sf-sortable-handle` inside an item to restrict where the drag can start and provide a touch target. An `sf-button-icon` with the `drag_indicator` icon works well as a handle. Drag the handle immediately, or activate it without dragging to open the standard move menu (`sf-menu-context`): Move up, Move down, Move to start, or Move to end. Choosing an option sends the same `sf-sortable-move` event and announcement as dragging. At the ends of the list, unavailable options remain in place but are disabled. After a move, focus returns to the moved row’s handle.

Without a handle, users drag the whole item. A mouse drag starts immediately. On touchscreens, a 0.5-second long press starts a drag, while a normal finger movement scrolls the page. Items added later automatically become draggable. The SIMAI Framework loader loads the component on demand when `sf-sortable` appears on the page.

## Variants

### Drop preview

During a pointer drag, the default `preview="silhouette"` lifts the item from the list. Neighbors move apart to reveal an outline the same size as the item at its prospective position. Use `preview="line"` to draw a thin insertion line while keeping items in place. In a list that wraps into a grid, such as a two-column field layout, the outline occupies one cell in reading order. Keyboard moves and external drop targets always use a line.

:::example {id="smart-components/sortable/preview" label="Outline and line"}
:::

### Orientation

Set `orientation="horizontal"` for items arranged in a row. Pointer drags then measure the insertion position horizontally. Use classes to set the layout.

:::example {id="smart-components/sortable/orientation" label="Labels in a row"}
:::

## Behavior

### Groups and libraries

`group` names the list group and must match `^[a-z][a-z0-9-]{0,31}$`. Users can move items between lists in the same group. Set `accepts` to a space-separated list of additional groups whose items this list accepts.

With `mode="copy"`, the list acts as a library. The original item stays in place, and the event carries `mode: 'copy'`. Libraries do not accept drops. To copy onto an editor canvas, set `accepts` on the [editor overlay](/en/smart/editor/composition-overlay/).

### The `sf-sortable-move` event

When the user drops an item, the destination list dispatches `sf-sortable-move` with these `event.detail` fields:

| Field | Contents |
|:---|:---|
| `item` | Item `id` from `data-sf-sortable-item` |
| `from` | Source list `id`, or its `group` if it has no `id` |
| `to` | Destination list `id`, or its `group` if it has no `id` |
| `index` | Final position in the destination list |
| `mode` | `move` or `copy` |

Because `index` gives the final position, the application can use it directly after removing the item from the source list. If the application rejects the change, leave the list unchanged. The component does not modify the DOM order.

`sf-sortable-state` reports session updates as `{state, item}`. The `state` is `picked` when the item is picked up, and `dropped` or `cancelled` when the session ends.

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // Apply to the application model with the expected revision; leave it unchanged if rejected.
});
```

### Rendering the list again in the host

The component reports the intent, and the host renders the list. To preserve announcements and focus:

1. **Give each list a unique `id`.** `from` and `to` identify lists by `id`. If a list has no `id`, the event includes its group name, which cannot uniquely identify the list.
2. **Rerender the items individually.** The list also contains an `aria-live` announcement region and a hint referenced by each item’s `aria-describedby`. Replace only elements with `data-sf-sortable-item`. If the host clears the entire list with `replaceChildren()`, the component restores both nodes and preserves the hint’s `id`.
3. **Allow automatic keyboard focus restoration.** Two frames after a keyboard drop, the component focuses the item with the same `id` in the destination list if focus has fallen back to `body`. It preserves any focus the host set explicitly.

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // rejected: leave the model unchanged
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // the live region stays in place
});
```

### Insertion point

Set `inserter-items` or the `inserterItems` property to enable an insertion point. A “+” between items, before the first item, or after the last opens a searchable inserter for the specified item types. Each option has the shape `{value, label, icon, caption, keywords, disabled}`. Group options with `{type: "heading", label}` and `{type: "separator"}`. Selecting an option dispatches `sf-sortable-insert` with `index`, `item`, and `to`. The application creates the item and rerenders the list. Call `preventDefault()` to reject insertion and keep the inserter open. Omitting `inserter-items` disables the insertion point.

The insertion point is the list’s final `Tab` stop. Use the arrow keys to move it and `Enter` or `Space` to open the inserter. Press `+` on a focused item to open the inserter immediately after it.

### External drop targets

Smart components on the page share a drag session. Register a target outside a list with `SF.Sortable.registerSortableDropTarget({resolve, drop})`. Return the location under the pointer or `null` from `resolve(x, y, session)`. Send the intent from `drop(session, descriptor)`. Registration returns a function that unregisters the target. The editor overlay joins drag sessions this way.

### Table columns with `SF.Sortable.attach`

Table header cells cannot be wrapped in `<sf-sortable>`, and moving a column moves the corresponding cell in every row. `SF.Sortable.attach(container, options)` gives any container the same pointer-based drag behavior and returns a function to detach it. The `SF.Sortable` object becomes available with the `sf-sortable` script. Wait for it with `await SF.whenDefined('sf-sortable')`.

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: 'Columns',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| Option | Description |
|:---|:---|
| `items` | Required selector for draggable items inside the container. |
| `extent` | Element whose height determines the outline height, such as a table. Defaults to the container. |
| `cellsOf` | Cells to dim along with the column. Defaults to the item itself. |
| `groupOf` | Returns the group for an item. Reordering stays within that group. |
| `canStart` | Determines whether this press can start a drag. |
| `preview` | `column` (default) shows a column-width outline. `line` shows a thin line. |
| `label` | List name for announcements. |
| `onIntent` | Receives `{item, from, index, group}`. `index` is the position among other items in the same group, excluding the dragged item. |

During a drag, the column is dimmed in every row, and a dashed outline marks its new position. The click at the end of the drag does not reach the header or trigger click-to-sort. The application applies the new order in `onIntent`. For keyboard reordering, provide a regular `<sf-sortable>`, such as a list of columns in table settings.

## Accessibility

- Set the list’s `label` to the name that should be announced, such as “To do.” The fallback is `aria-label` or the group name.
- Items become focusable and receive a description with instructions. An item’s name comes from its `aria-label` or visible text excluding parts with `aria-hidden="true"`. Mark the handle icon `aria-hidden`.
- An item without an explicit role receives a button role, or a group role if it contains a handle or another control. It also gets a localized role description meaning “movable.” The handle has `aria-haspopup="menu"`, and activating it opens the move menu.
- Pick up an item with `Space` or `Enter`. Up and Down change its position. Left and Right move to a neighboring list or external target. Drop with `Space` or `Enter`. Cancel with `Escape` or `Tab`.
- A live region announces each step in the page language.
- Dragging near the edges of a scrollable region activates autoscroll.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `group` | string | empty | pattern `^[a-z][a-z0-9-]{0,31}$` | List group. Required for lists with movable items. Users can move items between lists in the same group. |
| `accepts` | string | empty | — | Space-separated additional groups whose items the list accepts. |
| `mode` | string | `move` | `move`, `copy` | In copy mode, items can be copied out of the library and the originals stay in place. |
| `orientation` | string | `vertical` | `vertical`, `horizontal` | — |
| `label` | string | empty | — | List name used in announcements. |
| `preview` | string | `silhouette` | `silhouette`, `line` | Silhouette opens a gap the size of the item. Line draws an insertion line. |
| `inserter-items` | string | empty | — | Options offered at an insertion point. Use JSON or the `inserterItems` property: `[{value, label?, icon?, caption?, keywords?, disabled?}]`, with `{type: "heading", label}` and `{type: "separator"}` rows. The `sf-sortable-insert` event carries the selected value in `detail.item`. An empty value disables insertion points. |
| `aria-label` | string | empty | — | — |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

### Methods

There are no public methods.

### Events

Events bubble from the element. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See [Base interface](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | Requests one move or copy to a destination. The `item`, `to`, and `index` fields correspond to `{id, parent, position}`. The application applies the change. |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | Reports when the user picks up or drops an item or cancels the drag. |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | Cancelable request from the inserter to add a new palette item at the given position. |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | Lets the application check the destination before a move via the handle’s “Move to” menu, dragging, or the keyboard. Call `preventDefault()` to reject the move. Set `detail.reason` to explain why the menu option is disabled. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-sortable>`, contract `smart.sortable` version `1.7.6` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Works in Studio and may change in future releases. Product use has yet to be verified. |
| Before code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | The list has no intrinsic screen reader role. Supply a label or `aria-label`. Keyboard controls: `Space`, `Enter`, `↑`, `↓`, `←`, `→`, `Esc`, `Tab`, `+`, `Home`, and `End`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/sortable` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-sortable` |

## See also

- [Editor overlay](/en/smart/editor/composition-overlay/) provides the canvas that accepts library items.
- [Moving blocks and sections](/en/guide/layouts/editor/moving-blocks/) explains how the page editor applies a move.
