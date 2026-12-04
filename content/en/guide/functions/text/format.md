---
title: "Dates, numbers, and sizes"
description: "Use SF.format and Intl to display dates, relative times, numbers, currency amounts, and file sizes in the page language."
---

# Dates, numbers, and sizes

`SF.format` displays values using the conventions of the language around them. For example, English output can read “Nov 3, 2026,” “5 minutes ago,” or “1,234.50.” Pass the node next to the value so a section with its own language gets the right format. Framework components follow the same rules, keeping labels consistent across the page.

## Usage

```js
const {format} = window.SF;
format.date(at, {node});                         // Nov 3, 2026
format.date(at, {node, date: 'long', time: 'short'}); // November 3, 2026 at 2:05 PM
format.relativeDay(at, {node});                  // today, yesterday, Friday, October 27
format.relativeTime(at, {node});                 // 5 minutes ago
format.number(1234.5, 'currency-RUB', {node});   // RUB 1,234.50
format.fileSize(1468006, {node});                // 1.4 MB
```

Each function accepts `{locale, node}`. An explicit `locale` takes precedence. Otherwise, formatting uses the language in effect for `node` from the nearest enclosing `[lang]`.

| Member | Behavior |
|:---|:---|
| `date(value, {date, time, intl})` | Formats the date and time. Set `date` and `time` to `'short'`, `'medium'` (the default for the date), or `'long'`. Set either to `null` to omit it. Pass Intl options directly through `intl`. |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | Returns “today,” “yesterday,” “tomorrow,” a weekday within a week, or a date. Uses calendar days in the reader’s time zone. Set `weekday: false` to skip weekday names or `capital: true` to capitalize the label. Use `today`, `yesterday`, and `tomorrow` to supply custom labels. |
| `msUntilNextDay(now)` | Returns the number of milliseconds until the reader’s local midnight, when “today” becomes “yesterday.” |
| `relativeTime(value, {now})` | Returns relative time such as “5 minutes ago” or “in 2 hours.” |
| `dayOffset(value, {now})` | Returns the difference in calendar days, such as `0` for today or `-1` for yesterday. |
| `number(value, format, {step, grouping, gap})` | Formats a number with `number`, `integer`, `decimal-<n>`, `percent`, `compact`, `currency-<CODE>`, or `unit-<unit>`. Set `grouping: false` to omit digit grouping separators. |
| `numberOptions(format, step)` | Returns Intl options for a format name. |
| `fileSize(size, {units})` | Formats a file size in bytes, KB, MB, or GB. Supply custom unit labels in the `units` array. |
| `locale({locale, node})` | Returns the locale, including the region, used to format the value. |

## Availability

Available from Core as soon as `core.js` runs.

## Example

The script displays the same values in two blocks with different languages. The block marked `lang="en"` uses English formatting.

:::example {id="guide/functions/format" label="Dates, numbers, and sizes" preview=sandbox log_console=true}
:::

## Special cases

- A missing date, `NaN`, or `null` produces an empty string. Use `gap` to supply a placeholder, as in `format.number(NaN, 'number', {gap: '—'})`.
- An unknown format falls back to `number`. An unknown currency or unit displays as a plain number.
- Relative day labels change at midnight. A component can schedule a timer using `msUntilNextDay()` plus a one-second margin, then rerender its labels.
- A component built with SIMAI Framework can import just the functions it uses from `core/js/format-number.js`, `core/js/format-date.js`, `core/js/format-relative.js`, and `core/js/format-file-size.js`. Importing these modules has no page side effects.

## See also

- [Interface language](/en/guide/size-and-type/language/) explains how a page region gets its language.
- [Component strings](/en/guide/functions/text/page-text/) looks up strings in a node’s language.
