---
title: "Quantity"
description: "Enter a number directly or use buttons to adjust it by a specified increment."
profile: reference
---

# Quantity

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

Use a quantity field to type a number or adjust it with minus and plus buttons. It works for bounded quantities such as items, seats, or participants. For free-form text, use a [text field](/en/components/forms/inputs/). For a simple numeric input with a unit and no buttons, use `sf-quantity--steppers-none`, with a `sf-quantity-row` row and `sf-quantity-unit` after the number. The [smart quantity field](/en/smart/forms/quantity/) builds this version with `steppers="none"`. Its `removable` cart-row mode replaces the minus button with a trash icon at the lower limit, and the page offers Undo.

## Example

:::example {id="components/quantity/overview" label="Seat quantity field" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

The example above shows the minimum markup. Inside `label.sf-quantity`, place the `sf-quantity-label` label and `sf-quantity-wrap` containing the decrement button, native `<input>`, and increment button.

- Use `<label class="sf-quantity">` with a size class and the `flex flex-col` utilities. The script finds fields using `.sf-quantity`.
- Place `sf-quantity-text` inside `sf-quantity-label` for the label. The `sf-quantity-required` asterisk marks a required field. The script associates the label with the input using `aria-labelledby`.
- Of the two `sf-quantity-count` buttons, the first decrements and the second increments the value. Use neutral, low-emphasis icon buttons: `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant` with `type="button"` and an individual `aria-label`. A background appears only on hover. `sf-quantity` sizes the buttons one step below the field regardless of the size class in the markup.
- `<input type="text">` with `inputmode="numeric"` or `"decimal"` holds the value and `name`. Set the bounds and increment with `min`, `max`, and `step`. The field uses type `text` so it can display numbers in the page’s locale.

## Variants

### Size

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` • [Class reference](#classes)

The five sizes match text fields: 28, 32, 40, 48, and 56 px on desktop. Each height matches a text field of the same size. Sizing scales the label, field, and buttons together.

:::example {id="components/quantity/sizes" label="Quantity field sizes"}
:::

### Width

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Class reference](#classes)

Choose the width for the expected value. Use `short` for 20 characters on the width scale (date, number, code), `medium` for 28 (name, phone), or `long` for 44 (path, email, address). Apply the class to the root (`.sf-quantity`). The field cannot exceed either that width or its container. Widths scale with text size, density, and phone layout: 160, 224, and 352 px for 16 px text, or 140, 196, and 308 px at compact density and on phones. Without a width class, the field fills its container. The `sf-input-quantity` smart component applies the same class using `width="short | medium | long"`, so its width is correct on first paint.

:::example {id="components/quantity/width" label="Quantity field width"}
:::

### Appearance

`sf-quantity--filled` • [Class reference](#classes)

The default field has a thin border. For dense forms and panels, `sf-quantity--filled` gives it a tonal surface with a bottom line instead of a surrounding border, like `sf-input--filled`. The fill darkens one step on hover. While the user types, the field shows the regular border. Error and disabled states use their own fills. Use one appearance throughout a form.

:::example {id="components/quantity/variants" label="Bordered and filled fields"}
:::

### Limits and step

Set `min`, `max`, and `step` on the input to specify the bounds and button step. Each button becomes disabled at its corresponding limit. When focus leaves the field, a manually entered value is clamped to the range without rounding to a step. An empty field stays empty. By default, `step` determines the number of decimal places.

:::example {id="components/quantity/bounds" label="Integer and fractional steps"}
:::

### Number format

The field formats the number in the page’s locale. Set a different locale with `data-locale` in `Intl.NumberFormat` format. Use `data-precision` for decimal places and `data-grouping="false"` to disable digit grouping.

:::example {id="components/quantity/formatting" label="Locale-specific number formats"}
:::

### Input mode

By default, the field strips characters that cannot form a number. `data-input-mode="strict"` prevents typing or pasting invalid characters. `data-allow-negative="true"` allows a minus sign. `data-allow-decimal="true"` permits a fractional part. If omitted, fractional input is allowed when precision exceeds zero. `data-mask="true"` enables the Framework numeric mask. It keeps the value between `min` and `max` with the specified decimal places and without digit grouping.

:::example {id="components/quantity/input-modes" label="Strict input and numeric mask"}
:::

## States

Native input attributes control field states. Only an error requires a class on the wrapper. The script enables or disables each button based on the input state and value. The component handles hover automatically.

### At a limit

At `min`, the decrement button is disabled. At `max`, the increment button is disabled.

:::example {id="components/quantity/state-boundary" label="At a limit"}
:::

### Read-only

The native `readonly` attribute keeps the value focusable and available to copy while disabling both buttons.

:::example {id="components/quantity/state-readonly" label="Read-only field"}
:::

### Disabled

The native `disabled` attribute dims the entire field and disables both buttons. The value is omitted from form submissions.

:::example {id="components/quantity/state-disabled" label="Disabled field"}
:::

### Error

The `error` class on the wrapper gives the field an error border. The minus and plus buttons retain their colors. Put the error message below the field in `sf-quantity-hint-text-wrap` with `data-field-message="error"`. This line takes the error color. The script marks the input with `aria-invalid="true"` and associates the message using `aria-describedby` and `aria-errormessage`. Outside the error state, the same line serves as a persistent hint.

:::example {id="components/quantity/state-error" label="Field with an error"}
:::

### Focus

The focused field frame or button receives a focus ring whether the user clicks or presses Tab. Click the example field or press Tab to focus it.

:::example {id="components/quantity/state-focus" label="Focused field"}
:::

## Accessibility

- Give the field a visible label. Give each button its own `aria-label` describing what it changes, such as “Decrease seat count.”
- The buttons and input are in the focus order. Users can type the value or activate a button with Space or Enter.
- Screen readers announce a button disabled at its limit as unavailable. State the bounds in the label or hint.
- Describe errors in text so users can identify them independently of color. The application must also validate the value on the server.
- In forced colors mode, the focus ring uses a system color.

## JavaScript

Activating a button changes the value by one step and dispatches a bubbling `change` event on the input. Typing produces standard `input` and `change` events. Resetting a form restores the input’s initial value unless a reset handler cancels the event.

:::example {id="components/quantity/reset" label="Reset the form"}
:::

In the example, the page recalculates the order total on `change`.

:::example {id="components/quantity/total" label="Order total by quantity" preview=sandbox log="change" log_open=false}
:::

The component registers the `Quantity` class. `SF.Loader` is available when `sf-loader-init` fires on `window`. Once the class is registered, `SF.Loader.ready('Quantity', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: 'Number of seats', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: 'Decrease number of seats', incrementLabel: 'Increase number of seats'},
  });
  document.querySelector('#order').append(field.render());
}));
```

Parameters include `label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` or `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon`, and `incrementIcon`. By default the field is optional and has no label. Set `label`, and set `required` when a value is required. Buttons are named “Decrease value” and “Increase value” in the page language. Use `decrementLabel` and `incrementLabel` to specify what changes.

## Classes

| Role | Classes |
| :--- | :--- |
| Block | `sf-quantity` |
| Parts | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| Modifiers | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| Sizes | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-quantity`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-quantity-background-color` | Field fill at rest. The error state uses its own fill. | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | Field border at rest. Hover, pressed, error, and disabled states use their own borders. | `var(--sf-outline)` |
| `--sf-quantity-border-width` | Field border width on all sides. | `var(--sf-px)` |
| `--sf-quantity-radius` | Field corner radius. | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | Number color. The disabled state uses its own color. | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | Padding before the minus button and after the plus button. By default it matches the vertical clearance, keeping buttons equally spaced from the edges. | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`, varies by size |
| `--sf-quantity-padding-block` | Field padding above and below the content. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varies by size |
| `--sf-quantity-gap` | Gap between the buttons and the number in the class-based component. In sf-input-quantity the gap is 0, placing the buttons directly beside the number. | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | Corner radius of the minus and plus buttons. | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | Field border in the error state. | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rule (`.sf-quantity`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-quantity--inset` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1`: `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`: `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap input`: `transparent` | `background-color` |
| `--sf-quantity-input--color` | unset; modifiers set it, for example `.sf-quantity input`: `var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-label`: `transparent` | `background-color` |
| `--sf-quantity-label--gap` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | unset; modifiers set it, for example `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | unset; modifiers set it, for example `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-required`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-text`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | unset; modifiers set it, for example `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`: `none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | unset; modifiers set it, for example `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | unset; modifiers set it, for example `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## See also

- [Text fields](/en/components/forms/inputs/)
- [Icon buttons](/en/components/actions/icon-buttons/)
