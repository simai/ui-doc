---
title: "Toast"
description: "Briefly report the result of an action above the interface without interrupting the user."
---

# Toast

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

A toast gives short feedback on a user action, such as “Changes saved” or “File deleted — Undo.” It appears in a corner of the screen and can disappear automatically.

For a page or section condition that persists until resolved, use an [alert](/en/smart/feedback/alert/). For product-wide status above the header, use an [alert bar](/en/smart/feedback/alert-bar/). For a decision required before work continues, use a confirmation dialog.

See [Toast](/en/components/feedback/toast/) for class-based messages without a smart element and for the page notification region provided by `SF.notify`.

## Example

:::example {id="smart-components/toast/overview" label="Result"}
:::

## Markup

A toast needs a heading. Add supporting text, an icon, or an action as needed:

```html
<sf-toast status="success" icon="check_circle" heading="Changes saved"
  supporting-text="The new version is available to project members."></sf-toast>
```

`heading` summarizes the result, `supporting-text` adds regular-size body text, and `icon` supplies a decorative icon.

## Variants

### Status

`status` • default `neutral` • [reference](#attributes)

`status` accepts the shared values `neutral`, `info`, `success`, `warning`, and `error`. Choose the status that matches the message. To display an icon, set `icon` separately.

:::example {id="smart-components/toast/status" label="Toast statuses"}
:::

## Behavior

### Duration

By default a toast stays until dismissed. Set `duration` for a lifetime in milliseconds. The timer pauses while the pointer or keyboard focus is inside the message. Omit `duration` for a toast with an action so the user has time to activate it.

```html
<sf-toast status="success" heading="Link copied" duration="5000" role="status"></sf-toast>
```

### Action and dismissal

`action-text`, `action`, `actions-layout`, `closable` • [reference](#attributes)

`action-text` displays an action button, and `action` supplies the value sent in the event. The tonal button uses the toast’s status tone. Reserve toast actions for nondestructive operations. Confirm deletion in a dialog, then offer Undo in the toast.

A single action stays beside the text while the toast is wider than 20rem and moves below at narrower widths. Set `actions-layout="under"` to keep it below at any width. Adding a second action (`secondary-action-text`) always places both buttons below the text.

The toast text can include one “Learn more” help link. Use buttons for other actions.

:::example {id="smart-components/toast/actions" label="Action beside or below the text" log="sf-toast-action sf-toast-close" log_open=false}
:::

Activating the action dispatches `sf-toast-action` with `detail.action`. Dismissing the toast dispatches `sf-toast-close` and removes the element. The application implements the action.

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('Message dismissed'));
```

In the example, Undo restores the deleted file to the list while the toast is visible.

:::example {id="smart-components/toast/undo" label="Undo deletion" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"` removes the close button. Only the timer or the `close()` method can dismiss the toast.

### Placement

Report action outcomes through [`SF.notify`](/en/guide/functions/actions/notify/). Each page has one notification region above any open modal. Use a custom `<sf-toast>` container when the application controls the placement and set of messages.

Each toast represents one message. The application container controls screen position, order, and the number of visible toasts. A typical container is a fixed column in a screen corner: `fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2`. Use `append()` to add messages. They remove themselves when dismissed or when `duration` expires.

The example uses a 12rem-high frame in place of the screen. Its `contain: layout` establishes the frame as the fixed container’s boundary, so the toast sits in its corner. On a page, omit the wrapper to use the viewport corner.

:::example {id="smart-components/toast/container" label="Placement"}
:::

An open modal sits above `z-9`, so a toast in a custom container would appear beneath it. When using such a container, show the modal action’s result after `close()`. You can call `SF.notify` while a modal is open because its region sits above the modal.

## Accessibility

- Dynamically inserted messages need a live region. For reliable announcements, keep an empty `role="status"` container in the page from initial load, as in the example. Insert the toast into it without giving the toast a separate role. Some screen readers miss content inserted at the same time as the live region. Without a persistent container, set `role="status"` on the toast for routine feedback or `role="alert"` for an urgent error. A toast present on initial load needs no live region role.
- `close-label` overrides the close button’s localized accessible name (“Close message” in English). Supply it only to change the wording.
- Keep required steps and important information outside disappearing messages. The timer pauses on focus and hover, but may expire before the user reaches the toast.
- Action and close buttons are native buttons in the regular `Tab` order.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `status` | string | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Semantic color, such as `success` or `error`. The aliases `default` and `primary` mean `neutral` and `info`, respectively. |
| `icon` | string | empty | — | Optional decorative icon name. |
| `heading` | string | empty | — | — |
| `supporting-text` | string | empty | — | Brief supporting text in the regular body size. |
| `action-text` | string | empty | — | Visible label of the first optional action button. With action-href and no second action, it becomes a link to that address. |
| `action` | string | `action` | — | Stable action value sent in sf-toast-action. |
| `action-href` | string | empty | — | URL for a single navigation action such as Open, View, or Learn more. If supplied without a second action, the action becomes a link (&lt;a&gt; with button classes in the action position). It navigates normally and dispatches sf-toast-action. |
| `secondary-action-text` | string | empty | — | Visible label for a second action. Both actions become buttons below the text, and action-href has no effect. |
| `secondary-action` | string | `secondary` | — | Stable value of the second action sent in sf-toast-action. |
| `actions-layout` | string | `auto` | `auto`, `under` | auto places the action beside the text when space allows and below on narrower toasts. under always places it below, which suits long messages. Other values fall back to auto. |
| `closable` | boolean | true | — | Displays an explicitly labeled close action. |
| `close-label` | string | — | — | Accessible name of the close action. Empty uses the page language (“Close message” in English). |
| `duration` | number | `0` | 0 or greater | Explicit lifetime in milliseconds. Zero keeps the message open until dismissed. |
| `role` | string | empty | empty, `status`, `alert` | Live region role for dynamically inserted feedback only. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes on the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `close()` | object | Same as dismiss: dispatches sf-toast-close and removes the toast. |
| `show(args?: object\|string)` | object | The show action. |
| `setState(nextState: object)` | object | Writes each key as a kebab-case attribute. false, null, undefined, or an empty value removes it. true sets an empty attribute. Other values are converted to strings. |
| `onAction(handler: function, options?: object\|boolean)` | object | Adds an sf-toast-action handler called with (action, detail, event). Nonfunction handlers are ignored. |
| `onClose(handler: function, options?: object\|boolean)` | object | Adds an sf-toast-close handler called with (detail, event). Nonfunction handlers are ignored. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-toast-action` | `{ action: string }` | Dispatched once when an enabled optional action is activated. |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Fires once before a scripted dismissal. |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |

### About this component

| | |
|:---|:---|
| Tag | `<sf-toast>`, contract `smart.toast` version `1.4.10` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a status region. The component supplies its name. Keyboard: `Tab`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/toast` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-toast` |

## See also

- [Toast](/en/components/feedback/toast/) in class-based markup without a smart element.
- [Alert](/en/smart/feedback/alert/) for a message that stays in the page flow.
- Recipes:  [Checkout](/en/recipes/edit/checkout/), [Delete](/en/recipes/remove/delete/), [Settings form](/en/recipes/edit/settings-form/)
