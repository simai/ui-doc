---
title: "Change confirmation"
description: "Present a proposed change with its previous and proposed values, a primary Confirm action, a deadline, and the outcome."
---

# Change confirmation

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

A change confirmation presents a proposed change for approval. It shows the previous and proposed values, a filled Confirm button, a low-emphasis Decline button, and a response deadline. After the user responds, only the outcome remains. Use it for an assistant’s suggestion, a colleague’s edit, or an import awaiting approval. Clicking a button emits an event. The application applies the change.

If the user does not need a before-and-after comparison, such as when confirming deletion within a row, use [Confirmation](/en/smart/actions/confirm/).

## Example

:::example {id="smart-components/change-confirm/overview" label="Rename a section: previous and proposed values"}
:::

## Markup

- `heading` names the change and defaults to “What will change.” Set `heading-level` to the heading level appropriate to the card’s position on the page.
- `changes` lists `{label, before, after}` entries. Use JSON for the attribute or an array for the property. The property takes precedence. Values are text. An empty value is announced as “empty.”
- `change-id` identifies the change in the application. Every event returns this identifier.
- The `description` slot adds a line below the heading for details such as a code or the person proposing the change.

## Variants

### Without values

For a change without values to compare, such as deletion, show just the heading and response buttons. Use `accept-text` and `decline-text` to change their labels.

:::example {id="smart-components/change-confirm/no-values" label="Deletion: heading and two responses"}
:::

### Destructive change

`status` • [reference](#attributes)

The accept action always uses a filled primary button. Decline uses a low-emphasis style. Set `status="danger"` for deletion or another irreversible change to display a filled red accept button. The line below the buttons shows the deadline and then the outcome.

:::example {id="smart-components/change-confirm/danger" label="Regular and destructive changes"}
:::

## States

### Pending and disabled

Clicking a response puts the card in the `pending` state. The buttons disappear to prevent duplicate responses and the status line explains what is happening. Use `disabled` to keep the choices visible while blocking activation of the primary action, for example while another submission is pending.

:::example {id="smart-components/change-confirm/state-pending" label="Pending response and disabled actions"}
:::

### Outcome

After receiving the response, the application sets `state` to `accepted` or `declined`. If delivery fails, restore `open`. Once `expires-at` passes, an open card becomes `expired` and emits `sf-confirm-change-expired` once.

:::example {id="smart-components/change-confirm/state-outcome" label="Accepted, declined, and expired"}
:::

## Usage

### Responses and events

The `sf-confirm-change-answer` event carries `{id, accepted}`. The `id` is the `change-id` value. The `accepted` flag is `true` for yes and `false` for no. The application applies or declines the change and sets the outcome. Call `preventDefault()` to keep the question open. To respond programmatically, use `answer({accepted: true})` or `answer({accepted: false})`.

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## Accessibility

- The card is a region named by its heading. A description list announces values in context, for example “Name: previously News, proposed Events.”
- Both response controls are native buttons (`Tab`, `Enter`, `Space`).
- The status line is a polite live region. When activation removes the buttons, focus moves to the status line. If the application cancels the event, focus returns to the first response.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `heading` | string | empty | — | Name of the change. Without it, the card is named “What will change.” |
| `heading-level` | string | `3` | `2`, `3`, `4`, `5`, `6` | Heading level appropriate to the card’s position on the page. |
| `state` | string | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` offers the responses. `pending` indicates a response in transit and is set on activation. `waiting` means the submitted response awaits confirmation by another person. The response buttons are hidden and `waiting-text` appears below the clock icon. The application sets `waiting` and moves it to `accepted`, `declined`, or `expired`. The last three states show only the outcome. If the user declines here, the surface collapses (`hidden`). Focus, with a visible ring, returns to the control that asked the question, a nearby focusable target, or the next element on the page. A `declined` state set by the application without a local response remains visible. |
| `expires-at` | string | empty | — | ISO 8601 deadline. Until the deadline, the status line uses sf-time to show when the user can respond, for example “Confirm by 11:30 PM” or “Confirm by tomorrow, 10:00 AM.” A tooltip gives the exact time and time zone. Once the deadline passes, an open card becomes expired and emits `sf-confirm-change-expired` once. |
| `change-id` | string | empty | — | Application identifier for the change, returned in every event. |
| `disabled` | boolean | false | — | Keeps the primary response visible but blocks activation while another submission is in progress. Decline, Escape, and closing the dialog remain available. |
| `status` | string | empty | empty, `danger` | Effect of accepting (C25, as in sf-confirm). For deletion or another irreversible action, `danger` displays a filled danger button. Otherwise the accept button uses the filled `primary` style (C183 (6)). Decline remains a low-emphasis action in both cases. |
| `accept-text` | string | — | — | Accept button label. When empty, defaults to “Confirm” in the page language. |
| `decline-text` | string | — | — | Decline button label. When empty, defaults to “Decline” in the page language. |
| `waiting-text` | string | — | — | Status text while the change awaits confirmation by another person in the `waiting` state. When empty, defaults to “Awaiting approval” in the page language. |
| `changes` | list of objects | `[]` | — | Values as JSON for use in markup. A property set in a script takes precedence. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | `default` | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a matching camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `open()` | object | Ask the question again and re-enable the responses. When an assembly asks the question, it receives `{accepted, reason, value}` as soon as the user responds or the deadline passes. |
| `answer(args: object)` | object | Respond programmatically: `accepted` set to true confirms the change and false declines it. The operation is rejected if the card is closed, disabled, or the response is canceled. |
| `confirm()` | object | Respond yes, as if the user clicked the accept button. In markup, use `data-sf-action="<id>.confirm"`. |
| `cancel()` | object | Activate the decline action. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [base interface](/en/guide/smart-components/model/#base-interface) for inherited events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | The user responded. Cancel the event to keep the question open. |
| `sf-confirm-change-expired` | `{ id: any }` | An open card passed its `expires-at` deadline. Fires once for each deadline. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-confirm-change>`, contract `smart.confirm-change` version `1.11.0` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases and requires an application connected through a port. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a page region. The component supplies its own name. Keyboard controls: `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
