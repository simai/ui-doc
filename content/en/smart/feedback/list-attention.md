---
title: "Needs attention"
description: "List issues that need attention, most severe first, each with a status, text, and one action."
---

# Needs attention

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Use this list on an overview screen for server health, site checks, import or migration errors, upgrade readiness, storage integrity, or a summary of form errors. The heading gives the issue count. Each row shows a status, title, brief explanation, and one action, with the most severe issues first. The list can disappear entirely when there are no issues.

For a condition that requires immediate action across all pages, use an [alert bar](/en/smart/feedback/alert-bar/). For one message in the page flow, use an [alert](/en/smart/feedback/alert/).

## Example

:::example {id="smart-components/list-attention/overview" label="Health" preview=sandbox log_console=true log_open=false}
:::

## Markup

Supply issues as a server-rendered JSON block or through the `items` property. Place the list directly on the page. An enclosing card would occupy space even when the list disappears.

```html
<sf-list-attention label="Server health">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "shop.ru is down",
       "text": "12 minutes, HTTP 502", "action": {"label": "Restart", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "Certificate expires in 6 days",
       "action": {"label": "Renew", "href": "/sites/posuda/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

Issue fields:

| Field | | Value |
|:---|:---|:---|
| `id` | required | Host identifier for the issue, included in events. |
| `title` | required | Brief description of what happened. |
| `status` | | `error`, `warning`, `info`, or `success`. The alias `danger` means `error`. Other values map to `info`. |
| `text` | | One line of details below the title. |
| `action` | | `{label, href}` provides a link. `{label, event}` provides a button that dispatches an event. |

Items missing `id` or `title` are skipped. The component sorts, counts, and renders the list. The host runs the checks, handles actions, and replaces the entire list when an issue starts or clears.

## Variants

### Heading

`label`, `heading-level` • default “Needs attention,” level `3` • [reference](#attributes)

`label` sets the heading beside the issue count. It defaults to the localized “Needs attention.” Set `heading-level` from `2` to `6` to match the page outline.

:::example {id="smart-components/list-attention/heading" label="Default and custom heading" preview=sandbox}
:::

### Density

`data-sf-density` on the container • [density](/en/guide/size-and-type/density/)

The list inherits its container’s density. Use regular density in the page’s main column. For a sidebar or dashboard, set `data-sf-density="compact"` on the container so the text, icons, buttons, and rows shrink together with adjacent components.

:::example {id="smart-components/list-attention/sizes" label="Regular and compact density" preview=sandbox}
:::

## States

### No issues

`empty`, `empty-text` • default `none` • [reference](#attributes)

With `empty="none"`, an empty list renders nothing. With `empty="line"`, it displays a subdued line with a checkmark and “All is well” or the wording in `empty-text`.

:::example {id="smart-components/list-attention/empty" label="No issues" preview=sandbox}
:::

## Behavior

### Order

Issues appear in order of severity: error, warning, information, and success. Within a status they follow host order. The host can read the highest severity from `data-status` on the element and check whether the list is empty with `data-empty`.

In a column narrower than 360 px, the action moves below the text.

### Actions and events

Activating an action link dispatches `sf-list-attention-navigate` with `{id, status, href}`. A page router can cancel the event and handle navigation. Otherwise the browser follows `href`. Modified or middle clicks open the link normally without requesting navigation from the host.

Activating an action button dispatches `sf-list-attention-apply` with `{action, scope, ids, id, status}`. The `action` is the action’s `event`, `scope` is `entry`, and `ids` is `[id]`. The host handles the action and replaces the list. The opening example cancels and logs both links. Restart removes the issue from the list.

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## Accessibility

- The component is a page region named by its heading. Issues are exposed as a list.
- Each issue includes a status word before its title, such as “Error: …”. The icon reinforces this text.
- `Tab` visits the actions in order. `Enter` opens a link. `Enter` or `Space` activates a button.
- The list neither takes focus nor automatically announces new issues. The host can announce an issue when needed.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `label` | string | — | — | Heading, defaulting to the localized “Needs attention.” Summary badges beside it represent each severity level. |
| `heading-level` | integer | `3` | 2 to 6 | Heading level in the page outline. |
| `frame` | string | `card` | `card`, `none` | `card` (default) draws the list as a card with a fine border, surface corner radius, and header and footer bands. `none` renders a plain list with rows aligned to the page text. |
| `triage` | boolean | false | — | Each issue has a “⋯” menu with “Snooze for a day,” “Snooze for a week,” and, where permitted, “Don’t remind me.” Choosing one requests `snooze {id, until}` or `dismiss {id}`, then defers the issue with a notification whose Undo button dispatches `undo`. An issue with `help` has a menu even without this setting, containing only “About this check.” |
| `dismissible` | boolean | false | — | Grants the user permission to dismiss issues (“Don’t remind me”). Only the page can grant it. An item with `dismissible: false` withdraws permission for that item. Setting `dismissible: true` on an item grants nothing. |
| `checked-at` | string | empty | — | Time of the last check (ISO timestamp or milliseconds). The footer shows “Checked 5 minutes ago,” “at 14:05,” or “November 9 at 14:05,” with a Check again button that dispatches `recheck`. An empty row reads “All is well · checked …”. |
| `limit` | integer | `5` | 0 or greater | Maximum visible rows. Show the rest via “All issues (N)” with `more-href` or “Show all (N)” in place. `0` shows all rows. Grouped mode always shows all rows. |
| `more-href` | string | empty | — | Page containing all issues. “All issues (N)” in the footer links there and dispatches a cancelable `all {href}` request. |
| `group` | string | `none` | `none`, `severity` | `severity` displays a complete checks page. Expandable groups for errors, warnings, and recommendations start open. Passed checks start collapsed. An aligned column lists counts of affected objects, and the heading shows the check time. |
| `empty` | string | `line` | `none`, `line` | When empty, `line` (default) shows the heading and one subdued checkmarked `empty-text` row. With `checked-at`, the row includes “· checked …” and a Check again button. `none` renders nothing and takes no space. |
| `empty-text` | string | — | — | Text for the subdued row when `empty="line"`. Defaults to the localized “All is well.” |
| `items` | list | `[]` | — | Issues requiring attention, each with `{id, status error\|warning\|info\|success, title, text?, object?: {label, href?}, since?, source?, affected?, help?, dismissible?, action?: {label, href} or {label, event}}`. `object` names the affected object and links to it if it has `href`. `since` is an ISO timestamp or milliseconds used to show duration. `source` identifies the section or check, `affected` counts affected objects in grouped mode, and `help` adds a check reference to the “⋯” menu. An item can withdraw dismissal permission with `dismissible: false`. Only the application can grant it. Supply the property or server-rendered JSON and replace the complete list when issues change. Issues are ordered by severity (`error`, `warning`, `info`, `success`), then oldest first when `since` is set, then by application order. Items without `id` or `title` are skipped. Unknown statuses map to `info`. |
| `passed` | list | `[]` | — | Passed checks in grouped mode, as strings or `{id?, title, text?}` objects. They appear in a collapsed group after the issues. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes on the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

No public methods.

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | The user activated the item’s action link (`action`), object link (`object`), or “About this check” link (`help`) in the “⋯” menu. The event includes `{id, href}`. A router can cancel the request and navigate. Otherwise the browser follows `href`. Modified and middle clicks follow normal browser behavior without sending a request. |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | The user activated an action button without `href`. `action` comes from its `event` and `ids` contains the issue’s `id`. The host performs the action, such as restarting a task or opening a dialog, and replaces the list. |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | The user chose a one-day or one-week snooze from the “⋯” menu. `until` is an ISO timestamp one or seven days ahead. Cancel the request to keep the issue in place. Otherwise the issue is deferred immediately and a notification offers Undo. The application stores the choice and excludes the item until the snooze expires. |
| `sf-list-attention-dismiss` | `{ id: string }` | The user chose “Don’t remind me” where `dismissible` allows it. Canceling the request leaves the item unchanged. Otherwise it is deferred with an Undo notification. The application persists the choice. |
| `sf-list-attention-undo` | `{ id: string, action: string }` | The user chose Undo in a snooze or dismissal notification (`action` is `snooze` or `dismiss`). The item returns to the list and the application clears the saved choice. |
| `sf-list-attention-recheck` | empty object | The user activated Check again, available when `checked-at` is set. The application reruns the checks and updates `items` and `checked-at`. |
| `sf-list-attention-all` | `{ href: string }` | The user activated “All issues (N).” With `more-href`, the link sends a request first, which a router can cancel. Without it, “Show all (N)” reveals all rows in place unless canceled. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-list-attention>`, contract `smart.list-attention` version `1.4.5` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a named page region. Tab visits each item’s object link, action, and “⋯” button, then Check again and All issues in the footer. Enter follows links. Enter or Space activates buttons. In the menu, arrow keys move selection, Enter selects, and Escape closes it and restores focus. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-attention` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-attention` |

## See also

- [Alert bar](/en/smart/feedback/alert-bar/) for a condition requiring immediate action above the page header.
- [Alert](/en/smart/feedback/alert/) for one message in the page flow.
- [Empty state](/en/smart/feedback/empty-state/) for a region with no data.
- Recipes:  [Dashboard](/en/recipes/notify/dashboard/)
