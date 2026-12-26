---
title: "Row selection and bulk actions"
description: "Select multiple rows for one action. Replace the toolbar with an “N selected” bar, keep up to three action icons per row, and ask for confirmation before an irreversible change."
---

# Row selection and bulk actions

In a record list, table, or mailbox, users select rows and apply one action, such as publishing, unpublishing, or deleting. As soon as a row is selected, replace the list toolbar with an “N selected” bar containing bulk actions. Give each row up to three frequently used action icons and put the rest in its “⋯” menu. Before a change that cannot be quickly undone, ask a question with a filled red confirmation button. Afterward, show “3 news items deleted” with Undo.

## Example

Select two or three news items. The “N selected” bar appears above the table. Unpublish is reversible and takes effect immediately. Delete asks for confirmation, then offers Undo.

:::example {id="recipes/bulk-actions/overview" label="News" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

The table uses [Data view](/en/sets/view/table/) from the Pro set. The page builds the “N selected” bar when it receives a selection event.

## When to use it

| Context | Use |
|:---|:---|
| One action applies to multiple records, such as publishing, moving, or deleting. | Row checkboxes and an “N selected” bar |
| Many records, with search or filters to narrow the selection | Use the same pattern plus Select all in the table header. |
| A row has one to three common actions. | Show these as row icons. Put other actions in “⋯”. |
| One action always applies to all items, such as Empty trash. | Place a button above the list. No selection is necessary. |
| The selection supplies a form value, such as a recipient. | Use a selection field. |
| Personal, reversible items such as a saved view or filter | Offer Undo without a question. See [Deletion](/en/recipes/remove/delete/). |

## States

:::example {id="recipes/bulk-actions/states" label="States" preview=sandbox}
:::

## On phones

On phones, show the list view only. Select with a checkbox or long press. The “N selected” bar sits above the list with actions below it. Use a dialog for confirmation. Open the example in full screen and select a phone viewport.

:::example {id="recipes/bulk-actions/phone" label="Phone" preview=sandbox}
:::

## Density

For an admin table, set `data-sf-density="compact"` on the screen root to reduce checkboxes, icons, and the selection bar by one size step.

:::example {id="recipes/bulk-actions/density" label="Density" preview=sandbox}
:::

## Writing the message

| Placement | Use | Avoid |
|:---|:---|:---|
| Selection bar | “3 selected” · “Clear selection” | “3 items marked” |
| Question | “Delete 3 news items?” | “Are you sure?” |
| Consequence | “They will disappear from the site and search results. You can restore them from the trash for 30 days.” | “This action is irreversible!” |
| Button | “Delete 3 news items” / “Cancel” | “Yes” / “No” |
| Afterward | “3 news items deleted” · “Undo” | “Operation completed successfully” |

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Row checkboxes and Select all in the header | [Data view](/en/sets/view/table/) | Selection is built in. Listen for `sf-view-table-select` with `ids`. |
| “N selected” bar replaces the toolbar | Page | On `sf-view-table-select`, show the count, Clear selection, and actions spaced 8 px apart. |
| Outlined bulk action buttons, with the destructive action last | [Button](/en/smart/actions/buttons/) | `appearance="outline"` and `scheme="on-surface"`. Use `status="danger"` for Delete. |
| Up to three row icons, with other actions in “⋯” | [Data view](/en/sets/view/table/) | `quick-actions`, `row-actions-visible="always"` |
| Confirmation with filled Delete and subdued Cancel, with initial focus on Cancel | [Modal dialog](/en/smart/overlays/modal/) and [Confirmation](/en/smart/actions/confirm/) | Use `sf-modal size="question" initial-focus="safe"` containing `sf-confirm status="danger" destructive appearance="window"`. |
| Afterward, show “N deleted” with Undo. | [`SF.notify`](/en/guide/functions/actions/notify/) | `action: {label: 'Undo'}` |

## Accessibility

- The table is one Tab stop. Use ↑ and ↓ to move between rows, Space to select a row, and Shift+F10 or the Menu key to open the row menu.
- Include the row title in the checkbox name, for example “Select Fall sale.”
- Announce the selected count, for example “3 selected.”
- In the confirmation dialog, focus Cancel so Enter and Space do not delete. Esc cancels. After the response, restore focus to the action button.

## Implementation guidelines

- **Outline bulk actions.** Keep one filled primary button on the screen. Place Delete last with a danger-colored border.
- **Name the items to be deleted.** Ask “Delete 3 news items?” and label the button “Delete 3 news items.”
- **Clear the selection after the action.** Remove the “N selected” bar and restore the toolbar.

## Copy for AI

```html
<!-- SIMAI Framework recipe “Row selection and bulk actions”, release ui-1ed6b6c9a040.
Rules:
1. Use the Pro table sf-view-table toolbar="false" quick-actions="edit,view" row-actions-visible="always". Omit bulkActions because the page builds the selection bar.
2. On sf-view-table-select, read detail.ids. When ids.length > 0, hide the toolbar above the list and show “N selected,” “Clear selection” (ghost on-surface), and actions separated by 8px. Use outline on-surface for ordinary actions and place “Delete” last with outline status="danger".
3. For a reversible action such as unpublishing, apply it immediately and use SF.notify with “Undo.”
4. For deletion, use sf-modal size="question" initial-focus="safe" containing sf-confirm status="danger" destructive appearance="window". Set question to “Delete N news items?”, explain what will disappear and whether recovery is possible in consequence, and set accept-text to “Delete N news items”.
5. After deletion, call SF.notify({status: 'neutral', icon: 'delete', title: 'Deleted N news items', action: {label: 'Undo'}}) and clear the selection with clearSelection. -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="Clear selection"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="Publish"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="Delete"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `${ids.length} selected`;
  });
</script>
```

## Where it is used

- Record lists in Larena admin for news, products, and pages.
- SIMAI Pro tables.
- Mailbox actions such as archive, mark as read, and delete.

## Layout considerations

Build the “N selected” bar on the page as in the example. Avoid the table’s own bulk actions here: it renders them as three filled buttons.

## See also

- [List toolbar](/en/recipes/find/list-toolbar/)
- [Deletion](/en/recipes/remove/delete/)
- [Choosing a message](/en/recipes/notify/which-message/)
- [Data view](/en/sets/view/table/) and [Confirmation](/en/smart/actions/confirm/)
