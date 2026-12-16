---
title: "Bulk actions"
description: "Display a selection count, actions, a Select all option, confirmation for destructive actions, and the outcome in a bar alongside the list."
---

# Bulk actions

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

The bulk action bar appears when a list has selected items. It shows “N selected,” up to three action buttons, an overflow menu (⋯) for the remaining actions, and a cross to clear the selection. Use the same bar for tables, cards, galleries, trees, and plain lists. The list owns the selection and executes actions. The bar displays the selection, asks for confirmation before destructive actions, and reports the outcome.

## Example

Select several orders and choose an action. You can undo Archive from its notification. Delete in the overflow menu asks for confirmation first. See the JavaScript tab for the code.

:::example {id="smart-components/bulk-actions/overview" label="Orders: selection and actions" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## Markup

Place the bar after the list and pass it the number of selected items:

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count` is the current selection count. The bar stays hidden at `0`. The list updates this value whenever the selection changes.
- `page-count` is the number of records on screen. `total` counts all records matching the filter. When the entire page is selected and more matching records exist, the bar offers “Select all 240.”
- `count-text` replaces “N selected” with a custom count, for example “3 selected · 48 including descendants.”
- `actions` defines the available actions. Set the property in a script or use a `<script type="application/json" data-sf-settings>` settings block:

```js
bar.actions = [
  {id: 'publish', text: 'Publish', icon: 'public', 'done-text': 'Published'},
  {id: 'archive', text: 'Archive', icon: 'archive', undo: true},
  {id: 'delete', text: 'Delete', icon: 'delete', status: 'danger'},
];
```

| Action field | Purpose |
|:---|:---|
| `id`, `text`, `icon` | Action identifier used in events, label, and icon. On phones, the button shows the icon. Actions without icons move to the overflow menu. |
| `status: 'danger'` | Marks a destructive action. It always appears last in the overflow menu, in red. The bar first asks “Delete 2 items?” and explains “This cannot be undone.” |
| `confirm` | Confirmation prompt. Use `true` for the bar’s built-in wording or supply an object with `question`, `accept-text`, and `consequence`. Set `false` to suppress confirmation for a destructive action. |
| `undo: true` | Run the action immediately and offer Undo in the notification. |
| `done-text` | Result label, for example “Deleted: 5.” The default is “Done: 5.” |
| `long` | `true` runs the action in the background. `false` keeps it in the bar regardless of the record count. |
| `min`, `max`, `reason` | Limit the action to a selection within these bounds. A tooltip explains why it is unavailable. |
| `disabled` | Disable the action while keeping it focusable. |
| `priority` | Choose which actions appear as buttons. Lower numbers come first. `pin` always comes first. Destructive actions stay in the overflow menu. |

## Variants

### Placement

`place` • default `dock` • [reference](#attributes)

| Value | When to use it |
|:---|:---|
| `dock` | Spans the list width beneath it and sticks to the bottom of the viewport while scrolling. |
| `top` | Replaces the toolbar above the list on the main container. |
| `float` | Floats at the bottom center of the window. Use for galleries or cards with no dedicated row beneath the list. |
| `inline` | A regular row in the document flow. |

The list places the element after itself for `dock` and `inline`, or before itself for `top`.

:::example {id="smart-components/bulk-actions/place" label="Above the list, below the list, and inline"}
:::

### Size

`size` • default `1` • [reference](#attributes)

`size` sets the size step for buttons and the count: `1/2`, `1`, or `2`. By default, the bar inherits the nearest surrounding element’s size, usually the list’s. Its height is the button height at that step plus 4 px above and below.

:::example {id="smart-components/bulk-actions/sizes" label="Three size steps"}
:::

## States

### Select all matching records

`all-selected` • [reference](#attributes)

When the whole page is selected (`count` equals `page-count`) and `total` is larger, the bar offers “Select all 240.” On phones, the option moves into the overflow menu if the row does not fit. Selecting it changes the count to “All 240 selected,” sets `all-selected`, and gives the next action `scope: 'all'`. “This page only (12)” restores the on-screen selection. Any other selection change does the same. Actions on more than 100 records run in the background. The bar briefly reports that the action is running, and a toast reports the outcome.

:::example {id="smart-components/bulk-actions/all" label="Select all 240" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### Progress and outcome

`progress()`, `result()` • [reference](#methods)

For a short operation, `progress({done, total})` displays “Processing: 4 of 12” in the bar. Actions remain disabled until completion. Report the outcome with `result({id, ok, failed})`. When everything succeeds, the count shows “Deleted: 5” for four seconds. For partial success, the bar shows “Completed 10 of 12 · 2 failed.” Details lists the failed items and reasons. “Retry 2” sends the action again. The list keeps the failed records selected.

:::example {id="smart-components/bulk-actions/result" label="Publishing with two failed pages" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## Behavior

### Action event

When the user chooses an action and confirms it if prompted, the bar emits `sf-bulk-actions-action` with `{id, scope, count, long}`. The `scope` is `selection` for selected records or `all` for all matching records. A true `long` flag means the action will run in the background. The list runs the action and calls `result()`:

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

Cancel the event with `preventDefault()` to reject the action. The bar then skips the undo notification.

### Where the result appears

- **Quick actions** show the result in the bar in place of “N selected.”
- **Long actions** (more than 100 records or `long: true`) run in the background. A toast reports the outcome. An error stays visible until dismissed and offers Details. Use [Operation progress](/en/smart/feedback/progress-run/) to show progress for long actions. `progress()` rejects operations with more than 100 records.
- **Reversible actions** report success once in a notification with Undo. Clicking it emits `sf-bulk-actions-undo` so the list can restore the records.
- **Failures** from any action go through `SF.notify` as an `sf-notification` event with `source: 'sf-bulk-actions'`. The product’s notification center records the failure.

### Clear the selection

The cross and `Escape` emit `sf-bulk-actions-clear` with a `reason` of `button`, `escape`, or `api`. The list clears the selection and sets `count="0"`. `Escape` works while focus is in the list or bar unless a menu, dialog, or input field has focus. Call `clear()` to clear the selection programmatically.

### Appearance

Public variables: `--sf-bulk-actions-background`, `--sf-bulk-actions-border-color`, `--sf-bulk-actions-color`, `--sf-bulk-actions-gap`, and `--sf-bulk-actions-radius`.

## Accessibility

- The bar is a region (`role="region"`) named “Actions for selected items.” Set `label` to supply a custom name.
- Buttons follow the regular `Tab` order: Select all, actions, overflow menu, and clear selection. Press `Enter` or Space to activate a button.
- Selecting a row leaves focus where it is. A confirmation dialog returns focus to its trigger. The menu returns focus to the overflow button.
- A polite announcement reports “3 selected,” “All 240 selected,” or “Selection cleared” once the selection settles. It also announces progress and results.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `count` | integer | `0` | 0 or greater | Number of selected records. Setting 0 hides the bar but keeps its live region so it can announce “Selection cleared.” The application owns the selection and updates this value whenever it changes. |
| `page-count` | integer | `0` | 0 or greater | Number of records visible on the current page. When `count` matches this number and `total` is larger, the bar offers “Select all N.” The default of 0 means unknown and hides the option. |
| `total` | number | — | 0 or greater | Total matching records. An omitted value or 0 means unknown, for example in a cursor-based list, and hides “Select all N.” |
| `all-selected` | boolean | false | — | All matching records are selected. The counter reads “All 240 selected,” the option changes to “This page only (12),” and the action uses `scope: all`. In the `row` layout, “Clear selection” clears all selected records. The bar sets this state when the user chooses “Select all N” and clears it on “This page only,” when the selection is cleared, or when `count` no longer equals `page-count`. |
| `count-text` | string | empty | — | Custom count text, for example “3 selected · 48 including descendants” for a tree. Leave empty for the built-in wording. |
| `place` | string | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock` spans the bottom edge of the list and sticks to the bottom as it scrolls. `top` replaces the toolbar on the main container. `float` sits at the bottom center of the window. `inline` is a regular row in the flow. `row` is a separate row below the views row, with the same height and its own background. The close button comes first and actions follow the counter. The selection option always stays visible. The row sticks below the fixed application header as the list scrolls, and the result appears in a notification. Place the element after the list for `dock` or `inline`, before it for `top`, and below the views row in the list header or immediately before the list for `row`. |
| `size` | string | `1` | `1/2`, `1`, `2` | Size step for the buttons and count. The bar height equals the control height at that step plus `space-1/4` above and below: 42 px at `1/2`, 50 px at `1`. Defaults to the nearest sized ancestor (usually the list), or `1` if none exists. |
| `label` | string | — | — | Region name. Defaults to “Actions for selected items.” |
| `actions` | list | `[]` | — | Actions for the selected records. Up to three outlined, labeled buttons fit across the bar (one icon button on phones). Additional actions appear in the shared page menu (`SF.menu.open`). Destructive actions always appear last in the menu. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a matching camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `progress(args: object)` | object | Report short operations in the bar. “Processing: 4 of 12” (or “&lt;text>: 4 / 12”) appears over the progress bar. Actions stay disabled until `done` reaches `total` or `result()` is called. More than 100 records returns `{reason: long}`. Run the action in the background, report its outcome in a notification, and show progress using the application’s `sf-progress-run`. Missing `total` returns `{reason: invalid}`. |
| `result(args: object)` | object | Report the outcome, listing failures as `[{id, text, reason}]`. For a quick success, the count displays “Deleted: 5” (from `done-text`) or “Done: 5” for four seconds before returning to the selection count, which may have dropped to zero. For partial failure, “Completed 10 of 12 · 2 failed” offers Details (a list in a dialog) and “Retry 2.” The application keeps failed records selected. Changing the selection dismisses the result. A long action (marked `long` in its event) reports success or failure in a notification. An error notification stays open with Details. Every failure goes to the notification center as an `sf-notification` from `SF.notify` with `source` set to `sf-bulk-actions`. A quick failure already shown in the bar does not trigger another toast. A reversible action already reported success in its Undo notification. |
| `clear()` | object | Emit `clear` with `{reason: api}`, like the clear button. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [base interface](/en/guide/smart-components/model/#base-interface) for inherited events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | The user chose an action and confirmed if prompted. Run it on the selection or all matching records and report the outcome with `result()`. Canceling the event rejects the action and suppresses the undo notification. |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | The user clicked Undo in a reversible action’s notification. Restore the records. |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | The user chose “Select all N,” selecting all matching records and setting `all-selected`. |
| `sf-bulk-actions-select-page` | `{ count: number }` | The user chose “This page only,” returning to the visible records and clearing `all-selected`. |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | The user clicked ×, pressed Escape, or the page called `clear()`. Clear the selection and set `count` to 0. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-bulk-actions>`, contract `smart.bulk-actions` version `1.4.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases. Its behavior is documented and tested in its own scenario. Product integration has yet to be verified. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a page region. Provide a label or `aria-label`. Tab reaches the select-all option, each action, the overflow button, and the cross. Enter or Space activates a button. Escape clears the selection when focus is in the list or bar and outside a menu, dialog, or input. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## See also

- [List](/en/smart/content/list/) for selectable rows.
- [Pagination](/en/smart/navigation/pagination/) for pages covered by the selection.
- [Confirmation](/en/smart/actions/confirm/) to confirm an action in place.
- [Operation progress](/en/smart/feedback/progress-run/) for long-running background actions.