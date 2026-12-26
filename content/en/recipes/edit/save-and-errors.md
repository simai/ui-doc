---
title: "Saving and form errors"
description: "Show progress while a form saves, confirm success, link validation errors to fields across tabs, and handle a record changed by another user."
---

# Saving and form errors

A user may spend time editing a record across several tabs. After Save, make the result clear: whether changes were saved, where the first error is, and whether someone else edited the record. Mark Save as busy during the request. On success, show a brief “Saved” in the corner. For errors, display a summary above the form, messages at the fields, and counts on the tabs. If the record changed elsewhere, show an alert with two actions.

## Example

Choose a server response and select Save. With three errors, focus moves to the summary. Go to first error opens the relevant tab and focuses the field.

:::example {id="recipes/save-and-errors/overview" label="News article" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## When to use it

| Situation | What to use |
|:---|:---|
| The user submits the record with Save | This recipe |
| Many fields are spread across tabs | This recipe with error counts on the tabs |
| Two users can edit the record at the same time | This recipe with a conflict notification |

Use another pattern when:

- A setting applies immediately, such as a switch or table appearance. No Saved message is needed.
- The form has one field, such as search or subscription. Show the error beside the field and omit the summary.
- Many steps must be completed in order. Use a wizard with [steps](/en/smart/navigation/steps/).

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Summary above the form with the error count and a link to the first error, shown for two or more errors | [Alert](/en/smart/feedback/alert/) | `status="error"`, `action-text="Go to first error"`. Move focus to the summary. |
| Error count on each tab | [Tabs](/en/smart/navigation/tabs/) | `items[].errors` and `goToError()` |
| Red field border and error text beneath the field | [Text field](/en/smart/forms/inputs/) | `invalid`, `error-message` |
| Save remains available and shows progress during submission | [Button](/en/smart/actions/buttons/) | `loading` |
| Low-emphasis Cancel, separated by a gap of 8 | [Button](/en/smart/actions/buttons/) | `appearance="ghost"`, `scheme="on-surface"` |
| Unsaved changes below the buttons | Page status line | `text-1/2 color-on-surface-variant` |
| Successful server response dismisses automatically. A save failure stays until dismissed. | [`SF.notify`](/en/guide/functions/actions/notify/) | `status`, `title`, `action`. For errors, use `duration: 0`. |
| Conflict alert above the form with two responses | [Alert](/en/smart/feedback/alert/) | `status="warning"`, View their version in `action-text`, and Save mine in `secondary-action-text` |

## States

:::example {id="recipes/save-and-errors/states" label="Save states" preview=sandbox}
:::

Open a new record with empty fields. Show errors only after the first Save, allowing the user to type before validation appears.

## On phones

Use one column, equally wide tabs, and buttons in a single row below the form. Open the example full screen and select phone width.

:::example {id="recipes/save-and-errors/phone" label="Phone" preview=sandbox}
:::

## Density

Set `data-sf-density="compact"` on the root of an admin record form. Fields, tabs, and buttons all move down one size step.

:::example {id="recipes/save-and-errors/density" label="Density" preview=sandbox}
:::

## UI text

| Situation | Use | Avoid |
|:---|:---|:---|
| Success | “Saved” | “Data was successfully saved!” |
| Summary | “Not saved: 3 errors” · “Go to first error” | “Form completed incorrectly” |
| Field | “Use only Latin letters, numbers, and hyphens.” | “Invalid format” |
| Concurrent edit | “Anna edited this record at 14:32” · “View their version” · “Save mine” | “Version conflict (409)” |
| No connection | “Not saved: no connection. Your edits are still in the form.” · “Retry” | “Network error” |

## Accessibility

- After an unsuccessful Save, focus the summary for two or more errors or the invalid field for a single error.
- Mark invalid fields and link each error message to its field so screen readers announce them together.
- Include the error count in a tab’s accessible name, such as “Search, 2 errors.”
- A busy button announces that work is in progress. Repeated presses send no additional request.
- Keyboard order: fields on the tab, Save, then Cancel. Left and Right move between tabs.

## Implementation guidelines

- **Keep Save enabled.** Submitting invalid input displays the summary and leads to the first error so the user can find the problem.
- **Put validation errors beside their fields.** Reserve a toast for a save request that could not reach the server.
- **Let the user resolve concurrent changes.** Offer to view the other version or save their own.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Saving and form errors, release ui-1ed6b6c9a040.
Rules:
1. Use sf-button for Save. Keep it enabled and set loading during the request. Never set disabled.
2. On success, call SF.notify({status: 'success', title: 'Saved'}) and let the notification dismiss itself.
3. For server validation errors, set invalid and error-message on each affected field and tabs.items[].errors on the affected tabs. For two or more errors, show sf-alert status="error" above the form with “Not saved: N errors” and action-text="Go to first error". Connect the action to tabs.goToError() and focus the summary. For one error, focus the field directly.
4. On connection or permission failure, call SF.notify({status: 'error', duration: 0, action: {label: 'Retry'}}). Keep the edits in the form and show “You have unsaved changes” below the buttons.
5. If another person edited the record, show sf-alert status="warning" above the form with “<name> edited this record at <time>”, action-text="View their version", and secondary-action-text="Save mine".
6. Place Cancel after Save with a gap of 8. Give it appearance="ghost" and scheme="on-surface". -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="Record sections" items='[{"id":"main","label":"General"},{"id":"seo","label":"Search"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="Page address" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="Search description" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="Save"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="Cancel"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: 'Saved'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `Not saved: ${errors.length} errors`);
        alert.setAttribute('action-text', 'Go to first error');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // the host renders the outline asynchronously
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: 'Not saved: connection lost', text: 'Your changes are still in the form.', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## Where it is used

- Larena record forms for news, products, and pages.
- SIMAI Pro record details.
- Email drafts and sending.

## Considerations

Assemble the fields, tabs, and alert as in the example. The page supplies the error summary, focus handling, and unsaved-changes notice.

## See also

- [Choosing a message](/en/recipes/notify/which-message/)
- [Record details](/en/recipes/edit/record-card/)
- [Tabs](/en/smart/navigation/tabs/), [Text field](/en/smart/forms/inputs/), [Alert](/en/smart/feedback/alert/)
