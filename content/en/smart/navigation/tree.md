---
title: "Tree"
description: "Display folders or sections in a hierarchy with expandable branches, selection, and keyboard navigation."
---

# Tree

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

A tree presents a nested list, such as folders and files, site sections, or catalog categories. Users can expand branches and select items with a mouse or keyboard. Each entry is a [tree node](#tree-node), `<sf-tree-item>`. For a short flat collection, use an ordinary list. For the current page’s path, use [Breadcrumbs](/en/smart/navigation/breadcrumbs/).

For static markup with the same styling and no JavaScript, see [class-based trees](/en/components/navigation/tree/).

## Example

:::example {id="smart-components/tree/overview" label="Result" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## Markup

Supply a name and entries for the tree.

```html
<sf-tree aria-label="Project folders">
  <sf-tree-item label="Documents" open>
    <sf-tree-item label="Contracts"></sf-tree-item>
    <sf-tree-item label="Invoices"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="Archive"></sf-tree-item>
</sf-tree>
```

Nest `<sf-tree-item>` children to match the tree structure. On connection, the tree reads them once as data, removes them, and renders its own rows. Set labels, URLs, types, and states using the attributes described under [Tree node](#tree-node).

### Tree node

An `<sf-tree-item>` is one entry: a folder with children, a file, or a section link. Inside `<sf-tree>`, the tree reads each node once as data, removes it, and renders rows. Outside a tree, the element renders its own row and, when expanded, its children.

Set `label` to name the node or use the text inside `<sf-tree-item>`. The `value` is the node code reported by tree events. See [node attributes](#attributes-1) for the full set. You can supply them as record fields in [`items`](#items-from-data).

:::example {id="smart-components/tree-item/overview" label="Guide sections" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### Folder or file

`kind` • default `folder` • [attribute reference](#attributes-1)

Folders with children have an expansion arrow and an open or closed folder icon. Files use a document icon and never expand. See [Icons](#icons) for other types and extension-based icons.

:::example {id="smart-components/tree-item/kind" label="Folder and files"}
:::

#### Node icon

`icon`, `open-icon`, `closed-icon` • [attribute reference](#attributes-1)

Use `icon="false"` for a section tree without file icons. Override folder icons with `open-icon` and `closed-icon`, and arrows with `chevron-open-icon` and `chevron-closed-icon`.

:::example {id="smart-components/tree-item/icons" label="Nodes without icons and with custom icons"}
:::

#### Linked label

`href`, `target`, `rel` • [attribute reference](#attributes-1)

Setting `href` turns the label into a link. The link receives `target` and `rel`. Press `Enter` on the node to follow it.

:::example {id="smart-components/tree-item/link" label="Linked nodes"}
:::

#### Node states

`open`, `selected`, `active`, `disabled` • [attribute reference](#attributes-1)

Use `open` to expand a branch. Use `selected` to mark a selection when permitted by `selection`. Use `active` for the current page, which gets `aria-current="page"`. A `disabled` node cannot expand, navigate, or respond to activation.

:::example {id="smart-components/tree-item/states" label="Expanded, selected, current page, and disabled"}
:::

#### A node in code

Node actions return `{outcome: "applied"}` or `{outcome: "refused"}`. Refusal reasons include `leaf` for a file or node without children and `disabled` for an unavailable node.

| Action | Description |
|:---|:---|
| `expand()` | Expand the branch. |
| `collapse()` | Collapse the branch. |
| `toggleOpen()` | Toggle expansion. |
| `activate()` | As with `Enter` on a leaf, follow its link or emit `sf-tree-item-open`. |
| `focusItem()` | Focus the node’s row. |

Inside `<sf-tree>`, listen for `sf-tree-open` and `sf-tree-toggle` (see [Events](#events)). The first example logs them. A standalone node emits `sf-tree-item-open` with `{id, value}` and `sf-tree-item-toggle` with `{id, open, value}`.

## Variants

### Icons

`icons`, `file-types` • default `all` • [attribute reference](#attributes)

Each tree row has an expansion arrow and a type icon. The component first checks the record’s `icon`, then its `kind`: `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, or `link`. It then checks the file extension (Budget.xlsx is a table) and finally falls back to folder or file. Branches use open or closed folders. A leaf defaults to a file unless it has `kind="folder"`.

Use `icons="all"` (default) for icons on every row, `icons="branches"` for folders only, or `icons="none"` to keep only the arrow. Set `file-types="none"` to ignore extensions.

:::example {id="smart-components/tree/icons" label="Icons by record type"}
:::

### Size and level indentation

`size` • default `1` • [attribute reference](#attributes)

Use `size` of `1/2`, `1` (default), or `2` for row height, text, arrows, and icons. At each level, a child’s label aligns with its parent’s icon. One indent equals the arrow column plus the row gap. Leaves reserve arrow space so labels stay aligned.

:::example {id="smart-components/tree/sizes" label="Three sizes"}
:::

### Density

`data-sf-density` • [density](/en/guide/size-and-type/density/)

In compact density (`data-sf-density="compact"` on the root of a screen or
panel), tree rows move down one step together with buttons and fields. There is no separate
density attribute; an explicit `size` takes precedence over density. On phones both
samples look the same: density does not apply there.

:::example {id="smart-components/tree/density" label="Regular and compact" preview=inline}
:::

### Static tree

`static` • [attribute reference](#attributes)

Use `static` for a directory structure in documentation. All levels appear in a nested list without arrows, Tab stops, or hover effects. Rows match text line height and names use a monospace font. Each indent equals the icon width plus the gap.

:::example {id="smart-components/tree/static" label="Project folder structure"}
:::

## Behavior

### Data from a source

`data-sf-source` • `data-sf-fields`

With the `data-sf-source` attribute, the tree reads a source on the server itself and expands branches with new reads. While the first batch is on its way, a “Loading…” row and `aria-busy` are shown. If the read fails, it shows “Couldn't load tree” with “Retry” (the `sf-tree-retry` event with `{id: null}`), “No access”, or the server's message; a response without records shows an empty tree, not an error. Without a source, the `loading` setting and the `loadFailed()` method turn on the same states. See [Page data](/en/guide/smart-components/data/#page-data-data-sf-source) for details.

```html
<sf-tree aria-label="Sections" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### Items from data

The `items` property accepts an array. Record fields include `id`, `label`, `value`, `href`, `target`, `rel`, `kind` (`folder` or `file`), `open`, `selected`, `active`, `disabled`, `icon`, `open-icon`, `closed-icon`, `chevron-open-icon`, `chevron-closed-icon`, `open-label`, `close-label`, `revision`, and nested `children`. CamelCase fields such as `openIcon` and the `type` alias for `kind` also work. The record code falls back from `id` to `value` to its position. Set `items` after the tag is registered.

:::example {id="smart-components/tree/files" label="Result"}
:::

### Class-based rows and long trees

The tree renders records as flat rows using [class-based tree](/en/components/navigation/tree/) markup (`.sf-tree-item[role=treeitem][data-value]`, `.sf-tree-item-container`, and `.sf-tree-item-name`) with `aria-level`, `aria-setsize`, and `aria-posinset`. It contains no `<sf-tree-item>` elements. Icons use font glyphs instead of `<sf-icon>`.

- Rows map to records by `id`. If one record in a new `items` array changes, only its row updates, in place. Branches keep their expansion state.
- Above 300 visible records, the tree renders only the viewport of the nearest scroll container plus a buffer. The `sf-tree-window {first, last}` event identifies the rendered range. In measurements, trees of 10,000 and 2,000 nodes had similar first paint times within two frames. Expansion, selection, and arrow navigation also took at most two frames and rewrote one or two rows.
- Update code that queries `sf-tree-item` elements inside a tree to query `.sf-tree-item[data-value]` rows.

### Selection

Use `selection` to define what activating an item does.

| Value | Activation |
|:---|:---|
| `none` (default) | Open the item’s link or emit `sf-tree-open`. |
| `one` | Select one item. |
| `many` | Toggle each item’s selection independently. |

The `selected` value is the current item code. With `many`, `selected-ids` holds all selected codes in record order. Set initial selection with the item’s `selected` attribute or `selected: true` on a record.

:::example {id="smart-components/tree/selection" label="Result"}
:::

### Events

| Event | When it fires | `event.detail` |
|:---|:---|:---|
| `sf-tree-open` | The user activates a label or presses `Enter` on a leaf without a URL. | `id`, `value` |
| `sf-tree-select` | Selection changes. | `ids` (all selected codes), `id` (activated item), `selected` |
| `sf-tree-toggle` | A branch expands or collapses. | `id`, `open`, `value` |
| `sf-tree-move` | Records from a list are dropped onto an item (`accept-records`). | `ids`, `parent`, `before`, `source` |
| `sf-tree-attach` | Files are dropped onto an item (`accept-files`). | `files`, `parent` |
| `sf-tree-window` | The rendered window of a long tree changes. | `first`, `last` |

Events fire on `<sf-tree>`. The `detail` contains data and identifies records by code. The `onToggle(handler)` helper subscribes to `sf-tree-toggle` and passes the row element as its first argument.

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### Actions

Use `expand({id})` and `collapse({id})` to open or close a branch. `focusEntry({id})` focuses an entry, first rendering it if outside the current window. Actions return `{outcome: "applied"}` or `{outcome: "refused"}` for an unknown code, leaf, or disabled item.

### Dragging onto a node

Enable drop targets on tree nodes for uses such as a file manager. The tree highlights the target and reports what was dropped and where. The application performs the move or upload.

- With `accept-records`, nodes accept records dragged from a list, such as rows from a [table](/en/sets/view/table/) with `drag-rows`. The drop emits `sf-tree-move` with `{ids, parent, before, source}`. Here `ids` identifies the records, `parent` the target, and `source` the origin. The host carries out the requested move.
- With `accept-files`, nodes accept local files and emit `sf-tree-attach` with `{files, parent}` to request attachments.

### Initial appearance

While waiting for records, the component shows a skeleton derived from its example snapshot. Bars stand in for labels at the same height as the final rows. The manifest declares late data with `"presentation": {"skeleton": {"late": ["items"]}}`. See [First paint and lazy loading](/en/guide/smart-components/first-paint/).

## Accessibility

- Give `<sf-tree>` an accessible name with `aria-label` or `aria-labelledby` on the host. Its role is always `tree`.
- The tree has one `Tab` stop. Up and Down move between visible entries. `Home` and `End` go to the first and last. Right expands a branch or enters its first child if already open. Left collapses it or moves to its parent. Type letters to focus an item whose label begins with them.
- `Enter` expands a branch or activates a leaf’s link or `sf-tree-open` event. `Space` selects when `selection="one"` or `many`. Moving focus with arrows leaves selection unchanged.
- Each `treeitem` takes its accessible name from the label. Disabled nodes have `aria-disabled="true"`, and the current page has `aria-current="page"`.
- Branch toggle buttons use localized Expand and Collapse labels. Override them with `open-label` and `close-label` on an item or record, as the examples do.
- Selectable entries expose `aria-selected`. With `selection="many"`, the tree also exposes `aria-multiselectable`.

## Reference

### `<sf-tree>`

#### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `selection` | string | `none` | `none`, `one`, `many`, `check` | What a press does: none opens the entry (or follows its link), one selects one entry, many toggles each, check puts a check box in every row -- a branch checks everything under it and shows mixed when only some of it is checked (aria-checked true, false, mixed) |
| `icons` | string | `all` | `all`, `branches`, `none` | The type icons: all on every row, branches on folders only, none on no row (the chevron stays) |
| `file-types` | string | `name` | `name`, `none` | With name, infer a leaf’s type from its extension when kind is missing (Budget.xlsx is a table). With none, treat it as a file. |
| `size` | string | `1` | `1/2`, `1`, `2` | The rows' step on the size ladder: the chevron's column and the type icon are the icon of the step, the row its control height, the name its text; the level step follows (column + row gap) |
| `static` | boolean | false | — | A structure shown in text, for documentation: a nested list (not role tree), every level shown, no chevrons, no Tab stop, no hover, rows the height of a text line, names in the code face, notes after them. The class markup is .sf-tree--static |
| `reorder` | boolean | false | — | An entry can be dragged to another place in the tree: before or after a row, or into a folder or a page; the tree asks with move {ids, parent, before} and moves nothing itself |
| `loading` | boolean | false | — | First read on its way: instead of an empty tree, a “Loading…” row (sf-empty-state processing inline, the `loading` word) and `aria-busy`. `items` and `load-failed` end it; an sf.data source (`data-sf-source`) sets it itself. |
| `accept-records` | boolean | false | — | An entry takes records dragged from a list (application/x-sf-records+json) |
| `accept-files` | boolean | false | — | An entry takes files dragged from the computer |
| `selected` | string | empty | — | The current entry's id (§18.2); with selection many, the one pressed last |
| `aria-label` | string | empty | — | — |
| `items` | array of objects | `[]` | — | The tree as data: entries with children; sf-tree-item children written inside are read once otherwise. An entry's id is id, else value, else its place |
| `selected-ids` | array | `[]` | — | The selected ids in entry order, with selection many (§18.2) |

##### Shared by all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` becomes `iconStart`. The property for `template` is `templateName`.

#### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `expand(args: object)` | object | Opens a branch; refused for an unknown id, a leaf or a disabled entry |
| `collapse(args: object)` | object | The action collapse. |
| `focusEntry(args: object)` | object | Moves the focus to an entry, drawing it first when the window holds it out |
| `expandAll()` | object | Opens every branch that is not disabled; toggle for each that opened |
| `collapseAll()` | object | Closes every open branch |
| `loadFailed(args: object)` | object | The first read failed and there is nothing to show: instead of an empty tree, an error like in sf-list (sf-empty-state). `error`: the source is unavailable, “Retry” sends `retry {id: null}`; `no-access`: no access; `refused`: the host's message (`text`), nothing to press. The next `items` clear it. An sf.data source (`data-sf-source`) calls it itself. |
| `onToggle(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-tree-toggle from any item in the tree; the handler is called with (item, detail, event). |

#### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-tree-open` | `{ id: any, value: string }` | A press on an entry's name, or Enter on a leaf without a link (vocabulary 1.1.5 §5 open) |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | The selection changed: ids is the whole selection, id the entry pressed and selected whether it is now selected (vocabulary §5 select) |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | A branch opened or closed (vocabulary §5 toggle) |
| `sf-tree-retry` | `{ id: any, value: string }` | “Retry” (vocabulary §5, `retry`): in the error row of a lazy branch, `{id, value}`; the branch shows “Loading…” again, and the host loads its children again and supplies new `items`. In the error of the whole tree (`load-failed error`), `{id: null, value: null}`; the tree shows a loading row, and the host reads the tree again (an sf.data source does both itself). Canceling the event keeps the error row or the error. |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | Records dragged from a list were dropped on an entry, or an entry of the tree was dragged to another place (reorder): the request to move them -- into parent (null: the top level), before the entry before (null: at the end) (vocabulary §5 move); the tree moves nothing itself |
| `sf-tree-attach` | `{ files: array, parent: any }` | Files were dropped on an entry: the request to attach them there (vocabulary §5 attach); the tree uploads nothing itself |
| `sf-tree-window` | `{ first: number, last: number }` | With more than 300 visible entries, which of them are drawn (§18.4) |

#### About the component

| | |
|:---|:---|
| Tag | `<sf-tree>`, contract `smart.tree` version `2.7.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a menu skeleton (`data-sf-skeleton="menu"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Named tree. Supply a label or `aria-label`. Supports `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Space`, and typeahead. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `label` | string | empty | — | The node's name; without it the node's own text is |
| `href` | string | empty | — | — |
| `target` | string | empty | — | — |
| `rel` | string | empty | — | — |
| `kind` | string | empty | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | What the node is (core file types): its icon. Empty: children make a folder, none a leaf whose name's extension says its type; kind folder is an empty folder. |
| `value` | string | empty | — | The node's id: data-value of its row, the id its events carry |
| `disabled` | boolean | false | — | — |
| `has-children` | boolean | false | — | A branch whose children are not loaded yet: the chevron shows, the branch opens and its toggle event is the cue to load them |
| `open-icon` | string | `folder_open` | — | — |
| `closed-icon` | string | `folder` | — | — |
| `icon` | string | empty | — | An icon name for the node, or false for none; empty: chosen by kind, the name's extension and its place |
| `chevron-open-icon` | string | `keyboard_arrow_down` | — | — |
| `chevron-closed-icon` | string | `chevron_right` | — | — |
| `open-label` | string | — | — | The chevron's name while the branch is closed |
| `close-label` | string | — | — | The chevron's name while the branch is open |
| `item-class` | string | empty | — | Classes for the row's box |
| `container-class` | string | empty | — | Classes for the row's line |
| `name-class` | string | empty | — | Classes for the row's name |
| `open` | boolean | false | — | The branch is open |
| `selected` | boolean | false | — | — |
| `active` | boolean | false | — | The node is the current page: aria-current |
| `items-data` | array of objects | `[]` | — | The node's children as data (sf-tree's entry shape); children written inside are read once otherwise |

##### Shared by all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` becomes `iconStart`. The property for `template` is `templateName`.

#### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `expand()` | object | Opens the branch; refused for a file, a leaf or a disabled node |
| `collapse()` | object | Closes the branch |
| `toggleOpen()` | object | Opens a closed branch, closes an open one |
| `activate()` | object | What Enter does on a leaf: follows its link, or sends open |
| `focusItem()` | object | Moves the focus to the node's row |
| `setOpen(open?: boolean)` | object | Opens or closes a branch and emits sf-tree-item-toggle, the code under the expand, collapse and toggle-open actions; refused for a file, a leaf or a disabled item, applied with no event for an unchanged state. |
| `onToggle(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-tree-item-toggle; the handler is called with (open, detail, event). Ignores a non-function handler. |

#### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-tree-item-open` | `{ id: string, value: string }` | A press on the name, or Enter on a leaf without a link: open {id} of vocabulary 1.1.5 §5 |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | The branch opened or closed (vocabulary §5 toggle); the DOM name sf-tree-item-toggle is unchanged |

#### About the component

| | |
|:---|:---|
| Tag | `<sf-tree-item>`, contract `smart.tree-item` version `1.4.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a line skeleton (`data-sf-skeleton="line"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Tree item. Supply a label or `aria-label`. Supports `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, and `Space`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## See also

- [Class-based trees](/en/components/navigation/tree/) display the same tree in static markup.
- [Breadcrumbs](/en/smart/navigation/breadcrumbs/) shows the path to the current page.
