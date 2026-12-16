---
title: "Report period"
description: "Choose a reporting period with a preset or two dates in one field. Use separate check-in and checkout fields for bookings."
---

# Report period

Choose a reporting period such as “7 days,” “Last month,” or a custom date range. Use one start–end field with presets. Use two fields when the dates represent separate decisions, such as check-in and checkout for a hotel stay.

## Example

Open the Period field in the Larena admin store order report. Choose a preset or two calendar dates to update the figures. Daily, Weekly, and Monthly change the reporting interval.

:::example {id="recipes/report-period/overview" label="Order report" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## When to use it

| If | Use |
|:---|:---|
| Report, log, or list filtered by date | One range field with presets, as in this recipe |
| Booking with separate check-in and checkout decisions | Two date fields. Checkout follows check-in. Show the length of stay, such as “3 nights,” below. |
| Single date | [Date picker](/en/smart/forms/datepicker/) without `range` |
| Month or year only | `context="month"` or `context="year"` |

Report presets are Today, Yesterday, 7 days, 30 days, This month, and Last month. Default to 7 days. Omit “This week,” which contains almost no data on Monday.

## Variants

### Check-in and checkout

Choose a check-in date. The earliest checkout is the following day, and the fields show the number of nights below.

:::example {id="recipes/report-period/variants" label="Room booking" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## States

:::example {id="recipes/report-period/states" label="Period states" preview=sandbox}
:::

## On phones

Open the first example at phone width and activate the field. A bottom drawer shows a fixed weekday row and vertically stacked months, with the selected range and Done at the bottom.

## Density

Admin reports use compact density. The booking site uses regular density.

:::example {id="recipes/report-period/density" label="Regular and compact density" preview=sandbox}
:::

## UI copy

- Label the report field “Period.” Use “Check-in” and “Checkout” for bookings.
- Use concise presets such as “7 days” and “30 days.”
- State the limit and next action: “Choose up to one year. For a two-year report, go to Summary.”
- In an empty state, suggest an action: “Choose a longer period or select Last month.”
- Below the booking fields, spell out the length of stay, such as “3 nights.”

## Components

| Part | Component | Configuration |
|:---|:---|:---|
| Period | [Date picker](/en/smart/forms/datepicker/) | `range`, `start-value`, and `end-value`. Use the locale’s input mask and show weekends in red. |
| Holidays and transferred days | [Date picker](/en/smart/forms/datepicker/) | `holidays` for the site's special days `{date, kind, name?}`: `holiday` and `day-off` in the weekend color, `working-day` in the weekday color, each with a dot under the number and a name below the grid; the framework does not ship national calendars |
| Presets | [Date picker](/en/smart/forms/datepicker/) | Set `presets` to `{id, label, relative}` entries with short labels such as “7 days” and “30 days.” Set `preset="last-7-days"`. |
| Reporting interval | [Segmented control](/en/smart/actions/segmented/) | Daily, Weekly, and Monthly. Match the field height. |
| Limit | [Date picker](/en/smart/forms/datepicker/) | Set `max-date` to today. Use `invalid` and `error-message` for a range that is too long. |
| Report figures | [Metric tile](/en/smart/content/tile-metric/) | Set `label` and `value`. Announce changes through `aria-live`. |
| Check-in and checkout | [Date picker](/en/smart/forms/datepicker/) | Use two fields. Choosing check-in sets the checkout field’s `min-date`. |

## Accessibility

Keyboard navigation:

1. Tab into the field and enter dates using the locale’s input mask, such as “11/08/2026 – 11/14/2026.” Alt+↓ or the calendar button opens the picker.
2. Presets come first, followed by the day grid. Arrows move by day and PageUp and PageDown by month. Enter sets the start and a second Enter sets the end. Escape closes the picker and returns focus to the field.
3. Updated figures are announced automatically. An error is announced as the field description.

| Element | Screen reader announcement | Source |
|:---|:---|:---|
| Field | “Period, November 8 through 14, 2026” | `label` and the field value |
| Calendar day | “Saturday, November 15, weekend” | Date picker |
| Recalculation | “Orders: 217” | `aria-live="polite"` region |
| Number of nights | “3 nights” | Line with `role="status"` |

## Implementation guidelines

:::example {id="recipes/report-period/do-dont" label="Implementation guidelines" preview=sandbox}
:::

- **Use one field for the reporting period.** Use separate fields when dates are chosen independently, as with check-in and checkout.
- **Limit reports to today.** Set `max-date` to today so users do not select empty future days.
- **Keep read-only fields closed.** A field whose value cannot change should not open a calendar.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Report period, release ui-1ed6b6c9a040.
Rules:
1. For a reporting period, use one sf-input-date range with label="Period". Allow keyboard entry using the locale mask.
2. Set presets to Today, Yesterday, 7 days, 30 days, This month, and Last month as {id, label, relative} entries. Use preset="last-7-days". Omit This week.
3. Set max-date to today. For a period longer than a year, set invalid and error-message and tell the user where to find a longer report.
4. Place an sf-segmented with Daily, Weekly, and Monthly next to the field.
5. Place report figures in an aria-live="polite" region. Reserve their space with skeletons during recalculation. For no results use sf-empty-state kind="nothing-found".
6. For booking, use two sf-input-date fields labeled Check-in and Checkout. Selecting check-in sets checkout’s min-date to the following day. Display the number of nights in words below the fields.
7. Use data-sf-density="compact" in the admin area. -->
<div data-sf-density="compact">
  <sf-input-date range label="Period" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="en-US"></sf-input-date>
  <sf-segmented aria-label="Report interval" value="day" items="day::Daily|week::Weekly|month::Monthly"></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="Orders" value="217"></sf-tile-metric>
    <sf-tile-metric label="Revenue" value="950460" unit="₽"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: 'Today', relative: 'today'}, {id: 'yesterday', label: 'Yesterday', relative: 'yesterday'},
    {id: 'last-7-days', label: '7 days', relative: 'last-7-days'}, {id: 'last-30-days', label: '30 days', relative: 'last-30-days'},
    {id: 'this-month', label: 'This month', relative: 'this-month'}, {id: 'last-month', label: 'Last month', relative: 'last-month'}];
</script>
```

## Where it is used

| Product | Screen |
|:---|:---|
| Larena admin | Order reports, activity log, date filters |
| Larena and Bitrix hotel sites | Bookings: check-in and checkout |
| SIMAI Pro | Logs and exports for a date range |

## Implementation notes

The calendar marks Saturday and Sunday as weekends by default. Override them with `weekend`.

## See also

- [Date picker](/en/smart/forms/datepicker/) — field and calendar settings
- [Segmented control](/en/smart/actions/segmented/) — reporting interval
- [Dashboard](/en/recipes/notify/dashboard/) — displays the report figures
