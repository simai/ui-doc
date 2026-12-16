---
title: "Dropdown"
description: "Select one or more values from a collapsible list of options."
profile: reference
---

# Dropdown

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.5]{variant=outline scheme=on-surface size=1/2}

A dropdown saves space by keeping options collapsed until the user chooses a value. Each option has a visible label and a separate machine-readable value. For a small set that fits on screen, use [radio buttons](/en/components/forms/radio/) or [checkboxes](/en/components/forms/checkbox/).

## Example

:::example {id="components/dropdown/overview" label="Choose a city"}
:::

## Markup

The example above shows the minimum markup. The `sf-dropdown` root contains an `sf-dropdown-label`, an `sf-dropdown-field`, and an `sf-list`.

- Give `sf-dropdown` a size (`sf-dropdown--size-{size}`), field variant (`sf-dropdown--outlined` or `sf-dropdown--filled`), selection display (`sf-dropdown--text` or `sf-dropdown--tag`), and `flex flex-col`. The `value` attribute sets the initial selection as comma-separated machine values.
- Put the label text in `sf-dropdown-text` inside `sf-dropdown-label`.
- Apply `cursor-pointer items-cross-center transition flex relative` to `sf-dropdown-field`. Include an `input` of type `hidden` with `sf-dropdown-hidden-input` and a `name` to submit the selection, a text `input` with a `placeholder`, and an `sf-icon-button … absolute` toggle with a `keyboard_arrow_down` icon.
- Nest `sf-list-container-wrap`, `sf-list-container`, and `sf-list-item` inside `sf-list` in that order. Each option has a machine value in `data-value` and a label inside `sf-list-item-container`.
- The script connects the button to the list, sets roles and states, displays the selection in the field, and dispatches events automatically.

## Variants

### Field appearance

`sf-dropdown--outlined`, `sf-dropdown--filled` • [reference](#classes)

Use `sf-dropdown--outlined` for a bordered field or `sf-dropdown--filled` for a tonal fill. The field uses the control radius (`--sf-radius--ui`) and the panel uses the large surface radius (`--sf-radius--surface`). A filled field takes on the outlined appearance while open or focused. Match the other fields in the form.

:::example {id="components/dropdown/variants" label="Outlined and filled fields"}
:::

### Displaying the selection

`sf-dropdown--text`, `sf-dropdown--tag` • [reference](#classes)

`sf-dropdown--text` displays selected labels as text. `sf-dropdown--tag` displays separate tags. The `multiple` attribute enables multiple selection and is on by default for `sf-dropdown--tag`. The hidden field submits the values as a comma-separated string.

Remove a tag with its close button or by selecting its option again. Long labels truncate with an ellipsis. Tags wrap without covering the toggle button.

:::example {id="components/dropdown/tags" label="Text labels and tags"}
:::

### Size

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` • [reference](#classes)

The three sizes match the form fields: `sf-dropdown--size-1/2`, `sf-dropdown--size-1`, and `sf-dropdown--size-2`. Size changes the height, padding, text, list options, and toggle together. Give list items the matching `sf-list-item--size-…` class. The release treats `1/3` and `3` as `1/2` and `2` and logs a console warning.

:::example {id="components/dropdown/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Width

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [reference](#classes)

Choose the field width for the expected value. On the character-based width scale, `short` is 20 characters (date, number, code), `medium` is 28 (name, phone), and `long` is 44 (path, email, address). Apply the class to `.sf-dropdown` to limit the field to that width or its container width, whichever is narrower. At a font size of 16 px the widths are 160, 224, and 352 px. At compact density and on phones they are 140, 196, and 308 px. Without a width class the field fills its container. The `sf-dropdown` smart component emits the same class with `width="short | medium | long"`, so the width matches from first paint.

:::example {id="components/dropdown/width" label="Dropdown width"}
:::

### Density

At compact density (`data-sf-density="compact"` on a region or `<html>`), the field, list rows, and text shrink by one size. A size 1 field becomes 32 px tall instead of 40 px.

:::example {id="components/dropdown/density" label="Regular and compact density"}
:::

### List options

An option can contain text (`sf-list-item--text`), an icon (`sf-list-item--icon`), a checkbox (`sf-list-item--checkbox`), an avatar (`sf-list-item--avatar`), or a color swatch (`sf-list-item--color`). Treat nested graphics as decorative. The whole option receives focus and selection. The dropdown supplies the option role, keyboard interaction, and `aria-selected`.

:::example {id="components/dropdown/options" label="Option types"}
:::

### Flags in options

Place a [flag](/en/components/content/flag/) in the icon position of `sf-list-item--icon`. Use `sf-flag sf-flag--rect` with a country code in `data-country` and `aria-hidden="true"`. The selected flag also appears in the field. Write the language name in that language and set `lang` on the option. Flags identify countries, so specify the regional variant in the label when needed, such as “English (UK).”

:::example {id="components/dropdown/language" label="Language selection"}
:::

For a ready-made site language switcher, use the [language selector](/en/smart/navigation/language/) smart component (`sf-language`). It displays languages in their native names, links to the URL for each language, and switches the page language. It uses no flags.

### Search

The borderless `sf-list-search` header aligns its icon and search text with the icons and labels in the rows. A full-width divider runs below the header. The header stays in place while the rows scroll. Search filters by visible label and preserves machine values. Include search for lists with ten or more rows. Short lists do not need it. The same guidance applies to `<sf-dropdown>`.

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="Search the list" placeholder="Search">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="Searchable list"}
:::

### Groups

Start a group with `sf-list-heading` containing text in `sf-list-heading-container`. Items beneath it are read together without repeating the group name for every option. The heading cannot be selected or focused.

:::example {id="components/dropdown/groups" label="Grouped options"}
:::

### Custom trigger

Use another control to open the list, such as an icon button in a group heading or a plus button in a toolbar. Put it in `sf-dropdown-trigger` in place of `sf-dropdown-field`. The component handles activation and leaves the appearance to the trigger. `sf-list--free-width` lets the list have a width independent of the trigger.

The example also uses a grid. `sf-list-container--grid` lays out six items per row by default. Set the column count with `--sf-list-container--columns` and the scrollable grid height with `--sf-dropdown--grid-height`. Each grid item shows an image and keeps its label as its search name and `title` tooltip.

:::example {id="components/dropdown/trigger" label="Custom trigger"}
:::

### List placement

An open list uses the native Popover top layer, so clipping containers and modal dialogs do not obstruct it. It opens below the field, flips above when space is limited, shifts inward at viewport edges, and limits its height to the available space. Set `portal="false"` to keep it in the page flow.

:::example {id="components/dropdown/portal" label="List placement"}
:::

## States

### Selected, disabled, and required

The script assigns `selected` and `aria-selected="true"` to options based on the `value` attribute or the user’s selection. Set `disabled` on the root (attribute or class) to disable the entire dropdown, or use the `disabled` class on a single option. Set `required` for a required field and style the label asterisk with `sf-dropdown-required`. Resetting the form restores the selection set at initialization.

:::example {id="components/dropdown/states" label="Required field"}
:::

### Error

Apply `error` to the root for the same error styling as a [text field](/en/components/forms/inputs/). The border and label take the error color. Place an `sf-dropdown-message` below the field, one text size smaller, without an icon. Link the message with `aria-describedby` and set `aria-invalid="true"` on the field. The error remains visible on hover, on focus, and while open.

:::example {id="components/dropdown/error" label="Selection error"}
:::

## Accessibility

- The visible `sf-dropdown-label` names the field. The script connects the button and list to it. Use `placeholder` only as a prompt.
- The toggle receives `aria-haspopup="listbox"`, `aria-expanded`, and `aria-controls`. The list receives `role="listbox"` and `aria-multiselectable`. Options receive `role="option"`, `aria-selected`, and `aria-disabled`.
- Tab focuses the toggle. Down, Up, Enter, or Space opens the list. Within the list, arrow keys move between options, Home and End move to the first and last, and Enter and Space select. Escape closes the list. Tab closes it and continues through the page.
- Hide icons, flags, and checkboxes inside options with `aria-hidden="true"`.

## JavaScript

The script loads automatically for each `.sf-dropdown`, including instances added later. It skips roots rendered by the `<sf-dropdown>` smart component.

On selection, the root dispatches a bubbling `change` event. Its `detail` includes the selected option’s `value` and `label`, all selected `values`, and `item`, `root`, and `multiple`. Removing a tag with its close button dispatches the same event with empty `value` and `label` and `item: null`.

:::example {id="components/dropdown/change" label="City and delivery time" preview=sandbox log="change" log_open=true}
:::

## Classes

| Element | Classes |
|:---|:---|
| Block | `sf-dropdown` |
| Parts | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| Modifiers | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| Sizes | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

The class and variable lists come from the release stylesheet and are updated with each release.

## Variables

The component reads these internal variables, and modifiers set their values. Their names and behavior can change. Use shared tokens to style a project and the template to customize a smart component in depth (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base rule (`.sf-dropdown`). Only modifiers set variables without defaults.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-dropdown--band-edge` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))` | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band`: `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))` | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band`: `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`: `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`: `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))` | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-tag-container`: `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))` | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-dropdown-field--border` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-field--line-color` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-dropdown-input--color` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-input--font-family` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-input--font-size` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-size-1)` | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-input--line-height` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-height-1)` | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-text-size-4)` | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-label`: `transparent` | `background-color` |
| `--sf-dropdown-label--gap` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-message--color` | Unset. Set by modifiers such as `.sf-dropdown.error .sf-dropdown-message`: `var(--sf-error)` | `color` |
| `--sf-dropdown-message--font-size` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-dropdown-message--line-height` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-dropdown-placeholder--color` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-dropdown-placeholder--font-family` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-placeholder--font-size` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-dropdown-placeholder--line-height` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-dropdown-required--color` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-required`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-required--font-family` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-required--font-size` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-required--font-weight` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-required--line-height` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-dropdown-tag-container--gap` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`: `var(--sf-gap--tags)` | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-text`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-text--font-family` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-text--font-size` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-text--font-weight` | Unset. Set by modifiers such as `.sf-dropdown .sf-dropdown-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-text--line-height` | Unset. Set by modifiers such as `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-height-1/2)` | `line-height` |

## See also

- [Context menu](/en/components/navigation/context-menu/)
- [Dropdown smart component](/en/smart/navigation/dropdown/)
- [Language selector smart component](/en/smart/navigation/language/)
