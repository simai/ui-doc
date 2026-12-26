---
title: "Record list"
description: "Build an admin page for sites, orders, or users with a record count, primary action, search, status filter, and rows that open records."
---

# Record list

A common admin screen shows all records of one type on one page: sites, orders, users, or messages. Put the record count and one primary action in the header, followed by search, filters, and rows. Clicking a row opens the record. Place other actions in the row menu.

## Example

Search for “blog” or select “With issues.” A search with no matches shows an empty state and a Show all button. Click a row to open it or use its “⋯” menu.

:::example {id="recipes/resource-list/overview" label="Sites" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## When to use it

- There are more records of one type than fit on screen, and users need to find and open a particular one.
- Each record has a name and a short second line, such as domain and type, author and date, or amount and customer.

Use a [Data view table](/en/sets/view/table/) to compare records across columns, for example amounts, dates, and assignees. For three to five records without search, use a [list](/en/smart/content/list/) inside a card without a page header.

## States

Handle four states. If no records exist, show an empty state with one Create action. If a search has no matches, identify the query and offer to show all records. While loading, reserve row space with skeletons. If loading fails, show an error with a Retry button.

:::example {id="recipes/resource-list/states" label="States" preview=sandbox}
:::

## On phones

On phones, the header keeps the count and a Create icon button. Search fills the row and the selector takes the full width below it. List rows keep their layout. Open the example full screen and select a phone width.

:::example {id="recipes/resource-list/phone" label="Phone" preview=sandbox}
:::

## Density

Admin screens use compact density. Put `data-sf-density="compact"` on the screen root to reduce fields, selectors, buttons, and rows by one size.

:::example {id="recipes/resource-list/density" label="Density" preview=sandbox}
:::

## Components

| Part | Component | Configuration |
|:---|:---|:---|
| Heading, path, and count | [Page header](/en/smart/composite/page-header/) | `heading` and `count`. Put [breadcrumbs](/en/smart/navigation/breadcrumbs/) in the `path` slot. |
| Primary action | [Button](/en/smart/actions/buttons/) | In the `actions` slot, use the default primary-filled variant once on the screen. |
| Secondary action | [Button](/en/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| Search | [Text field](/en/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Filter | [Segmented control](/en/smart/actions/segmented/) | Use the track with a highlighted selection and two or three short options with `count`. Keep them on one row on phones. |
| Rows | [List](/en/smart/content/list/) | Supply `text`, `supporting`, and `icon` from script, with `badge` only for records with issues. Use `actions` for the row menu. |
| No results | [Empty state](/en/smart/feedback/empty-state/) | Use the list’s `empty` slot with `kind="nothing-found"` and one Show all action. |

Set `data-sf-density="compact"` on the admin screen root to reduce all parts together by one size (see [Density](/en/guide/size-and-type/density/)).

## Accessibility

- Name the field “Search sites” and announce results, for example “3 sites found.”
- The All / With issues selector is a group of toggles navigable with ← and →.
- A row has one `Tab` stop. `Enter` opens the record. Its “⋯” menu is a separate button named “Site actions.”
- State the issue in badge text, such as “Certificate” or “No backup,” so color is only a supporting cue.
- Keyboard order: breadcrumbs → Export → Create site → search → selector → rows.

## Implementation guidelines

:::example {id="recipes/resource-list/do-dont" label="Implementation guidelines"}
:::

- **Use one filled action.** Give Create the primary fill. Outline Export and Import so users can distinguish the main action.
- **Reserve badges for issues.** Leave healthy records unmarked. Flag stopped sites, expiring certificates, or missing backups so problems stand out.
- **Open the record from its row.** Keep the row itself clickable and place secondary and destructive actions in “⋯.”

## Copy for AI

Copy the complete block for the screen markup and assembly rules.

```html
<!-- SIMAI Framework recipe: Record list, release ui-1ed6b6c9a040.
Rules:
1. Set data-sf-density="compact" on the admin screen root.
2. Use sf-header-page with heading for the record type and count for the number of records. Put sf-breadcrumbs in slot="path".
3. In slot="actions", give the primary action the default filled button. Use appearance="outline" scheme="on-surface" for the others.
4. Use sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0" with an aria-label. Filter with sf-segmented and two or three short options with count that fit on one row on phones.
5. Use sf-list rows with text for the name and supporting for one line such as “domain · type.” Reserve badge {text, tone} for records with issues and keep its label to one or two words.
6. Activating a row (sf-list-open) opens the record. Omit a separate Open button. Place other actions in list.actions.
7. For no matches, use sf-empty-state slot="empty" kind="nothing-found" with one action to show all records.
8. Ask for confirmation before deletion. See the Deletion recipe. -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="Sites" count="9">
    <sf-breadcrumbs slot="path" aria-label="Page path" items='[{"label":"Hosting","href":"/hosting/"},{"label":"Sites"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="Export"></sf-button>
    <sf-button slot="actions" icon-start="add" text="Create site"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Name or domain" aria-label="Search sites"></sf-input>
    <sf-segmented aria-label="Sites to display" value="all" items='[{"value":"all","label":"All","count":9},{"value":"problems","label":"With issues","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="Sites">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Change your search or show all sites."></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: 'Open site', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: 'North Wind store', supporting: 'nord-wind.ru · Store', icon: 'storefront'},
    {id: 's3', text: 'Travel blog', supporting: 'travel-notes.ru · Blog', icon: 'article', badge: {text: 'Certificate', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## See also

- [Record card](/en/recipes/edit/record-card/) — the destination opened by a row
- [Empty list](/en/recipes/progress/empty-state/) — the first screen before any records exist
- [Filters in a drawer](/en/recipes/find/filter-drawer/) — combine multiple criteria
- [Deletion](/en/recipes/remove/delete/)
