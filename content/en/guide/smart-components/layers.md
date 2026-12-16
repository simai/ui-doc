---
title: "Windows and panels"
description: "Learn how dialogs, panels, popovers, menus, dropdowns, and toasts share a layer stack, manage focus, report why they closed, and request confirmation."
---

# Windows and panels

Dialogs, side panels, popovers, menus, dropdowns, and toasts appear above the page. SIMAI Framework Core manages them in a shared stack. This page explains how layers handle focus, how to tell why a layer closed, and how an assembly rule can ask the user for a decision.

## One layer stack

Each component that appears above the page registers with the **document’s layer stack** and declares its behavior:

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| Field | Meaning |
|:---|:---|
| `kind` | `modal` for a dialog, `panel` for a panel, `surface` for a popover, or `toast` for a notification |
| `locks-page` | Locks page scrolling |
| `traps-focus` | Keeps keyboard focus inside the layer |

- The stack assigns each layer a z-index from the same token scale, in the order the layers open. The most recently opened layer is on top.
- Only the top layer handles Escape, clicks outside the layer, and Tab. Layers below it ignore these interactions.

## Preserving the host context

When a layer renders outside its host through a portal at the end of `body`, it carries over:

- The host’s resolved `lang` and `dir`.
- The theme from the nearest ancestor that sets one.
- The computed values of the public CSS variables declared by the host.

The layer uses the same appearance, language, and writing direction it would have at the host’s location. If it declares `locks-page`, it still locks page scrolling.

## Focus

A layer with `traps-focus`:

- Moves focus inside when it opens.
- Keeps Tab and Shift+Tab inside while it is the top layer.
- On close, restores focus to the element that was active when the layer opened. If that element no longer exists, focus goes to the new top layer, then falls back to the nearest page landmark or, finally, `body`.

Closing a layer below the top of the stack leaves focus in place.

## Close reasons

Before closing, a layer dispatches a **cancelable request**, `<tag>-close {reason, unsaved}`. After it closes, it dispatches `<tag>-closed {reason}`.

| `reason` | What triggered the close |
|:---|:---|
| `close` | The layer’s close button |
| `escape` | The Escape key |
| `outside` | A click on the backdrop or outside the layer |
| `cancelled` | An explicit cancel action |
| `api` | An action invoked by a rule or script |

- `unsaved` comes from the layer’s `unsaved` setting. Set it on the page or bind it to a key that tracks whether the form has changed.
- `dismissible: false` disables closing with Escape or an outside click. Explicit actions remain available.
- In a panel, `cancel` becomes `close {reason: cancelled}`.

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('Close without saving your changes?')) {
    event.preventDefault();
  }
});
```

## Ask the user

The `ask` rule step opens a layer and waits for it to close. It receives an answer in the form `{accepted, reason, value}`.

- `accepted` is true only when the user invokes the layer’s confirmation action through the `confirm` role in its footer or a button with `data-sf-action="<id>.confirm"`.
- The step stores the answer in its key and preserves the chain of causes. The rule can then check the answer, for example with `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`.

```html
<sf-modal id="ask-delete" heading="Delete record?">
  <p slot="content">This record will be permanently deleted.</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">Delete</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">Cancel</span>
    </button>
  </div>
</sf-modal>
```

## See also

- [Rules](/en/guide/smart-components/rules/) walks through an example with `ask`.
- [On the page](/en/guide/smart-components/page/) covers cancelable requests and `data-sf-action`.
- [Accessibility](/en/guide/smart-components/accessibility/) describes keyboard actions.
