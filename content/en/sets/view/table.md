---
title: "Table"
description: "Display a server-side collection in a table with search, filters, row selection, actions, column settings, and paging."
---

# Table

:badge[sf-view]{variant=outline scheme=on-surface size=1/2} :badge[1.41.1]{variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{variant=outline scheme=on-surface size=1/2} :badge[1.40.1]{variant=outline scheme=on-surface size=1/2}

Use a data view to compare many records, such as products, orders, or users, in an administrative table. Search and filters sit above it, selection and actions appear in the rows, and pagination sits below. Users can customize columns. The application owns data, permissions, and action handling. The `<sf-view-table>` table displays supplied data and emits events for user intents. Its `<sf-view>` wrapper connects it to the application through a host port. Both belong to the `view` set.

**Part of the `view` set.** [SIMAI View](/en/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) distributes this component separately from the SIMAI Framework release under the [Pro license](/en/sets/licence/). See [Data views](/en/sets/view/#set-release) for component versions in the set release.

## Example

:::example {id="smart-components/table/overview" label="Project collection"}
:::

## Usage

### Load the set

The `view` set supplies `<sf-view-table>` and `<sf-view>` under the Pro license (PolyForm Small Business 1.0.0 or PolyForm Noncommercial 1.0.0, with a SIMAI commercial license available on request). Declare the set on the core script:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

The set also includes [`<sf-view-properties>`](/en/sets/view/properties/), board, cards, and calendar. See [Load the set](/en/sets/connect/). Projects pinned to the legacy `pro` package load their copies as described under [Pro](/en/pro/).

### Name and settings key

`aria-label` supplies the required accessible name for the table region. `table-settings-key` identifies the user’s column settings. Without it, the element’s `id` serves as the key. Without `id`, the instance number on the page is used. Set an explicit key for a table used on multiple pages.

### Columns and rows

Supply data with methods. `setColumns(columns)` sets the columns the application permits, `setRows(rows)` sets current records, `setTableData(patch)` updates multiple parts at once, and `addRows(rows)` appends the next page in Show more mode. Each column needs a stable `key` and each row a stable `id`.

A column with `sortable: true` supports sorting by clicking its header. The table emits `sf-view-table-sort-change` with `{key, direction}` (`asc`, `desc`, or `null`). The application loads the sorted records and reflects the sort state through `setSort(key, direction)`.

### Data state

`data-state` or `setDataState(state)` indicates the data state: `loading`, `populated`, `empty`, or `error`. The default is `auto`: rows produce a populated table and no rows produce the empty state. Reloading dims the current rows and keeps them in place. In `error` the Retry button emits `sf-view-table-refresh`. Set state text with `loading-text`, `empty-text`, `error-text`, and `retry-text`, or use the page language defaults. While the skeleton is visible, screen readers announce `loading-text`, which is visually hidden.

### Shell parts

Boolean attributes control table features: `toolbar` for the toolbar, `selectable` for selection and bulk actions, `settings` for column settings, `actions` for row actions and Create, and `row-actions` for the row actions column alone, keeping Create. `pagin` enables built-in pagination. `pagination-total`, `pagination-page-size`, and `page-sizes` set total records, page size, and available sizes. Events `sf-pagination-change`, `sf-pagination-size-change`, and `sf-pagination-load-more` come from [Pagination](/en/smart/navigation/pagination/). `vertical-scroll="page"` lets the page handle scrolling. `context-menu-columns` (1–4) splits the settings menu into columns.

For `<sf-view>`, the `chrome` attribute lists its own parts: `toolbar`, `pagination`, `select`, `settings`. All are enabled by default. `toolbar` is the view’s fallback search row. When the `content` slot contains a custom `<sf-view-table>` with its own toolbar, the fallback row stays hidden. Without `toolbar` in `chrome`, the view sets `layout="table"` on the table. A narrow-screen list retains `layout="auto"` set directly on the table.

The `<sf-view>` element’s `aria-label` names the view region, falling back to “Data view.” The pagination row with Total appears after the first successful application response. It stays hidden during initial loading, on error, and when access is denied.

### Search and filter

Search emits `sf-view-table-search-change` with a query string in `event.detail.search` after a typing pause. `setFilterFields(fields)` supplies the permitted fields and filter operators. Applying a filter emits `sf-view-table-filter-change`. Its `event.detail` contains the template (`templateKey`, `templateLabel`), values `values`, and labels `tags`. `getFilterPayload()` returns this object at any time.

`multi-select` and `single-select` options can display colored labels like table cells. Use `templateParams: {badge: true}` with a Framework scheme or hex color in `option.color` and an icon in `option.icon`.

The file field filter offers image, document, archive, and other file categories. The color field filter shows palette swatches. Both submit selected values with `in`. The application defines the contents of each category. Colors without a palette use text search. The text filter is labeled “Contains…”.

Shared renderers display column cells and filter controls by property type. See [Fields by property type](/en/guide/smart-components/field-renderers/).

### Actions and creation

A row action or bulk action emits `sf-view-table-apply` with `{action, scope, ids, revisions}`. `scope` is `entry` for one row or `selection` for selected rows. `revisions` maps record IDs to revisions. The view uses the table catalog for built-in row actions `view` (eye), `edit` (pencil), and `delete`. Delete uses the error color even if the host omits it from its catalog. `setBulkActions(actions)` supplies bulk actions, disabled until at least one row is selected. `getSelectedRecordIds()` returns the selected IDs.

Create emits `sf-view-table-create` with `{item: null}`. `setCreateItems([{id, name}])` adds a menu and a selection arrives as `{item: id}`. `setToolbarActions(items)` adds custom actions to the toolbar menu. Selecting one emits a cancelable `sf-view-table-toolbar-action` with `{action, href}`. Unless the page calls `preventDefault()`, the component follows the same-site `href`.

In `<sf-view>`, the adapter’s `create-record` capability enables Create. The port has no separate user permission for creation. The host declares `create-record` in the adapter built for that user and responds to unauthorized `view.create_record` with `refused`.

### Table or list

`layout` selects the record layout: `table` for a table (default), `list` for a compact list, or `auto` for a table that switches to a list when its container is narrower than `list-below`. Opening a side panel can narrow the container enough to trigger the list. `<sf-view>` with a toolbar sets `auto` on its table. An embedded list without a toolbar stays in table mode, and an explicit `layout` on `<sf-view-table>` is preserved.

Each compact list record is a block with an optional checkbox (`selectable`), a title, several labeled fields, and a row menu. The column with `role: 'title'` supplies the title, falling back to the first data column. Fields are ordered by `priority`, lower values first. Columns without `priority` follow in their original order. `list-fields` sets the number of fields (default three). Open the record for its remaining details as you would from a table row.

:::example {id="smart-components/table/list" label="Compact list with two fields chosen by priority"}
:::

The list toolbar fits on one line with search and icon buttons for filtering, sorting (when sortable columns exist), and creation. The filter button shows the active condition count. Each condition appears as a removable label in a horizontally scrollable row below. The filter opens in a full-screen sheet.

### Tree

An adapter declaring `tree` returns a tree, and `<sf-view>` displays records by level. The query response contains `tree: {mode: 'tree', parent: null}` and records for the root level. Each record includes `has_children`. Expanding a node raises `tree.expand` with its `id`. The adapter returns children with `tree.parent` equal to that `id`. Long levels are paginated: `tree.has_next` and `tree.cursor` append Show more at the end of a level to request its next page. Trees omit standard pagination. Mode `flat` displays a regular list. `flattened` displays tree search or filter results with a `path` path from the root below each compact list title.

The tree uses the title column (`role: 'title'`) or the first data column. Rows are indented by level and show an expand button if they have children. The icon uses the record’s `icon` and `icon_expanded`, falling back to a folder for branches and a document for leaves. Port 1.9.0 defines `icon` and `icon_expanded`.

The `tree-move` capability enables node moves. Selecting `move` from a record’s `actions` opens a destination picker. The view asks the adapter for permitted parents via `node.targets`, shows only those destinations (including the root when allowed), and sends `node.move` with the new `parent`, the `index` position if reordering is allowed, and the record revision. `create` creates a child record by sending `view.create_record` with `parent`. Each action appears only for records listing it in `actions`.

`<sf-view-table>` renders the tree while `<sf-view>` supplies rows with `__tree`. The node toggle emits `sf-view-table-expand` with `{id, expanded}`, and Show more emits `sf-view-table-load-more` with `{direction, parent, cursor}`. The view handles both. Its tree intents emit `sf-data-view-tree` with `{intent, payload}`. For programmatic access, use `expandNode(id)`, `collapseNode(id)`, `loadMoreNodes(parent, cursor)`, and `openMoveDialog(record)`.

### Column widths and order

**Width.** Drag the boundary between headers. An invisible handle surrounds the boundary, the pointer changes to `col-resize`, and a line extends through the rows on hover and while dragging. The handle is a button named “Resize column: …”. Use `Tab` to focus it and `ArrowLeft` and `ArrowRight` to resize. The column’s `minWidth` and `maxWidth` define the limits.

**Order.** Drag a column header to reorder it. The dragged column dims across all rows and a full-height dashed outline marks the destination. Pinned columns can move only within the pinned group, and other columns within the unpinned group. Dropping a column does not trigger header sorting. Keyboard users can reorder columns in the table settings list. The system actions column cannot be moved or resized.

Header dragging uses `SF.Sortable.attach` (see [Table columns](/en/smart/editor/sortable/#table-columns-with-sf-sortable-attach)). The table loads `sf-sortable` on the first drag. Each width or order change emits `sf-view-table-save` with `kind: 'columns'`, as described below.

### Drag rows and files

- `drag-rows` lets users drag a record out of the table, or all selected records if the dragged row is selected. Starting a drag emits `sf-view-table-rows-drag` with `{ids, source}`. A [tree](/en/smart/navigation/tree/) with `accept-records` can accept the records, for example to move them into folders.
- `row-reorder` enables drag reordering inside a list. A marker shows the drop position. Dropping emits `sf-view-table-move` with `{ids, before, order}`: the moved IDs, the row they now precede (`null` for the end), and the complete new order. An unchanged order emits no event. The application persists the order, using the host port in `<sf-view>` (see [Reorder rows and edit cells](#reorder-rows-and-edit-cells)).
- `accept-files` on `<sf-view>` enables dropping files from the user’s computer. A drop zone appears during drag, and dropping emits `sf-data-view-files-drop` with `{files}`. The application uploads the files.

### Checkbox cells

With `inline-edit`, a Boolean cell in a column with `type: 'boolean'` becomes a checkbox when its record lists that column’s field in `editable`. The application controls editability per record:

```js
table.setColumns([
  {key: 'title', label: 'Title'},
  {key: 'published', label: 'Published', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: 'Quarterly report', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: 'Draft', published: false, editable: []}
]);
```

Selecting a checkbox emits `sf-view-table-cell-set` with `{id, key, value, revision}` and disables it while awaiting a response. The table redraws the row with the application’s result. In `<sf-view>`, editing a cell uses the host port (see [Reorder rows and edit cells](#reorder-rows-and-edit-cells)).

Row action buttons appear on the hovered, focused, or current row (`row-actions-visible="hover"`). Set `always` to show them on every row.

### Empty states

When a response contains no rows, the table displays an [empty state](/en/smart/feedback/empty-state/) at its own size. It distinguishes access denied (`refused`), errors with Retry, no matches with a button to clear the active search, filters, or both, and no records with Create when permitted. It shows a skeleton while loading. `empty-text` and `error-text` override the no-records and error headings. The `empty` slot replaces the entire block for any reason, including errors, so built-in text and Retry are omitted.

On its first render, the table removes the slotted element from the document. A subsequent `id` lookup returns `null`, including after `customElements.whenDefined('sf-view')`. Capture the element reference at script top level at the end of `body`, before the package code loads. Update it on `sf-data-view-state`. The table writes the reason to `emptyContext` before the data view emits the event.

| `detail.state` | Contents of `table.emptyContext` |
|:---|:---|
| `empty` | `{kind, reset}`: `kind` is `no-access`, `nothing-found`, or `no-data`. For `nothing-found`, `reset` is `search`, `filters`, or `both`. |
| `error` | `{caused}`: `true` when the user’s search or filter caused the error |

The table handles `id` actions `retry`, `create`, and `reset-query` inside the slot. It retries the query, requests creation (checked against `create-record` just like Create in the toolbar), or clears the criteria specified by `reset`. Page code need not send a second request.

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="Solutions">
  <sf-view-table slot="content" aria-label="Solutions">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // immediately, before the script loads
  const words = {
    'no-data': ['No solutions yet', [{id: 'create', text: 'Create'}]],
    'nothing-found': ['No solutions found', [{id: 'reset-query', text: 'Clear search', appearance: 'outline'}]],
    'no-access': ['No access to solutions', []],
    error: ['Could not load solutions', [{id: 'retry', text: 'Retry', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

A standalone table without `<sf-view>` shows only the no-records and error states. See [Empty state](/en/guide/smart-components/data/#empty-state).

### Scrolling on a list page

On `<sf-view-table>`, `vertical-scroll` determines the vertical scrolling container: `self` for the table inside its frame, `page` for the page. A data view sets `page` on its table unless the application explicitly chooses otherwise. The table then grows to fit its rows and the page provides the only vertical scrollbar. Horizontal scrolling stays within the table, using a track fixed to the bottom of the viewport. The toolbar sticks to the top edge with the table header below it. Toggle Pin filter and header on the Appearance tab in table settings. Pinning is on by default.

### Personal view

Set `preferences-key` on `<sf-view>`, usually to the collection name, to store table layout, sorting, and page size as a [personal view](/en/guide/smart-components/view-preferences/) under `sf-table/<preferences-key>`. These preferences apply before the first query, so it sends the user’s sort and page size and the first paint containing data columns already uses their layout. The initial skeleton has no data columns. Without a key, preferences are not saved. The table declares five value fields, `columnSettings`, `widths`, `view`, `sort`, and `pageSize`, in its manifest (`persistence.view_preference`). The server can embed all five for the first paint. See the `<sf-view-table>` reference below and [Personal view → Value fields](/en/guide/smart-components/view-preferences/#value-fields).

### Presets and column settings

Column width, order, visibility, and pinning are view settings. Changes emit `sf-view-table-save` with `kind: 'columns'`, `reason`, `tableSettingsKey`, and the complete `columnSettings`. A standalone table sends these to the application, which restores them on the next load via `setTableSettings(settings)`. In `<sf-view>`, changes always write to the user’s personal layer through `settings.save_personal` with `base_revision` set to the `data.column_settings.layers.personal` layer revision. If the host has not supplied that layer, the view uses the revision from `data.column_settings.target`. Without either it responds `unavailable` locally. Include a personal layer with a revision or a versioned `target` in the query response.

A `conflict` response includes the current layer revision `current_revision` and resulting layer columns `columns` alongside `answer`. The view displays `message` as a notification and updates its write revision. It reads column settings from `data.column_settings` if supplied, otherwise from `current_revision` and `columns`. Without these it reloads the list to obtain the layer’s current revision. The next column write from this device uses the new revision.

Use `saveColumnSettings(columnSettings, {shared, base_revision})` to save the layout from code. `shared: true` writes to the shared layer via `settings.save_shared` (requires `shared-column-settings`). Otherwise it writes to the personal layer. Only page code can save the shared layer with this call because the table offers no layer selector. `base_revision` overrides the revision otherwise read from the layer. Like Reset in the table settings, `resetColumnSettings()` writes an empty `{}` layout against the personal layer’s revision. The host determines the defaults. See [Personal view → Table layout](/en/guide/smart-components/view-preferences/#table-layout-preferences-and-the-port-layer) for persistence. `setTemplates(templates)` supplies saved views. Changes on the Presets tab emit `sf-view-table-template-save`, `sf-view-table-template-select` (`{key}`), and `sf-view-table-template-delete` (`{key}`, once per preset). `sf-view-table-template-save` carries a single preset from the form or an array when Apply changes several presets’ order, pinned state, or default selection. `<sf-view>` saves each preset with `key` in a separate `view.save` intent.

To save a shared view, page code dispatches `sf-data-view-saved-view-intent` on `<sf-view>` with `{key, label, revision, roles}` (`revision` and `roles` are optional). The view sends `view.save_shared` to the host with the current query, columns, and settings. This requires `shared-saved-views` and port 1.1.0 or later. On port 1.0.0 the view returns `unavailable` locally. `saveView({key, label, level: 'shared'})` performs the same operation.

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: 'Overdue'},
}));
```

### Host port

`<sf-view-table>` receives data via methods and emits events for intents. Connect the application adapter to `<sf-view>`, which provides `setHostPort()`. Its `setHostPort(host)` method accepts an object with fields `version` and `capabilities` and a `raise(intent, payload, {signal})` method returning `{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}`. `<sf-view>` uses `simai.dataview-port` 1.16.0 and accepts adapters from 1.0.0 through 1.16.0. The `<sf-view-table>` manifest records port version 1.0.0. If no adapter is supplied, `<sf-view>` requests one once through `sf-host-port-request`.

The host declares capabilities in `capabilities`. The view offers only declared features. Record creation (`create-record`) and personal column settings (`personal-column-settings`) are capabilities. On port 1.10.0, omitting them hides Create and the column settings gear. Earlier hosts receive both automatically. Inline Boolean editing (`inline-edit`) and row reordering (`row-reorder`) require explicit declaration on port 1.11.0. Port 1.12.0 clarifies `sequence`, conflict payloads, and known reasons without adding intents or capabilities. Only hosts declaring `personal-column-settings` or `shared-column-settings` must supply `column_settings`. Others may omit `column_settings` and the view renders the columns as received. Port 1.16.0 adds saved view levels and per-user state. Saved views identify their level as `system` (product), `shared` (shared), or `personal` (personal). The menu groups them accordingly. System views are read-only through the port. User changes create a new personal view. Hosts declaring `personal-preferences` include `data.preferences` in the first `query.change` response (page size, view area expanded state, last open view, and revision). `preferences.save` sends only changes. For a guest without this capability, the view stores state in the browser. All additions are optional. The table controls the same features with `creatable`, `settings-menu`, and `filter-templates`.

The adapter returns an envelope with data in `data`. The port describes the envelope (`answer`) and each intent’s response data (`answer_data`). The adapter forwards the intent to the server and returns its envelope unchanged. The server chooses `applied`, `conflict`, or `refused`. The adapter converts HTTP errors to `unavailable`. For unsupported intents the server returns `unavailable` with reason `capability-not-provided`.

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

The application handles transport, sessions, and cross-site request forgery (CSRF) protection. The port defines the intent, its `payload`, and the response envelope.

- `answer` is `applied`, `conflict`, `refused`, or `unavailable`. `message` is user-facing text. When a list request is refused (`refused`) or unavailable (`unavailable`) and the `query.change` response includes nonempty `message`, the table uses that plain text as the heading for access denied or error and announces it through the status region. `unavailable` with `message` suppresses the error notification when the state already explains the reason, for example “Preparing the list…”. Without `message`, the view uses its own message (“Data temporarily unavailable”) and a notification.

  A refusal (`refused`) means access denied only when `reason` is absent or is `forbidden`, `access_denied`, `scope_denied`, or a host reason ending in `_access_denied` or `_scope_denied`. This removes rows, toolbar, selection, and Create. Other reasons indicate a query problem, for example `query_invalid` for an overly long search or invalid filter. The list displays the host’s `message` or “Request failed,” keeping the toolbar, search, and filters available for correction. There is no overlay notification.
- `reason` is a machine-readable refusal or unavailability reason. The host can add its own strings. Without a host `message`, the view uses localized messages for the port reasons below. The host’s `message` takes precedence.

  | `reason` | View message |
  |:---|:---|
  | `capability-not-provided` | The host does not support this action. |
  | `confirm_required` | Confirm this action first. |
  | `not-confirmed` | Action canceled. |
  | `port-not-connected` | No data source is connected. |
  | `no-base-revision` | The current settings revision is unavailable. Refresh the view before saving. |
  | `record_invalid` | Record not found. |
  | `forbidden` | You do not have permission to perform this action. |
  | `stale-revision` | The data has changed. Refresh the view and try again. |

  For other reasons, the view uses a generic message based on the response type, such as “Action refused” for `refused`.
- `sequence` in a `query.change` or `query.count` response echoes the request number. The view discards responses to outdated requests. Conformance case `query-answer-names-its-sequence` checks this.
- A conflict includes `current_revision`, the expected write revision, alongside `answer`, outside `data`. A column settings conflict also includes the updated layer columns in `columns`. A bulk action conflict includes `conflicts` with one `{id, current_revision}` entry for each stale record. Without `current_revision`, the view reloads the list.
- `data` contains port data: `columns`, `records`, `total`, `has_next`, `echo`, `column_settings` (required only for hosts with personal or shared column settings), and other fields from the declaration. The view treats a `query.change` response without `data` as an error. Every query response must include `records` and `echo`. The first response must include `columns`, which defines columns until another response replaces them. `total` is required unless the host declares `count-on-request`. With that capability the host may omit the count and return `has_next` in place of `total`. A mutation response may include only changed records in `data.records`, or omit `data` to trigger a new query.
- A refusal with reason `confirm_required` includes `data.confirm` with `digest` and `summary`. The view requests confirmation and repeats the intent with confirmation attached.

The first `query.change` query runs as soon as `setHostPort()` receives the adapter, with `reason: 'host-connected'`. Its `payload` is `{sequence, query, reason}`, and the view’s `query` always contains five fields. Conformance cases send only the fields they exercise (for example `page` and `per_page`), so the host supplies defaults for missing values.

| `query` field | Contents |
|:---|:---|
| `search` | Search string, empty by default |
| `filters` | Filter values object, default `{}` |
| `sort` | Array of `[{key, direction}]`, or an empty array when unsorted |
| `page` | Page number, starting at 1 |
| `per_page` | Page size, default 25 |

Pagination offers sizes from its own `page-sizes`, defaulting to 10, 20, 30, and 40. The view adds the active size, so 25 is also available. To provide other sizes, put custom pagination in the slot: `<sf-pagination slot="pagination" page-sizes="25,50,100">`. Setting `page-sizes` on `<sf-view-table>` inside the view has no effect.

Searching, filtering, and sorting reset `page` to 1. `reason` identifies the query trigger: `search`, `filter`, `sort`, `page-change`, `page-size-change`, `show-more`, `retry`, or `after-write` (reload after a mutation).

Row actions map to intents as follows.

| User selection | Intent |
|:---|:---|
| `view` for one record | `record.open` |
| Another action for one record | `record.mutate` with the record revision in `revisions`, keyed by the record ID as a string: `{"1": "r1"}` |
| Action from the selection toolbar or on several records together | `bulk.apply_selected` |
| Create button | `view.create_record` |
| Cell checkbox (capability `inline-edit`) | `record.set` |
| Dragging rows within a flat list (capability `row-reorder`) | `record.reorder` |

If a row’s `actions` list omits action `sf-view-table-apply`, the view refuses it locally with `action-not-allowed`. A bulk action (`sf-pagination-apply` in the selection toolbar) always uses `bulk.apply_selected`, even with one record selected. It may have its own ID such as `bulk_delete` absent from the records’ `actions` lists. The host authorizes it. The view checks that each selected record is present in the current response, attaches its revision, and rejects missing records locally. Only `view`, `edit`, and `delete` have built-in labels. For a custom action, the host supplies its label and icon in the `data.row_actions: [{id, label, icon}]` catalog in the query response. An unlisted action displays as “Action” and logs a console warning with its ID. The application handles navigation after `record.open` or `view.create_record`.

The port does not supply filter fields. The table shows Filter only when the page supplies fields, saved presets exist, or a filter is active. Insert a custom `<sf-view-table>` into the view’s `content` slot and call its `setFilterFields(fields)` (see [Search and filter](#search-and-filter)). The view sends the applied filter in `query.filters`.

Calling `setHostPort()` again replaces the adapter and reloads the list. If `raise` throws or `signal` aborts the request, the view shows an error. It discards stale responses. A `refused` response to `query.change` signals access denied: previous rows, pagination, the toolbar (search, filter, Create), and row selection disappear. The `message` text is delivered as a notification outside the Access denied block. The next `applied` restores the toolbar and selection as configured. With `unavailable`, the view displays its own error and ignores `message`. A query response identifies its `sequence` even for `refused` or `unavailable`. Without it the view treats it as a response to the current request.

The record card port (`<sf-view-properties>`) returns the record directly in the response without `data`.

The port defines the integration independently of the component.

| Port section | Contents |
|:---|:---|
| Data | Columns, records with revisions, permitted actions and inline-editable fields (`editable`), total count, query echo, and layered column settings |
| Query echo | What the user selected, what the application applied or rejected, search, sorting, window, and values lost when switching views |
| Intents | Query, record actions, inline edits, record reordering, bulk actions on selected or filtered records, personal and shared settings, presets, and creation |
| Capabilities | The application declares support for saved views, shared column settings, filtered bulk actions, record actions, creation, personal column settings, inline edits, and row reordering. |
| Settings | Layers `package`, `shared`, and `personal`. Writes use the layer revision. Reset writes an empty layout `{}` against that revision. |
| Column vocabulary | Visibility, order, width, minimum width, priority when space is limited, and pinning |

Permissions arrive with the data. Each record lists the actions the application allows for it, and the view offers only those actions. See [port 1.12.0](/ai/ports/simai.dataview-port/1.12.0/port.json) and its [conformance kit](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json). Earlier versions are published alongside it. An application claims support for a port version after passing every case in its kit. See the [host port standard](/en/guide/standards/map/#host-port-simai-composite-host-port).

### Queries and events for page code

`changeQuery(patch, reason)` merges `patch` into the current query and reloads the list. `patch` contains the `query` fields `search`, `filters`, `sort`, `page`, and `per_page`. `reason` is sent to the host in `payload.reason` and defaults to `query-change`. Only `page-change`, `page-size-change`, and `show-more` preserve `page`. Other reasons reset it to 1. `search` and `filter` mark user-initiated queries so errors are announced immediately. The toolbar search input reflects the query regardless of where it originated. For example, after `changeQuery({search: 'contract'})` it shows the specified search text. `refresh(reason)` repeats the current query.

| Event | `detail` |
|:---|:---|
| `sf-data-view-state` | `{state, message, instance_id}`: `state` is `loading`, `populated`, `empty`, or `error`. `message` contains the loading, error, or host notification text for screen readers. |
| `sf-data-view-answer` | Host response to any intent: `{intent, answer, reason, message, data, sequence, effects, instance_id}`. Fields omitted from the response are absent. |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`. The view responds with `resetColumnSettings()`. |

### Example: Connect an application

The example connects `<sf-view>` to an application through the host port. Here the application is a few lines of JavaScript with an array of records and a delayed response. In a project, `raise()` sends the same intents to the server and returns its response envelope. The switch above the table selects a successful response, access denied, or a server error. Access denied hides rows, pagination, and the toolbar, shows the Access denied block, and delivers `message` as a notification. A server error displays Retry.

:::example {id="smart-components/table/application" label="Data view connected to an application"}
:::

The example adapter works as follows:

- It declares port version `1.12.0` and capabilities `row-actions` and `personal-column-settings`. The view hides undeclared features and does not send their intents.
- For an unsupported intent it returns `unavailable` with reason `capability-not-provided`. Query responses, including refusals and errors, echo the request’s `sequence`.
- For `query.change` it returns `applied` with `data`: columns, page records, `total`, query echo, `row_actions` action catalog, and column settings with the personal layer.
- It places record values directly under column keys: `{id, revision, actions, name, owner, status, updated_at}`.
- For `record.mutate` it returns only changed records, so the view redraws just those rows.
- For `settings.save_personal` it checks `base_revision` against the personal layer revision and returns `conflict` on mismatch.
- It renders cell dates using `formatFieldValue(field, value)` on the same object (see [Fields by property type](/en/guide/smart-components/field-renderers/)). Without it the cell retains the raw `2026-10-01T09:00:00Z` value.

Record and query echo fields:

| Field | Contents |
|:---|:---|
| `id`, `revision` | Record ID and revision. The revision is included in `revisions` for `record.mutate`. |
| `actions` | Actions permitted on this particular record |
| `<column key>` | Cell value, with type specified by the column’s `property_type` |
| `echo.search`, `echo.sort`, `echo.page`, `echo.per_page` | Parts of the query the application applied |
| `echo.filters_chosen`, `echo.filters`, `echo.filters_rejected` | Selected filter, applied filter, and rejected fields |

### Reorder rows and edit cells

Port 1.11.0 adds both capabilities as optional features. Hosts declaring 1.10.0 continue to work and are offered neither. On 1.11.0, enable them in `capabilities`.

**Inline editing (`inline-edit`).** A record can list the field keys the user may edit inline in `editable`. Without a list, no fields are editable. The view sets `inline-edit` on the table and turns each Boolean field in `editable` into a checkbox. Selecting one raises `record.set`:

| Field | Contents |
|:---|:---|
| `record_id` | Record ID, a string or integer |
| `key` | Field key |
| `value` | New value, either `true` or `false` |
| `revision` | Last observed record revision |
| `confirm` | Confirmation digest if requested by the host |

The host rereads the stored value and compares revisions. An `applied` response can include the current record in `data.records`, and the view redraws only that row. Otherwise it reloads the list. If a write affects other records, for example making a field required, the host can initially refuse it with reason `confirm_required` and `data.confirm`. The view asks for confirmation and repeats the intent with `confirm`. Any response other than `applied` (`conflict`, `refused`, `unavailable`) leaves the stored value in the cell.

**Row reordering (`row-reorder`).** This applies only to flat lists. Tree moves use `node.move`. The view sets `row-reorder` on the table, shows the new order immediately, and raises `record.reorder`:

| Field | Contents |
|:---|:---|
| `record_ids` | Moved record IDs in drag order, at least one, with no duplicates |
| `before` | Record to insert before, or `null` for the end |
| `revision` | Revision of the first moved record |
| `confirm` | Confirmation digest if requested by the host |

An `applied` response can include moved records in `data.records`. Otherwise the view reloads the list. Any other response, such as `conflict` with the current revision, restores the previous order.

The port 1.12.0 conformance kit has 44 cases. Three cover inline edits returning a record, confirmed edits, and reordering against a stale revision. `query-answer-names-its-sequence` checks that a query response identifies its `sequence`.

### Server validation

Revalidate record IDs, actions, sorting, filters, and limits on the server even when the component supplied them.

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## Accessibility

- The table is a named region (`role="region"`). Set `aria-label` to identify the collection. `<sf-view>` requires its own name.
- Every icon-only action and menu has an accessible name. `Escape` closes menus, filters, and settings dialogs and restores focus to the trigger.
- Use `ArrowLeft` and `ArrowRight` on the column resize button to change its width. Focus stays on the button.
- The tree is a table with role `treegrid`. Rows expose their level, position among siblings, and expanded state. On a row, `ArrowRight` expands a collapsed node and `ArrowLeft` collapses an expanded node. The toggle is named Expand or Collapse.
- The compact list uses the table name. Toolbar icon buttons have accessible names, and Filter also announces the number of active conditions.
- Updating data preserves focus. Loading is announced as a status and an error as an urgent message.
- For narrow screens, adjust column visibility and priority while preserving legible text and usable target sizes.

## API reference

This reference comes from the component manifests in package `view`, release `view-576ff3348e33`, built on Framework release `ui-da57c86bfa12`. It updates with the release. To correct a description, update the manifest.

Each attribute has a corresponding camelCase element property, for example `search-placeholder` maps to `searchPlaceholder`. The property for `template` is `templateName`.

### `<sf-view>`

| | |
|:---|:---|
| Tag | `<sf-view>` |
| Purpose | Element-managed data view with a toolbar, content area, and pagination around a dedicated data port. |
| Contract | `smart.view`, version `1.41.1` |
| Distribution | `view` package (`SF_BOOT_CONFIG.packages.view`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |
| Placeholder before the script loads | The server writes `data-sf-skeleton="rows"` and renders its own skeleton while data loads (see [Reserve space before the script loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads)). |

#### Attributes

- `template` — `string`. Default: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `chrome` — `string`. Default: `toolbar pagination select settings`. Space-separated list of display parts. `toolbar` and `pagination` belong to the element. `select` and `settings` refer to the table’s checkbox and settings columns: one powers the bulk action bar and the other opens column settings. An embedded list has neither by default. Empty hides these parts, useful inside a host with a header. Naming parts explicitly lets an embedded list request selection alone. `status` is always available so load failures cannot be mistaken for an empty list. Since `sf-view` 1.32.0, individual row parts include `search`, `filter` (bookmark and fields), and `look` (Appearance and, for tables, Columns) within `toolbar`, and `page-size` (“10 per page ▾”) within `pagination`. Omitting all of these keeps the original layout. Once any are named, only those named appear: `chrome="toolbar search pagination"` shows search alone and omits the footer’s size selector. Use the same list in the view document as `head.chrome` (parts only), or via `view.chrome = [...]` or `view.setChrome([...])`. Filter also hides when the host defines no filter fields.
- `head` — `string`. Empty by default. Values: empty, `list`. List header type. Empty keeps the table’s original toolbar. `list` provides a list header: a title row with list name, views menu, display mode via `sf-segmented`, Columns for tables, Appearance, and a “⋯” list menu when allowed by `describe().permissions`. The next row contains a filter bookmark, filter fields, Clear, a search field up to 20rem, and Create with a menu. On phones display modes use an icon menu. The second row shows Filter, search, and “+.” Filter fields scroll horizontally and dialogs open as bottom sheets. Available when `chrome` includes `toolbar`. The table then omits its toolbar and header gear while keeping the row menu.
- `heading` — `string`. Empty by default. List name in the list header title row (`head="list"`). Defaults to the view’s `aria-label`.
- `row-cap` — `integer`. Default: `0`. Values: 0 or higher. Maximum rows displayed in an embedded list. If rows are hidden, Show all appears below. Zero is unlimited, as on a list page. This caps rows from an already loaded page independently of application pagination via `page-size`.
- `expected-columns` — `integer`. Default: `4`. Values: 1 or higher. Number of skeleton columns before the first application response. This describes the loading shape only. Actual columns come in the response. The page or server can supply the expected count to avoid a layout shift.
- `list-shape` — `string`. Empty by default. Host hint for compact list record shape on phones. Give line counts per part, starting with the title, separated by spaces or commas. For example, “1 1 2 1” reserves one title line and three field areas, one spanning two lines. Without a hint, the skeleton uses one line each for title and `list-fields` fields. Short values share rows in groups of two or three. For a title and three short fields on two lines, “1 1 1” yields 85 px at 390 px width instead of 109 px without the hint. Supports up to 12 parts with 1–8 lines each. `resource` means a resource list row with a title and subtitle. Other values use the default. Read from the view or its `sf-view-table`.
- `port-owner` — `string`. Empty by default. Composite component containing the list. Included in the port query so the application knows the context. Identifies the composite, allowing the same list value in other placements.
- `port-record` — `string`. Empty by default. Record shown by the containing composite, included in the application port query.
- `port-group` — `string`. Empty by default. Group inside the composite represented by this list, included in the application port query.
- `size` — `string`. Default: `1`. Values: `1/2`, `1`. Button and field size, also used by the table, pagination, and selection bar: `1` or the compact `1/2` used in admin interfaces.
- `layout` — `string`. Default: `auto`. Values: `auto`, `table`, `list`, `board`, `cards`, `calendar`. Record display mode: `auto` uses a table where space permits and a list below `list-below`. `table` and `list` also go directly to the table. `board` displays `sf-view-board` columns (`kanban` is read as `board`), `cards` displays an `sf-view-cards` grid, and `calendar` displays a `sf-view-calendar` month, week, day, or list. An explicit `layout` on the table is preserved. An embedded view without a toolbar or this attribute stays in table mode.
- `layout-switch` — `boolean`. Default: `false`. List/table switch in the table toolbar (`layout-switch` on `sf-view-table`). The choice is saved under `preferences-key` and in saved view settings (`settings.layout`) and restored when the view opens. Below `list-below`, only the list appears. A view without a toolbar has no switch.
- `list-below` — `number`. Default: `600`. Table container width in pixels below which `auto` displays a list (`list-below` on `sf-view-table`). Forwarded when set.
- `quick-actions` — `string`. Empty by default. Up to three row action IDs to show as icon buttons (`quick-actions` on `sf-view-table`). Remaining actions go into More. The IDs come from the application’s row actions and icons from `row_actions`.
- `row-open` — `string`. Default: `title`. Values: `title`, `row`. `row`: clicking a row outside its controls opens the record via `record.open`, like its title link (`row-open` on `sf-view-table`).
- `column-search-placeholder` — `string`. Empty by default. Forwarded as column-search-placeholder to the table. Defaults to its label in the page language.
- `column-search-empty-text` — `string`. Empty by default. Forwarded as column-search-empty-text to the table. Defaults to its label in the page language.
- `column-move-label` — `string`. Empty by default. Forwarded as column-move-label to the table. Defaults to its label in the page language.
- `filter-apply-text` — `string`. Empty by default. Forwarded as filter-apply-text to the table. Defaults to its label in the page language.
- `show-more-text` — `string`. Empty by default. Forwarded as show-more-text to the pagination component. Defaults to its label in the page language.
- `selected-label` — `string`. Empty by default. Forwarded as selected-label to the pagination component. Defaults to its label in the page language.
- `total-label` — `string`. Empty by default. Forwarded as total-label to the pagination component. Defaults to its label in the page language.
- `pages-label` — `string`. Empty by default. Forwarded as pages-label to the pagination component. Defaults to its label in the page language.
- `first-label` — `string`. Empty by default. Forwarded as first-label to the pagination component. Defaults to its label in the page language.
- `previous-label` — `string`. Empty by default. Forwarded as previous-label to the pagination component. Defaults to its label in the page language.
- `page-label` — `string`. Empty by default. Forwarded as page-label to the pagination component. Defaults to its label in the page language.
- `next-label` — `string`. Empty by default. Forwarded as next-label to the pagination component. Defaults to its label in the page language.
- `last-label` — `string`. Empty by default. Forwarded as last-label to the pagination component. Defaults to its label in the page language.
- `page-field-label` — `string`. Empty by default. Forwarded as page-field-label to the pagination component. Defaults to its label in the page language.
- `action-choose-label` — `string`. Empty by default. Forwarded as action-choose-label to the pagination component. Defaults to its label in the page language.
- `actions-label` — `string`. Empty by default. Forwarded as actions-label to the pagination component. Defaults to its label in the page language.
- `actions-region-label` — `string`. Empty by default. Forwarded as actions-region-label to the pagination component. Defaults to its label in the page language.
- `clear-selection-label` — `string`. Empty by default. Forwarded as clear-selection-label to the pagination component. Defaults to its label in the page language.
- `page-size-label` — `string`. Empty by default. Forwarded as page-size-label to the pagination component. Defaults to its label in the page language.
- `pagination-aria-label` — `string`. Empty by default. Forwarded as aria-label to the pagination component. The view’s own aria-label names the view.
- `paging` — `string`. Default: `both`. Values: `pages`, `more`, `both`, `endless`. Page loading mode: `pages` for page numbers only, `more` for a full-width Show more button below the last row, `both` (default) for the button followed by page numbers and a range such as “1–20 of 48,” or `endless` for automatic loading at the end of the list (available but discouraged for tables). The user’s choice under Appearance is stored per view. The view’s `layouts.table.paging` overrides this attribute.
- `preferences-key` — `string`. Empty by default. Key for this list’s personal view (SF.Preferences, `sf-table/<key>`): table layout, sort order, and page size. Applied before the first paint and query. Usually the collection name.
- `accept-files` — `boolean`. Default: `false`. Allows desktop file drops. The view shows a drop zone during drag and emits sf-data-view-files-drop {files} on drop. The application uploads the files.
- `collection` — `string`. Empty by default. Application collection ID. Supplies the default view preference key (component.json settings.collection).
- `current` — `string`. Empty by default. ID of the record open on the page. Its row has `aria-current`. Setting this value emits no event (component.json settings.current).
- `record-card` — `string`. Empty by default. `id` of the page’s `sf-view-properties` panel. Records opened from the list or board appear there beside the list. Navigation follows view order (`recordBeside`) and closing restores focus. When empty, uses the host’s `record.open`.
- `aria-label` — `string`. Default: `Data view`.
- `bulk-actions` — `array`.
- `first-answer` — `object`.

#### Properties in a layout document

A `smart.view` node in a [layout document](/en/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepts the following:

- Properties: `template`, `chrome`, `head`, `heading`, `row-cap`, `expected-columns`, `list-shape`, `port-owner`, `port-record`, `port-group`, `size`, `layout`, `layout-switch`, `list-below`, `quick-actions`, `row-open`, `list-roles`, `column-search-placeholder`, `column-search-empty-text`, `column-move-label`, `filter-apply-text`, `show-more-text`, `selected-label`, `total-label`, `pages-label`, `first-label`, `previous-label`, `page-label`, `next-label`, `last-label`, `page-field-label`, `action-choose-label`, `actions-label`, `actions-region-label`, `clear-selection-label`, `page-size-label`, `pagination-aria-label`, `paging`, `preferences-key`, `accept-files`, `collection`, `current`, `record-card`, `aria-label`.

Use the same values and types as the corresponding attributes. Supply strings as strings, for example `"size": "1"`. A number such as `1` is rejected with `schema_enum` or `schema_type`. Use `true` or `false` for Booleans.

#### Methods

- `refresh(args?: object|string)` — Returns `object`. Requests the current result set with a new sequence number.
- `changeQuery(args: object)` — Returns `object`. Changes search, filters, sorting, or the requested window.
- `openView(args: object|string)` — Returns `object`. Opens a saved view.
- `saveView(args: object)` — Returns `object`. Saves a personal or shared view using view.save or view.save_shared on port 1.1.0 or later. Throws TypeError without key and label or for an unsupported level.
- `deleteView(args: object|string)` — Returns `object`. Deletes a saved view.
- `applyUnderFilter(args: object)` — Returns `object`. Applies a confirmed bulk.apply_under_filter action to all records matching the current filters. Throws TypeError if confirmedTotal differs from the current total.
- `resetColumnSettings()` — Returns `object`. Resets the user’s column layout by writing an empty personal layer against its revision. The application supplies the defaults.
- `clearSelection()` — Returns `object`. The `clear-selection` action.
- `notify(args: object)` — Returns `object`. Shows one notification over the card or clears it with empty text. Refusals, conflicts, and application unavailability show it automatically.
- `applyProjection(data: object)` — Returns `null`. Displays the application response in all three slots.
- `saveColumnSettings(columnSettings: object, options?: object)` — Returns `object`. Writes personal or shared column settings against their revision via `settings.save_personal` or `settings.save_shared`. Uses the supplied base revision, then the layer revision, then the port target revision. On conflict, reads `current_revision` and the layer columns alongside `answer`, as required by `simai.dataview-port` 1.12.0. Also reads `data.current_revision` and `data.column_settings`. Without a revision in the conflict response, reloads the list.
- `setHostPort(host: object)` — Returns `object`. Connects a specific application adapter.
- `updateRecord(id: string|integer, patch?: object)` — Returns `boolean`. Replaces one row locally without a request. Responses containing only records use this path automatically.
- `expandNode(id: string|integer)` — Returns `object`. Expands a node reported to have children, using cached data or requesting them via tree.expand.
- `collapseNode(id: string|integer)` — Returns `null`. Collapses an open node locally.
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` — Returns `object`. Loads the next page at one level: root nodes use a query, children use tree.expand with the parent cursor.
- `openMoveDialog(record: object)` — Returns `object`. Requests permitted destinations via node.targets, lets the user choose one, and moves the record via node.move.

#### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-view-open` — `detail`: `{ id: any }`. The View row action requests opening `{id}`. This request is cancelable. If accepted, it is followed by the application’s `record.open`.
- `sf-view-deleted` — `detail`: `{ ids: array }`. Notification after a successful deletion: `{ids}`.
- `sf-view-answer` — `detail`: `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`. Fires after every port response the view acts on, including local responses for missing ports, undeclared capabilities, and unauthorized actions. Page code can observe outcomes without wrapping the port. All fields of the original application response pass through unchanged.
- `sf-view-state` — `detail`: `{ state: string, message: string, instance_id: string }`. Fires on every data state change (loading, populated, empty, error), with the text announced by the live region for pages displaying the state elsewhere.
- `sf-view-tree` — `detail`: `{ intent: string, payload?: object }`. Declared tree port intents, `{intent, payload}`. The legacy `sf-table-tree-intent` fires once until 2027-01-01 (aliases.json).
- `sf-view-files-drop` — `detail`: `{ files: array }`. Desktop files dropped on a view with accept-files. The application uploads them independently of the port.
- `sf-pagination-count` — `detail`: `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`. Pagination requests a total count, the last page, or a filtered action while the count is unknown. The view issues query.count. The application need not handle this event.
- `sf-view-save` — `detail`: `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`. Page code dispatches this on the view to save a shared view (vocabulary 1.1.5, §9 `save`, `kind: view`, port 1.1.0 or later). The view sends `view.save_shared` with the key and title from the event data and leaves other views untouched. The legacy `sf-view-saved-view-intent` (and `sf-data-view-saved-view-intent`) remains observable until 2027-01-01 and is recorded in `SF.deprecations`.
- `sf-table-action-intent` — `detail`: `{ action_id: string, record_ids: array }`. Table event handled by the view: a row or bulk action was selected. The view checks the row’s permitted actions and sends record.open (view), record.mutate (single row), or bulk.apply_selected with revisions. Tree moves open the destination picker and tree creation sends view.create_record.
- `sf-table-column-settings-change` — `detail`: `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`. Table event handled by the view: a column was resized, reordered, pinned, or hidden. The view writes settings.save_personal. Its table sends no target and offers no layer selector. Page code saves the shared layer via saveColumnSettings(settings, {shared: true}).
- `sf-table-column-settings-reset` — `detail`: `{ target: string, tableSettingsKey: string|null }`. Table event handled by the view: the user requested default columns. The view calls resetColumnSettings to write an empty personal layer against its revision. The application provides defaults.
- `sf-table-create-intent` — `detail`: `{ item: string|null }`. Table event handled by the view: Create or an item in its menu was selected. Sends view.create_record with detail unchanged.
- `sf-table-query-intent` — `detail`: `{ reason: any, context: object, sequence: integer }`. Table event handled by the view: the table’s context input port changed. The view reloads using its own query.change and sequence number.
- `sf-table-template-delete` — `detail`: `{ key: string }`. Table event handled by the view: a saved preset was deleted on the Presets tab. Sends view.delete with its key, once per preset.
- `sf-table-template-save` — `detail`: `{ templates: array }`. Table event handled by the view: filter presets were saved (detail {templates}). Each preset with a key becomes a separate saveView (view.save) using key, label, revision, level, roles, layout, and settings. Entries without a key are skipped.
- `sf-table-template-select` — `detail`: `{ key: string }`. Table event handled by the view: a different preset was applied on the Presets tab. Sends view.open with its key and restores its saved filter fields.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Requests an application port from the page once per connection while none is attached. Components accepting `setHostPort` follow this convention so an embedding component need not locate the element and call a method. Respond by calling `setHostPort` on the event target immediately or later.
- `sf-view-list-open` — `detail`: `{ reason: "row-cap", query: object }`. Requests the complete list when a row limit hides some records. Includes the query so the application can open the full view with the same records. The component does not construct a URL.
- `sf-table-cell-set` — `detail`: `{ id: string|integer, key: string, value: any, revision: string|integer|null }`. Table event handled by the view: a cell checkbox was toggled. Sends record.set via simai.dataview-port 1.11.0 (inline-edit) with record_id, key, value, and revision. Restores the checkbox if the response is not applied.
- `sf-table-rows-reorder` — `detail`: `{ ids: array, before: string|null, order: array }`. Table event handled by the view: rows were reordered by drag. The view shows the new order immediately and sends record.reorder via simai.dataview-port 1.11.0 (row-reorder). Refusal or conflict restores the previous order.
- `sf-view-display-change` — `detail`: `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`. Cancelable selection of a new display mode in the list header (`head="list"`). Unless canceled, the view writes `data-display`, switches layout (`switchLayout`: table ↔ board, preserving selection and the record card), and requests the new layout from the host once with `query.view {id, type}`. Unsupported modes are disabled.
- `sf-view-settings-open` — `detail`: `{ id: "rights" | "export" | "record-field-add" }`. The list header requested a host-managed setting: access permissions or export in “⋯,” or Add field in record field settings. The host opens the requested page.

#### Accessibility

- Role: region (`region`).
- Accessible name: required.
- Keys: standard form controls and nested components.
- Focus: Updating data preserves focus.

#### Minimal markup

```html
<sf-view aria-label="Records"><sf-view-table slot="content" aria-label="Records"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### Source

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

| | |
|:---|:---|
| Tag | `<sf-view-table>` |
| Purpose | Complete server-backed collection view with search, filters, table settings, row and bulk actions, and pagination. |
| Contract | `smart.view-table`, version `1.40.1` |
| Distribution | `view` package (`SF_BOOT_CONFIG.packages.view`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |
| Placeholder before the script loads | The server writes `data-sf-skeleton="rows"` and renders its own skeleton while data loads (see [Reserve space before the script loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads)). |

#### Attributes

- `template` — `string`. Default: `default`. Values: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `selectable` — `boolean`. Default: `true`.
- `settings` — `boolean`. Default: `true`.
- `actions` — `boolean`. Default: `true`.
- `row-actions` — `boolean`. Default: `true`.
- `creatable` — `boolean`. Default: `true`. Create and its menu of types inside `actions`. The data view disables it for port 1.10.0 hosts without `create-record`. This legacy table setting now belongs to the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). It remains available until 2027-01-01. A standalone table reports its use once in `SF.deprecations`.
- `filter-templates` — `boolean`. Default: `true`. Save filter as preset button. The data view disables it when the host does not store saved views. This legacy table setting now belongs to the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). It remains available until 2027-01-01. A standalone table reports its use once in `SF.deprecations`.
- `settings-menu` — `boolean`. Default: `true`. Gear in the settings column header that opens column settings. Without it the column still contains each row’s menu. The data view disables it for port 1.10.0 hosts without `personal-column-settings`.
- `pagin` — `boolean`. Default: `false`. Legacy table setting now managed by the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `filter-text` — `string`. Legacy table setting now managed by the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `clear-text` — `string`. Legacy table setting now managed by the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `search-placeholder` — `string`. Legacy table setting now managed by the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `create-text` — `string`. Legacy table setting now managed by the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `pagination-total` — `integer`. Default: `10`. Values: 0 or higher. Legacy table setting now managed by the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `pagination-page-size` — `integer`. Default: `10`. Values: 1–100. Legacy table setting now managed by the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `page-sizes` — `string`. Default: `10,20,30,40`. Legacy table setting now managed by the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `context-menu-columns` — `integer`. Default: `1`. Values: 1–4. Number of columns in the settings menu. Defaults to one unless the application requests more. Older versions read this input directly, preventing the declared default and application value from reaching the menu.
- `remember-widths` — `boolean`. Default: `false`. Remember column widths as a personal view (SF.Preferences under preferences-key or table-settings-key) when the application does not store them. Double-click a column edge to clear its width.
- `table-settings-key` — `string`. Empty by default. Minimum length: 1. Key identifying the table’s saved settings. Empty falls back to the element ID, then the instance ID, keeping each table’s settings separate. A shared default key would overwrite other tables’ settings.
- `data-state` — `string`. Default: `auto`. Values: `auto`, `loading`, `ready`, `populated`, `empty`, `error`.
- `loading-text` — `string`.
- `empty-text` — `string`.
- `empty-description` — `string`. Empty by default.
- `error-text` — `string`.
- `retry-text` — `string`.
- `toolbar` — `boolean`. Default: `true`. Shows the built-in toolbar. A composite can provide its own toolbar slot. This legacy table setting now belongs to the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). It remains available until 2027-01-01. A standalone table reports its use once in `SF.deprecations`.
- `stripes` — `boolean`. Default: `false`. Alternating row stripes for a wide read-only report, chosen by its author. Personal appearance settings no longer offer this option. The table supplies its own row dividers, hover fill, and selection fill.
- `pin-column-label` — `string`. Label and tooltip for Pin column.
- `unpin-column-label` — `string`. Label and tooltip for Unpin column.
- `column-move-label` — `string`. Accessible name for the column reorder handle in settings. The column label is appended.
- `column-search-placeholder` — `string`. Placeholder and accessible name of the search field above the column settings list.
- `column-search-empty-text` — `string`. Message shown in place of the column settings list when no fields match.
- `vertical-scroll` — `string`. Default: `self`. Values: `self`, `page`. Choose whether the table or the page scrolls vertically. Accepts one of two strings.
- `filter-apply-text` — `string`. Filter dialog Apply label. With a draft, the label includes the number of conditions that would change. This legacy table setting belongs to the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `layout` — `string`. Default: `auto`. Values: `auto`, `table`, `list`. Display a table, a compact list, or `auto` (default since 1.19.0), which switches from table to list below `list-below` px of container width. `table` always uses a table with horizontal scrolling and a fixed first column in narrow containers. With `layout-switch`, the user’s choice takes precedence.
- `layout-switch` — `boolean`. Default: `false`. List/table switch (`sf-segmented` with two icons) in the toolbar before Create. The user’s choice persists in table settings (`preferences-key`, `table-settings-key`, or `remember-widths`, otherwise per page) and saved view settings. With the switch, `layout="table"` is interpreted as `auto`. Below `list-below`, the list is the only option and the switch disappears. This legacy setting belongs to the container (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Supported until 2027-01-01. Standalone tables report its use once in `SF.deprecations`.
- `list-below` — `number`. Default: `600`. Container width in pixels below which auto mode uses a compact list.
- `list-fields` — `number`. Default: `3`. Number of fields below the title in a compact list record, selected by column priority.
- `quick-actions` — `string`. Empty by default. Up to three comma-separated row action IDs to show as always-visible icon buttons. Remaining actions appear under More (`more_horiz`) in place of the menu icon. Below 37.5rem, quick actions also move into the menu. An action without an icon renders as a text button.
- `row-open` — `string`. Default: `title`. Values: `title`, `row`. Row activation. `title` opens the record from the title link, a double-click, or Enter. With `row`, clicking anywhere except a row control opens the record via the same view intent (`sf-view-table-apply view`) in table and list modes.
- `size` — `string`. Default: `1`. Values: `1/2`, `1`. Button and row size: `1` or compact `1/2` (32 px buttons, 14/20 text). `size="1"` on an element inside the table takes the table size.
- `preferences-key` — `string`. Empty by default. Key for the personal table layout (SF.Preferences, `sf-table/<key>`): order, visibility, pinning, and widths. The data view forwards its own key. Falls back to table-settings-key. Without either key the table does not persist the layout.
- `row-actions-visible` — `string`. Default: `hover`. Values: `hover`, `always`. Where row action buttons appear: on hovered, focused, or current rows (hover, default), or on every row (always).
- `drag-rows` — `boolean`. Default: `false`. Enables dragging rows out as records (application/x-sf-records+json). Dragging a selected row carries the whole selection. Otherwise it carries only that row.
- `row-reorder` — `boolean`. Default: `false`. Enables row reordering by drag. Dropping emits sf-table-rows-reorder {ids, before, order}. The data view sets this when the application offers row-reorder.
- `inline-edit` — `boolean`. Default: `false`. Enables inline editing. A Boolean field listed in the record’s `editable` becomes a checkbox. Double-click or F2 on a short field (choice, person with options, date, number, or money) opens an options menu or a small editor with Save and Cancel. Both emit `sf-view-table-cell-set {id, key, value, revision}` and await the host. Use the record card for long fields. The data view sets the attribute when the host offers `inline-edit`.
- `total` — `number`. Default: `0`. Total matching records known to the host. The grid’s `aria-rowcount` reports `total + 1` including the header, and the action bar offers “all N.” With zero or no value, the displayed rows are the entire list.
- `row-offset` — `number`. Default: `0`. Number of filtered records before the first rendered row on later pages. Combined with `total`, each row’s `aria-rowindex` identifies its position in the whole list. Zero means the visible rows start the list. `sf-view` sets it together with `total`.
- `current` — `string`. Empty by default. ID of the record open on the page. Its row receives `aria-current` and `data-current`. Setting it marks the row without moving focus or emitting an event (component.json settings.current).
- `aria-label` — `string`. Default: `Data table`. Minimum length: 1. Accessible table name. Read it from props. The platform reflects `aria-label`, so element.ariaLabel returns null without the attribute and masks the component’s computed value.
- `active-filter-fields` — `array` of `object`.
- `bulk-actions` — `array`. Bulk actions for a standalone table (`{id, name}`). If the page’s release pair includes `sf-bulk-actions`, the selection bar follows the rows with a count, clear selection, and “all N.” Otherwise outlined action buttons remain above the rows. Inside `sf-view`, the view renders the bar. The legacy `setBulkActions` action name works until 2027-01-01.
- `columns` — `array`.
- `create-items` — `array`.
- `filter-fields` — `array`.
- `rows` — `array` of `object`.
- `table-data` — `object`.
- `table-settings` — `object`.
- `templates` — `array`.
- `toolbar-actions` — `array`.
- `sort` — `array`.
- `totals` — `object`. Footer totals row supplied by the host.
- `selection` — `array`. Default: `[]`. Selected row IDs in row order.

#### Properties in a layout document

A `smart.view-table` node in a [layout document](/en/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepts the following:

- Properties: `template`, `selectable`, `settings`, `actions`, `row-actions`, `creatable`, `filter-templates`, `settings-menu`, `pagin`, `filter-text`, `clear-text`, `search-placeholder`, `create-text`, `pagination-total`, `pagination-page-size`, `page-sizes`, `context-menu-columns`, `remember-widths`, `table-settings-key`, `data-state`, `loading-text`, `empty-text`, `empty-description`, `error-text`, `retry-text`, `toolbar`, `stripes`, `pin-column-label`, `unpin-column-label`, `column-move-label`, `column-search-placeholder`, `column-search-empty-text`, `vertical-scroll`, `filter-apply-text`, `layout`, `layout-switch`, `list-below`, `list-fields`, `quick-actions`, `row-open`, `size`, `preferences-key`, `row-actions-visible`, `drag-rows`, `row-reorder`, `inline-edit`, `total`, `row-offset`, `current`, `aria-label`;
- Data: `columns`, `rows`.

Use the same values and types as the corresponding attributes. Supply strings as strings, for example `"size": "1"`. A number such as `1` is rejected with `schema_enum` or `schema_type`. Use `true` or `false` for Booleans.

#### Methods

- `addRows(args: object|list)` — Returns `object`. Appends a backend page in Show more mode.
- `applyQueryResult(args: object)` — Returns `boolean`. Applies rows for the latest pending context request. Returns `false` and makes no changes for a stale, duplicate, or unknown sequence.
- `clearSelection()` — Returns `object`. Clears this instance’s explicit selection. Emits the selection port once if it changed.
- `requestActionIntent(args: object)` — Returns `object`. Emits a typed row or bulk action request. The application handles authorization and execution. Invalid arguments throw `TypeError` before dispatch.
- `requestCreateIntent(args?: object|string)` — Returns `object`. Emits `sf-table-create-intent` for the primary button (`null`) or a declared creation menu item ID.
- `requestRetry()` — Returns `object`. Requests a retry after a failed data query.
- `setSort(args: object)` — Returns `object`. Displays the application’s current sort in the headers without emitting an event. Use (null, null) to clear it.
- `toggleTreeRow(args: object)` — Returns `object`. Reports an expanded or collapsed tree row (sf-table-tree-toggle).
- `requestTreeMore(args: object)` — Returns `object`. Requests the next page of a tree level (sf-table-tree-more).
- `focusRow(args: object|string)` — Returns `object`. Displays and focuses a row, the grid’s only Tab stop.
- `setLayout(args: object|string)` — Returns `object`. Sets the user’s list or table choice like the switch. Saves and displays it immediately. Rejects other values and does nothing if already selected.
- `scrollToRow(args: object)` — Returns `object`. Scrolls a row into view inside the table, first rendering it if outside the current window. Preserves focus. Returns `applied` or `rejected` for an unknown `id`.
- `getActiveFilterFieldKeys()` — Returns `array`. Returns visible filter fields in application field order.
- `getColumnSettings()` — Returns `object`. Reads the current column settings changes.
- `getFilterPayload()` — Returns `object`. Reads the current filter draft for application-side query validation.
- `getInstanceId()` — Returns `string`. Returns the instance ID: the author’s `id` if set, otherwise an internal counter. Used to derive IDs, fallback settings key, and portal.
- `getQueryContext()` — Returns `object` | `null`. Returns the last immutable context from the context input port, or `null`.
- `getSelectedRecordIds()` — Returns `array` of `string` | `integer`. Reads typed selected record IDs from the current result without inspecting the DOM.
- `getSort()` — Returns `object`. Reads the sort order shown in the headers.
- `getToolbarActions()` — Returns `array`. Returns a copy of the declared toolbar actions.
- `requestContextQuery(sequence: integer)` — Returns `object`. Internal context port method. Emits `sf-table-query-intent` for the current context with a new pending sequence number.
- `setActiveFilterFields(keys: array)` — Returns `object`. Shows exactly these filter fields in the selected preset. Opening a saved view restores the fields listed in settings.filter_fields.
- `setBulkActions(actions: array)` — Returns `object`. Sets actions for selected rows with a label and code for each. Their buttons are disabled until rows are selected.
- `setColumns(columns: array)` — Returns `object`. Replaces canonical columns supplied by the backend.
- `setCreateItems(items: array)` — Returns `object`. Sets split Create button menu items ({id, name} only). Without items the button has no dropdown arrow.
- `setDataState(state: string)` — Returns `object`. Switches the display state between auto, loading, populated, empty, and error.
- `setFilterFields(fields: array)` — Returns `object`. Sets filter fields and buttons from the server’s allowlist.
- `setRows(rows: array)` — Returns `object`. Replaces the current backend result rows.
- `setTableData(patch: object)` — Returns `object`. Updates the supplied columns, rows, or associated table state.
- `setTableSettings(settings: object)` — Returns `object`. Applies column settings changes without requesting a save.
- `setTemplates(templates: array)` — Returns `object`. Applies saved filter and view presets.
- `setToolbarActions(items: array)` — Returns `object`. Custom toolbar menu actions: `{id, label, icon?, href?}`. `href` must point to the same site. Without actions there is no menu button.
- `sfPortInput(port: any, value: array, meta: object)` — Returns `null`. Receives selected records from `sf-composition-scope` (`record-ids.v1`). An invalid port or value raises `TypeError` and leaves state unchanged.
- `isTree()` — Returns `boolean`. Indicates whether rows form a tree. At least one row has __tree written by the data view from the application’s hierarchy.
- `treeColumnKey(columns?: array)` — Returns `string` | `null`. Column for the tree hierarchy: the title column or the first data column.

#### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-view-table-select` — `detail`: `{ ids: array }`. Explicit selection changed, vocabulary §5 `select {ids}`. Fires once per change, including clearing the selection. The legacy `sf-port-output` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-apply` — `detail`: `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`. Row or selection action, vocabulary §5 `apply`: `{action, scope: entry | selection, ids, revisions}`. The host decides the outcome. The legacy `sf-table-action-intent` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-save` — `detail`: `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`. User column settings, vocabulary §5 `save {kind: columns, reason, columnSettings, tableSettingsKey}`. The legacy `sf-table-column-settings-change` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-column-settings-reset` — `detail`: `{ target: any, tableSettingsKey: string|null }`. The user requested default columns. The table clears its persisted layout and leaves defaults to the application or data view, which resets the personal layer and supplies values.
- `sf-view-table-create` — `detail`: `{ item?: string|null }`. Create button or creation menu item, vocabulary §5 `create {item}`. The legacy `sf-table-create-intent` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-filter-change` — `detail`: `{ templateKey: string, templateLabel: string, values: object, tags: object }`. Requests new results after the user applies a filter, removes a chip, or resets the filter. The data view sends query.change with filters from values. The event detail contains the table’s getFilterPayload(): the selected preset’s own data fields followed by these four.
- `sf-view-table-query` — `detail`: `{ reason: string, context: object, sequence: integer }`. Composition context input port request, `query {reason, context, sequence}`. The legacy `sf-table-query-intent` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-refresh` — No payload. Retry button for a failed list load, vocabulary §5 `refresh`. The legacy `sf-table-retry` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-search-change` — `detail`: `{ search: string }`. Requests results after a debounced search change.
- `sf-view-table-sort-change` — `detail`: `{ key: string, direction: "asc" | "desc" | null }`. The user activated a sortable header. Direction cycles through asc, desc, and null (unsorted). The table marks the header. The application reorders or reloads the rows.
- `sf-view-table-template-delete` — `detail`: `{ key: string }`. The user deleted saved presets on the Presets tab and selected Apply. The application deletes the saved view. One event per deleted preset.
- `sf-view-table-template-save` — `detail`: `{ templates: array }`. Requests saving one or more filter presets (order, pinning, removal, default or selected flags, or data). detail {templates} contains one or more entries. Loading a saved view emits sf-table-template-select.
- `sf-view-table-template-select` — `detail`: `{ key: string }`. The user applied a different preset on the Presets tab. The application loads the saved view.
- `sf-view-table-toolbar-action` — `detail`: `{ action: string, href?: string|null }`. Cancelable request after the user selects a custom toolbar menu action. The component follows its same-site href unless the application calls preventDefault.
- `sf-view-table-reference-open` — `detail`: `{ field: string, value: object, href: string }`.
- `sf-view-table-expand` — `detail`: `{ id: any, expanded?: boolean }`. Tree row expanded or collapsed, vocabulary §5 `expand {id, expanded}`. The legacy `sf-table-tree-toggle` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-load-more` — `detail`: `{ direction: any, parent: any, cursor: string|null }`. Requests the next page of a tree level, vocabulary §5 `load-more {direction: after, parent, cursor}`. The legacy `sf-table-tree-more` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-rows-drag` — `detail`: `{ ids: array, source: string|null }`. Rows with drag-rows are being dragged to a target such as a tree. The drag data contains the same {ids, source} as application/x-sf-records+json.
- `sf-view-table-move` — `detail`: `{ ids: array, before: any, order: array }`. Rows reordered, vocabulary §5 `move {ids, before, order}`. The legacy `sf-table-rows-reorder` fires once with its original data until 2027-01-01 (aliases.json).
- `sf-view-table-cell-set` — `detail`: `{ id: object, key: string, value: object, revision: object }`. An inline cell changed through a checkbox, option menu, or popover save. Includes the record, field, new value, and record revision.
- `sf-view-table-view-change` — `detail`: `{ view: object, everywhere: boolean }`. Table appearance changed (density, single-line mode, dividers). `view` is the full appearance. `everywhere` is `true` for all lists of this type (shared personal preference, default), or `false` for this list only.
- `sf-view-table-window` — `detail`: `{ first: integer, last: integer }`. Rendered rows in a long list changed. `{first, last}` contains their list positions.
- `sf-view-table-layout-change` — `detail`: `{ layout: "list" | "table" }`. The user switched between list and table or called `set-layout`. The choice is already saved. `sf-view` stores it with the view.
- `sf-view-table-open` — `detail`: `{ id: any, newTab: boolean }`. The user opened a record via its title, double-click, or Enter (`newTab: false`), or used a modifier key or middle-click on a linked title (`newTab: true`). Fires alongside the view intent. The host opens the record card or navigates to the URL.

#### Personal view

The `sf-table/<preferences-key>` key shared by elements of this kind is `sf-table/*`, with format version `v: 1`. “Yes” in For first paint means the server can include that field in the page’s `data-sf-preferences` block.

| Field | Type | Written by | For first paint | Contents |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | Yes | User layout keyed by column: `visible` (Boolean), `width` (CSS length), `order` (number), and `pinned` (`start` or `end`). Overlays application settings, leaving unlisted columns unchanged. |
| `widths` | `object` | `sf-view-table` | Yes | User-adjusted widths keyed by column in `"<N>px"` form. Widths persist even without `preferences-key` if the table has `remember-widths`, using the table’s own key. |
| `view` | `object` | `sf-view-table` | Yes | Table appearance: density (`normal` or `compact` for the entire list, with pre-1.30.0 `spacious` interpreted as `normal`), stripes, dividers, `singleLine`, and `stickyHead`. Under `sf-table/*` this is the user’s appearance for all tables, read beneath this table’s own key. |
| `sort` | `array` | `sf-view` | Yes | User-selected sort: `[{key, direction}]`. The containing data view reads and writes it so the initial request uses the preferred order. |
| `pageSize` | `integer` | `sf-view` | Yes | User-selected page size. The data view reads and writes it so the initial query requests that size. |

#### Accessibility

- Role: grid.
- Accessible name: required.
- Keys: `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, arrow keys. `ArrowLeft` and `ArrowRight` resize the focused column if resizable.
- Focus: Icon buttons and popovers have accessible names. Popovers stay within the viewport, close with Escape, and restore focus to the trigger. Resizing a column preserves focus on its resize button.

#### Minimal markup

```html
<sf-view-table aria-label="Records" table-settings-key="package.records"></sf-view-table>
```

#### Source

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table/rule.js#name=cl-view-table`

## See also

- Recipes: [Row selection and bulk actions](/en/recipes/remove/bulk-actions/), [Toolbar above a list](/en/recipes/find/list-toolbar/)
