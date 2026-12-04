---
title: "Time"
description: "Display a timestamp in context: minutes ago within the first hour, the time today, yesterday’s date label and time, or a date. A tooltip gives the exact timestamp."
---

# Time

:badge[sf-time]{variant=outline scheme=on-surface size=1/2} :badge[1.8.4]{variant=outline scheme=on-surface size=1/2}

Time formats a timestamp for its context: “28 minutes ago” within the first hour, a time today, “yesterday, 7:40 PM” for the previous day, a month and day within the current year, or a date with the year for earlier dates. Hover or press `Tab` to see the exact date and time. Use it for message times, a record’s “Modified …” heading, a log’s When column, file versions, or notifications. Shared SIMAI Framework formats use the page language to display timestamps consistently.

## Example

:::example {id="smart-components/time/overview" label="Five timestamps relative to the same instant" preview=sandbox}
:::

## Markup

Pass the instant in `datetime` as an ISO 8601 value with an offset or in milliseconds. The component renders a `<time>` element whose `datetime` gives the exact instant and whose text suits the context:

```html
<p>Request opened <sf-time datetime="2026-11-09T14:32:00+03:00">14:32</sf-time></p>
```

Render the same text on the server to reserve its space before the code loads. The component replaces it during first paint without shifting the line. An empty element reserves only the width of “00:00.” Only server-rendered text can reserve the space for a date or “5 minutes ago.”

If `datetime` is invalid, the component renders nothing and sets `data-empty`.

## Variants

### Format

`format` • default `auto` • [reference](#attributes)

- `auto` uses relative time within the threshold (“28 minutes ago,” “just now” for less than a minute, “in 20 minutes”). It shows a time for today (“2:32 PM”), “today, 6:00 PM” for later today, “yesterday, 7:40 PM,” “tomorrow, 10:00 AM,” a month and day this year (“November 5”), or a full date with the year for earlier years.
- `time` shows only the time, for example in a group already labeled with the day.
- `date` shows the month and day, adding the year for a different year.
- `datetime` gives the full timestamp and needs no tooltip.
- `relative` always shows relative time. Use it to convey recency.

Avoid relative times in tables and logs, where readers need to compare and visually sort timestamps. By default `auto` uses relative time only for the first hour.

:::example {id="smart-components/time/formats" label="Five formats for one timestamp" preview=sandbox}
:::

### Threshold

`threshold` • default `PT1H` • [reference](#attributes)

For `auto`, set the relative-time window as an ISO 8601 duration: `PT1H` for an hour, `PT15M` for 15 minutes, or `P1D` for a day. After the threshold, `auto` displays a time or date.

:::example {id="smart-components/time/threshold" label="One-hour and 15-minute thresholds" preview=sandbox}
:::

### Tooltip

`tooltip` • default `auto` • [reference](#attributes)

With `auto`, hovering or focusing a shortened timestamp reveals its full date and time. `Escape` hides it. Use `none` to omit the tooltip, for example in a day heading or when the exact timestamp already appears. Hover over the example to try it.

The tooltip names the time zone, for example “November 13, 2026 at 7:40 PM, Moscow (UTC+3).” If the product knows the user’s time zone, set `time-zone` to its IANA name (`Europe/Moscow`). Today, yesterday, and tomorrow then follow that zone. Otherwise, the reader’s time zone applies.

:::example {id="smart-components/time/tooltip" label="With and without a tooltip" preview=sandbox}
:::

## Behavior

### Current time and updates

`now` • default: empty • [reference](#attributes)

Without `now`, the component uses the reader’s clock and updates itself every minute while displaying relative time and at local midnight when today becomes yesterday. It stops after leaving the page. Set `now` explicitly in tests and documentation. The other examples on this page use a fixed instant to keep the labels stable. The example below uses the page opening time. The text changes after a minute.

:::example {id="smart-components/time/live" label="Time without now" preview=sandbox}
:::

## Usage

### Inline text

Time inherits the surrounding font, size, and color, matching a muted detail line or a heading. Tabular digits and nonwrapping text align time columns and keep “14:32” together. Inside a link or button, the enclosing control takes the `Tab` stop and the tooltip remains available on hover.

:::example {id="smart-components/time/inline" label="In a heading, detail line, and link" preview=sandbox}
:::

### Page date

For a documentation page, use `format="date"` with a tooltip, such as “Updated November 11.” Hover or focus reveals the exact time and zone. Render the date on the server to prevent layout shifts.

:::example {id="smart-components/time/page-date" label="Page update date" preview=sandbox}
:::

## Accessibility

- The `<time>` element stores the exact instant in `datetime` and displays context-appropriate text.
- The tooltip describes the time via `aria-describedby`. Screen readers announce the text and, on sustained focus, the full timestamp. The component omits `title`, which is inaccessible to keyboard users and many screen readers.
- A standalone time with a tooltip is a `Tab` stop. `Escape` hides the tooltip. Inside a link or button, the enclosing control takes focus.
- In lists, feeds, and table cells, the time is outside the `Tab` order. Visually hidden text includes the full instant in the row’s announcement.
- Write out units. A screen reader could interpret “5m” as “5 meters.”

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `datetime` | string | empty | — | The moment, ISO 8601 with its offset (2026-11-09T14:32:00+03:00) or milliseconds. Empty or not a date: the element draws nothing |
| `format` | string | `auto` | `auto`, `time`, `date`, `datetime`, `relative` | `auto` shows relative time within the threshold (“28 minutes ago,” “in 20 minutes”). Under one minute it shows “just now” for the past or the locale’s “now” for the future, never seconds. It shows clock time today, or “today, 2:00 PM” for later today, “yesterday, 7:40 PM,” “tomorrow, 10:00 AM,” a date and time for a later day, month and day for earlier dates this year, and a year for older dates. `time` shows clock time. `date` shows month and day with the year if it differs from the current year. `datetime` shows the full timestamp. `relative` always shows relative time. `Intl` supplies page-language wording, except for “just now,” which uses the component’s registered translation or the locale’s “now.” |
| `now` | string | empty | — | ISO 8601 reference instant for `auto` and `relative`. Empty follows the reader’s clock and rerenders when wording changes (“1 minute ago” to “2 minutes ago”), at the threshold, and at local midnight. One timer serves the page and pauses while the page is hidden. Use a fixed instant in tests and documentation. |
| `threshold` | string | `PT1H` | — | For auto: how long from now the moment stays relative, an ISO 8601 duration (PT1H, PT15M, P1D). Past it auto says the time or the date |
| `time-zone` | string | empty | — | IANA time zone, such as `Europe/Moscow`, from a user profile. An empty value or unsupported name uses the reader’s zone. The tooltip names the zone, such as “Moscow (UTC+3).” Today, yesterday, and tomorrow follow that zone (C183 (3)). |
| `tooltip` | string | `auto` | `auto`, `none` | With `auto`, shortened timestamps expose the full date, time, and zone (“November 13, 2026 at 7:40 PM, Moscow (UTC+3)”) in a hover or keyboard-focus tooltip. Escape hides it. Standalone timestamps take a Tab stop. Inside a link, button, list item, feed, or table cell, the full timestamp is visually hidden text announced with the row and has no separate Tab stop (C183 (2)). `none` removes the tooltip and Tab stop for a date heading or content that already gives the exact instant. |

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

The component defines no events of its own. See [Component model](/en/guide/smart-components/model/#base-interface) for events inherited from the base element.

### About this component

| | |
|:---|:---|
| Tag | `<sf-time>`, contract `smart.time`, version `1.8.4` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Uses the `time` role. Provide a label or `aria-label`. `Tab` focuses a time with a tooltip outside links or buttons and reveals the full timestamp. `Escape` hides it. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/time` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-time` |

## See also

- [Timeline](/en/smart/content/list-timeline/) — timestamped events.
- [Change](/en/smart/content/change/) — previous and new values in text.
- [Tooltip](/en/smart/feedback/tooltip/) — displays details on hover and focus.
