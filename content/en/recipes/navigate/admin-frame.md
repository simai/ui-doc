---
title: "Admin application shell"
description: "Place a section sidebar on the left and breadcrumbs above the page heading so users can see where they are and where to go. On phones, a menu button opens the sidebar."
---

# Admin application shell

A left sidebar lists the sections, and breadcrumbs above the page heading show the current location. Use compact density throughout the application. On phones, a menu button opens a drawer from the same side as the sidebar.

## Example

Try the Larena store admin. Select a section in the sidebar to mark it as current and change the page heading. Expand Catalog to see its subsections. Narrow the example to a phone width to replace the sidebar with a menu button.

:::example {id="recipes/admin-frame/overview" label="Store admin" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## When to use it

| Context | Use |
|:---|:---|
| An application with sections, such as site administration, SIMAI Pro, or an account area | Use this recipe |
| A website, store, or documentation site | Use the Site header recipe to arrange section links across the header. |
| Groups and items side by side in two columns | The current shell provides a single sidebar with two levels. |

## States

The shell stays in place in every state. The menu remains usable and only the page content changes.

:::example {id="recipes/admin-frame/states" label="Application shell states" preview=sandbox}
:::

## On phones

Open the first example at phone width. A menu button on the left replaces the sidebar. It opens a drawer containing the same menu on the same side. Selecting a section closes the drawer. Breadcrumbs above the title collapse to “… › parent” on a single line.

## Density

Admin interfaces use compact density: menu rows and buttons are 32 px tall. The font size is 14 px.
Use regular density only when the product calls for it, such as an account area on a website. The menu column stays 16rem wide at both densities.

:::example {id="recipes/admin-frame/density" label="Regular and compact" preview=sandbox}
:::

## Writing the message

- Name sections with nouns, such as “Pages,” “Orders,” and “Backups.”
- Group menu items by purpose, such as “Site” and “Management.”
- Include only ancestor pages in the breadcrumbs. The heading already names the current page.
- Name the primary action in the page button, for example “Create page.”
- Explain what still works when an error occurs, for example “The server did not respond. Other sections are available.”

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Section sidebar | [Menu](/en/smart/navigation/menu/) | Use `appearance="navigation"` and groups of `{group: true, label, items}`. Use icons only at the first level, `current` for the active item, and `search` for filtering. |
| Column width | Page style rule | `16rem` at both densities. Below 60rem, use a menu button and drawer. |
| Path | [Breadcrumbs](/en/smart/navigation/breadcrumbs/) | Set `slot="path"` and `current="none"` to show only ancestors. |
| Heading, count, and action | [Page header](/en/smart/composite/page-header/) | Set `heading` and `count`. Put the primary button in the `actions` slot. |
| Empty and error states | [Empty state](/en/smart/feedback/empty-state/) | `kind="no-data"`, `kind="error"` |
| Menu button and drawer | [Icon button](/en/smart/actions/icon-buttons/) and [Drawer](/en/smart/overlays/drawer/) | Reference the drawer ID with `aria-controls`. Set `placement="inline-start"` and `controlled`. |
| Density | `data-sf-density="compact"` | Apply throughout the application. |

## Accessibility

Keyboard navigation:

1. Tab first visits menu items. The active item is announced as the current page.
2. Press Enter or Space on the Catalog button to expand it, then Tab through its links.
3. Continue to the breadcrumbs, page heading, Create page button, and content.
4. On phones, the menu button indicates whether the drawer is expanded. The drawer contains focus. Escape closes it and returns focus to the button.

| Role | Screen reader announcement | Source |
|:---|:---|:---|
| Menu | Navigation region named “Admin sections” | Menu `label` |
| Count beside Orders | “Orders, 12” | Item’s `count` field |
| Menu button | “Sections, collapsed” | `aria-label`, `aria-controls` |
| Panel | Dialog named “shop.example.ru” | Drawer `heading` |

## Implementation guidelines

:::example {id="recipes/admin-frame/do-dont" label="Implementation guidelines" preview=sandbox}
:::

- **Mark the current section with a fill and semibold text.** Users can see their location at a glance.
- **Keep the shell stable.** Show errors and loading states in the content area while the menu and header stay in place.
- **Open the drawer from the same side as its button.** Users can keep their hands and attention on the same side of the screen.

## Copy for AI

```html
<!-- SIMAI Framework recipe “Admin application shell”, release ui-1ed6b6c9a040.
Rules:
1. Apply data-sf-density="compact" to the entire application.
2. In a 16rem left column, use sf-menu appearance="navigation". Use groups shaped as {group: true, label, items}, limit nesting to two levels, and show icons only at the top level. Set current on the active section. Enable search for a long menu.
3. Above the title in sf-header-page, use sf-breadcrumbs slot="path" current="none" to show ancestors only. Put the record count in count and the primary sf-button in slot="actions".
4. Below 60rem, replace the column with sf-button-icon icon="menu" aria-label="Sections" aria-controls="<drawer ID>" and sf-drawer placement="inline-start" controlled containing the same menu. Close the drawer when the user selects a section.
5. Show empty and error states in the content area with sf-empty-state. Keep the menu and header visible. While the page loads, use sf-skeleton sized to match the rows. -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="Admin sections">
    <sf-menu appearance="navigation" label="Admin sections" current="pages" items='[{"group":true,"label":"The site","items":[{"id":"pages","label":"Pages","href":"/admin/pages","icon":"description"},{"id":"orders","label":"Orders","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="Pages" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"The site","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="Create page"></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="shop.example.ru">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## Where it is used

| Product | Screen |
|:---|:---|
| Larena admin interface | All site and store sections |
| SIMAI Pro | Entire application |
| simai.io portal | Account area (regular density) |

## Layout considerations

On phones, the drawer’s close button sits in its far corner. For a grouped menu that highlights the current section with a fill, set `appearance="navigation"` as in the example.

## See also

- [Menu](/en/smart/navigation/menu/) for groups, levels, and search
- [Page header](/en/smart/composite/page-header/) for breadcrumbs, counts, and actions
- [Drawer](/en/smart/overlays/drawer/) for the phone menu
