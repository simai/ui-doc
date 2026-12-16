---
title: "Confirmation"
description: "Ask for confirmation in context, explain the consequences, offer two responses, and show progress, the outcome, and the deadline."
---

# Confirmation

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Ask for confirmation where the user is working, for example before deleting a file in its row, removing a participant, or restoring a section’s appearance. Show what will happen, offer two answers, and indicate progress and the outcome. The page performs the action. A button click only reports the response.

## Example

Click the trash icon in a file row to replace the row with a question. Delete waits for the page to delete the file, displays the outcome, and removes the row. Cancel restores the row. Use Restore files to restart the example. The log below shows the responses.

:::example {id="smart-components/confirm/overview" label="Deletion" preview=sandbox log_console=true log_open=false}
:::

Insert this question into a row:

```html
<sf-confirm question="Delete Estimate.xlsx? All participants will lose access to the file."
            confirm-id="f-18" accept-text="Delete" status="danger"></sf-confirm>
```

`question` contains the full question. `confirm-id` identifies it in the page and is returned in every event.

## When to use it

- **Ask about a nearby row or object.** Keep the confirmation in the document flow without overlaying the page.
- **Confirm an irreversible action.** Examples include deleting something for all participants, sending a message, or revoking access.
- **Name the action on the button.** Use “Delete” or “Remove” in place of “Yes.”

## When to use another component

- **Reversible action:** perform it immediately and offer Undo in a [toast](/en/smart/feedback/toast/). Unnecessary questions slow users down and encourage them to click without reading.
- **The entire page must pause:** use a [modal dialog](/en/smart/overlays/modal/).
- **Show how individual values will change:** use [Change confirmation](/en/smart/actions/confirm-change/).

## Common tasks

### Delete with a server response

Selecting an answer puts the question in the pending state. The page sets the outcome, or reopens the question and explains why the action failed. Click Delete in both questions.

:::example {id="smart-components/confirm/server" label="Rejection" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = 'Could not delete the file. Try again.';
    });
});
```

Cancel the `sf-confirm-answer` event to keep the question open.

## Appearance

### Style

`appearance` • default `inline` • [reference](#attributes)

Place the question in a row, in a bordered card, or in a confirmation dialog.

| Value | When to use it |
|:---|:---|
| `inline` | Inside a table or list row, above its divider, on a subtle background without a separate border |
| `card` | A standalone question block with an optional explanation in the `description` slot |
| `window` | Contents of an `sf-modal size="question"` dialog, including consequences, the final warning, options, and response buttons |

An inline question uses the placement’s `surface-container` background, `--sf-radius-2` corners, `--sf-space-1/2` vertical padding, and `--sf-space-1` horizontal padding. On phones it uses `--sf-space-1/2` on all sides. The single row divider remains below the question. The background stays neutral for destructive actions. The question and red button communicate the risk. Declining removes the question and its background and restores focus to the row button that opened it. Set `--sf-confirm-inset`, `--sf-confirm-radius`, and `--sf-confirm-background-color` to customize padding, corners, and fill.

:::example {id="smart-components/confirm/card" label="Card with an explanation" preview=inline}
:::

### Confirmation dialog

For a destructive action, use a [modal dialog](/en/smart/overlays/modal/) with `size="question"` and an `sf-confirm appearance="window"` inside. The question is the dialog title and names the group inside `sf-confirm`. Place consequences in the `description` slot and the final warning in `consequence` on a subtle background. Put choices that accompany the answer in `options`. Align the buttons to the start, with the filled red action first and a low-emphasis Cancel second. Initial focus goes to Cancel. Cancel, `Escape`, the close button, and clicking the backdrop all decline and close the dialog.

With `require`, the panel is followed by “To confirm, enter …,” the required name, and an input. The filled red button remains active. Activating it before entering the name focuses the field and explains what to enter.

```html
<sf-modal modal-id="site" heading="Delete the site shop-example?" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="Delete the site shop-example?" accept-text="Delete site"
      consequence="This site cannot be restored." require="shop-example">
    <p slot="description">Deleting the site will also delete 1,240 pages, 3,200 files, and all orders.</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="In a confirmation dialog" preview=sandbox log_console=true log_open=false}
:::

### Destructive action

`status` • [reference](#attributes)

In regular and destructive questions and in dialogs, the accept action is a filled primary button and Cancel has no fill. Use `status="danger"` when accepting deletes something or cannot be undone. The accept button then uses a red fill. Regular questions use the primary color.

:::example {id="smart-components/confirm/destructive" label="Regular and destructive actions" preview=inline}
:::

Set `accept-text` and `decline-text` to customize the labels. They default to “Confirm” and “Cancel” in the page language.

## States

### Pending state and outcome

`state` • default `open` • [reference](#attributes)

The state indicates whether the user can answer, the answer is being applied, or only the outcome is visible.

:::example {id="smart-components/confirm/states" label="States" preview=sandbox}
:::

| Value | What appears |
|:---|:---|
| `open` | Question and response buttons |
| `pending` | The answer is being applied. The selected button shows a spinner and the other is disabled. |
| `accepted`, `declined`, `expired` | Outcome only |

### Disabled

`disabled` • [reference](#attributes)

Show the response buttons but prevent activation, for example while another nearby submission is pending.

:::example {id="smart-components/confirm/disabled" label="Available and disabled" preview=inline}
:::

### Deadline

`expires-at` • [reference](#attributes)

An open question expires after its deadline. In this example you have ten seconds to answer. Start again reopens the question with a new deadline.

:::example {id="smart-components/confirm/expiry" label="Response deadline" preview=sandbox log_console=true log_open=false}
:::

Use an ISO 8601 deadline. When it expires, the question emits `sf-confirm-expired` once.

## Accessibility

The question is a group named by the question text. The polite live status region is present on the page before its first announcement.

When activation removes the response buttons, focus moves to the status line. If the page reopens the question, focus returns to the first response.

Tab reaches the response buttons. Enter or Space activates them. Escape within an open question has the same effect as Cancel.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `question` | string | empty | — | A single sentence describing the proposed action, for example “Delete Report.pdf?” Without a question, screen readers announce “Confirmation.” |
| `state` | string | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` offers the responses. `pending` indicates a response in transit and is set on activation. `waiting` means the submitted response awaits confirmation by another person. The response buttons are hidden and `waiting-text` appears below the clock icon. The application sets `waiting` and moves it to `accepted`, `declined`, or `expired`. The last three states show only the outcome. If the user declines here, the surface collapses (`hidden`). Focus, with a visible ring, returns to the control that asked the question, a nearby focusable target, or the next element on the page. A `declined` state set by the application without a local response remains visible. |
| `expires-at` | string | empty | — | ISO 8601 response deadline, for example `2026-12-01T18:00`. Once it passes, the question expires and emits `sf-confirm-expired` once. |
| `confirm-id` | string | empty | — | Application identifier for the question, such as a row or record ID. Returned in every event. |
| `disabled` | boolean | false | — | Keeps the primary response visible but blocks activation while another submission is in progress. Decline, Escape, and closing the dialog remain available. |
| `status` | string | empty | empty, `danger` | Effect of accepting (C13). Use danger for deletion or another irreversible action. The accept button then has a red fill and the decline button remains low-emphasis (C25). |
| `appearance` | string | `inline` | `inline`, `card`, `window` | `inline` places the question and buttons inside the row above its divider on the placement’s `surface-container` background, with `--sf-radius-2` corners, `--sf-space-1/2` vertical and `--sf-space-1` horizontal padding, or `--sf-space-1/2` on all sides on phones. It has no separate border. `card` uses a bordered, padded card. `window` supplies the contents of `sf-modal size="question"`. In a dialog with a header the dialog title supplies the question, so the component omits its own question line. On a standalone page the question appears first as a semibold level 4 dialog heading, `--sf-space-1` above the background. Consequences use a subtle background, with `consequence` on its own line. Page options, the name field (`require`), and start-aligned responses follow, with the filled destructive action first. |
| `consequence` | string | empty | — | In dialog mode, place a concluding statement such as “You cannot restore this site” or “The menu stays in the trash for 30 days” on its own line in medium weight at the end of the consequences panel. The statement and filled button communicate risk. The panel keeps its usual color. |
| `require` | string | empty | — | In dialog mode, specify the name the user must enter. The prompt reads “To confirm, enter &lt;name>.” The name appears as code, can be copied in one click, and can be pasted into the field. The filled accept button stays active. Activating it too early or pressing `Enter` in the field focuses the input and displays instructions below it. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Size step for both response buttons. Defaults to 1, the regular field and button size, unless the page sets another value. In a compact region (data-sf-density="compact"), responses automatically use one step smaller. |
| `accept-text` | string | — | — | Accept button label. When empty, defaults to “Confirm” in the page language. |
| `decline-text` | string | — | — | Decline button label. Defaults to “Cancel” in the page language. |
| `waiting-text` | string | — | — | Status text while the question awaits confirmation by another person in the `waiting` state. When empty, defaults to “Awaiting approval” in the page language. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a matching camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `open()` | object | Ask the question again and re-enable the responses. When an assembly asks the question, it receives `{accepted, reason, value}` as soon as the user responds or the deadline passes. |
| `answer(args: object)` | object | Respond programmatically. `answer({accepted: true})` accepts and `answer({accepted: false})` declines. Has no effect if the question is absent, closed, disabled, or the answer event is canceled. |
| `confirm()` | object | Respond yes, as if the user clicked the accept button. In markup, use `data-sf-action="<id>.confirm"`. |
| `cancel()` | object | Decline, as if the user clicked the decline button. In markup use `data-sf-action="<id>.cancel"`. Escape in an open question also declines. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [base interface](/en/guide/smart-components/model/#base-interface) for inherited events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | The user responded. Cancel the event to keep the question open. |
| `sf-confirm-expired` | `{ id: any }` | The `expires-at` deadline passed. Fires once per deadline. |

### Slots

Assign content to a slot with the `slot` attribute, for example `<p slot="description">…</p>`.

| Slot | Contents |
|:---|:---|
| `description` | Explanation below the question when the question alone is insufficient. Describe what will remain and what will be lost. |
| `options` | In dialog mode, an option the page collects with the response, for example a “Delete immediately, bypassing the trash” checkbox. Appears `--sf-space-2` below the consequences. |

### Variables

Public variable names are stable. Set their values on the element or any ancestor.

| Variable | Purpose |
|:---|:---|
| `--sf-confirm-gap` | Spacing between the question, explanation, and answers. |
| `--sf-confirm-inset` | Card padding (`appearance="card"`). |
| `--sf-confirm-radius` | Card corner radius. |
| `--sf-confirm-background-color` | Card fill. |
| `--sf-confirm-border-color` | Card border color. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-confirm>`, contract `smart.confirm` version `1.6.0` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases and requires an application connected through a port. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group. The component supplies its own name. Keyboard controls: `Tab`, `Enter`, `Space`, and `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |

## See also

- [Change confirmation](/en/smart/actions/confirm-change/) to show previous and proposed values.
- [Modal dialog](/en/smart/overlays/modal/) to pause the entire page for a question.
- Recipes: [Row selection and bulk actions](/en/recipes/remove/bulk-actions/) and [Deletion](/en/recipes/remove/delete/)