---
title: "Dashboard with metric tiles"
description: "Build an admin landing page with urgent issues first, three or four key metrics with comparisons next, and recent events last."
---

# Dashboard with metric tiles

The landing page for an admin area or section answers two questions in order: “Is anything wrong?” and “How are things going?” Start with a list of issues that need attention. Hide it entirely when everything is fine. Below it, show three or four metric tiles, each with a comparison to the previous period. Give a tile a status color only when it crosses a threshold. End with recent events.

## Example

Activate Renew to remove the issue from the list. The tiles and Open backups lead to their reports. The example logs each navigation.

:::example {id="recipes/dashboard/overview" label="Store overview" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## When to use it

- Use this for a section users visit daily to check that everything is running smoothly.
- Choose a small number of metrics to monitor, up to four in a row.

If users need confirmation that a check ran, set `empty="line"` on the list. When no issues remain it shows a subdued “All is well” line.

For reports comparing many values over time, use a table or chart. For details about a single record, see [Record card](/en/recipes/edit/record-card/).

## States

Keep tile space reserved while data loads. Display zero as a number so the tile looks complete. When nothing requires attention, the Needs attention block takes no space. If the summary fails to load, show one alert for the whole screen instead of repeating it in every tile.

:::example {id="recipes/dashboard/states" label="States" preview=sandbox}
:::

## On phones

On phones the tiles appear two per row, with Needs attention above and events below. Open the example in full screen and select a phone viewport.

:::example {id="recipes/dashboard/phone" label="Phone" preview=sandbox}
:::

## Density

For an admin dashboard, set `data-sf-density="compact"` to reduce the tiles, their numbers, and event rows by one size step.

:::example {id="recipes/dashboard/density" label="Density" preview=sandbox}
:::

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Heading | [Page header](/en/smart/composite/page-header/) | Set `heading="Overview"` and provide the path to the area being reviewed. |
| Issues | [Needs attention](/en/smart/feedback/list-attention/) | Place directly on the page so an empty list occupies no space. Give each issue a `status`, a `title`, and one `action`. |
| Metrics | [Metric tile](/en/smart/content/tile-metric/) | Place in `div.sf-tile-metric-grid` with column width `--sf-tile-metric-min-width`. The example uses `var(--sf-f6)` so four tiles wrap into two pairs rather than three plus one. Use `previous` and `period-text` for comparison, `max`, `warning-at`, and `error-at` for thresholds, and `href` for the report. |
| Events | [Timeline](/en/smart/content/list-timeline/) inside a [card](/en/components/content/card/) | `size="1/2"` `density="compact"` `group="none"` |

## Accessibility

- Each tile links to details. Include the label, number, and change in its accessible name, for example “Orders, 214, down 9% from last week.”
- Describe the direction of change in words as well as through color and an arrow.
- Needs attention is a named list. Each row’s button names its action.
- Keyboard order: Needs attention, tiles in sequence, then events.

## Implementation guidelines

:::example {id="recipes/dashboard/do-dont" label="Implementation guidelines"}
:::

- **Use color to flag a threshold.** A tile gains its status color automatically when the number crosses `warning-at` or `error-at`. Coloring every healthy metric green makes meaningful color changes easier to miss.
- **Give each number a comparison.** “214 orders, down 9% from last week” provides context missing from “214 orders.” Set `better="down"` when an increase is undesirable, as with load, errors, or queue length.
- **Keep issues in one list.** Show two or three issues in Needs attention, most severe first. Stacking colored banners above the screen would push the content down each time an issue appeared.
- **Limit each row to four tiles.** Put additional metrics in the report.

## Copy for AI

```html
<!-- SIMAI Framework recipe “Dashboard with metric tiles”, release ui-1ed6b6c9a040.
Rules:
1. Arrange the page in this order: sf-header-page, sf-list-attention, metric tiles, then recent events.
2. Place sf-list-attention directly on the page outside a card. It renders only when there are issues. Each issue has a status (error, warning, or info), a title, and one action: {label, href} or {label, event}.
3. Place up to four sf-tile-metric elements in div.sf-tile-metric-grid. Set --sf-tile-metric-min-width: var(--sf-f6) to keep four tiles from wrapping into a row of three and a row of one. Give each tile previous and period-text. For limits, use max, warning-at, and error-at. When a lower value is better, set better="down". Set status manually only with a hint explaining the issue. Link href to the report.
4. For events, use sf-list-timeline size="1/2" density="compact" group="none" inside section.sf-card with h2 class="m-0 text-1 weight-medium".
5. Avoid stacking sf-alert elements above the page or marking every tile with a green status. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Overview"></sf-header-page>
    <sf-list-attention label="Needs attention">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "Backup failed", "text": "Today, 4:00 AM · disk full", "action": {"label": "View backups", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="Visitors" value="12480" previous="11020" format="integer" period-text="from last week" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="Orders" value="214" previous="236" format="integer" period-text="from last week" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="Revenue" value="1284000" previous="1190000" format="currency-RUB" period-text="from last week" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="Disk" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="Insufficient space for backups" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">Recent events</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="Recent events">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "New order 1042", "text": "₽3,490"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## See also

- [Record card](/en/recipes/edit/record-card/)
- [Notification list](/en/recipes/notify/notifications/) for events addressed to the user
