---
title: "Checkbox"
description: "Toggle an independent option or select multiple values from a list."
profile: reference
---

# Checkbox

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Use a checkbox to toggle an independent option or select multiple values from a list. For mutually exclusive choices, use [radio buttons](/en/components/forms/radio/). To apply a setting immediately, use a [switch](/en/components/forms/switch/).

## Example

:::example {id="components/checkbox/overview" label="Checkbox with a label"}
:::

## Markup

The example above shows the minimum markup. Inside `label.sf-checkbox`, place `sf-checkbox-box` containing `<input type="checkbox">` and `sf-icon`, followed by `sf-checkbox-container` containing the label.

- The `<label class="sf-checkbox">` wrapper provides an accessible name and a clickable area. The script finds checkboxes using `label.sf-checkbox`.
- The native `<input type="checkbox">` supplies `name`, `value`, `checked`, and `disabled`, handles focus, and participates in form submission. Make it a direct child of `sf-checkbox-box`. CSS hides the native input only in that position. Elsewhere it appears as a browser checkbox.
- The `sf-icon` after the input displays the mark. The script writes `check` for checked or `remove` for mixed. Without the icon, the indicator is empty.
- Place text in `sf-checkbox-container`. Put the `sf-checkbox-label` label inside `sf-checkbox-top` or directly in the container, and the description in `sf-checkbox-description`.

## Variants

### Size

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` • [Class reference](#classes)

The three sizes, `sf-checkbox--size-1/2`, `sf-checkbox--size-1`, and `sf-checkbox--size-2`, match form fields, radio buttons, and switches. The indicator, label, and description scale together. Match the other fields and buttons in the form. In a list, use the list’s size.

:::example {id="components/checkbox/sizes" label="Checkbox sizes"}
:::

### Composition

Supply a label to give the checkbox an accessible name. Use `sf-checkbox-description` for a description. For a hint, place a [help button](/en/smart/feedback/help-mark/) (`sf-help-mark`) next to the label in `sf-checkbox-top`. This separate button opens the hint without toggling the checkbox. A plain `sf-icon` in the label cannot open a hint. The script connects the label and description to the input using `aria-labelledby` and `aria-describedby`, preserving any `id` values you assign.

:::example {id="components/checkbox/composition" label="Label, description, and icon"}
:::

### Indicator position

The order of the two parts inside `<label>` determines the indicator’s position. Place it at the start of the row in typical forms or at the end of a settings row when that layout is consistent throughout the interface.

:::example {id="components/checkbox/position" label="Indicator position"}
:::

## States

The native input controls all states. Only an error requires a class on the wrapper. The component handles hover and pressed states automatically.

### Checked

The native `checked` attribute fills the indicator with the primary color and displays a check mark.

:::example {id="components/checkbox/state-checked" label="Unchecked and checked" preview=sandbox}
:::

### Mixed

Use the mixed state when only some child options are selected. The indicator displays a dash. This state has no native HTML attribute or third submitted value. Set `input.indeterminate = true`, or supply `data-indeterminate` for the script to copy to the property once at initialization. Use JavaScript for subsequent changes.

:::example {id="components/checkbox/state-indeterminate" label="Mixed"}
:::

### Disabled

The native `disabled` attribute dims the indicator and text in every state, including mixed. The checkbox cannot receive focus and is omitted from form submissions.

:::example {id="components/checkbox/state-disabled" label="Disabled checkboxes"}
:::

### Error

Apply `error` to the wrapper to give the indicator an error border. Put the error message in the description. The script connects it to the input, which receives `aria-invalid="true"`.

:::example {id="components/checkbox/state-error" label="Checkbox with an error"}
:::

### Focus

When the user presses Tab to focus the checkbox, `:focus-visible` gives the indicator a focus ring. The example applies the `focus-visible` class to the input, which the component styles the same way as `:focus-visible`.

:::example {id="components/checkbox/state-focus" label="Focused checkbox"}
:::

## Accessibility

- Place the visible label inside the same `<label>` as the input.
- Wrap related checkboxes in a `<fieldset>` with a `<legend>`. The legend states the shared question and explains that multiple selections are allowed. Each checkbox submits its own value.
- Describe errors in text so users can identify them independently of color.
- Preselect options only when there is a reason specific to the task.
- Space toggles the checkbox. The component provides a visible focus indicator.
- An indicator at the start of the row follows the logical start edge and mirrors in right-to-left layouts.

:::example {id="components/checkbox/group" label="Checkbox group"}
:::

A class-based checkbox occupies one line of text. Its container sets the row spacing. For a group with standard spacing (40 at size `1`, 60 with a description, or 32 in a compact region), use the [choice input](/en/smart/forms/input-choice/) `sf-input-choice` with `appearance="list"`, or use smart checkboxes.

## JavaScript

`SF.Checkbox.setState(input, state)` changes the native checkbox state and redraws the indicator.

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

The function accepts only `<input type="checkbox">` and the fields `checked`, `indeterminate`, and `disabled`. It returns `false` for another element. It does not dispatch `change`. After changing the value, the application dispatches the appropriate event and updates its data model.

The component registers the `Checkbox` class, which builds a checkbox from its parameters. `SF.Loader` is available when `sf-loader-init` fires on `window`. Once the class is registered, `SF.Loader.ready('Checkbox', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: 'Receive updates', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

Parameters include `title`, `description`, `help` (hint icon name), `size` (`1/2`, `1`, or `2`), `name`, `value`, `checked`, `disabled`, and `indeterminate`. The component applies `attrs` to the input and the class from `attrs.class` to the wrapper.

## Classes

| Role | Classes |
| :--- | :--- |
| Block | `sf-checkbox` |
| Parts | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| Sizes | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-checkbox`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-checkbox-background-color` | Fill of the unchecked box. Checked, error, and disabled states use their own fills. | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | Border of the unchecked box. Checked, hover, error, and disabled states use their own borders. | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | Border width on all four sides of the box. | `var(--sf-px)` |
| `--sf-checkbox-radius` | Box corner radius. | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | Box width and height. | `var(--sf-text-height-1)`, varies by size |
| `--sf-checkbox-gap` | Gap between the box and its label. All sizes use --sf-space-1/2 for inline spacing (12 by default, 8 in compact layouts and on phones). | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | Box fill and border when checked, indeterminate, or pressed. Error and disabled states have their own styles. | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | Box border in the error state. | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rule (`.sf-checkbox`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | unset; modifiers set it, for example `.sf-checkbox--size-1/2`: `var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | unset; modifiers set it, for example `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`: `none` | `box-shadow` |
| `--sf-checkbox-box--height` | unset; modifiers set it, for example `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | unset; modifiers set it, for example `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-container`: `transparent` | `background-color` |
| `--sf-checkbox-description--color` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | unset; modifiers set it, for example `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | unset; modifiers set it, for example `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-label`: `transparent` | `background-color` |
| `--sf-checkbox-label--color` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-label`: `var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-label`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | unset; modifiers set it, for example `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-label`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | unset; modifiers set it, for example `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-top`: `transparent` | `background-color` |
| `--sf-checkbox-top--gap` | unset; modifiers set it, for example `.sf-checkbox .sf-checkbox-top`: `var(--sf-space-1/4)` | `gap` |

## See also

- [Radio buttons](/en/components/forms/radio/)
- [Switch](/en/components/forms/switch/)
- [Checkbox smart component](/en/smart/forms/checkbox/)
