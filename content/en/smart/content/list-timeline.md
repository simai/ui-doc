---
title: "Timeline"
description: "Display a short event history along a vertical line, grouped by day, for recent activity, audit logs, or record history."
---

# Timeline

:badge[sf-list-timeline]{value=1.7.0 variant=outline scheme=on-surface size=1/2}

Use a timeline for a short history read from the top, such as server activity, an audit log, record history, notifications, or task history. Each event sits on a vertical line with a status marker, title, time, author, and description. Events from one day share a heading. A “Show more” button appears at the end.

For conversations or output logs read from the newest entry at the bottom, use a [feed](/en/smart/content/list-feed/).

## Example

:::example {id="smart-components/list-timeline/overview" label="Activity" preview=sandbox log_console=true log_open=false}
:::

## Markup

Pass events in display order as server-rendered JSON or through the `items` property:

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+03:00", "status": "success",
       "title": "Site backup created", "actor": "Scheduler",
       "text": "1.2 GB, retained for 30 days"},
      {"id": "update", "time": "2026-10-27T09:05:00+03:00", "icon": "system_update_alt",
       "title": "Panel updated", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

Event fields:

| Field | Requirement | Value |
|:---|:---|:---|
| `id` | required | Event identifier. An event with a duplicate `id` is skipped. |
| `title` | required | What happened. |
| `time` | Optional | Timestamp as ISO 8601 with an offset (`2026-10-27T11:58:00+03:00`) or milliseconds. An event without a timestamp stays with the previous event’s day. |
| `status` | Optional | `success`, `warning`, `error`, or `info` sets the marker color. The default is `neutral`. |
| `icon` | Optional | Icon in place of a dot, such as `add_circle` or `system_update_alt`. |
| `actor` | Optional | Person responsible, as a name or `{name, avatar, hue, system}`. An avatar and bold name appear at the start of the row. |
| `state` | Optional | `done`, `current`, or `upcoming` turns the event into a [stage](#stages). |
| `text` | Optional | Text below the title. |
| `href` | Optional | Makes the title a link. |

The host controls event order. Consecutive events from the same day share one heading whether the host supplies newest first for history or oldest first for a log.

## Variants

### Day groups

`group` • default `day` • [reference](#attributes)

`day` gives each day a heading in the reader’s time zone: “Today,” “Yesterday,” the weekday within the past week, or the date for older events. `none` displays one list. Use `label` to name that list for screen readers. `heading-level` sets the day heading level (default `3`). See the shared [group heading](/en/smart/content/list/#group-heading) for the classes to use in custom markup.

:::example {id="smart-components/list-timeline/group" label="Grouped by day and as one list" preview=sandbox}
:::

### Time

`time-format`, `now` • default `relative` • [reference](#attributes)

`relative` displays “2 minutes ago.” `exact` displays the time (“11:58”), including a date when day groups are disabled. Hovering always reveals the exact date and time in a tooltip.

`now` sets the instant used to calculate relative times and day groups. Otherwise the reader’s clock applies. Times update every minute and day groups at midnight. The examples use fixed `now` values to keep day labels stable.

:::example {id="smart-components/list-timeline/time-format" label="Relative and exact times" preview=sandbox}
:::

### Stages

Event `state` • [event fields](#markup)

A timeline can also show progress toward a goal, such as fulfilling an order, migrating a site, or reviewing a document. Set each event’s `state` to `done`, `current`, or `upcoming`. Shape conveys progress and color conveys status:

- A completed stage uses a solid accent-colored dot.
- The current stage uses a solid dot with a ring separated by a narrow gap.
- An upcoming stage uses a hollow circle with a muted ring.

Markers with `icon` use the same shapes: a filled circle, a filled circle with a ring, or a hollow circle with an icon. A `success`, `warning`, or `error` status changes the color while preserving shape. For example, a current stage with a warning uses a yellow dot with a ring. Screen readers announce the current stage as the current step (`aria-current="step"`).

:::example {id="smart-components/list-timeline/steps" label="Order and site migration stages" preview=sandbox}
:::

### Density

`density` • default `normal` • [reference](#attributes)

`normal` wraps the full text and separates events with a gap. `compact` truncates the text with an ellipsis and displays one line as tall as a field of the same size.

:::example {id="smart-components/list-timeline/density" label="Normal and compact density" preview=sandbox}
:::

### Size

`size` • default `1` • [reference](#attributes)

Use `1/2` in a sidebar, `1` for regular size, and `2` for large size. The title, time, text, and marker scale together.

:::example {id="smart-components/list-timeline/sizes" label="Sizes 1/2, 1, and 2" preview=sandbox}
:::

## States

### No events

`empty-text` • default: “No events yet” • [reference](#attributes)

With no events, the timeline shows a single muted line.

:::example {id="smart-components/list-timeline/empty" label="Empty timeline" preview=sandbox}
:::

### Load the next page

`has-more`, `loading` • [reference](#attributes)

With `has-more`, a “Show more” button follows the final event. While `loading`, it displays a loading indicator and suppresses repeat requests.

:::example {id="smart-components/list-timeline/more" label="Show more button" preview=sandbox}
:::

In the first example on this page, the button appends more events and then disappears.

## Behavior

### Next page

“Show more” dispatches `sf-list-timeline-load-more` with `{direction: 'after', after}`, where `after` is the last displayed event’s `id`. The host sets `loading`, appends the next page to `items`, and clears `has-more` after the last page.

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### Linked title

Activating a linked title first dispatches `sf-list-timeline-navigate` with `{id, href}`. A page router can cancel the request and navigate itself. Otherwise the browser follows `href`. In the first example, the “Dashboard updated” event has a link.

## Accessibility

- Day headings use `heading-level`. Each day’s events form an ordered list named by its heading.
- A word announces each status. The marker is decorative.
- A `time` element contains the exact instant.
- The list does not announce new events automatically. The host announces an event if the reader needs to hear it.
- The list itself does not take focus. `Tab` moves between links and “Show more.” `Enter` opens a link. `Enter` or `Space` activates the button.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `label` | string | empty | — | The list's accessible name, when it is not grouped and the page has no heading above it that names it |
| `group` | string | `day` | `day`, `none` | `day` groups consecutive events under calendar day headings in the list’s `time-zone` or the reader’s time zone. Labels are Today, Yesterday, a weekday within the past week, or a date. Days follow event order. `none` displays one list. |
| `time-format` | string | `auto` | `auto`, `relative`, `exact` | `auto` uses `sf-time`. Under a day heading it shows the clock time (“14:32”), even within the first hour, because the heading identifies the day. Without day groups it uses the full automatic format (“5 minutes ago,” “yesterday, 7:40 PM,” “Nov 5”). `relative` always uses relative time. `exact` shows the time below day headings and the date and time otherwise. The `sf-time` tooltip gives the full timestamp on hover or focus. Its `datetime` holds the ISO instant. |
| `time-zone` | string | empty | — | The time zone the events are written in, an IANA name (Europe/Moscow), for a product that knows the site's or the person's zone, as sf-time's time-zone (owner decision C183 (3)): every sf-time of the list takes it, and the day headings, today and yesterday and the midnight they move at are that zone's days; empty or a name the browser does not know: the reader's own zone |
| `now` | string | empty | — | The moment relative times and the day headings count from, ISO 8601, passed to every sf-time; empty: the reader's clock (sf-time redraws itself while relative, the list its day headings at midnight) |
| `collapse` | integer | `5` | 0 or greater | If a day contains more than this many consecutive events of the same kind and actor, show the first events and collapse the remainder behind “N more.” A single remaining event stays visible. Activating the row expands it in place, focuses the first revealed event, and announces the expansion. Events without an actor and process stages are excluded. Zero disables collapsing. |
| `sticky-headings` | boolean | no | — | The day headings stay in sight while the list scrolls (block list's sticky heading, C40), the place's solid surface behind them |
| `size` | string | `1` | `1/2`, `1`, `2` | The ladder rung: the sentence is the rung's line and type, the meta line and the comment label the rung below's, the marker (.sf-featured-icon) and the avatar line the rung below's. 1/2 for a side panel |
| `heading-level` | integer | `3` | 2 to 6 | The level of the day headings in the page's outline |
| `has-more` | boolean | no | — | More events are available. A “Show more” button after the last event dispatches `sf-list-timeline-load-more`. |
| `loading` | boolean | no | — | The next page is on its way: the button shows it is busy and asks nothing more. While there are no events yet (first page), the list shows three placeholder rows and announces “Loading…” instead of an empty row (1.7). |
| `empty-text` | string | — | — | Muted line shown when the list is empty. The localized default is “No events yet” in English. |
| `items` | list | `[]` | — | Events in display order (newest first, like a history, or oldest first, like a log): `{id, title, time?, text?, note?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}`. `time` is an ISO 8601 date-time with offset or milliseconds, rendered by sf-time. `actor` is a name or `{name, avatar?, hue?, system?}`: an sf-avatar row and the name in bold at the start of the sentence (just the name for a system actor). `status` (success, warning, error, info; neutral by default) tints the marker: error, warning, and success color it, and info is announced in words. `icon` is the marker icon (`.sf-featured-icon`), otherwise the kind icon (chat_bubble for comment, phone_iphone for sms), otherwise a dot. The `comment` kind puts `text` in a box below the details row. `note` (1.7) is host text for any event (such as the reason a field changed) in the same box below the details row. `state` (done, current, upcoming) renders events as stages, with `aria-current=step` on current. `change {label, before, after}` (or a `changes` list) renders sf-change. `href` makes the title a link. `items` are nested events (same fields; ids unique across the whole list; up to three levels): collapsed under a subdued expand row labeled with `summary`, otherwise “N more events”, and when pressed they render in place one size smaller, useful for route stops, parcel movements, or the middle of a long log. `slot` names an element slot: host content below the event's details row (a courier card, buttons). Supply a property or a server-rendered JSON island; the host appends subsequent pages to it. An event without an id or title, or with an id already seen, is skipped. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

The component exposes no public methods.

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | A person pressed an event's title link (vocabulary §5 navigate {id, href}). A request: a page cancels it to go there itself (a router); not cancelled, the browser follows href. A press with a modifier key or a middle button opens the link elsewhere and asks nothing |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | A user pressed “Show more.” `direction` is `after`, and `after` is the last displayed event’s `id`. Set `loading`, append the next page to `items`, and clear `has-more` when no pages remain. |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | A user pressed “N more.” The collapsed events expand in place and the first receives focus. `detail` contains `run` (the first collapsed event ID), `ids` (revealed IDs), and `count`. No response is required. A host loading events later can use this signal. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-list-timeline>`, contract `smart.list-timeline`, version `1.7.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a list. Provide a label or `aria-label`. `Tab` follows linked titles, each `sf-time` with a tooltip, “N more” rows, and the “Show more” button in order. `Enter` follows a link. `Enter` or `Space` activates a button. `Escape` hides the time tooltip. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-timeline` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-timeline` |

## See also

- [Feed](/en/smart/content/list-feed/) — entries read from the newest at the bottom.
- [List](/en/smart/content/list/) — interactive rows.
- Recipes: [Record card](/en/recipes/edit/record-card/), [Dashboard with tiles](/en/recipes/notify/dashboard/), and [Order or request status](/en/recipes/progress/order-status/).
