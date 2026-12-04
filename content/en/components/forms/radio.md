---
title: "Radio buttons"
description: "Select exactly one option from a set of mutually exclusive choices."
profile: reference
---

# Radio buttons

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

Use radio buttons to select one option from a group when all choices should be visible. Use [checkboxes](/en/components/forms/checkbox/) for independent options and a dropdown for a long list.

## Example

:::example {id="components/radio/overview" label="Radio button group"}
:::

## Markup

The example above shows the minimum markup. Inside `label.sf-radio-button`, place `sf-radio-button-box` containing `<input type="radio">` and `sf-radio-button-mark`, followed by `sf-radio-button-container` containing the label.

- The `<label class="sf-radio-button">` wrapper with a size class provides an accessible name and a clickable area. The script finds radio buttons using `label.sf-radio-button`.
- The native `<input type="radio">` supplies `name`, `value`, `checked`, and `disabled`, handles focus, and participates in form submission. Give all buttons in a group the same `name`. Place the input directly inside `sf-radio-button-box`. CSS hides the native input only in this position.
- `sf-radio-button-mark` draws the dot in the selected button. This decorative element receives `aria-hidden="true"`.
- Place text in `sf-radio-button-container`. Put the `sf-radio-button-text` label inside `sf-radio-button-top` or directly in the container, and the description in `sf-radio-button-description`.
- A class-based radio button occupies one line of text. Its container sets the row spacing. For a group with standard spacing (40 at size `1`, 60 with a description, or 32 in a compact region), use the [choice input](/en/smart/forms/input-choice/) `sf-input-choice` with `appearance="list"`, or use smart radio buttons.

## Variants

### Size

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` • [Class reference](#classes)

The three sizes, `sf-radio-button--size-1/2`, `sf-radio-button--size-1`, and `sf-radio-button--size-2`, match form fields, checkboxes, and switches. The indicator, label, and description scale together. Match the fields and buttons in the same form.

:::example {id="components/radio/sizes" label="Radio button sizes"}
:::

### Composition

The required label gives the button an accessible name. Add a description with `sf-radio-button-description`. For a hint, place a [help button](/en/smart/feedback/help-mark/) (`sf-help-mark`) next to the label in `sf-radio-button-top`. This separate button opens the hint without changing the selection. The script associates the label and description with the input.

:::example {id="components/radio/composition" label="Label, description, and icon"}
:::

### Indicator position

The order of the parts inside `<label>` determines the indicator’s position. Place it at the start in typical forms or at the end in settings rows. For an end indicator, put `sf-radio-button-container` first and add `content-main-between` to the wrapper.

:::example {id="components/radio/position" label="Indicator position"}
:::

## States

The native input controls all states. Only an error requires a class on the wrapper. The script synchronizes the wrapper’s `active` and `disabled` classes with the input. The component handles hover automatically.

### Selected

The native `checked` attribute colors the ring with the primary color and displays a dot. Selecting one button clears all other buttons with the same `name`.

:::example {id="components/radio/state-checked" label="Unselected and selected"}
:::

### Disabled

The native `disabled` attribute dims the indicator and text regardless of selection. The button cannot receive focus and is omitted from form submissions.

:::example {id="components/radio/state-disabled" label="Disabled radio buttons"}
:::

### Error

Apply `error` to the wrapper to give the indicator an error border. Put the error message in the description. The script connects it to the input, which receives `aria-invalid="true"`.

:::example {id="components/radio/state-error" label="Radio button with an error"}
:::

### Focus

When the user presses Tab to focus the radio button, `:focus-visible` gives the indicator a focus ring. The example applies the `focus-visible` class to the input, which the component styles the same way as `:focus-visible`.

:::example {id="components/radio/state-focus" label="Focused radio button"}
:::

## Accessibility

- Wrap the group in a `<fieldset>` with a `<legend>`. The legend states the shared question, as in the example above.
- Place the visible label inside the same `<label>` as the input.
- Tab moves focus into the group to the selected button. Arrow keys change the selection within the group. This is native browser behavior for inputs sharing a `name`.
- Describe errors in text so users can identify them independently of color.
- An indicator at the start of the row follows the logical start edge and mirrors in right-to-left layouts. In forced colors mode, the indicator uses system colors.

## JavaScript

`SF.Radio.setState(input, state)` updates the native radio button’s `checked` and `disabled` properties and redraws the entire group.

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

The function accepts only `<input type="radio">` and returns `false` for another element. It does not dispatch `change`. The script handles form resets automatically.

The component registers the `Radio` class. `SF.Loader` is available when `sf-loader-init` fires on `window`. Once the class is registered, `SF.Loader.ready('Radio', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: 'Courier', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

Parameters include `title`, `description`, `help` (hint icon name), `size` (`1/2`, `1`, or `2`), `name`, `value`, `checked`, and `disabled`. With `type: 'font'`, the class builds an entire group of sample tiles. Set `count` to the tile count, `text` to the sample, `value` and `description` to arrays of values and descriptions, and `checked` to the selected tile’s number. The component applies `attrs` to the input and the class from `attrs.class` to the wrapper.

## Classes

**`sf-radio-button`**

| Role | Classes |
| :--- | :--- |
| Block | `sf-radio-button` |
| Parts | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| Sizes | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| Role | Classes |
| :--- | :--- |

**`sf-radio-group`**

| Role | Classes |
| :--- | :--- |

**`sf-radio-text`**

| Role | Classes |
| :--- | :--- |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-radio-button`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-radio-button-background-color` | Ring fill. Focus has its own fill. | `transparent` |
| `--sf-radio-button-border-color` | Ring color when unselected. Selected, hover, error, and disabled states use their own colors. | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | Ring thickness. | `var(--sf-px)` |
| `--sf-radio-button-color` | Label color at rest. The disabled state uses its own color. | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | Ring width and height. | `var(--sf-text-height-1)`, varies by size |
| `--sf-radio-button-gap` | Gap between the circle and its label. All sizes use --sf-space-1/2 for inline spacing (12 by default, 8 in compact layouts and on phones). | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | Ring border and dot fill when selected. The disabled state uses its own colors. | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | Radio button ring in the error state. | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rules (`.sf-radio-button`, `.sf-radio-wrap`, `.sf-radio-group`, `.sf-radio-text`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-radio-button--background-color` | unset; modifiers set it, for example `.sf-radio-wrap--type-font:hover`: `transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | unset; modifiers set it, for example `.sf-radio-button--size-1/2`: `var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `solid` | `border-style` |
| `--sf-radio-button-box--border-width` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | unset; modifiers set it, for example `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`: `none` | `box-shadow` |
| `--sf-radio-button-box--gap` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-box`: `var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-container`: `transparent` | `background-color` |
| `--sf-radio-button-description--color` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | unset; modifiers set it, for example `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`: `var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-mark`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-text`: `transparent` | `background-color` |
| `--sf-radio-button-text--color` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-text`: `var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | unset; modifiers set it, for example `.sf-radio-button .sf-radio-button-top`: `transparent` | `background-color` |
| `--sf-radio-button-top--gap` | unset; modifiers set it, for example `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`: `var(--sf-space-1/4)` | `gap` |

## See also

- [Segmented control](/en/smart/actions/segmented/) for choosing a type style or other short options using tiles.
- [Checkbox](/en/components/forms/checkbox/)
- [Switch](/en/components/forms/switch/)
- [Radio button smart component](/en/smart/forms/radio/)
