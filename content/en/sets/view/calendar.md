---
title: "Calendar"
description: "The view set’s sf-view-calendar displays records by date in month, week, day, or list mode. Move and resize events with a mouse, touch, or the keyboard."
---

# Calendar

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

The calendar displays records by date in a six-week month grid, an hourly week or day view, or a list grouped by day. Use a mouse, touch, or the keyboard to move a record or resize it by its edge. The calendar immediately displays the new position. The application saves the change or explains why it rejected it. Use the calendar when the date is the main way to organize records.

**Preview component in the `view` set.** Included in [SIMAI View](/en/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) under the [Pro license](/en/sets/licence/). See [Data views](/en/sets/view/#set-release) for the component version in the set release.

## Example

This example shows order deliveries for the current month. Move a delivery to another day or open it. Use the switcher above the grid to see the week and list views. The application does not deliver on Sundays. If you try to move a delivery there, it returns to its original day.

:::example {id="smart-components/view-calendar/overview" label="Monthly deliveries" preview=sandbox}
:::

## Markup

The [data view](/en/sets/view/view/) renders the calendar with `layout="calendar"`. It requests records for the visible days and passes them to the calendar. Calendar settings are in `options` or `view_config.layouts.calendar` in the application response.

```html
<sf-view layout="calendar" aria-label="Deliveries">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| Setting | Description |
|:---|:---|
| `date_field` | Start field: `date` for all-day events, `datetime` for timed events |
| `end_field` | End field of the same type. Resizing changes this field. |
| `mode`, `modes` | Initial and available modes: `month`, `week`, `day`, `list` |
| `color_field` | Choice field whose option supplies the event color |
| `event_fields` | Up to three fields in the list row and event tooltip |
| `per_day` | Maximum events displayed per month cell before “+N” appears |
| `hours`, `slot` | Visible hours in week and day modes and the move increment in minutes |
| `weekends` | `show` or `hide` |
| `undated` | `button`, `panel`, or `none` for handling undated records |

## Request and response

The `query.change` request specifies the visible days and context:

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Europe/Moscow', weekStart: 1, locale: 'ru'}
```

The application returns records for these days and date field rules in `rules`: `past`, `sunday` through `saturday`, `weekdays`, `min`, `max`, and `dates`, each with a `reason` reason. Moving or resizing emits `record.set` with date field `patch` and `revision`. The event is dimmed while waiting. Rejection (`refused` with `message`) restores its position and displays the reason. Records with `can: {update: false, reason}` cannot be moved.

## Accessibility

The grid has one Tab stop. Use arrow keys to move by day or week, Home and End for the start and end of a week, PageUp and PageDown to change the period (hold Shift to change the year), and T for today. Enter moves into the day’s events. Enter on an event opens the record, and Shift+F10 opens its menu. Ctrl+Shift+arrow keys move an event by one day or time increment. Each move is announced to screen readers.

## See also

- [Data view](/en/sets/view/view/) — `layout="calendar"` and the data port.
- [SIMAI Framework date picker](/en/smart/forms/datepicker/) — Select a date in a form field.

## API reference

This reference comes from the `view` package component manifest in release `view-b3726e054f88`, built on Framework release `ui-22467e65a6a9`. It updates with the release. To correct a description, update the manifest.

Each attribute has a corresponding camelCase element property, for example `search-placeholder` maps to `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-calendar>` |
| Purpose | Calendar from the `view` set. Month, week, day, and list modes display records by their date field. Moving or resizing a record updates its date fields subject to host acceptance. `<sf-view layout="calendar">` renders the calendar from a window of days. |
| Contract | `smart.view-calendar`, version `1.3.3` |
| Distribution | `view` package (`SF_BOOT_CONFIG.packages.view`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |
| Placeholder before the script loads | The server writes `data-sf-skeleton="block"`. There is no built-in skeleton during data loading (see [Reserve space before the script loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads)). |

### Attributes

- `template` — `string`. Default: `default`. Values: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `size` — `string`. Default: `1/2`. Values: `1/2`, `1`. Size step for the toolbar, day numbers, “+,” “+N,” and list rows.
- `title-field` — `string`. Default: `title`. Record key for the event title, falling back to `title`, `name`, or `id`.
- `mode` — `string`. Empty by default. Values: `month`, `week`, `day`, `list`. Visible mode, falling back to `mode` from `layouts.calendar`, then `month`. On phones the week spans three days and day mode is unavailable.
- `date` — `string`. Empty by default. Day within the displayed period, `yyyy-mm-dd`. Defaults to today in the query time zone.
- `time-zone` — `string`. Empty by default. Query time zone (`context.timeZone`) used to display and write dates and times. Defaults to the reader’s browser time zone.
- `week-start` — `integer`. Range: 0–7. First day of the query week (`context.weekStart`): 0 or 7 for Sunday through 6 for Saturday. Defaults to the page locale (Monday for `ru`). This value is not persisted in the view.
- `locale` — `string`. Empty by default. Locale for month and day names (Intl). Defaults to the page locale.
- `now` — `string`. Empty by default. Fixed current time for a page that represents one instant (`yyyy-mm-ddThh:mm`), used for today’s date and the current-time line. Defaults to the clock.
- `selectable` — `boolean`. Default: `true`. Adds selection checkboxes in list mode. Space selects a row.
- `creatable` — `boolean`. Default: `false`. Adds “+” to a day on hover or focus (always visible on touchscreens). Emits `create` with the date.
- `movable` — `boolean`. Default: `true`. Offers move and resize actions. `false` rejects each with “You do not have permission to edit.”
- `truncated` — `boolean`. Default: `false`. The host returned only the first 1,000 records in the period. Displays “Some records are hidden. Narrow the filter.”
- `undated-total` — `integer`. Minimum: 0. Number of filtered records without dates, shown in “No date N.” Falls back to the length of the undated list.
- `undated-open` — `boolean`. Default: `false`. The No date column is open. The view saves this through `save`.
- `current` — `string`. Empty by default. Record currently open in the record card. Its event is highlighted.
- `aria-label` — `string`. Empty by default.
- `records` — `array`. Default: `[]`. Records for the visible days (`{range}` window), up to 1,000. Each has `id`, a revision, date fields, and `can {update, reason}` where the host limits editing.
- `undated` — `array`. Default: `[]`. Undated records (`{undated}` query window) for the No date column.
- `fields` — `array`. Default: `[]`. Field definitions (`sf-view` columns), including date fields (`date` for all-day, `datetime` for timed, `timeZone` for the source time zone), color field options, and Summary fields.
- `options` — `object`. Default: `{}`. `layouts.calendar` in `simai.view-config/1`: `date_field`, `end_field`, `all_day_field`, `mode`, `modes`, `color_field`, `event_fields` (up to three), `per_day` (3), `hours` (`["08:00", "20:00"]`), `slot` (30), `weekends` `show|hide`, `undated` `button|panel|none`, `span_days` (31, up to 366 days for finding events that started before the visible range), and `rules` (move rules as in `rules`).
- `rules` — `array`. Default: `[]`. Host move rules (`describe().rules` on the date field and `layouts.calendar.rules` in `simai.view-config/1`): `[{code, reason}]` is `past`, `weekdays {days}` lists allowed start weekdays (ISO 1–7), `locked {field, in}` prevents moving records with matching field values, `ability {ability}` gives a response per record in `can {update, code, reason}`, and other rules include `sunday` through `saturday`, `min {date}`, `max {date}`, and `dates {dates}`. While dragging, a prohibited day is dimmed and explains why. Rules without a reason and host refusals with a known `storage_calendar_update_*` code (`past`, `weekday`, `locked`, `denied`, `end_before_start`, `too_long`, `patch_invalid`) use language pack messages. Other codes come from the server.
- `actions` — `array`. Default: `[]`. Host actions for selected records in list mode, after Move to date.
- `selected` — `array`. Default: `[]`. `id` selected in list mode.

### Methods

- `settleMove(args: object)` — Returns `object`. Host response to a move: `{answer: applied, record?}` keeps it, while `refused` or `conflict` (`{reason, message}`) restores the original event position and reports why.
- `setMode(args: object)` — Returns `boolean`. Displays a mode (`month`, `week`, `day`, `list`).
- `goTo(args: object)` — Returns `boolean`. Displays the period containing the day (`yyyy-mm-dd`).
- `focusRecord(args: object)` — Returns `boolean`. Focuses the record’s event. Closing its record card restores focus here.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-view-calendar-move` — `detail`: `{ id: any, patch: object, from: object, revision: string|null, how: string }`. An event was moved or resized using drag, touch, keyboard, menu, Move to date, or a transfer to or from No date. `patch` preserves the native date field formats. The event appears immediately in its new position, dimmed until the host responds with `settleMove`. Canceling the event rejects the change immediately.
- `sf-view-calendar-open` — `detail`: `{ id: any }`. The user selected an event or Open (vocabulary: `open`). The host opens its record card (`sf-view-properties` beside the list).
- `sf-view-calendar-create` — `detail`: `{ date: string, time?: string, field: string }`. The user selected “+” in a day. The host opens a new record with that date and time if applicable.
- `sf-view-calendar-range` — `detail`: `{ from: string, to: string, mode: string, window: object, context: object }`. The visible days changed because of navigation, a mode change, or a phone layout. The host responds with `window.range [from, to)` records.
- `sf-view-calendar-select` — `detail`: `{ ids: array }`. Selection changed (vocabulary: `select`).
- `sf-view-calendar-save` — `detail`: `{ mode: string, undated_open: boolean }`. The mode or No date column changed. The view saves the user’s choice (`mode` in `layouts.calendar`).
- `sf-view-calendar-apply` — `detail`: `{ action: any, ids: array, scope: string }`. A host action was selected for the checked cards from the action bar.

### Accessibility

- Role: region (`region`).
- Accessible name: supplied internally.
- Keys: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Focus: The region takes its name from `aria-label`, falling back to “Calendar.” The toolbar controls precede one Tab stop for the grid, which supports W3C date grid keyboard navigation. A polite live region announces every move and refusal. Focus stays on the event after an accepted move.

### Source

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
