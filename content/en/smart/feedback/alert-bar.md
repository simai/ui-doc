---
title: "Alert bar"
description: "Display a full-width bar above the page header for errors, warnings, and notices that need attention now."
---

# Alert bar

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

An alert bar spans the page above the site or admin header. Use it for conditions requiring action now, such as a nearly full disk, a failed backup, an unresponsive site, or an available update. One bar holds all such notices, adopts the color of the most severe, and shows that notice first.

For news that needs no action, use a [toast](/en/smart/feedback/toast/). For a message in the page flow, use an [alert](/en/smart/feedback/alert/).

## Example

:::example {id="smart-components/alert-bar/overview" label="Alerts" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Markup

Place one bar above the page header. Supply the notices using a server-rendered JSON block or the `items` property:

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "Disk usage: 98%.",
       "source": "Server", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "Free up space", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "The latest backup of shop.ru failed.",
       "action": {"label": "View backups", "href": "/backups/"},
       "acknowledge": {"label": "Read"}}
    ]}
  </script>
</sf-alert-bar>
```

Notice fields:

| Field | | Value |
|:---|:---|:---|
| `id` | required | Host identifier for the condition, included in every event. |
| `level` | required | `error`, `warning`, or `info`. |
| `text` | required | What happened, in one sentence. |
| `source` | | The source, such as “Server” or “Storefront.” |
| `time` | | When the condition began, in ISO 8601 format. Times within the last day appear as relative text such as “5 minutes ago.” Earlier times show a date and time. |
| `action` | | `{label, href}` for a single action link. |
| `acknowledge` | | `{label}` for an acknowledgment button. The default label means “Read.” |
| `dismissible` | | `false` prevents dismissal of a warning or informational notice. |

An empty list hides the bar. When a condition starts or ends, the host supplies the entire list again.

## Variants

### Level

The notice’s `level` sets its meaning and color: `error`, `warning`, or `info`. The bar takes the color of the first notice after sorting.

:::example {id="smart-components/alert-bar/levels" label="Severity levels" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### Size

`size` • default `1/2` • [reference](#attributes)

`size` selects the size step. The default `1/2` fits above an admin header. Use `1` on site pages with larger type. The text line, icon, buttons, and padding scale together.

:::example {id="smart-components/alert-bar/sizes" label="Size steps 1/2 and 1" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## States

### Minimized

`minimized` • [reference](#attributes)

A bar containing an error can only be minimized, leaving a thin strip that retains the color and notice count. Activate the strip to expand it. Set `minimized` to start with the bar minimized, for example when restoring a user’s choice after navigation. A newly reported error automatically expands the bar.

:::example {id="smart-components/alert-bar/state-minimized" label="Minimized" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Behavior

### Ordering multiple notices

The bar sorts errors first, followed by warnings and informational notices. Within each level it sorts newer `time` values first. The bar displays the first notice. If others remain, a “More N” button after the actions shows how many are hidden. It opens the remaining notices below the bar, each with its own action, acknowledgment, and close control. Use the same button (now “Collapse list”) or `Escape` to close the list and return focus to the button. There are no paging arrows.

When the bar itself is narrower than 38rem (608 px), the icon, text, and close control occupy the first line. Actions and “More N” move below the text. Each action stays as wide as its label: the message text wraps first, then the actions move to their own row.

### Dismissal

- A **warning** is dismissed for one day. `sf-alert-bar-close` carries `hide: "day"`.
- An **informational notice** is permanently dismissed with `hide: "always"`.
- An **error** cannot be dismissed. Its button minimizes the whole bar.

A dismissed or acknowledged notice disappears immediately. The host stores the user’s choice and omits that notice from the next list. The bar stores nothing.

### Events

All events bubble and cross shadow DOM boundaries.

| Event | `detail` | When |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{id, level, href}` | The action link was activated. The event is cancelable. By default, the browser follows `href`. A page router can cancel the event and handle navigation. |
| `sf-alert-bar-acknowledge` | `{id, level}` | The user acknowledged the condition. Cancelable. |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | The notice was dismissed. `hide` is `day` or `always`. `reason` is `close` for the button or `api` for `close()`. Cancelable. |
| `sf-alert-bar-minimize` | `{minimized}` | A bar containing an error was minimized (`true`) or expanded (`false`). |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### Dismiss from a script

`close(id)` dismisses a notice in the same way as its button, with `reason: "api"`. It returns `{outcome: 'applied'}` or `{outcome: 'refused', reason}`. The reasons are `missing` for an unknown notice, `danger` for an error or a notice with `dismissible: false`, and `prevented` if the page canceled the event.

## Accessibility

- The bar is a region named by `label`. When omitted, the name defaults to the localized “Important notices.”
- The bar never takes focus automatically. Screen readers do not announce a bar rendered with the initial page. For later notices, new errors are announced immediately (`role="alert"`) and other levels politely (`role="status"`).
- Controls are native buttons and links in the usual `Tab` order. If dismissing a notice removes the focused control, focus moves to the next control in the bar.
- Describe what happened in the notice text so color is not the only cue.
- Motion is disabled with `prefers-reduced-motion: reduce`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `size` | string | `1/2` | `1/2`, `1` | Size step for text, icons, buttons, and padding. Use `1/2` above the admin header or `1` on a site page with larger text. |
| `label` | string | — | — | Region name. Defaults to the localized “Important notices.” |
| `minimized` | boolean | false | — | Minimizes an error bar to a thin strip showing the notice count. Activate it to expand. Only bars whose highest severity is error can be minimized. A page can restore the previous state. A new error expands the bar. |
| `items` | list | `[]` | — | Current notices, each `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}`. The `level` is `error`, `warning`, or `info` (legacy `danger` means `error`). Supply the property or a server-rendered JSON block. Replace the entire list when notices start or end. Errors appear first, followed by warnings and informational notices, newest first by ISO 8601 `time` within each level. The bar takes the first item’s color. `dismissible: false` prevents dismissal of warnings or informational notices. An error can only be minimized. |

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
| `close(args: object\|string)` | object | Dismisses the item with this `id` and dispatches `sf-alert-bar-close` with `reason: api`. Refusal reasons: `missing` for an unknown item, `danger` for an error or an item with `dismissible: false`, and `prevented` if the page canceled `sf-alert-bar-close`. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | The user activated a notice’s action link. A router can cancel the event and navigate, otherwise the browser follows `href`. Modified clicks and middle clicks follow normal browser link behavior without requesting navigation from the page. |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | The user acknowledged an item. The application records that the condition was seen for everyone affected until it occurs again. Unless canceled, the item disappears until the application supplies the list again. |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | The user dismissed an item (`reason: close`) or the page called `close(id)` (`reason: api`). Warnings are hidden for one day and informational notices indefinitely. The application stores this choice and omits the item from the next list. The item disappears immediately. Errors cannot be dismissed. |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | An error bar was minimized (`minimized: true`) or expanded (`false`) by the user or, for expansion, by a new error. Fires after the change. The page can persist the state and set `minimized` on the next page. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-alert-bar>`, contract `smart.alert-bar` version `1.8.0` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | A block skeleton occupies the component’s space while its code loads (the server writes `data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a region with a name supplied by the component. Tab reaches the action link, acknowledgment, displayed item’s timestamp tooltip, “More N,” and the close or minimize button. In the expanded list it then reaches each row’s action, acknowledgment, and close button. Row timestamps are plain text without a tab stop. `Enter` or `Space` activates buttons and `Enter` follows an action link. Escape anywhere in the bar or list closes the list and returns focus to “More N.” |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert-bar` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert-bar` |

## See also

- [Alert](/en/smart/feedback/alert/) for a message in the page flow.
- [Toast](/en/smart/feedback/toast/) for brief feedback above the interface.
- Recipes:  [System bar](/en/recipes/notify/system-bar/)
