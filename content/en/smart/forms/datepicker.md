---
title: "Date picker"
description: "Choose a date, date and time, time of day, or date range in a popover or directly on the page."
---

# Date picker

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.1]{variant=outline scheme=on-surface size=1/2}

The date picker supports a single date, date range, date and time, or time only, with month and year navigation. Use it when users can find a date on a calendar more easily than typing it. If typing is the primary use case, a [text field](/en/smart/forms/inputs/) may suffice.

For the class-based equivalent, see [Date picker](/en/components/forms/datepicker/). The `<sf-input-date>` element uses that component’s calendar styling.

## Example

:::example {id="smart-components/datepicker/overview" label="Result" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

By default, the component displays a labeled input with a calendar icon. Open the calendar by clicking or using the keyboard.

```html
<sf-input-date label="Meeting date" name="meeting" value="2026-09-03"></sf-input-date>
```

`label` displays the label above the field. If the page supplies the label elsewhere, such as beside the field in a record panel, omit `label` and pass `aria-label`. This names the native input without duplicating the visible label.

`value` sets the selected date in `YYYY-MM-DD` format. The selected day uses the primary fill. Choosing a day closes the popover. Set `close-on-select="false"` to keep it open.

### Label help

`help` • [Reference](#attributes)

`help` adds a help button after the label without increasing its height. Clicking it opens optional guidance. Its accessible name includes the label, for example “More about delivery date.” Use `hint` for persistent help below the field.

:::example {id="smart-components/datepicker/help" label="Help button beside the label"}
:::

## Variants

### Size

`size` • default `1` • [Reference](#attributes)

Set `size` to a field size on the scale: `1/2`, `1`, or `2`.

:::example {id="smart-components/datepicker/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Date range

`range`, `start-value`, `end-value` • [Reference](#attributes)

`range` enables range selection. The first click sets the start and the second sets the end. Selecting an earlier day second swaps the bounds. The range appears in a single field, for example “09/01/2026 – 09/07/2026.” Set the initial range with `start-value` and `end-value`. For separate fields such as check-in and checkout, place two date pickers on the page.

:::example {id="smart-components/datepicker/range" label="Report period"}
:::

### Weekends

`weekend` • defaults to the page locale • [Reference](#attributes)

Weekend dates appear in red and screen readers include “weekend” in the day’s name. The page locale supplies the default weekend: Saturday and Sunday for `ru`, Friday and Saturday for `ar-EG`. Use `weekend="none"` to remove weekend emphasis when the product treats them as working days. To define a custom weekend, list days from `0` (Sunday) to `6` (Saturday), as in `6,0`.

:::example {id="smart-components/datepicker/weekend" label="Locale-specific weekends and no weekends"}
:::

### Special days

`holidays` • empty by default • [Reference](#attributes)

The site supplies holidays and rescheduled days as a `{date, kind, name}` list via a property or JSON attribute. `holiday` and `day-off` (a rescheduled day off) use weekend styling, while `working-day` (a working weekend day) uses weekday styling. The date shows a dot under its number and includes the special day’s name in its accessible name. A line below the grid describes the hovered, focused, or selected day. The site supplies the list. SIMAI Framework does not ship country calendars.

:::example {id="smart-components/datepicker/holidays" label="Holiday, rescheduled day off, and working day"}
:::

### Date and time

`mode`, `date`, `min-time` • [Reference](#attributes)

`mode` determines what the field accepts:

- `date` (default) selects a calendar date with a `YYYY-MM-DD` value.
- `datetime` selects a date and time. A time row appears below the calendar. The value is `YYYY-MM-DDTHH:mm`.
- `time` selects only the time of day. The popover contains a time row, the value is `HH:mm`, and the field icon is `schedule`.

`min-time` and `max-time` (`HH:mm`) constrain the time on any day. `minute-step`, from 1 to 60 and defaulting to 1, sets the minute step from the start of the hour. With `15`, minutes can be 00, 15, 30, or 45. `range` selects a date range and works only in `date` mode.

:::example {id="smart-components/datepicker/datetime" label="Date and time"}
:::

### Preset ranges

`presets`, `min-date`, `max-date` • [Reference](#attributes)

In range mode, `presets` places preset ranges beside the grid. List built-in IDs in the attribute separated by commas: `today`, `yesterday`, `last-7-days`, `last-30-days`, `this-week`, `this-month`, and `last-month`. To supply custom presets, set the `presets` property to an array of `{id, label, relative}` or `{id, label, range: [from, to]}`. Relative ranges use today in the user’s time zone, and weeks start on the same day as the grid. Ranges are clipped to `min-date` and `max-date`. A range with no remaining days is disabled. Custom range at the end clears the preset and moves focus into the grid.

When the list does not fit beside the grid, it becomes a row above it. The list is one tab stop. Arrow keys navigate its items.

:::example {id="smart-components/datepicker/presets" label="Preset ranges"}
:::

### Inline calendar

`input` • [Reference](#attributes)

`input="false"` displays the calendar directly on the page without an input or popover, for example in a schedule sidebar.

:::example {id="smart-components/datepicker/inline" label="Calendar without an input"}
:::

### Month and year cells

`context` • [Reference](#attributes)

`context="month"` or `context="year"` opens directly on month or year selection. Call `setContext()` to do this programmatically.

:::example {id="smart-components/datepicker/context" label="Month and year selection"}
:::

## States

### Error

`invalid`, `error-message` • [Reference](#attributes)

`invalid` gives the field an error border and sets `aria-invalid="true"` on the native input. `error-message` provides the message below the field, visible only while invalid. Removing `invalid` clears the border, `aria-invalid`, and the message. The host checks business rules such as “on or after the contract start date” and sets or clears the attribute on `change`, for example `picker.toggleAttribute('invalid', wrong)`.

:::example {id="smart-components/datepicker/invalid" label="Date field with an error"}
:::

### Disabled

`disabled` • [Reference](#attributes)

`disabled` disables both the field and calendar.

:::example {id="smart-components/datepicker/state-disabled" label="Disabled field"}
:::

### Read-only

`readonly`, `range` • [Reference](#attributes)

`readonly` displays and submits the date but prevents changes. The user cannot type or open the calendar. Range values (`range`) are selected in the calendar and cannot be typed even without `readonly`.

:::example {id="smart-components/datepicker/state-readonly" label="Read-only field"}
:::

## Behavior

### Keyboard date entry

Users can type a single date in the format set by `format` or in ISO format. For example, `10/14/2026` and `2026-10-14` give the same value. The entire input must be one date: `YYYY` takes four digits, `YY` two, and day and month one or two. Separators may be `.`, `/`, `-`, `,`, or a space. Years range from 1000 to 9999. Unrecognized text restores the previous value. Examples include pasted dates run together (`11/20/202610/30/2026`), a five-digit year, trailing text, a nonexistent day, or a date outside `min-date`/`max-date`. Incomplete input preserves the saved date, and invalid text is never reinterpreted as another date. Clearing the field clears the value and dispatches `change`. `Enter` applies the text, `Space` inserts a space, and `ArrowDown` opens the calendar. An empty field shows the format in the page language, such as “MM/DD/YYYY” for US English.

Type `11/20/2026` in the example and press `Enter`. Then type an out-of-range date such as `01/01/2027`. The field restores its previous value. The log shows the `change` event.

:::example {id="smart-components/datepicker/keyboard" label="Keyboard entry and bounds" preview=sandbox log="change" log_console=true log_open=false}
:::

The range field’s `start-value` and `end-value` follow the same rule: two dates do not constitute a single date.

### Input mask

`mask` and the `mask-pattern`, `mask-lazy`, `mask-placeholder-char`, and `mask-options` attributes pass to the internal input. They apply where users can type a date: a single-date field without `readonly`. Masks do not affect selection in read-only or range fields.

Without `mask-pattern`, the mask is derived from `format`. Each letter stands for a digit, so `DD.MM.YYYY` gives `__.__.____`. Type only digits and the mask inserts the dots. `mask-lazy` displays placeholders as you type.

:::example {id="smart-components/datepicker/mask" label="Date mask" preview=sandbox log="change" log_console=true log_open=false}
:::

### Value, format, and limits

`format` controls how dates appear in the field, using `DD`, `MM`, `YYYY`, and `YY`. Without it, the page locale determines component order and separators: `DD.MM.YYYY` for `ru` and `de`, `MM/DD/YYYY` for `en-US`, and `YYYY-MM-DD` for `sv-SE`. `min-date` and `max-date` limit selection. Out-of-range days are disabled, and out-of-range months and years cannot be selected. Supply fixed ISO dates. To set a relative limit such as tomorrow, calculate the date on the page and assign it to the attribute.

Like its native counterpart, the `value` attribute supplies the initial value. If the user erases the date or code sets `value = ''`, the field stays empty. The component represents the cleared value as `date=""` without changing the original `value` attribute. `date` is the component value. If the `date` attribute exists, even empty, it takes precedence. The component reads `value` only in its absence.

### Time

The time row contains hours and minutes, each with an input between minus and plus buttons. Try the [date and time example](#date-and-time). `↑` and `↓` change the part by one hour or one minute step, wrapping from 23 to 00 like a native time field. `Home` and `End` select the first and last allowed values. Type digits directly. Two hour digits move focus to minutes. `←` and `→` switch parts. `Enter` closes the popover and returns focus to the field. The minus and plus buttons are outside the `Tab` order because the keys perform the same actions.

In `datetime` mode, choosing a calendar day preserves the displayed time or uses the first time the day allows. The popover stays open and focus moves to hours. `Enter` or `Escape` closes it.

Type the full value in the field format. In `datetime` mode, use the page locale’s date format and ` HH:mm` (`DD.MM.YYYY HH:mm` for `ru`). In `time` mode, use `HH:mm`, where `HH` is hours 00–23 and `mm` is minutes. ISO forms (`2026-11-05T10:30`, `2026-11-05 10:30`, `10:30`) are also accepted. A typed date without a time does not imply midnight. A time outside the bounds or off the minute step restores the previous value.

The value represents local clock time as supplied by the host, which handles time zones. A saved value with seconds, fractions, or a zone (`2026-11-15T10:30:15+03:00`) is read as its day and minute. Edits write minute precision (`2026-11-15T18:05`). In `datetime` mode, a stored date without time is read as midnight. In `datetime` mode, `min-date` and `max-date` may include a time (`2026-11-05T09:00`), which applies only on that date. The form submits the value as it stands, like a native `datetime-local` or `time` field.

### Initial calendar month

The calendar opens on the month of the selected date, a typed date (applied with `Enter` or still in the field when the user clicks or presses `ArrowDown`), or a date set through the `value` property or attribute. A range opens on its start month. Without a value, the current month is shown. In either case, the month stays within `min-date`/`max-date`. Closing the calendar discards manual month navigation. Use `month` (`0` for January through `11`) and `year` to specify a month and year to show while the field is empty.

### Preset range in the event

Selecting a preset sets the dates and displays the ending month. The `detail` of the `change` event includes `preset`: `{id, relative}` for a relative range, `{id}` for a fixed range, and `null` for a range selected in the grid. This lets the host save “last 7 days” independently of today’s bounds. Restore it by passing its ID in `preset`. This overrides `start-value` and `end-value`, resolves at render time, and dispatches no events.

### Language and first day of the week

Month names, weekdays, and navigation button labels follow the nearest element with `lang`, which may differ from the document language. Use `locale` to set the locale explicitly, for example `en-GB`. The default first day of the week comes from the browser’s `Intl` locale data: Monday for `en-GB`, Sunday for `en-US`, and Saturday for `ar-EG`. Set `week-start` to override it independently of language. Values run from `0` (Sunday) to `6` (Saturday), with `1` for Monday. Without `format`, the input date format also follows the locale.

:::example {id="smart-components/datepicker/locale" label="Calendar locales and a Sunday start"}
:::

### Form value

`input-name`, or `name` when `input-name` is absent, supplies the form field name. The form receives an ISO date `YYYY-MM-DD`, an ISO 8601 interval `start/end` for a range, or `YYYY-MM-DDTHH:mm` for a date and time. Disabled fields are omitted.

```html
<form action="/orders">
  <sf-input-date label="Delivery date" name="delivery_date"></sf-input-date>
</form>
```

### Date ranges on phones

Below the `lg` breakpoint, range selection opens in a bottom sheet. Months stack vertically below a sticky weekday row, with the selected range and Done at the bottom. Selecting across months takes two taps and a scroll. The range stays a draft until Done. Closing with the X, backdrop, `Escape`, or a downward swipe keeps the previous range. Use the [range example](#date-range) frame’s preview control to try a phone width.

### Change event

Selecting a day dispatches a bubbling `change` event on the element. Its `event.detail` contains:

| Field | Contents |
| :--- | :--- |
| `value` | Date `YYYY-MM-DD`, or an array `[start, end]` for a range |
| `formattedValue` | Date or range in the field’s `format` format |
| `range` | `true` in range mode |
| `preset` | For a range, the selected preset: `{id, relative}`, `{id}`, or `null` |
| `format` | Value of the `format` attribute |
| `startValue`, `endValue` | Range bounds as `YYYY-MM-DD` |
| `formattedStartValue`, `formattedEndValue` | Range bounds in `format` format |
| `mode` | Field mode: `date`, `datetime`, or `time` |
| `time` | In `datetime` and `time` modes, the time as `HH:mm`, or `''` when unselected |
| `date`, `isoValue` | ISO value. For a single date it matches `value`. For a range it is an ISO 8601 interval `start/end`, or just the start until an end is selected. |

Range selection dispatches two events: one after the start with an empty `endValue`, and one after the end. Every `change` includes `formattedValue`.

Only the component dispatches `change` on the element, once per change. The internal input’s native `change` and `input`, which contain text in `format` format, stay inside the component. This prevents `event.target.value` from replacing an ISO date with display text. An ancestor listener, such as one on a form, also receives `change` from other fields and should check `event.target`.

### Programmatic value and popover control

The `value` property returns a date or an array of range bounds and accepts the same shapes on assignment. The calendar has no clear button. Erasing a single date dispatches `change`. Assigning `value = ''` programmatically clears the selection without dispatching `change`. The `formattedValue` property returns the date in `format` format. For a range, read `formattedStartValue` and `formattedEndValue`. These can be read at any time without waiting for an event. Use `openPanel()`, `closePanel()`, and `togglePanel()` to open or close the popover, `openPanel({options: {focusCalendar: true}})` to focus the active day, and `closePanel({options: {restoreFocus: true}})` to return focus to the input.

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## Accessibility

- Give the input a visible `label` as its accessible name. For an inline calendar (`input="false"`), the month and year title names the calendar.
- Press `ArrowDown` in the field to open the calendar and focus the active day. In read-only and range fields, `Enter` and `Space` also open it. In editable fields, `Enter` applies the typed text and `Space` inserts a space.
- Without a visible label, the field takes its name from `aria-label`. Only one day is in the `Tab` order.
- Arrow keys move between days. Horizontal arrows reverse in right-to-left layouts. `Home` and `End` move to the beginning and end of the week. `PageUp` and `PageDown` move to the previous and next months.
- `Escape` first closes month or year selection, then closes the calendar and returns focus to the field. The keypress is handled there. The surrounding sidebar, dialog, or record panel stays open, and typed text stays in the field.
- Each day is a button with the full date in its accessible name. Today has `aria-current="date"` and the selected day has `aria-pressed`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `date` | string | empty | — | The value chosen, in the mode's ISO form: yyyy-mm-dd (date), yyyy-mm-ddThh:mm (datetime) or hh:mm (time); value is read only when date is absent, so date="" is a cleared value. |
| `start-value` | string | empty | — | Range only: the ISO start date. |
| `end-value` | string | empty | — | Range only: the ISO end date. |
| `max-date` | string | empty | — | The latest ISO date that can be chosen; later days are disabled. In datetime mode it may carry a time (yyyy-mm-ddThh:mm), the latest time on that day. |
| `min-date` | string | empty | — | The earliest ISO date that can be chosen; earlier days are disabled. In datetime mode it may carry a time (yyyy-mm-ddThh:mm), the earliest time on that day. |
| `mode` | string | `date` | `date`, `datetime`, `time` | What is chosen: a date (the calendar), a date and a time (the calendar and the time row under it) or a time of day alone (the time row). The value is yyyy-mm-dd, yyyy-mm-ddThh:mm or hh:mm, the wall clock as the host writes it. |
| `min-time` | string | empty | — | datetime and time: the earliest time of day that can be chosen, hh:mm. |
| `max-time` | string | empty | — | datetime and time: the latest time of day that can be chosen, hh:mm. |
| `minute-step` | integer | `1` | 1 to 60 | datetime and time: the minutes a step moves, 1 to 60, counted from the hour; a typed time off the step is not taken. |
| `range` | boolean | false | — | Pick a start and an end instead of one date; date mode only. |
| `month` | integer | — | 0 to 11 | The month shown when the panel opens, 0-11; defaults to the chosen date's month, else the current one. |
| `year` | integer | — | — | The year shown when the panel opens; defaults to the chosen date's year, else the current one. |
| `context` | string | empty | empty, `month`, `year` | Which grid the panel opens on: days (empty), month or year. |
| `week-start` | integer | — | 0 to 6 | The first day of the week, 0 Sunday to 6 Saturday (1 Monday). Without the attribute it follows the page's language (ru: Monday, en-US: Sunday, ar-EG: Saturday). |
| `weekend` | string | empty | — | Weekend days are shown in red and announced as weekends. Leave empty to use Intl locale week data, with Saturday and Sunday as the fallback and Friday and Saturday for ar-EG. Use none for no weekends or a comma-separated list. Sunday is 0 or 7 and Saturday is 6, for example 6,7 or 5,6. |
| `locale` | string | empty | — | The language of month and day names; defaults to the page language. |
| `format` | string | empty | — | How the value is shown in the field and read when typed, e.g. DD.MM.YYYY: the whole text one value, a four-digit year from 1000 to 9999, HH hours (00-23) and mm minutes. Empty: the locale's order of day, month and year and the signs between them (Intl formatToParts: DD.MM.YYYY in ru and de, MM/DD/YYYY in en-US, YYYY-MM-DD in sv-SE); datetime adds “ HH:mm”, time is HH:mm. A date format given to datetime mode gets “ HH:mm”. The value stays ISO. |
| `close-on-select` | boolean | true | — | Close the panel once a date (or a range end) is chosen. |
| `input` | boolean | true | — | Draw the text field; without it only the panel is drawn. |
| `portal` | boolean | true | — | Draw the panel at the end of the document so no clipping ancestor cuts it. |
| `appearance` | string | `bordered` | `bordered`, `filled` | How the field looks, by the names every field uses (sf-input, sf-input-textarea, sf-dropdown, sf-input-quantity...): bordered, the default, a box with a border; filled, the container fill with no border and the bottom line. A value outside the list reads as bordered. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the field is an sf-input of this size. |
| `width` | string | empty | empty, `short`, `medium`, `long` | Width for the expected value: `short` for 20 characters (`--sf-field--width-short`, dates, numbers, codes), `medium` for 28 (names, phone numbers), or `long` for 44 (paths, emails, addresses). Width is capped by the container and scales with text size and density: 160/224/352 px with 16 px text or 140/196/308 px in compact layouts and on phones. Empty uses the full container width. |
| `input-name` | string | empty | — | The form field name of the value; wins over name. |
| `placeholder` | string | empty | — | Placeholder for an empty field. Editable dates default to locale-specific format tokens, such as MM/DD/YYYY for en-US and TT.MM.JJJJ for de. Range and read-only fields have no default placeholder. |
| `label` | string | empty | — | The field's visible label. |
| `disabled` | boolean | false | — | Disable the field and the panel. |
| `required` | boolean | false | — | Mark the field required in its form. |
| `invalid` | boolean | false | — | Draw the field invalid: the error border and aria-invalid on the native input. Removing it restores the valid field. |
| `error-message` | string | empty | — | The message under an invalid field; ignored while the field is valid. |
| `hint` | string | empty | — | The helper text under the field, read to the control as its description, as on sf-input. An error-message takes its place while the field is invalid and it comes back when invalid is removed. |
| `help` | string | empty | — | Help text behind the sf-help-mark button after the label. The mark uses the label’s size, one step below the value, without increasing the label row height. Its name includes the subject (“More about &lt;label>”). Empty omits the mark. |
| `icon-start` | string | empty | — | Leading icon identifying the purpose of the date, similar to a search icon on a search field. Supply a canonical name for `left-icon`. Omitted by default. The calendar (clock in time mode) is the trailing picker icon after Clear. |
| `hint-icon` | string | empty | — | The marker at the end of the field, as on sf-input; it stays while the field is invalid. |
| `input-root-class` | string | empty | — | Classes added to the field's root. |
| `mask` | boolean | false | — | Mask what can be typed in the field to the format. |
| `mask-pattern` | string | empty | — | Input mask; when not set it is derived from format, every letter a digit: DD.MM.YYYY gives 00.00.0000, the en-US MM/DD/YYYY 00/00/0000. |
| `mask-lazy` | boolean | false | — | Show the mask's placeholder characters only as they are typed. |
| `mask-placeholder-char` | string | `_` | — | The character that stands for a position not yet typed. |
| `mask-options` | string | empty | — | Further mask options as JSON, passed to the field's mask. |
| `name` | string | empty | — | The form field name of the value. input-name is the same and wins when both are set. |
| `preset` | string | empty | — | The chosen quick range's id. Set by a host it wins over start-value and end-value, and a relative one is resolved against today in the person's time zone when drawn; nothing is emitted for it. |
| `readonly` | boolean | false | — | Displays and submits the value without editing. The input cannot be typed into, the picker cannot open, and an inline calendar (input=false) rejects grid selections. A single date normally accepts typing. A range always uses the grid, which is independent of read-only state. |
| `value` | string or array | empty | — | The value in the mode's ISO form: yyyy-mm-dd, yyyy-mm-ddThh:mm (datetime) or hh:mm (time). As a property, [start, end] for a range (two ISO dates, "" for an end not chosen yet). The attribute is the initial value: once it is cleared it stays empty. |
| `open` | boolean | false | — | Whether the panel is open. |
| `aria-label` | string | empty | — | Accessible name for a date or time field rendered without a visible label. |
| `presets` | list | `[]` | — | Preset ranges in range mode only. The attribute accepts comma-separated built-in IDs. |
| `holidays` | list | `[]` | — | Site-specific special days as a `{date: 'YYYY-MM-DD', kind, name?}` list, supplied as a property or JSON attribute. `holiday` and `day-off` (rescheduled day off) use weekend colors, and `working-day` (rescheduled working day) uses weekday colors. Each listed date has a dot, includes its title in its accessible name, and shows a description below the grid on hover, focus, or selection. An empty list retains the usual weekend styling. The site supplies country-specific calendars. |
| `day-marks` | object | `{}` | — | Day markers. Set the property to a function `(isoDate) -> {count?, tone?, label?} \| null` called for each rendered day, or a map `{'YYYY-MM-DD': {count?, tone?, label?}}`. The attribute accepts that map as JSON. A `count` of 1 or an omitted count draws a dot below the number. At 2 or more it displays a small count, capped at “99+,” in `tone` (default `primary`). A `count` below 1 hides the marker. Day height stays constant. The accessible name ends with `label` if supplied, otherwise a localized count such as “3 events,” or “has events.” When the function reads new data, call `refresh()`. Assigning a new map or attribute redraws automatically. Without marker data, days have no markers. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `template` | string | `default` | — | Which template draws it. |
| `root-class` | string | empty | — | Classes added to the component's root. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
| :--- | :--- | :--- |
| `openPanel(args: object)` | object | Open the popup; optionally move focus into the calendar. |
| `closePanel(args: object)` | object | Close the popup; optionally restore focus to the field. |
| `togglePanel()` | object | Toggle the popup without changing the selected value. |
| `choosePreset(args: object)` | object | Choose a quick range: set its dates, show the month it ends in and emit change once. |
| `chooseCustomRange()` | object | Let go of the quick range and move focus to the grid. |
| `refresh()` | object | Draws the day marks again (vocabulary refresh): for a day-marks function whose data changed. Answers applied. |
| `setContext(context: string)` | object | Open the day, month or year calendar context. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | A date, a time or a range endpoint was chosen; dispatched on the host. The name to bind. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-date>`, contract `smart.input-date` version `1.18.1` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Used in products. Future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a dialog. Supply a label or `aria-label`. Keyboard support: `Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `PageUp`, and `PageDown`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-date` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-date` |

## See also

- [Text field](/en/smart/forms/inputs/) when typing a date is easier.
- [Class-based date picker](/en/components/forms/datepicker/) for calendar styling in static markup.
- Recipes: [Checkout](/en/recipes/edit/checkout/), [Report period](/en/recipes/find/report-period/)
