---
title: "Date picker"
description: "Calendar surface classes for days, selected dates, ranges, months, and years."
profile: reference
---

# Date picker

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

The calendar displays the days of a month and a selected date or range. Use these classes to style a calendar built by your own code or rendered on the server. The [date picker smart component](/en/smart/forms/datepicker/) uses the same surface and adds navigation, date selection, and keyboard controls.

## Example

:::example {id="components/datepicker/overview" label="Month with a selected day"}
:::

## Markup

The example above shows the minimum markup. Inside `sf-datepicker`, place the `sf-datepicker-top` header, a `sf-datepicker-row` weekday row containing `sf-datepicker-weekday`, and `sf-datepicker-main` containing a row of `sf-datepicker-row` days.

- `sf-datepicker` provides the calendar surface with a raised background, shadow, rounded corners, and space for seven days across. Give it `role="group"` and an `aria-label` that names the month.
- `sf-datepicker-top` with the `grid items-cross-center` utilities divides the header into three columns: a previous button, `sf-datepicker-period` with the month name, and a next button. Use `sf-icon-button--size-1/2` for the arrows, as in the smart date picker, to keep the header the same height as a row of days.
- Place `sf-datepicker-weekday` weekday labels in a `grid grid-col-7` row. Hide this row from assistive technology because each day button announces the full date.
- Use `<button type="button" class="sf-datepicker-day">` for each day, with its number in `sf-datepicker-day-date` and the full date in `aria-label`.
- To select a month or year, place `sf-datepicker-context` with `sf-datepicker-text` buttons over the days.

## Variants

### Day appearance

`sf-datepicker-day-off` colors weekend numbers while keeping them selectable. `sf-datepicker-another-month` dims adjacent-month dates in the first and last weeks. Use `sf-datepicker-day-info` below the number for a short label such as available seats, event count, or price. Use `sf-datepicker-day-special` for a dot below a holiday or a day with an event.

:::example {id="components/datepicker/day-kinds" label="Day appearance"}
:::

### Month and year cells

Use `sf-datepicker-text` to select a month or year without showing days. These cells support the same states as days: `active`, `disabled`, and the range classes `sf-datepicker-text-start`, `sf-datepicker-text-selected`, and `sf-datepicker-text-end`. Use a grid without gaps (`grid grid-col-3` without `gap-*`) so the range highlight is continuous. Every cell in the range, including interior cells, receives `aria-pressed="true"`.

:::example {id="components/datepicker/text-cells" label="Month and year cells"}
:::

## States

Classes and the button’s native `disabled` attribute control day states. The component handles hover and pressed states automatically.

### Selected

The `active` class fills a selected day with the primary color, including weekends. Convey selection in `aria-pressed="true"` or `aria-label` as well.

:::example {id="components/datepicker/state-active" label="Selected day"}
:::

### Date range

Use `sf-datepicker-day-start` on the first day, `sf-datepicker-day-selected` on the days in between, and `sf-datepicker-day-end` on the last day. The endpoints use the primary fill and round their outer ends. Interior days use a lighter fill.

:::example {id="components/datepicker/state-range" label="September 14–18"}
:::

### Disabled

The button’s native `disabled` attribute or the `disabled` class dims the day number and label. A disabled weekend loses its weekend color. Native `disabled` also removes the day from the focus order.

:::example {id="components/datepicker/state-disabled" label="Disabled days"}
:::

### Focus

When the user presses Tab to focus a day, `:focus-visible` gives it a focus ring. The example uses the `focus-visible` class, which the component styles the same way as `:focus-visible`.

:::example {id="components/datepicker/state-focus" label="Focused day"}
:::

## Accessibility

- Give the day button a full date in `aria-label`, such as “September 15, 2026.” A number alone gives screen reader users no month or year for context.
- Communicate selection, date ranges, weekends, and disabled states through `aria-pressed`, `disabled`, and text in `aria-label` as well as color. In static class-based markup, a day is a button with `aria-pressed`. The [smart date picker](/en/smart/forms/datepicker/) uses a table with `role="grid"`. Each day has `role="gridcell"` and `aria-selected`, and today has `aria-current="date"`.
- Mark today with `aria-current="date"` or the `sf-datepicker-day-today` class. The calendar draws a border around it.
- For keyboard navigation between days and months using arrows, Home, End, and month paging, use the smart date picker or implement it in your code. The classes provide styling only.
- In forced colors mode, selected and disabled days use system colors.

## Classes

| Role | Classes |
| :--- | :--- |
| Block | `sf-datepicker` |
| Parts | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| Modifiers | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-datepicker`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-datepicker-background-color` | Surface for the calendar and its month and year lists. | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | Day number at rest. Adjacent-month, weekend, disabled, and selected days use their own colors. | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | Selected day and endpoints of the selected range. | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | Number on a selected day. | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | Interior days of the selected range. | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | Weekday names above the grid. | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | Weekend color role. Weekend numbers use a palette red separate from the error role. Weekend days in an adjacent month use it at 80%. | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rule (`.sf-datepicker`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-datepicker--background-color` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-bottom` |
| `--sf-datepicker--padding-left` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-top` |
| `--sf-datepicker-another-month--opacity` | unset; modifiers set it, for example `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`: `1` | `opacity` |
| `--sf-datepicker-context--background-color` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-context`: `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | unset; modifiers set it, for example `.sf-datepicker-day`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | unset; modifiers set it, for example `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | unset; modifiers set it, for example `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | unset; modifiers set it, for example `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | unset; modifiers set it, for example `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | unset; modifiers set it, for example `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | unset; modifiers set it, for example `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | unset; modifiers set it, for example `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | unset; modifiers set it, for example `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`: `var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-main`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | unset; modifiers set it, for example `.sf-datepicker.sf-datepicker--presets`: `calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-row`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | unset; modifiers set it, for example `.sf-datepicker-text`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | unset; modifiers set it, for example `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | unset; modifiers set it, for example `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | unset; modifiers set it, for example `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | unset; modifiers set it, for example `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | unset; modifiers set it, for example `.sf-datepicker-text`: `var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-top`: `var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | unset; modifiers set it, for example `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`: `var(--sf-datepicker--day-off-color)` | `color` |

## See also

- [Date picker smart component](/en/smart/forms/datepicker/)
