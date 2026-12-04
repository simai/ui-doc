---
title: "Country calling code"
description: "Enter a phone number with the calling code, flag, and input mask for the selected country."
profile: reference
---

# Country calling code

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.1]{variant=outline scheme=on-surface size=1/2}

The country calling code field accepts a phone number with its international calling code. A flag identifies the country, a list lets the user change it, and an optional mask formats the number for that country. If your form accepts numbers from only one known country, a masked [text field](/en/components/forms/inputs/) is sufficient.

## Example

:::example {id="components/country-code/overview" label="Phone number with country selection"}
:::

## Markup

The example above shows the minimum markup. Inside `label.sf-country-code`, place the `sf-country-code-label` label, the `sf-country-code-field` frame containing the `sf-country-code-left` country button and `<input type="tel">`, and the `sf-country-code-hint` hint.

- Use `<label class="sf-country-code">` with a size class and the `flex flex-col` utilities. Put the `data-*` configuration attributes on this wrapper. The script finds fields using `.sf-country-code`.
- Use `sf-country-code-left` with an empty `sf-country-code-flag-icon` and a `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>` arrow for the country selector. The script draws the flag and gives the button the `button` role and an accessible name.
- The native `<input type="tel">` holds the phone number including its calling code, along with `name` and `required`. It participates in `FormData`, validation, and form resets. The script keeps the calling code in place as the user types.
- The script builds the `sf-country-code-list` list from a directory of 243 countries. Names use the language set by `data-locale` or the page language.
- Set the initial country with `data-iso2` using an ISO 3166-1 code such as `RU`. Set `data-max-items` to the number of countries to show from the directory.

## Variants

### Country selection

`sf-country-code--fixed-dial-code` • [Class reference](#classes)

With `data-multi-country="true"` (the default), clicking the flag opens the country list. `data-multi-country="false"` fixes the country using `data-iso2` or `data-dial-code`. The script removes the arrow, adds `sf-country-code--fixed-dial-code` to the wrapper, and makes the flag noninteractive. Use a fixed country when the form accepts numbers from that country only.

:::example {id="components/country-code/modes" label="Country selection"}
:::

If the entered code matches no country, the script adds `sf-country-code--unknown` to the wrapper. An empty frame replaces the flag, and the country button identifies the code as unknown.

### Size

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` • [Class reference](#classes)

The five sizes, from `sf-country-code--size-1/3` to `sf-country-code--size-3`, match text fields. The field is as tall as a button of the same size. Sizing scales the label, frame, flag, and list together.

:::example {id="components/country-code/sizes" label="Country calling code field sizes"}
:::

### Input mask

Without a mask, the number stays as entered. `data-use-mask="true"` formats it using the selected country’s mask. Changing countries changes the mask and preserves the entered portion of the number. `data-mask-style="brackets"` puts the carrier or area code in parentheses. To use a custom mask for every country, set `data-mask-pattern` together with `data-use-country-masks="false"`.

:::example {id="components/country-code/masks" label="Unmasked field and country-specific mask"}
:::

### Custom country list

To limit the choices, put a custom list inside the wrapper: `sf-country-code-list` containing `sf-country-code-items` with `sf-country-code-item` items. Give each item `data-iso2`, `data-code`, and optionally a `data-mask-pattern` mask. Its visible text is its accessible name. In a mask, `0` represents a digit. Use zeros for the calling code digits too, as in the directory. The mask fills each zero with the next digit from the value. The list limits choices but does not validate the number. Validate permitted countries on the server.

:::example {id="components/country-code/countries" label="Two-country list"}
:::

## States

The native input controls the disabled and focus states. The `error` wrapper class indicates an error. The script adds `open` when the list is open. The component handles hover automatically.

### Open list

Click the flag or press Enter, Space, or an arrow key on the country button to open the list. The wrapper receives `open`. Select a country, press Escape, click outside the field, or move focus away to close it. In the example, a script opens the list by clicking the country button.

:::example {id="components/country-code/state-open" label="Open country list"}
:::

### Disabled

The native `disabled` attribute dims the frame, flag, and text. The script adds `disabled` to the wrapper and disables the country button.

:::example {id="components/country-code/state-disabled" label="Disabled field"}
:::

### Error

The `error` wrapper class gives the frame and the `sf-country-code-hint` line below it the error color. The hint becomes the error message. Associate it with the input using `aria-describedby` and set `aria-invalid="true"` on the input.

:::example {id="components/country-code/state-error" label="Invalid number"}
:::

### Focus

Clicking or pressing Tab gives the same focus indication as a text field: a 2 px border drawn inside the field in the focus color. The country button and list items have their own keyboard focus borders. Click the example field or press Tab to focus it.

:::example {id="components/country-code/state-focus" label="Focused field"}
:::

## Accessibility

- The country button is a `role="button"` with `aria-haspopup="listbox"`, `aria-expanded`, and an accessible name identifying the selected country, such as “Country: Canada.” The list is a `role="listbox"` and each item is a `role="option"` with `aria-selected`.
- Arrow keys, Home, and End move focus through the list. Type letters to find a country by name. Enter or Space selects it. Escape closes the list and returns focus to the button.
- Give the field a visible label. The script connects the label and hint to the input.
- A required field containing only the country calling code is incomplete. The script sets a validation message until the number includes digits after the calling code.
- The asterisk and arrow are hidden from assistive technology.

## JavaScript

Selecting a country changes the field value and dispatches bubbling `input` and `change` events on the input. Resetting the form restores the initial number and country and closes the list without additional events.

:::example {id="components/country-code/form" label="In a form" preview=sandbox log="input change" log_console=true log_open=false}
:::

Use `SF.CountryCode.setState(target, state)` to update the field. Pass the wrapper or one of its children as `target`. State fields include `value`, `disabled`, `open`, and `iso2` or `dialCode` to select a country. Changing `value` or the country dispatches `input` and `change`.

:::example {id="components/country-code/set-state" label="Set the country from code" preview=sandbox log="change" log_open=true}
:::

The component registers the `CountryCode` class. `SF.Loader` is available when `sf-loader-init` fires on `window`. Once the class is registered, `SF.Loader.ready('CountryCode', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: 'Phone', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

Parameters include `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle` (`native` or `brackets`), `showCode`, `maxItems`, `countries` (custom list with `iso2`, `dialCode`, `maskPattern`, and `label`), and `flagBase`. The class supplies `Label` as the default label and a placeholder formatted for +7. Set both explicitly.

## Classes

| Role | Classes |
| :--- | :--- |
| Block | `sf-country-code` |
| Parts | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| Modifiers | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| Sizes | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-country-code`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-country-code-background-color` | Field fill at rest. | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | Field border at rest. Hover, focus, error, and disabled states use their own borders. | `var(--sf-outline)` |
| `--sf-country-code-radius` | Field corner radius. | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | Phone number color at rest. The disabled state uses its own color. | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | Fill of the open country list. | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rule (`.sf-country-code`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-flag`: `transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-flag-icon`: `transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | unset; modifiers set it, for example `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`: `var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-hint`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-hint`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-hint`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field input`: `transparent` | `background-color` |
| `--sf-country-code-input--color` | unset; modifiers set it, for example `.sf-country-code input`: `var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 input`: `calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-item`: `transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-item`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-label`: `transparent` | `background-color` |
| `--sf-country-code-label--gap` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-left`: `transparent` | `background-color` |
| `--sf-country-code-list--background-color` | unset; modifiers set it, for example `.sf-country-code.open .sf-country-code-list`: `var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | unset; modifiers set it, for example `.sf-country-code.open .sf-country-code-list`: `var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | unset; modifiers set it, for example `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | unset; modifiers set it, for example `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | unset; modifiers set it, for example `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | unset; modifiers set it, for example `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | unset; modifiers set it, for example `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-required`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-text`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | unset; modifiers set it, for example `.sf-country-code .sf-country-code-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | unset; modifiers set it, for example `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-height-1/2)` | `line-height` |

## See also

- [Text fields](/en/components/forms/inputs/)
- [Flag](/en/components/content/flag/)
- [Country calling code smart component](/en/smart/forms/country-code/)
