---
title: "List toolbar"
description: "Combine search, filters, columns, saved views, table and list layouts, and an Add button with a menu in one toolbar above a long list."
---

# List toolbar

Give a long record list one toolbar. Users can search by name, filter by criteria, choose columns, restore a saved view, switch between table and list layouts, and create a record. Make “Add product” available in one click and put less frequent actions such as “Add section” and “Import from file” in the same button’s menu.

## Example

Search for “pu-erh,” open filters or columns, or select a saved view from the “All products” button. Use the switch above the example to see other toolbar and table states.

:::example {id="recipes/list-toolbar/overview" label="Products" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

The example uses the Pro [data view](/en/sets/view/table/) table with its built-in toolbar turned off (`toolbar="false"`). The page supplies the toolbar above it.

## When to use it

| If | Use |
|:---|:---|
| Users search more records than fit on screen | Search and filters |
| Users return to saved selections | Saved views in a menu button after the filter and column controls |
| Users create two or three kinds of record, with one frequent choice | An “Add …” button with a menu |
| Up to twenty records | Search alone. Omit filter and column controls. |
| Product-wide search | Search in the header |
| Rows selected | Replace the toolbar with a selection bar (see [Row selection and bulk actions](/en/recipes/remove/bulk-actions/)). |

## States

:::example {id="recipes/list-toolbar/states" label="States" preview=sandbox}
:::

## On phones

On phones, show only the list layout. Search takes a full row. Filter, Columns, and Add become icon buttons, and their panels open in bottom drawers. Open the example full screen and select a phone width.

:::example {id="recipes/list-toolbar/phone" label="Phone" preview=sandbox}
:::

## Density

Admin lists use compact density. Set `data-sf-density="compact"` on the screen root to reduce the search field, buttons, and toolbar gaps by one step.

:::example {id="recipes/list-toolbar/density" label="Density" preview=sandbox}
:::

## UI copy

- **Search hint:** name the fields searched, such as “Search by name or SKU.”
- **Primary button:** name what it creates, such as “Add product.” Use “Add section” and “Import from file” in the menu.
- **Saved view:** use a user-chosen name, such as “My drafts” or “Out of stock.”
- **Empty results:** describe the result and next action: “No matches. Remove a filter condition.”

## Components

| Part | Component | Configuration |
|:---|:---|:---|
| Search with a filled field | [Text field](/en/smart/forms/inputs/) | `appearance="filled"` `icon-start="search"` `input-type="search"`, `aria-label` |
| Filter with “Apply (N)” and “Reset” | [Settings](/en/smart/navigation/settings/) | `look="panel"` and `apply="button"`. Its own button opens the panel. |
| Columns: select, reorder, pin, and search. Changes apply immediately. | [Settings](/en/smart/navigation/settings/) | `look="panel"`, `search`, and an item with `type: 'fields'` |
| Saved views after filters and columns | [Button](/en/smart/actions/buttons/) | Use `menu`, with the selected view in `text` and “Save as view…” last. |
| Table or list | [Segmented control](/en/smart/actions/segmented/) | Changes the table’s `layout`. Save the choice in the view. |
| Add product with a menu | [Button](/en/smart/actions/buttons/) | Use `split` with `menu` for less frequent actions. |
| Table | [Data view](/en/sets/view/table/) | `toolbar="false"`, `quick-actions`, `row-actions-visible="hover"` |
| Spacing | Page | 8 px between buttons (`gap-1/3`) and 16 px between groups (`gap-1`) |

## Accessibility

- Name the field “Search products” and announce the result, such as “12 products found.”
- The split Add product button has two Tab stops: the action and its menu arrow. The arrow announces that it opens a menu.
- The layout selector is a group of toggles navigable with ← and →.
- Buttons open the panels. Esc closes a panel and restores focus to its button.
- Keyboard order: search → filter → columns → saved views → list layout → Add → menu arrow → table.

## Implementation guidelines

- **Use one primary toolbar button.** Outline the others. Put less frequent creation actions in the primary button’s menu.
- **Name saved views.** Show the current view’s name on the button.
- **Group controls with spacing.** Use 8 px between buttons and 16 px between the search, settings, and creation groups.

## Copy for AI

```html
<!-- SIMAI Framework recipe: List toolbar, release ui-1ed6b6c9a040.
Rules:
1. Order controls as follows: search (sf-input appearance="filled" icon-start="search"), filter (sf-settings look="panel" apply="button"), columns (sf-settings look="panel" search, item type fields), saved views (sf-button with menu and the current view name), layout (sf-segmented), then “Add …” (sf-button split with menu).
2. Use gap-1/3 (8 px) within button groups and gap-1 (16 px) between groups. Align the creation action at the end.
3. For an active filter, display “Filter · N” and “Reset.”
4. For the Pro table, set sf-view-table toolbar="false" so the page supplies the toolbar.
5. On phones, use the list layout only. Display filter, columns, and Add as icons, and open their panels as bottom drawers. -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="Search by name or SKU" aria-label="Search products"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="Filter"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filter"></sf-button></sf-settings>
    <sf-settings look="panel" search label="Columns and list view"><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="Columns and list view"></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="All products"
      menu='[{"id":"all","text":"All products"},{"id":"drafts","text":"My drafts"},{"kind":"separator"},{"id":"save","text":"Save as view…"}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="List view" value="table" items='[{"value":"table","label":"Table"},{"value":"list","label":"List"}]'></sf-segmented>
    <sf-button text="Add product" icon-start="add" split
      menu='[{"id":"section","text":"Add section"},{"id":"import","text":"Upload from file"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## Where it is used

- Larena admin record lists for products, news, and pages.
- SIMAI Pro tables.

## Implementation notes

The row action menu uses compact density even in a regular-density table. The recipe disables the built-in data view toolbar, which provides its own search and settings.

## See also

- [Row selection and bulk actions](/en/recipes/remove/bulk-actions/)
- [Record list](/en/recipes/find/resource-list/) and [Filters in a drawer](/en/recipes/find/filter-drawer/)
- [Settings](/en/smart/navigation/settings/) and [Data view](/en/sets/view/table/)
