---
title: "Deletion"
description: "Choose how to confirm deletion based on who is affected and whether recovery is possible: offer Undo, ask in the row, or open a dialog that requires the item name."
---

# Deletion

Before choosing a deletion pattern, consider who else will lose the item and whether it can be restored. For a user’s own recoverable item, delete immediately and offer Undo in a toast. For a shared item, ask in the same row. For an irreversible deletion that affects many people, open a dialog explaining the consequences, state plainly that it cannot be undone, and require the item name.

## Example

### Personal item: offer Undo

Delete the filter from the “⋯” menu. It disappears immediately, and a toast in the corner offers Undo.

:::example {id="recipes/delete/own" label="Personal filter" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### Shared item: ask in the row

Activate the trash icon. The row becomes a question. Cancel restores the row and returns focus to the trash button.

:::example {id="recipes/delete/shared" label="Project file" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### Irreversible deletion: open a dialog

Activate Delete site, then the red button without entering the site name. Focus moves to the field, and an explanation appears below it.

:::example {id="recipes/delete/final" label="Delete a site" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## When to use it

| Item to delete | Confirmation pattern |
|:---|:---|
| Personal and recoverable: the user’s filter, draft, or saved table view | Delete immediately and offer Undo in a toast. |
| Shared: project file, comment, or member | Ask in the row where the user activated Delete. |
| Irreversible or affects many people: site, database, or all data | Open a dialog. Describe the consequences, say “This cannot be undone,” and require the item name. |

Apply the same two questions to other destructive actions, such as stopping a site or resetting settings.

## States

Delete a personal, recoverable item immediately and offer Undo in a toast. While deletion is in progress, show the button as busy. If deletion fails, explain why in an alert and offer Retry. The empty state after deletion explains where to find the removed item.

:::example {id="recipes/delete/states" label="States" preview=sandbox}
:::

## On phones

On phones, open the confirmation dialog full screen. Stack full-width buttons with the destructive action first. Open the example in full screen and select a phone viewport.

:::example {id="recipes/delete/phone" label="Phone" preview=sandbox}
:::

## Density

For admin confirmation, set `data-sf-density="compact"` to reduce text, the field, and buttons by one size step.

:::example {id="recipes/delete/density" label="Density" preview=sandbox}
:::

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Delete in the row menu | [List](/en/smart/content/list/) | An action `{id: 'delete', destructive: true}` in `actions` |
| Undo | [Toast](/en/smart/feedback/toast/) | `title` names the deleted item. Set `action-text="Undo"` and `duration="8000"`. |
| Trash button in the row | [Icon button](/en/smart/actions/icon-buttons/) | `icon="delete"`, `appearance="ghost"`, `scheme="on-surface-variant"`, and an `aria-label` naming the item |
| Inline confirmation | [Confirmation](/en/smart/actions/confirm/) | Use `question` to identify the item and the people who will lose it. Set `status="danger"` and `accept-text="Delete"`. |
| Dialog trigger | [Button](/en/smart/actions/buttons/) | `status="danger"` `appearance="outline"`, `data-sf-modal-open` |
| Dialog | [Modal dialog](/en/smart/overlays/modal/) | Use a question naming the item for `heading`. Put the form in `slot="content"` and set `show-footer="false"`. |
| Consequences | Callout | Use `bg-surface-container radius-surface p-1`. Put the final warning on its own line with `weight-5`. |
| Name field | [Text field](/en/smart/forms/inputs/) | Label the field “To confirm, enter …” and use `error-message` to explain what to do if the user activates Delete too early. |
| Dialog actions | [Button](/en/smart/actions/buttons/) | Put a red filled `status="danger"` button first, then Cancel with `appearance="ghost"` and `scheme="on-surface"`. |

## Accessibility

- Use `role="alertdialog"` with a question as the heading. Put initial focus on Cancel.
- `Escape` closes the dialog and returns focus to the button that opened it.
- Associate the name field with instructions specifying what to type.
- Give the Undo button in the toast a clear accessible name. Keep the toast visible while it contains focus.

## Implementation guidelines

:::example {id="recipes/delete/do-dont" label="Implementation guidelines"}
:::

- **Name the item in the question.** “Delete December estimate.xlsx?” gives the user a concrete choice. Users are likely to accept a generic “Are you sure?” without reading it.
- **Distinguish a destructive action from an error.** Both use red. Buttons and menu items use `status="danger"` for destructive actions. Fields, messages, and alerts use `error` for errors.
- **Let users undo their own recoverable changes.** Repeated confirmation prompts for easily restored items train users to dismiss warnings without reading them.
- **Keep the destructive dialog button filled and enabled.** If the required name is missing, activating it focuses the field and explains what to enter.

## Copy for AI

```html
<!-- SIMAI Framework recipe “Deletion”, release ui-1ed6b6c9a040.
Rules:
1. Choose the confirmation level by asking who else will lose the item and whether it can be restored.
2. If the item belongs to the user and deletion is reversible, delete immediately and show sf-toast with a title such as “Item deleted”, action-text="Undo", and duration="8000". Restore the record on sf-toast-action.
3. For a shared item, replace the row with sf-confirm. In question, name the item and say who will be affected. Set status="danger" and accept-text="Delete". “Cancel” restores the row and returns focus to its trash button.
4. For permanent deletion, use sf-modal with a heading that asks about the named item. Put a form in slot="content" and set show-footer="false". Show the consequences in a bg-surface-container radius-surface p-1 panel. Put “This cannot be undone” on a separate line with weight-5. Label the field “To confirm, enter <name>”.
5. Place the filled red sf-button native-type="submit" status="danger" first, then “Cancel” with appearance="ghost" scheme="on-surface" data-sf-modal-close. If the user submits too soon, set invalid on the field and focus it.
6. The modal displays a copy of its form. Attach submit and input listeners to document.
7. Use status="danger" for buttons and menu items, and error for fields and messages. Avoid the generic “Are you sure?”. -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="Delete site" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="Delete the shop-example site?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">This will delete the site, 3 databases, 1.2 GB of files, and 14 backups.</p>
        <p class="m-0 weight-medium">This action is permanent.</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="To confirm, enter shop-example" autocomplete="off" error-message="Enter shop-example to confirm deletion"></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="Delete site"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="Cancel" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

Set the dialog width with `width`. The page builds the callout explaining the consequences.

## See also

- [Record list](/en/recipes/find/resource-list/)
- [Record card](/en/recipes/edit/record-card/) with Delete in the “⋯” menu
