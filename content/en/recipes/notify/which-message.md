---
title: "Choosing a message"
description: "Choose the right place for a message based on what happened: an alert bar, inline alert, toast, notification center, or confirmation prompt."
---

# Choosing a message

Every message answers “What happened, and what should I do?” Choose its placement based on whether it concerns the entire product, the current page, a recent action, event history, or a decision. A save error in a product-wide banner can cause unnecessary alarm, while a full disk reported in a toast is easy to miss.

## Example

Choose an event to see where its message belongs. “Record saved” and “No connection” show a toast in a corner of the window.

:::example {id="recipes/which-message/overview" label="What happened" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## When to use it

| What happened | Placement | Component | When it disappears |
|:---|:---|:---|:---|
| A product-wide condition needs action: disk space, an expiring license, or an unresponsive site | Bar above the header | [Alert bar](/en/smart/feedback/alert-bar/) | When the condition clears. Errors can only be minimized. |
| A page or section condition: read-only mode, records hidden by a filter, or partial access | Start of the page or section | [Alert](/en/smart/feedback/alert/) | When the condition clears |
| An action result: saved, sent, or failed because of a connection problem | Stacked in a corner of the window | [`SF.notify`](/en/guide/functions/actions/notify/) displays a [toast](/en/smart/feedback/toast/) | Success disappears automatically. Dismiss an error with its close button. |
| Form field errors after Save | Summary above the form and text beside each field | [Alert](/en/smart/feedback/alert/) and [field](/en/smart/forms/inputs/) | When the errors are corrected |
| History of events and who performed each action | Admin menu | Larena notification center | Retained in history |
| A decision is required: delete, overwrite, or leave without saving | Beside the button or in a dialog | [Confirmation](/en/smart/actions/confirm/) | After the user responds |

Common distinctions:

- Use local feedback for a button action. Showing “Saved” above the whole product gives it undue prominence.
- Show field errors beside the relevant fields and in a summary above the form. Reserve a toast for a save that failed because the server was unreachable or access was denied.
- For reversible deletion of a user’s own item, offer Undo without asking for confirmation. See [Deletion](/en/recipes/remove/delete/).
- For a callout within an article, use an outlined `info` alert with no buttons.

## Building blocks

The message components share these conventions:

| Part | Shared convention | Configuration |
|:---|:---|:---|
| Status conveyed in words and color | Same vocabulary throughout | `status`: `neutral`, `info`, `success`, `warning`, `error` |
| Gray tonal primary button and subdued secondary button | One consistent pair of button styles | `action-text`, `secondary-action-text` |
| Actions beside the text, moving below it at narrow widths | One layout rule | `actions-layout="auto"` or `"under"` |
| Reserve the inline link for “Learn more” | One location | In `supporting-text` |
| Consistent button height | Low height in the alert bar | Automatic |

## States

Each state in this recipe is represented by the message in its appropriate location.

:::example {id="recipes/which-message/states" label="States" preview=sandbox}
:::

## On phones

On narrow screens, buttons move below the text and align with its start. Open the example in full screen and select a phone viewport.

:::example {id="recipes/which-message/phone" label="Phone" preview=sandbox}
:::

## Density

In the admin interface, set `data-sf-density="compact"` on the root to reduce message text, padding, and buttons by one step.

:::example {id="recipes/which-message/density" label="Density" preview=sandbox}
:::

## Writing the message

- **Heading:** say what happened, for example “Record saved” or “Disk 98% full.”
- **Supporting text:** explain the impact and what to do, for example “Sites will stop saving files.”
- **Button:** use an action verb such as “Retry,” “Cancel,” or “Free up space.” Avoid a generic “OK.”
- Keep exclamation marks and error codes out of the heading. If support needs a code, include it in the supporting text.

## Accessibility

- The shared page notification region announces error toasts immediately and other toasts politely. The timer pauses while the pointer or keyboard focus is on the toast.
- The alert bar is a region named “Important notices.” It stays silent on initial load and announces new messages.
- An inline alert leaves focus in place. Its buttons are native controls reachable with Tab.
- After an unsuccessful Save, move focus to the error summary above the form. “Go to first error” focuses the first invalid field.
- In a confirmation prompt, focus the safe response. Esc cancels and Enter does not delete.

## Implementation guidelines

- **Give each outcome one location.** Show “Saved” once, either in a toast or in an inline alert.
- **Keep form errors beside the fields.** A generic “Invalid form” toast can disappear before the user finds the field.
- **Reserve the alert bar for product-wide status.** Use local feedback for action outcomes.

## Copy for AI

```html
<!-- SIMAI Framework recipe “Choosing a message”, release ui-1ed6b6c9a040.
Rules:
1. For a product-wide condition that requires action, place sf-alert-bar above the header until the condition clears.
2. For a page or section condition, place sf-alert at the start of the page and remove it when the condition clears.
3. For feedback after an action, use SF.notify({status, title, text, action}). Let success messages dismiss automatically. For errors, set duration: 0.
4. For form field errors, show sf-alert status="error" above the form with a summary (“Not saved: N errors”) and a “Go to first error” action. Set invalid and error-message on the fields. Use SF.notify only when saving cannot reach the server, for example because of a connection or permissions issue.
5. Keep a history in the product notification center. Avoid stacking toasts.
6. Use sf-confirm for a decision. For a destructive choice, set status="danger" and destructive, with focus on “Cancel.” For the user’s own reversible action, proceed immediately and offer “Undo.”
7. Describe what happened in the title and use a verb for the button. Omit exclamation marks and codes from the title. -->
<sf-alert status="warning" heading="The Catalog section is read-only"
  supporting-text="Products are being moved to a new warehouse. Editing should resume around 3:00 PM."></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="Delete the Promotions section?"
  consequence="This will permanently delete all 24 records in the section." accept-text="Delete section" decline-text="Cancel"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: 'Record saved'});
      else showSummary(await answer.json()); // summary above the form and errors beside each field
    } catch {
      SF.notify({status: 'error', title: 'Not saved: connection lost', text: 'Your changes are still in the form.', duration: 0,
        action: {label: 'Retry', onSelect: () => save(record)}});
    }
  }
</script>
```

## Where it is used

Throughout the Larena admin interface, SIMAI Pro server panel, mail, portal, and customer sites.

## See also

- [System alert bar](/en/recipes/notify/system-bar/)
- [Saving and form errors](/en/recipes/edit/save-and-errors/)
- [Deletion](/en/recipes/remove/delete/)
- [Notifications with `SF.notify`](/en/guide/functions/actions/notify/)
