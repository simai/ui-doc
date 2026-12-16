---
title: "Field renderers by property type"
description: "Use SF.fieldRenderers to display, edit, and filter record properties by type, render table cells, and handle changes through the host."
---

# Field renderers by property type

A record property such as a string, number, date, choice, record reference, file, or color has a consistent presentation across record cards, table rows, and filters. `SF.fieldRenderers` supplies the rendering functions for each type. The calling component or page (the host) supplies values and answers requests. The renderers have no data store or server connection of their own.

> This page describes the release used to build this site. Under the standard, a display-only cell uses class-based markup. A smart element appears only during editing, and a cell write waits for `settle`. See [Editing a record in a cell](/en/guide/smart-components/entries/#editing-a-record-in-a-cell).

## Available renderers

Each property type supports up to four modes:

- **View** displays a read-only value on a record card.
- **Edit** provides a form control for changing the value.
- **Cell** displays a value in a table row.
- **Filter** provides a control for filtering by that property.

`<sf-view-table>` uses the cell and filter renderers. The record card, `<sf-view-properties>`, uses the view and edit renderers. Both belong to the `view` set. See [Data table](/en/sets/view/table/) and [Property view](/en/sets/view/properties/). A page can call the same functions directly.

The renderers are available on `window.SF.fieldRenderers`.

| Member | Purpose |
|:---|:---|
| `renderViewField(field, value, host, options)` | View template |
| `renderEditField(field, value, host, options)` | Edit template |
| `renderCellField(field, value, host)` | Table cell content |
| `renderFilterField(field, host)` | Filter control template |
| `FILTER_RENDERERS` | Filter functions keyed by property type and filter control name |
| `dateTime` | Date/time and time-of-day helpers: `split`, `compose`, `normalizeTime`, `splitTime`, and `composeTime` |
| `registry` | Property types with their templates, parameters, and modes |

## When the renderers are available

The renderer set has no tag to trigger loading from page markup. The `view` set bundles a copy with each of `<sf-view-table>`, `<sf-view>`, and `<sf-view-properties>`. The release also provides `smart/field-renderers/js/field-renderers.js` under the smart component base path, `SF.Loader.smartPath`.

`SF.whenFieldRenderers()` returns a promise that resolves to the set. If the set is missing, the function loads the standalone file once, using the `.min.js` suffix when `SF.Loader.minified` is enabled. Whichever bundle provides the set dispatches `sf-field-renderers-ready` on `document`, resolving the promise. This handles both script loading and readiness:

```js
const set = await SF.whenFieldRenderers();
```

`SF.whenFieldRenderers` is available after Loader starts. Scripts that run earlier must first `await SF.ready`.

The promise also waits for renderer strings in the page language, up to `SF_BOOT_CONFIG.languageWait` milliseconds (800 by default). Until those strings arrive, type and template labels in `registry` (including `label.ru`) return English text. If your page copies labels into its own markup, render after `await SF.whenFieldRenderers()` and render again if the strings arrive later. Subscribe with `SF.language.onChange(listener)` to receive each change to the page’s strings.

## Field descriptor

The first argument is a plain object, `field`. The renderer uses the first defined type key in this order: `propertyType`, `type`, `dataType`. Filters check `filter.control` first and fall back to text search if no type is available.

| Key | Behavior |
|:---|:---|
| `key` | Field name. The form control receives `name="sf_field_<key>"` and the filter receives `sf_filter_<key>`. |
| `label` | Supplies the edit control’s `aria-label` or `label`, or the color label. |
| `template` | Selects a type-specific template. Numbers support `stepper`, `scale`, and `meter`. Single choice supports `buttons`, multiple choice supports `checklist` and `badges`, and files support `image`, `image_card`, and `image_list`. Omit it for the [default template](#property-types). |
| `templateParams` | Template options include `size`, `swatches`, `trueText`, `falseText`, `badge`, and `language`, described below. |
| `options` | Choices as `{value, label}`. Optional `color` sets the badge color using a framework scheme or hex value. Lookup falls back to `filter.options`, then `constraints.options`. |
| `required` | Sets the edit control’s `required` attribute for strings, text, numbers, dates, choices, record pickers, and code. A required boolean uses a checkbox in a form with a Save button and a switch for immediate changes (`apply: 'instant'`). A required color cannot be cleared. |
| `readonly` | With `true`, `renderEditField` returns the view for any type. |
| `unit` | Unit displayed after a number in view mode. |
| `placeholder` | Hint in empty string, text, and record fields and empty single- or multiple-choice dropdowns. |
| `mask` | Pattern for a plain string, supported by record view port 1.16.0. See `mask-pattern` in [Inputs](/en/smart/forms/inputs/). The `phone` and `password` types ignore it. |
| `nullable` | When `false`, a cleared masked string returns `""`. |
| `templateParams.size` | Size step for the `buttons` choice template: `1/2`, `1`, or `2`. Defaults to the panel size. |
| `searchPlaceholder` | Search hint in a record picker. |
| `multiple` | Allows multiple files in a file field. |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | File drop zone restrictions and text. |
| `templateParams.swatches` | Palette used for edit swatches and filter options. |
| `inheritedValue` | Theme color to use until a local color is selected. |
| `templateParams.trueText`, `templateParams.falseText` | Yes/no labels for a boolean field. Also available as `labels.true` and `labels.false`. |
| `templateParams.badge` | Badge appearance in a view or cell. Defaults to `tonal`. For choice options, `true` displays a badge and `false` displays a colored dot. |
| `templateParams.language` | Code language for `include`, exposed as `data-language`. |
| `filter` | Filter options: `control`, `operators`, `defaultOperator`, `options`, and `searchable`. |

The only member the renderers read from `constraints` is `constraints.options`.

## Values by type

The second argument is the field value. You can wrap a scalar as `{value, text}`, where `value` holds the data and `text` is the host-formatted representation shown in view mode. A numeric scale needs the underlying `value`.

| Type | Value |
|:---|:---|
| `string`, `text`, `include` | String |
| `email` | Email address such as `name@example.com`. Views and cells display a `mailto:` link. |
| `password` | `{set: true}` or `{set: false}`. The host never supplies the stored password. |
| `number` | Number or decimal string such as `"1500.50"`. The `scale` template expects 0–100 and displays other values as text. |
| `date` | `YYYY-MM-DD` or a date/time string. Editing the day preserves the time. |
| `datetime` | ISO 8601 date and time such as `2026-11-15T10:30:00`, with optional seconds, fractional seconds, and time zone. Also accepts `YYYY-MM-DD` alone. |
| `time` | Time of day in `hh:mm` format, or `hh:mm:ss` with optional fractional seconds when the host stores seconds. |
| `boolean` | `true` or `false`. A missing value means unset. |
| `choice` | One value from `options` |
| `choices` | Array of values from `options`. In a `badges` cell, each item may be `{value, text}`. |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`. Include `href` only for a record the user can open. |
| `lookup` | `{value, label}`, or an array of these objects with `multiple`. The value has no navigation target. |
| `file` | `{label, mime, href, size}` or an array of these objects. Accepts `name` for `label` and `mimeType` for `mime`. Cells require `label`. |
| `color` | Color string such as `#1d4ed8` |

Supply display names for people and records. The renderers do not resolve IDs to names.

The `view` set (`sf-view-properties`, `sf-view-flow`) handles viewing and editing `money`, `percent`, `items`, `complex`, and `ru.requisites`. The field renderers handle only their cells and filters. Money takes `{amount, currency}` or just an amount if `currency` is specified. Examples of formatted values include “₽1,500.50” for money, “12.5%” for a percentage, and “3 rows” for a row count. Numeric amounts arrive as decimal strings to preserve precision.

## Return values

`renderViewField(field, value, host, options)` returns a Lit template, `SF.nothing` when there is nothing to display, or `null` when the type has no view. The `host` argument is optional.

`renderEditField(field, value, host, options)` returns a Lit template, or `null` if the type has no editor or the host lacks `setFieldValue`. For `readonly: true`, it returns the view template. A record picker (`user`, `record`, `relation`) returns `null` unless the host supplies both `getFieldOptionsPage` and `loadFieldOptions`. It also returns `null` if the host responds with `status: 'unsupported'`.

Use `SF.render(template, container)` to render a template into a page container. `options.size` sets the control size step to `'1/2'` or the default `'1'`. In a view, it sets `line` for badges, links, and avatars.

In a `choices` view, each value gets an `<sf-tag>` wide enough for its text. Tags wrap onto subsequent lines, so even a hundred values remain readable in a narrow column. The view cannot collapse a long list. On a record card, the field itself acts as a button to edit its group, and a button cannot contain another control.

The `choices` editor uses a multiselect dropdown for up to 12 options. At 13 or more, it uses checkboxes in two columns when space permits and one otherwise. This keeps selections visible and avoids nested scrolling. To override the default at any list length, use `template: 'checklist'` or `template: 'dropdown'`.

A `datetime` editor uses a single [date picker](/en/smart/forms/datepicker/), `<sf-input-date mode="datetime">`, with a time input below the calendar. It accepts input such as “11/15/2026 10:30”, uses the same size as other fields, and takes its accessible name from the field label. A `time` editor uses the same element with `mode="time"`, showing only the time input (for example, “10:30”). Set `min` and `max` to ISO dates or date/time values for `datetime`, or `hh:mm` for `time`. Set `step` to a minute interval from 1 to 60.

- An untouched field sends nothing.
- Changing the day preserves the stored time, including seconds and time zone. Changing the time preserves the zone. A new value has no zone and represents the host’s local time. For time of day, keeping the same minute returns the original text. A new minute preserves the storage format, such as `hh:mm:00` when the host stores seconds.
- Clearing the field sends `null`. Restoring the original value sends `undefined`, indicating no change.
- The control accepts only complete values. A day always includes a time. If typed text cannot be parsed, the field restores the previous value. Incomplete values never reach the host.

A host that renders its own field can use the same `SF.fieldRenderers.dateTime` helpers.

| Function | Behavior |
|:---|:---|
| `split(value)` | Returns `{date, time, rest, zone, known}`. With `known: false`, the value is not a date/time. |
| `compose(stored, {date, time})` | Returns `{value}` to write or `{error}` with `dateMissing`, `dateInvalid`, `timeMissing`, or `timeInvalid`. |
| `normalizeTime(text)` | Returns `hh:mm`, an empty string for empty input, or `null` for an invalid time. |
| `splitTime(value)` | Parses a time of day as `split` parses a date/time. |
| `composeTime(stored, text)` | Returns `{value}` to write (`null` clears it) or `{error: 'timeInvalid'}`. |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

For `password`, the host passes only `{set: true}` or `{set: false}`. A missing value or `null` means unset. Views, cells, and read-only fields show only “Set” or “Not set” in the page language. The editor starts with an empty password input (`autocomplete="new-password"`). Its visibility button applies to newly typed text and names the next action, “Show password” or “Hide password.” When a password is already set, the hint explains that typing a new password replaces it. The field ignores `required` in that case. Leaving it blank keeps the existing password. Only user input triggers `setFieldValue`. Saving an untouched field neither clears nor resubmits the password. This field cannot remove an existing password.

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // undefined: the user cleared the field, so the key is omitted when saving.
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: 'Storage password', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**Masked strings.** A plain string with `mask` uses an [input](/en/smart/forms/inputs/) with that pattern. The host receives the displayed text, including the mask literals. An empty field sends `null`, or an empty string with `nullable: false`. For incomplete input, the renderer passes the typed text and calls `setFieldError` with a message asking the user to complete the field. The field displays the error on blur. If the host lacks `setFieldError`, the renderer sends `undefined` to omit the key from the save. Completing the input clears the error.

**Choices with the `buttons` template.** A short list such as view, level, or yes/no/maybe uses a [segmented control](/en/smart/actions/segmented/) with one button per option. Tab enters the control. Arrow keys move and select, and Space or Enter selects. Screen readers identify it as a radio group. The buttons wrap at narrow widths, retaining the same control type at every width. Set `size` to `1/2`, `1`, or `2`, or inherit the panel size. The track matches a button of the same size so it aligns with neighboring fields. Selecting a numeric option such as `2` returns a number. Selecting an active button again clears an optional field (`null`) and leaves a required field selected. A read-only group shows the current selection and prevents changes. A disabled field disables the whole group.

`renderCellField(field, value, host)` returns the same content format a host passes to the table: a string, a `{component: {type, props}}` object, or an array of these. Color and code return Lit templates. A `null` result tells the table to display the value as supplied. Cell elements use `line` set to `1/2` so sizing a control does not increase the row height.

`renderFilterField(field, host)` returns a filter control template. `FILTER_RENDERERS` exposes the same functions by property type and by control name: `range`, `date-range`, `multi-select`, `single-select`, `entity-multi-select`, and `entity-single-select`.

## Host and changes

The renderer set emits no events of its own. An editor listens for `change` on its form control, plus `input` for strings, text, numbers, and code, then calls `host.setFieldValue(field, value)`. The host stores the value and decides when to render again.

| Type | Value passed to `setFieldValue` |
|:---|:---|
| `string`, `text`, `include` | String. Masked strings include visible mask literals. |
| `email` | Address with leading and trailing whitespace removed. If the address looks invalid, the field displays an error asking for an email address. Hosts with `setFieldError` receive the input and error. Other hosts receive `undefined`. |
| `password` | Newly typed password, or `undefined` when the input is erased. |
| `number` | Number, or `null` when cleared. If the original value was a string or the field declares `precision`, it returns a decimal string such as `"1500.50"` and rejects excess decimal places. The `stepper` template returns the numeric value of a [quantity field](/en/smart/forms/quantity/) with `step`, `min`, and `max`. Decimal places come from `precision`, then `step`, defaulting to two. Integers have no decimal places. |
| `date` | Date string, retaining the previous time for a date/time value. |
| `datetime` | ISO 8601 date/time string, `null` when cleared, or `undefined` when restored to the original value. |
| `time` | Time string, `null` when cleared, or `undefined` when restored to the original value. |
| `boolean` | `true` or `false`, plus `null` for an optional field. |
| `choice` | Option value. The `buttons` template can also send `null` when the active button is pressed again. |
| `choices` | Array of values. |
| `user`, `record`, `relation` | Selected record as `{value, label}`, or `null`. |
| `lookup` | Selected option as `{value, label}`, or `null`. With `multiple`, an array. |
| `file` | Files remaining after removal as an array, a single file, or `null`. For a single file with the `image` template, the [image field](/en/smart/forms/image-field/) returns a file object with a `File` in `file` and its URL in `href`, or `null` after removal. |
| `color` | Color string. |

Each optional host method enables a specific capability.

| Host method | Purpose |
|:---|:---|
| `formatFieldValue(field, value)` | Custom formatting in views and in date and number cells. Returns a string or nothing. |
| `getFieldText(key)` | Overrides renderer strings such as “Yes,” “Retry,” and “Load more.” |
| `setFieldError(field, message)` | Reports a field error the renderer has displayed, such as an incomplete masked string. A `null` message clears the error. |
| `getFieldOptionsPage(field)` | Supplies a record picker page as `{items, status, nextCursor}`. |
| `loadFieldOptions(field, {cursor, search})` | Requests the next page or a search. |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | Read or write the record picker search string. |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | Handle uploads. The upload zone requires both methods. |
| `retryFieldUpload(field, index)` | Retries a file upload. |

Filters use a different host that manages the table’s filter dialog state. Use `getFilterControlValue(key)` and `patchTempFilterValue(key, {value, values, operator, currency})` for values. The `values` list holds values pasted into an `in` condition, and `currency` identifies the currency for multi-currency fields. Operator identifiers use snake case, such as `not_empty`, `last_days` and `next_days`. Use `getFilterOperatorLabel(operator)` for operator labels. Use `getVisibleFilterOptions(field)` and `renderFilterOption(field, option)` for the option list, `getFilterOptionSearch(key)` and `patchTempFilterOptionSearch(key, search)` for option searches, and `getEndpointFilterPage(field)` and `loadEndpointFilterPage(field, cursor, search)` for server-backed options. `host.size` sets the size step of filter controls.

## Calling the renderers

### Read-only value

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: 'Weight', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### Editable field

```js
const values = {title: 'SIMAI: Payments'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: 'Title', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### Table cell

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: 'Published', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: 'Published', appearance: 'tonal', scheme: 'success'}}}
```

### Example of view, edit, and cell rendering

The page gets the renderers through `SF.whenFieldRenderers()`, displays four read-only fields and two editable fields, then shows the values received by the host and the cell content below them.

:::example {id="guide/field-renderers/overview" label="Preview"}
:::

See the [property type gallery](/en/guide/smart-components/property-types/) for each type and template in view and edit mode.

## Property types

The table comes from the release registry, the same list available to a page through `SF.fieldRenderers.registry`. Generate it with `node scripts/build-property-types-reference.mjs`. Manual edits will diverge from the release when the check runs.

**View** and **Edit** indicate whether the type has its own display and edit control. Under **Cell** and **Filter**, “Custom” means the type has a dedicated function. With “Text,” the cell displays the value as supplied or the filter uses text search.

| Type | Name | Templates | Parameters | View | Edit | Cell | Filter |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | String | `input` — Text input (default) | `placeholder`, `mask`, `nullable`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `phone` | Phone | `phone_input` — Phone input with country code (default) | `defaultCountry`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `password` | Password | `input` — Password input (default) | `placeholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `url` | URL | `input` — URL input (default) | `placeholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `email` | Email | `input` — Email input (default) | `placeholder`, `autocomplete`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `link` | Link with text | `link` — Link (default) | `required`, `readonly` | Yes | Yes | Custom | Custom |
| `ru.inn` | Russian taxpayer ID | `input` — Numeric input (default) | `holder`, `placeholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `text` | Text | `textarea` — Multiline text input (default) | `placeholder`, `required`, `readonly` | Yes | Yes | Text | Custom |
| `html` | Rich text | `editor` — Editor (default) | `placeholder`, `required`, `readonly` | Yes | Yes | Custom | Text |
| `number` | Number | `input` — Number input (default), `stepper` — Minus and plus buttons, `scale` — Level scale, `meter` — Fraction of a limit | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `date` | Date | `datepicker` — Date input with calendar (default) | `min`, `max`, `format`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `datetime` | Date and time | `datepicker` — Date and time input (default) | `min`, `max`, `step`, `format`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `time` | Time | `timepicker` — Time input (default) | `min`, `max`, `step`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `boolean` | Boolean | `switch` — Switch (default), `checkbox` — Checkbox, `buttons` — Yes/no buttons | `trueText`, `falseText`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `choice` | Single choice | `dropdown` — Dropdown (default), `buttons` — Buttons | `options`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `choices` | Multiple choice | `dropdown` — Dropdown (default), `checklist` — Checkboxes, `badges` — Badges | `options`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `user` | User | `reference_picker` — Employee picker (default) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `record` | Record | `reference_picker` — Record picker (default) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `relation` | Relation | `reference_picker` — Record picker (default) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `lookup` | Lookup | `source_picker` — Lookup picker (default) | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `file` | File | `upload` — File upload (default), `image` — Image, `image_card` — Image card, `image_list` — Image list | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `color` | Color | `color_picker` — Color picker (default) | `required`, `readonly` | Yes | Yes | Custom | Custom |
| `include` | Code | `script` — Code (default) | `required`, `readonly` | Yes | Yes | Custom | Text |
| `money` | Money | `money_input` — Amount with currency (default) | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `percent` | Percentage | `input` — Number input (default), `stepper` — Minus and plus buttons, `scale` — Level scale, `meter` — Fraction of a limit | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | Yes | Yes | Custom | Custom |
| `items` | Rows | `rows` — Table of rows (default) | `columns`, `minRows`, `maxRows`, `required`, `readonly` | No | No | Custom | Custom |
| `complex` | Composite | `parts` — Parts (default) | `parts`, `required`, `readonly` | No | No | Text | Text |
| `ru.requisites` | Registration details | `requisites` — Registration details block (default) | `parts`, `required`, `readonly` | No | No | Text | Text |
