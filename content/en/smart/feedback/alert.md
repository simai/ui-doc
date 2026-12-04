---
title: "Alert"
description: "Display a persistent message in the page flow with a status, text, up to two actions, and a dismiss button."
---

# Alert

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

An alert stays on the page until dismissed. Use it to warn about an upcoming action, flag a form error, or report the result of a check. For brief feedback that appears above the interface and disappears automatically, use a [toast](/en/smart/feedback/toast/).

The element uses the [alert classes](/en/components/feedback/alerts/). You can also use these classes for static markup without JavaScript.

## Example

:::example {id="smart-components/alert/overview" label="Warning and success" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## Markup

Give the alert a status and a heading:

```html
<sf-alert status="info" heading="Update available"
  supporting-text="Save your changes before refreshing the page."></sf-alert>
```

Use `heading` for a short summary and `supporting-text` for the explanation in regular body text. The `supporting-text` slot accepts markup, such as a help link at the end:

```html
<sf-alert status="warning" heading="Message could not be delivered">
  <span slot="supporting-text">Check the address. <a href="/help/mail">How to do this</a></span>
</sf-alert>
```

## Variants

### Status

`status` • default `neutral` • [reference](#attributes)

Set `status` to the meaning of the message: `neutral`, `info`, `success`, `warning`, or `error`. Each status supplies an appropriate icon.

:::example {id="smart-components/alert/status" label="Alert statuses"}
:::

### Appearance

`appearance` • default `default` • [reference](#attributes)

`appearance` controls how the message stands out. Use `default` for a fill and border, `outlined` for a border only, or `flat` for a fill when the surrounding container supplies the boundary.

:::example {id="smart-components/alert/appearance" label="Alert appearances"}
:::

### Anatomy

`icon`, `action-text`, `secondary-action-text` • [reference](#attributes)

Only the heading is required. Use `icon` to replace the status icon or `icon="none"` to hide it. Set `action-text` for a primary action button, `secondary-action-text` for a secondary one, and `closable` for a close button.

:::example {id="smart-components/alert/composition" label="Parts of an alert"}
:::

### Actions beside or below text

`actions-layout` • default `auto` • [reference](#attributes)

With the default `auto` layout, action buttons sit beside the text when space allows and below it at narrower widths. Set `actions-layout="under"` for long explanations or two buttons that should always sit below the text. The space below the last button matches the space above the status icon.

The alert text may contain one help link, such as “Learn more.” Use buttons for other actions.

:::example {id="smart-components/alert/actions-layout" label="Button beside or below the text"}
:::

## Behavior

### Actions

`action` and `secondary-action` set the values of the action buttons (defaults: `action` and `secondary`). Activating one dispatches a bubbling `sf-alert-action` event with the button value in `event.detail.action`. The application handles the action and the message stays open.

### Dismissal

The close button dispatches `sf-alert-close` with `event.detail.reason` set to `close` for a button or `api` for a scripted dismissal. The element is removed after the exit animation, or immediately with reduced motion enabled. Call `preventDefault()` to keep it open. Use `close()` to dismiss it from a script.

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)` passes the action value, `detail`, and event to the handler. `onClose(handler)` passes `detail` and the event.

:::example {id="smart-components/alert/actions" label="Action and dismissal" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### Create from a script

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: 'Could not save',
  supportingText: 'Check your connection and try again.',
  role: 'alert',
});
form.prepend(alert);
```

## Accessibility

- An alert present on initial load is ordinary text and needs no live region role. For a dynamically inserted alert, use `role="status"` for routine feedback or `role="alert"` for an urgent error so a screen reader announces it.
- The icon is decorative. Start `heading` with words that convey the message independently of its color.
- The action and close buttons are native buttons in the usual `Tab` order. The close button has a localized accessible name (“Close alert” in English). Use `close-label` to override it.
- If focus was inside the dismissed alert, return it to a logical location such as the associated field. The component does not move focus automatically.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `status` | string | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Semantic color: `neutral`, `info`, `success`, `warning`, or `error`. The aliases `clear` and `danger` mean `neutral` and `error`, respectively. |
| `appearance` | string | `default` | `default`, `outlined`, `flat` | One of three appearances: default uses a border and status fill, outlined uses the border only, and flat uses the status fill without a border, raised with a card shadow. |
| `icon` | string | empty | — | Overrides the default status icon. Use `none` to hide it. |
| `heading` | string | empty | — | — |
| `supporting-text` | string | empty | — | Additional body text at the regular font size. |
| `action-text` | string | empty | — | Visible label for the optional primary action. |
| `action` | string | `action` | — | Stable action value passed to sf-alert-action. |
| `secondary-action-text` | string | empty | — | Visible label for the optional secondary action. |
| `secondary-action` | string | `secondary` | — | Stable secondary action value passed to sf-alert-action. |
| `actions-layout` | string | `auto` | `auto`, `under` | With auto, actions appear beside the text when space allows and below it on narrower alerts. With under, they always appear below, which suits long text. Other values fall back to auto. |
| `closable` | boolean | false | — | Displays an explicitly labeled close action. |
| `close-label` | string | — | — | Accessible name for the close action in the page language. When empty, the component uses the localized default (“Close alert” in English). |
| `aria-label` | string | empty | — | — |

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
| `onAction(handler: function, options?: object\|boolean)` | object | Adds an sf-alert-action handler that receives (action, detail, event). Returns the element. |
| `onClose(handler: function, options?: object\|boolean)` | object | Adds an sf-alert-close handler that receives (detail, event). Returns the element. |
| `dismiss()` | object | Dispatches sf-alert-close and removes the alert from the DOM after the fade-out, or immediately with reduced motion. Returns the element. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-alert-action` | `{ action: string }` | An action button ([data-action] or [data-alert-action]) inside the alert was activated. Bubbles with composed: true. Not cancelable. The alert stays visible. |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | The close button or a call to `close()` or `dismiss()` requests dismissal. The event bubbles and is composed and cancelable. Call `event.preventDefault()` to keep the alert open. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-alert>`, contract `smart.alert` version `1.5.5` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | A block skeleton occupies the component’s space while its code loads (the server writes `data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a status region. The component supplies its name. Keyboard: `Tab`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert` |

## See also

- [Alerts](/en/components/feedback/alerts/) in class-based markup.
- [Toast](/en/smart/feedback/toast/) for temporary messages above the interface.
- Recipes:  [Choice cards](/en/recipes/find/choice-cards/), [Dialog form](/en/recipes/edit/dialog-form/), [Brand theme](/en/recipes/edit/brand-theme/), [Save and errors](/en/recipes/edit/save-and-errors/), [Order status](/en/recipes/progress/order-status/)
