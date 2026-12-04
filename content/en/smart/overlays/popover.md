---
title: "Popover"
description: "Open a small panel beside a button for filters, settings, or a list, then return focus to the button on dismissal."
---

# Popover

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

A popover opens next to a button and can contain a filter, field settings, or a list of items to add. Press `Escape` or click outside to close it and return focus to the button. Use a [context menu](/en/smart/navigation/context-menu/) for actions on an object, a [dropdown](/en/smart/navigation/dropdown/) for choosing a form value, and a [modal dialog](/en/smart/overlays/modal/) for a task that requires the user’s full attention.

## Example

:::example {id="smart-components/popover/overview" label="Result"}
:::

## Markup

Place a button and a surface inside `<sf-popover>`.

```html
<sf-popover label="Filter by status">
  <sf-button slot="trigger" text="Status"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

Give the button `slot="trigger"` and the surface `slot="content"`. Both stay where the template renders them. Clicking anywhere on the button toggles the surface. Clicks inside the surface belong to its content.

The surface provides a background, corner radius, shadow, and scrolling when its content exceeds the available height. The content sets its own padding. The surface reserves `--sf-focus-room` (4 px) around the edges so it can scroll without clipping a focus ring.

## Variants

### Choosing an overlay

Tooltips, question-mark help controls, and popovers use the same positioning mechanism. They open beside their anchor, stay within the viewport, and close on `Escape`. Choose one based on its trigger and content.

| Task | Component | How it opens |
|:---|:---|:---|
| Give an icon button or number a short label or keyboard shortcut | [Tooltip](/en/smart/feedback/tooltip/) | Hover or focus, after half a second. On a phone, press and hold. |
| Explain a field label or setting | [Help mark](/en/smart/feedback/help-mark/) | Click a separate question-mark button beside the label. |
| Display a filter, settings, list, or form with several fields | `sf-popover` | Click the button. Focus can move into the panel and returns when it closes. |

Keep links and buttons out of tooltips. Put interactive content in a help mark or popover.

:::example {id="smart-components/popover/which" label="Tooltip, help mark, and popover"}
:::

### Placement

Set `placement` to position the surface relative to the button: `bottom-end` (the default), `bottom-start`, `top-start`, `top-end`, `inline-start`, or `inline-end`. Logical positions mirror in right-to-left layouts.

:::example {id="smart-components/popover/placement" label="Six placements"}
:::

The surface stays beside the button in the page flow. An ancestor with `overflow: hidden` will clip it. Leave room below the button or choose a different placement.

### Width

Without `width`, the surface takes the width of its longest line. Set a width such as `width="20rem"` when the panel contains a list of rows with different lengths.

:::example {id="smart-components/popover/width" label="Width"}
:::

## Behavior

### Opening and closing

Read or set the `open` attribute to inspect or change the surface’s visibility. From code, use `show()`, `close()`, or `toggle(force)`. Call `returnFocus()` to return focus to the button. Before opening, the popover fires a cancelable `sf-popover-open` event. Before closing, it fires a cancelable `sf-popover-close` with `{reason, unsaved}`. After opening, it fires `sf-popover-opened`. After closing, it fires `sf-popover-closed` with `{reason}`: `escape`, `outside`, `close` (the button was pressed again), or `api`.

By default, click outside or press `Escape` to close the surface. With `dismissible="false"`, both are disabled and the page calls `close()` itself, for example after a wizard step.

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

In this example, the search field receives focus when the surface opens, and the list is filtered when it closes.

:::example {id="smart-components/popover/focus-field" label="Focus the field on open" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## Accessibility

- Give the surface an accessible name. Set `label` on `<sf-popover>` to supply its `aria-label`. Use `surface-role` to choose `dialog` (the default), `menu`, `listbox`, or `group`. If you set `role` directly on `<sf-popover>`, the component moves it to the surface and logs a warning.
- Give the button an accessible name. The component sets `aria-expanded` and `aria-haspopup` from the surface’s state and role.
- Focus stays on the button when the surface opens. If users interact with the surface using the keyboard, move focus to the first field. Closing the panel returns focus to the button.
- `Escape` closes the innermost open layer first. For example, if a calendar or list is open in the popover, the first press closes only that control. A surface with `dismissible="false"` needs its own close button.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `placement` | string | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | Position relative to the button. Top, bottom, start, and end center the panel on the button. The -start and -end suffixes align the corresponding edges. Inline-start and inline-end correspond to start-start and end-start. Start and end follow writing direction. At the viewport edge, the surface shifts along the button or flips sides. |
| `label` | string | empty | — | Accessible name of the surface. Assistive technology announces a surface with a role but no label as unnamed. |
| `width` | string | empty | — | Surface width. If unset, the longest line determines the width, which can make a list of names excessively wide or uneven. |
| `offset` | string | empty | — | Gap between button and panel, as a token (var(--sf-space-1\/3)) or CSS length. When empty, the panel touches the button or leaves room for its arrow. |
| `arrow` | boolean | false | — | Draw an arrow pointing to the button. Off by default. A single filter applies the overlay shadow to the panel and arrow together. With an arrow, the panel itself does not scroll, and the default offset is the arrow’s reach (space 1/2) unless offset overrides it. |
| `dismissible` | boolean | true | — | Allow Escape and outside clicks to dismiss the panel. Consumers handling dismissal themselves can disable this and call close() when appropriate. |
| `surface-role` | string | `dialog` | `dialog`, `menu`, `listbox`, `group` | The surface’s role for assistive technology. Set this on sf-popover. The surface receives role and the trigger receives aria-haspopup. |
| `unsaved` | boolean | false | — | — |
| `open` | boolean | false | — | Surface visibility. Read or set the reflected attribute. |
| `anchor` | object | `null` | — | Anchor the surface to a control such as a chip, column heading, or cell instead of the trigger. Focus returns to the anchor on close, and clicking it while open dismisses the surface (`reason` `close`). Without an anchor, the surface opens beside its host and trigger. Property only. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. The built-in template is `default`. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `toggle(args?: object\|boolean)` | boolean | Toggle the panel or pass a boolean to force a particular state. |
| `show()` | boolean | Open the panel. |
| `close(args?: object)` | boolean | Close the panel. |
| `returnFocus()` | empty | Return focus to the trigger. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-popover-open` | empty object | Fires before opening via `show()`, `toggle()`, or the trigger. Cancel with `preventDefault()` to keep the surface closed and make the call return `refused`. After opening, the component fires `sf-popover-opened`. |
| `sf-popover-opened` | empty object | The surface has opened. Fires after `open` becomes `true` through `show()` or a direct setting on the page. |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Fires before closing via `close()`, `toggle()`, the trigger, Escape, or an outside click. Cancel with `preventDefault()` to keep the surface open. `detail.reason` identifies the cause. After closing, the component fires `sf-popover-closed`. |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Fires after `open` becomes `false`. `detail.reason` identifies the cause (`api` if the page set the property). |

### About the component

| | |
|:---|:---|
| Tag | `<sf-popover>`, contract `smart.popover` version `1.11.0` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product validation is pending, and the component may change in future releases. |
| Before the code loads | No placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/popover` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-popover` |

## See also

- [Context menu](/en/smart/navigation/context-menu/) — actions on an object.
- [Drawer](/en/smart/overlays/drawer/) — a side panel for the workspace.
- Recipe: [Notification list](/en/recipes/notify/notifications/)
