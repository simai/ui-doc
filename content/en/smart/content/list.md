---
title: "List"
description: "Display actionable rows from data with grouping, an open row, row actions, inline renaming, and pagination."
---

# List

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

Use a list for items people work with, such as conversations, messages, templates, files, members, or versions. Data supplies each row’s title and muted supporting line. The component marks the open row, provides a shared action menu, supports inline renaming, and requests the next page. The host loads and sorts the rows in display order and receives each request as an event.

Rows use the [list item](/en/smart/content/list-item/) (`sf-list-item`). For entries read from the newest at the bottom, use a [feed](/en/smart/content/list-feed/).

## Example

:::example {id="smart-components/list/overview" label="Messages" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## Markup

Give the element an accessible name in the markup and pass its rows from script:

```html
<sf-list label="Messages" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: 'Copy', icon: 'content_copy'},
  {id: 'delete', text: 'Delete', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

A row is a plain `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}` object. `text` supplies the title, `supporting` the second line, `date` the timestamp used for day groups, and `group` the group key. A row’s `actions` can restrict shared actions to a list of IDs or hide them all with `false`.

The `empty` slot replaces the entire empty state.

## Variants

### Group by day

`group-by` • default `none` • [reference](#attributes)

`group-by="day"` groups rows by the calendar day of `date` in the reader’s time zone, labeled “Today,” “Yesterday,” a weekday, or a date. Groups update at the reader’s midnight.

:::example {id="smart-components/list/group-day" label="Conversations by day"}
:::

### Group by key

`group-by`, `groups`, `heading-level` • [reference](#attributes)

`group-by="key"` groups rows by `group` in the order specified by `groups` (`[{key, text}]`). An unlisted key appears last, with the key itself as its heading. `heading-level` sets the group heading level (default `3`).

:::example {id="smart-components/list/group-key" label="Files by group"}
:::

### Group heading

`sf-group-heading` • CSS classes, no script

The list, timeline, notification panel, and conversation feed all render group headings. The heading exists only within a list. For custom markup without script, use these classes:

- `sf-group-heading` displays a semibold label at the row text size, optionally followed by a muted `sf-group-heading-date`. Each heading except the first has space above it.
- `sf-group-heading--size-1/2` and `sf-group-heading--size-2` match other list sizes. The heading matches the rows and the date is one size smaller.
- `sf-group-heading--sticky` keeps the heading visible as the list scrolls.
- `sf-group-heading--divider` centers a day label between two thin lines in a conversation. Use `role="separator"` on the markup.

Give a heading `role="heading"` and an `aria-level` appropriate to its place in the document.

:::example {id="smart-components/list/group-heading" label="Class-based group heading"}
:::

### Size

`size` • default `1` • [reference](#attributes)

Set row `size` to `1/2`, `1` (default), or `2`, as for `sf-list-item`. The “⋯” button and rename field use the same size.

:::example {id="smart-components/list/sizes" label="Sizes 1/2, 1, and 2"}
:::

## States

### Loading

`loading` • [reference](#attributes)

Set `loading` while waiting for the first page to show skeleton rows.

:::example {id="smart-components/list/state-loading" label="List while loading"}
:::

### Empty

`empty-text` • [reference](#attributes)

With no rows, the list shows the [empty state](/en/smart/feedback/empty-state/). Set `empty-text` to change the default heading, “Nothing here yet.”

:::example {id="smart-components/list/state-empty" label="No messages yet"}
:::

### Load error

`loadFailed()` • `sf-list-retry` • [reference](#methods)

If the first page does not arrive, the list shows an error instead of the empty
state: “Couldn't load the list” with a “Retry” button (`kind: 'error'`),
“No access” without retry (`no-access`), or the host's message (`refused`).
“Retry” shows loading again and sends `sf-list-retry`;
the next `setItems` clears the error.

:::example {id="smart-components/list/state-failed" label="Error with retry and no access"}
:::

## Behavior

### Data from a source

`data-sf-source` • `data-sf-fields`

With the `data-sf-source` attribute, the list reads a source on the server itself:
it shows loading, rows, the empty state, or an error with “Retry”, and
retries the read itself. The source's roles decide which record field becomes the name, URL, and
picture, and `data-sf-fields` overrides them.
An `sf-pagination` with `data-sf-for` next to it pages through the same source. See
[Page data](/en/guide/smart-components/data/#page-data-data-sf-source) for details.

The server can print the first response directly inside the list as a
`data-sf-data` island: the list then shows rows immediately and sends no first
request.

```html
<sf-list label="Messages" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "December invoice", "from": "Accounting"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

### Open row

Clicking a row or pressing `Enter` dispatches `sf-list-open` with `{id, trigger}`, where `trigger` is `pointer` or `keyboard`. The host sets `selected` to the open row’s `id`. That row receives `aria-current` and a highlight.

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

Click a message or use the arrow keys and `Enter`. The log shows `sf-list-open` and the row becomes current.

:::example {id="smart-components/list/open" label="Open message" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### Row actions

`actions` defines the shared menu as `[{id, text, icon?, destructive?}]`. With `renamable`, “Rename” appears first. Choosing an action dispatches `sf-list-apply` with `{action, scope: 'entry', ids}`. After deleting a row, call `detach(id)` to remove it and move focus to a neighbor.

Open “⋯” on a row or press `Shift+F10`, then select “Delete” to remove the row.

:::example {id="smart-components/list/actions" label="File actions" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### Renaming

With `renamable`, `F2` or the menu action opens an inline field. `Enter` saves and `Escape` cancels. The new name appears immediately and `sf-list-rename` supplies `{id, text}`. Cancel the event to restore the old name. If saving fails, restore it with `upsert()`.

Select a folder and press `F2`. The example restores the original name if you leave the field empty.

:::example {id="smart-components/list/rename" label="Rename a folder" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### Next page

Place [pagination](/en/smart/navigation/pagination/#load-more) (`sf-pagination` with `appearance="more"`) immediately after the list. It shows a “Show more” button and “Showing X of Y,” and supports loading by button or scroll (`load="button"` or `load="auto"`). Activation dispatches `sf-pagination-load-more`. Append the next batch with `appendItems({items})` and update the pagination control’s `current`.

:::example {id="smart-components/list/more" label="Versions" log="sf-pagination-load-more" log_open=false}
:::

### Methods

Each method returns `{outcome: 'applied'}` or `{outcome: 'refused', reason}`.

| Method | Behavior |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Replace the list and specify whether more rows exist. Completes the page request. |
| `appendItems({items, options: {hasMore}})` | Append the next page after the displayed rows. |
| `upsert({item})` | A new item at the start, or a changed one in its place. |
| `detach(id)` | Remove a row. |
| `rename(id)` | Start renaming as with `F2`. Refusal reasons: `not-renamable`, `unknown`, `disabled`. |
| `openMenu(id)` | Open row actions as with “⋯” or `Shift+F10`. Refusal reasons: `no-actions`, `unknown`. |

## Accessibility

- The whole list has one `Tab` stop: the last focused row, then the open row, then the first row. Arrows, `Home`, and `End` move across all groups. `Enter` opens the row.
- `Shift+F10` or the context menu key opens row actions. The “⋯” button is clickable but has no separate `Tab` stop.
- `F2` opens and focuses the rename field. `Enter` or `Escape` returns focus to the row.
- An ungrouped list takes its name from `label`, with a localized default (“List” in English). With groups, `label` names the enclosing group, and each group heading names its list of rows.
- The open row is highlighted and marked with `aria-current`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `selected` | string | empty | — | The id of the open row: aria-current and the open tint. Controlled: a press asks open {id}, the host writes it back. |
| `group-by` | string | `none` | `none`, `day`, `key` | `none` displays one list. `day` groups rows by calendar day in the reader’s time zone, as Today, Yesterday, a weekday, or a date. `key` groups rows by group key in `groups` order. |
| `selection` | string | `none` | `none`, `many` | Choosing several rows (owner decision C167 (5) by the rule of C150 (9)). many: a check box at each row's start, shown under the pointer and on the focused row, and on every row once anything is chosen; then a press on a row chooses it (Enter still opens), Shift a range, Space on the focused row chooses it, a phone chooses by a long press (the row's menu stays on its “⋯”). The bar of the choice is sf-bulk-actions (C295) at the list's bottom with selection-actions; its × and Escape let the choice go. The choice is the value chosen and the event select. |
| `renamable` | boolean | no | — | Enable inline renaming with F2 or “Rename” in the menu. The rename event supplies the new name in `{id, text}`. |
| `loading` | boolean | no | — | The first page is on its way: three skeleton rows of the list's size, each as tall as the row that replaces it (the caption row until rows were shown, then the shape of the rows shown, their leading icon or avatar place included, so the title starts where it will), their words core's pulsing first-paint bars (C130, C136, C148 (1)). |
| `leading` | string | `auto` | `auto`, `none`, `icon`, `avatar` | The leading place the skeleton rows keep while loading, from the first frame: auto takes the shape of the rows the list has shown (none until it has shown any); icon keeps the icon place (the row's line square, the control radius); avatar keeps sf-avatar's own box of the list's step (the control height while the rows have a second line, else the row's line), a circle (square when the rows shown were); none keeps no place. So a list whose rows will carry icons or avatars has its title bar start on the first frame where the title will. It shapes the skeleton alone: the rows draw what their items carry (C130, C148 (1)). |
| `lines` | string | `auto` | `auto`, `1`, `2` | The line count of the skeleton rows while loading, from the first frame: auto takes the rows the list has shown (the caption row until it has shown any); 1 keeps one-line rows (the row's height, an avatar of the row's line); 2 keeps rows with a second line (the caption row, an avatar of the control height). So a one-line list's first skeleton row is as tall as its rows and its title bar where the title will be, whatever leading says. It shapes the skeleton alone: the rows draw what their items carry (C130). |
| `size` | string | `1` | `1/2`, `1`, `2` | The rows' step on the size ladder (sf-list-item size); the “⋯” and the rename field take the same. |
| `no-wrap` | boolean | no | — | Every row's whole text is its tooltip (title), cut or not. A row's title and its second line are one line each, cut at the end with an ellipsis, with or without it (owner decision C148 (5)); a cut row says its whole text in its tooltip by itself, and the whole text stays in the row for a screen reader. Kept for the lists that set it. |
| `divided` | boolean | no | — | An inset line under every row but the last of its group, from the row's text to the list's edge under the “⋯” (sf-list-item divided, owner decision C148 (4)); off, the rows have no lines and the groups are told apart by their headings (C40) |
| `time-format` | string | `none` | `none`, `auto`, `relative`, `exact` | Display `sf-time` (C40) at the row’s end using the item date. It has no separate tooltip or Tab stop. In a two-line row, it aligns with the title above the counter and icon in the trailing sf-list-item column (C148 (2)). Use label typography and muted color, or the primary text color in unread rows. `none` (default) omits the time. Under a day heading (`group-by` set to `day`), `auto` shows clock time (“11:20”). In ungrouped, keyed, and pinned groups it uses the normal sf-time auto format (“28 minutes ago,” “11:20,” “yesterday, 7:40 PM,” “Nov 5”). `relative` always gives relative time. `exact` gives clock time under day headings and date and time elsewhere. The options match sf-list-timeline’s `time-format` plus `none`. |
| `label` | string | — | — | The list's accessible name; empty is “List” in the page's language. |
| `heading-level` | integer | `3` | 2 to 6 | The level of the groups' headings in the page's outline. |
| `sticky-headings` | boolean | no | — | The group headings stay in sight while the list scrolls (block list's sticky heading, C40), the place's solid surface behind them |
| `rows-window` | string | `auto` | `auto`, `off` | auto: up to 1,000 entries (rows, and the headings of a grouped list) every row stays in the document, a long list's rows (100 and more) drawn with content-visibility so the browser's find and printing reach them; from 1,000 (or rows-window-from) the entries in view and two spacers for the rest (core rows window; owner decision C308 FO-2). off: every row stays in the document at any length (FO2-3). |
| `rows-window-from` | number | `1000` | — | The length from which rows-window auto draws the entries in view (owner decision C308 FO-2): 1,000 by default; a list sets its own, a whole number above 0. |
| `accept-files` | boolean | no | — | Let the entire list accept files dragged from the computer for a folder, chat, or attachment list. The page-level drag overlay reads “Drop to upload to {label}.” Dropping requests the host’s `attach` action. Off by default. |
| `empty-text` | string | — | — | The empty state's heading (sf-empty-state no-data); the empty slot replaces the whole state. |
| `items` | list of objects | `[]` | — | The rows, in the host's order: {id, text, supporting?, icon?, avatar?, date?, group?, count?, badge?, pinned?, disabled?, actions?}. |
| `groups` | list | `[]` | — | With group-by key: the groups in order, [{key, text}]; a key not listed follows, its key as its heading. |
| `actions` | list | `[]` | — | Shared row actions after “Rename”: `[{id, text, icon?, destructive?}]`. Choosing one dispatches apply with `{action, scope: entry, ids}`. |
| `selection-actions` | list | `[]` | — | With selection many, the actions of the choice's bar, in sf-bulk-actions' own shape [{id, text, icon?, status?, confirm?, undo?}]: up to three as buttons, the rest in “⋯”, a dangerous one last and asked about. Chosen, one leaves as apply {action, scope: selection, ids}. |
| `chosen` | list | `[]` | — | With selection many, the ids of the rows chosen, in the list's order. A page may write it (a list of ids) to choose; a row that leaves the list leaves the choice. It is not selected, which is the one open row. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `setItems(args: object)` | object | The whole list and whether more follows, together; ends a page request. |
| `appendItems(args: object)` | object | The next page after what is shown; ends the page request. |
| `upsert(args: object)` | object | A new item at the start, or a changed one in its place. |
| `detach(args: object\|string)` | object | Take one item off; the focus on it goes to its neighbour. |
| `rename(args: object\|string)` | object | Start renaming a row in place, as F2 does. |
| `openMenu(args: object\|string)` | object | Open a row's actions, as its “⋯” and Shift+F10 do. |
| `loadFailed(args: object)` | object | The first read failed and there is nothing to show: instead of the empty state, an error like in sf-search (sf-empty-state). `error`: the source is unavailable, “Retry” sends `retry`; `no-access`: no access; `refused`: the host's message (`text`), nothing to press. The next `set-items` clears it. An sf.data source (`data-sf-source`) calls it itself. |
| `clearSelection()` | object | Lets every chosen row go (selection many) and sends select. Refused (empty) when nothing is chosen. |
| `toggleChosen(args: object)` | object | Chooses a row or lets it go, as a press does once a row is chosen; range chooses every row from the last one pressed (Shift). Refused when selection is not many or the row is unknown or disabled. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | A row is asked for (vocabulary open): a press or Enter; the host opens it and writes selected back. |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | One of the row actions was chosen: {action, scope: entry, ids}; or an action of the choice's bar (selection many): {action, scope: selection, ids} with the rows chosen (vocabulary apply). |
| `sf-list-rename` | `{ id: any, text: string }` | A row was renamed in place; the new text is shown at once. Cancel it to keep the old text. |
| `sf-list-retry` | empty object | “Retry” in the error (`load-failed error`; vocabulary §5, `retry`): the component shows a loading indicator, and the host repeats the same request (an sf.data source does this itself). Canceling the event keeps the error. |
| `sf-list-attach` | `{ files: array, skipped: array }` | Files were dropped on the list (accept-files, owner decision C308 FO-1): the request to attach them there (vocabulary §5 attach); skipped names the folders left out. The list uploads nothing itself. |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | The choice changed (selection many): the ids of the rows chosen, their count and the number of rows. Its DOM name is sf-list-select. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-list>`, contract `smart.list`, version `1.27.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Requires a host application connected through a port and may change in future releases. |
| Before the code loads | While the code loads, a block skeleton occupies the component’s space. The server sets `data-sf-skeleton="block"`. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a list. The component sets its own name. Keyboard: `Tab`, `↑`, `↓`, `Home`, `End`, `Enter`, `F2`, `Shift+F10`, and the context menu key. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## See also

- [List item](/en/smart/content/list-item/) — the row used by the list.
- [Feed](/en/smart/content/list-feed/) — a column of entries for reading.
- [Empty state](/en/smart/feedback/empty-state/) — what to show when there are no rows.
- Recipes: [Getting started](/en/recipes/progress/onboarding-checklist/), [Page first paint](/en/recipes/progress/first-paint/), [Empty section and first action](/en/recipes/progress/empty-state/), [Record list](/en/recipes/find/resource-list/), [Mail and conversation list](/en/recipes/find/mail-chat-list/), [Notification list](/en/recipes/notify/notifications/), and [Deletion](/en/recipes/remove/delete/).
