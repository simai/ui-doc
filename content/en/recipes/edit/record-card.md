---
title: "Record details"
description: "Show one record with a path back to the list, a heading with actions, label–value details, and a history of changes."
---

# Record details

A list row opens a page for a single record, such as a site, order, or user. At the top, provide a path back to the list and actions for the record. Below it, show label–value pairs in a card with an Edit button, followed by a history of changes.

## Example

Put secondary actions in the heading’s ⋯ menu. Place the destructive action last, below a divider. On narrow screens, history moves below the details.

:::example {id="recipes/record-card/overview" label="Site" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## When to use it

- The user wants to inspect a single record and may need to edit it.
- Its details are short values such as an address, type, deadline, owner, or amount.

If users frequently change one field at a time, use [Record properties](/en/sets/view/properties/) for inline editing. Use [dashboard tiles](/en/recipes/notify/dashboard/) for a summary of two to four figures without a column of labels.

## States

While loading, show a placeholder at the height of the section. Display missing values as “Not specified.” Mark a problem with a row status and a short explanation. If the record is missing or access is denied, show an empty state that explains what to do.

:::example {id="recipes/record-card/states" label="Record states" preview=sandbox}
:::

## On phones

On phones, sections stack in one column with history below the details. Keep ⋯ in the heading and show Edit as an icon beside the section. Open the example full screen and select phone width.

:::example {id="recipes/record-card/phone" label="Phone" preview=sandbox}
:::

## Density

For compact density in the admin interface, set `data-sf-density="compact"` on the screen root. Details rows and buttons become one size step smaller.

:::example {id="recipes/record-card/density" label="Density" preview=sandbox}
:::

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Breadcrumbs and title | [Page header](/en/smart/composite/page-header/) | Use the record name for `heading`. Put [breadcrumbs](/en/smart/navigation/breadcrumbs/) in the `path` slot. The final item has no link. |
| Open site | [Button](/en/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, and `href` |
| Additional actions | [Icon button](/en/smart/actions/icon-buttons/) and [context menu](/en/smart/navigation/context-menu/) | `icon="more_horiz"`, `aria-label`, `aria-haspopup="menu"`. Put the destructive item last with `danger: true`. |
| Section | [Card](/en/components/content/card/) | `section.sf-card` with an `h2` and an Edit button using `appearance="ghost"` and `scheme="on-surface"` |
| Details | [Description list](/en/smart/content/list-description/) | Use `empty-text="Not specified"` for missing values, `status` on a row, and `mono` and `copy` for a path. |
| History | [Timeline](/en/smart/content/list-timeline/) | `size="1/2"` with the most recent events first |

## Accessibility

- Mark each section as `section` with an `h2` so readers can navigate the card by heading.
- Present details as label–value pairs that a screen reader can announce together. Give row statuses text labels.
- Give ⋯ an accessible name such as “More site actions,” indicate that it opens a menu, and place the destructive action last.
- The path’s copy button announces “Copied.”
- Keyboard order: breadcrumbs, Open site, ⋯, Edit, then details rows with actions.

## Implementation guidelines

:::example {id="recipes/record-card/do-dont" label="Implementation guidelines"}
:::

- **Spell out missing values.** Use “Not specified.” A dash can look like data that failed to load.
- **Show details as text.** Edit the values through the section’s Edit action. Read-only inputs make the record look like a form users cannot fill out.
- **Use a description list.** Borders between table cells split a label and value that should read as a single line.
- **Keep one link button and a ⋯ menu in the heading.** Put Delete in the menu, away from Edit.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Record details, release ui-1ed6b6c9a040.
Rules:
1. Set data-sf-density="compact" on the admin screen root.
2. Set heading on sf-header-page to the record name. Put sf-breadcrumbs in slot="path" and omit href from the last item.
3. In slot="actions", use sf-button with appearance="outline", scheme="on-surface", and href for navigation. Put other actions in an sf-menu-context popup opened by sf-button-icon with icon="more_horiz", aria-label, and aria-haspopup="menu". Place the destructive item last, after a separator, and set danger: true.
4. Use section.sf-card for each section. Include an h2 with class="m-0 text-1 weight-medium" and an sf-button with appearance="ghost", scheme="on-surface", icon-start="edit", and text="Edit".
5. Show details in sf-list-description with empty-text="Not specified". Use status on the state row and mono and copy for the path and key. Avoid readonly fields and bordered tables.
6. Place the history in sf-list-timeline with size="1/2" beside the details. Use md:grid-col-3 with md:col-span-2 on the details. On narrow screens, place the history below them. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="North Wind store">
      <sf-breadcrumbs slot="path" aria-label="Page path" items='[{"label":"Sites","href":"/sites/"},{"label":"North Wind store"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="Open site" href="https://nord-wind.ru/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="More site actions" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="Site actions"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">Details</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Edit"></sf-button>
        </div>
        <sf-list-description empty-text="Not specified">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "Address", "value": "nord-wind.ru", "href": "https://nord-wind.ru/"},
            {"label": "Certificate", "value": "Valid through December 14", "status": "success"},
            {"label": "Site root", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "Owner", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">History</h2>
        <sf-list-timeline size="1/2" label="Site history">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "Backup created"}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: 'Stop', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Delete site', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

Each section has its own description list and label column.

## See also

- [Record list](/en/recipes/find/resource-list/) — where the user opens a record
- [Settings form](/en/recipes/edit/settings-form/) — where Edit leads
- [Deletion](/en/recipes/remove/delete/) — the Delete item in the ⋯ menu
