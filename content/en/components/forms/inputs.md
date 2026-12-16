---
title: "Text fields"
description: "Accept a short, single-line value such as a name, email address, password, or search query."
profile: reference
---

# Text fields

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

A text field accepts a short value on one line, such as a name, email address, password, or search query. For line breaks, use a [text area](/en/components/forms/textarea/). For numbers adjusted in increments, use a [quantity field](/en/components/forms/quantity/).

## Example

:::example {id="components/inputs/overview" label="Email field with a hint"}
:::

## Markup

The example above shows the minimum markup. Inside `label.sf-input`, place the `sf-input-label` label, the `sf-input-field` frame containing a native `<input>`, and the `sf-input-hint-text-wrap` hint. A field with a help button next to the label uses different markup. See [Field with label help](#field-with-label-help).

- Use `<label class="sf-input">` with a size class, an appearance class (`sf-input--bordered` or `sf-input--filled`), and the `flex flex-col` utilities. The script finds fields using `label.sf-input`.
- Place `sf-input-text` inside `sf-input-label` for the label. The script associates it with the field using `aria-labelledby`, connects the hint via `aria-describedby`, and assigns the field an `id` if it lacks one.
- `sf-input-field` draws the frame and holds everything in the input row, including a leading icon, trailing `sf-input-right` text, or a hint icon.
- The native `<input>` holds the value, `name`, type, `required`, `readonly`, `disabled`, `autocomplete`, `inputmode`, `minlength`, `maxlength`, and `pattern`. The browser validates and submits it without extra code.
- Use a placeholder for an example of the format. Keep a separate label.

## Variants

### Appearance

`sf-input--bordered`, `sf-input--filled` • [Class reference](#classes)

Use `sf-input--bordered` for a thin border against the page background or `sf-input--filled` for a tonal surface in dense forms and panels. When a filled field has focus, it takes the same surface background as a bordered field. Both variants behave the same way in all states. Use one appearance throughout a form.

:::example {id="components/inputs/variants" label="Bordered and filled fields"}
:::

### Size

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` • [Class reference](#classes)

The five sizes, `sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, and `sf-input--size-3`, are 28, 32, 40, 48, and 56 px tall on desktop, matching the corresponding buttons. Sizing scales the label, value, icons, and hint together.

On touchscreen phones, field text is at least 16 px to prevent iOS Safari from zooming on focus. The line height and field height still follow the size setting. This rule applies to all Framework fields and to your page’s own `input`, `textarea`, and `select` elements.

:::example {id="components/inputs/sizes" label="Text field sizes"}
:::

### Width

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Class reference](#classes)

Choose the width for the expected value. Use `short` for 20 characters on the width scale (date, number, code), `medium` for 28 (name, phone), or `long` for 44 (path, email, address). Apply the class to the root (`.sf-input`). The field cannot exceed either that width or its container. Widths scale with text size, density, and phone layout: 160, 224, and 352 px for 16 px text, or 140, 196, and 308 px at compact density and on phones. Without a width class, the field fills its container. The `sf-input` smart component applies the same class using `width="short | medium | long"`, so its width is correct on first paint.

:::example {id="components/inputs/width" label="Field width by value"}
:::

### Value type

Set the native `type` attribute to `text`, `email`, `password`, `search`, `tel`, or `url`. Together with `autocomplete` and `inputmode`, it selects the phone keyboard and autofill suggestions. The field’s appearance stays the same.

:::example {id="components/inputs/types" label="Email, password, search, and phone"}
:::

### Composition

Supply a label. A `sf-input-required` asterisk marks a required field and is hidden from assistive technology. The input’s `required` attribute communicates the requirement. The script sets it when the asterisk is present. Place an `sf-icon` before the input to indicate its purpose. Put a prefix (such as “+7” or “https://”) in `sf-input-start` and a suffix (such as a unit or currency) in `sf-input-text` inside `sf-input-right`. Both use the description color. Use `sf-input-shortcut` for a trailing keyboard shortcut. A `sf-icon sf-icon-hint` at the end of the frame is a hint icon wrapped in `sf-input-hint`. Use `sf-input-hint-text-wrap` for a persistent explanation below the field.

Use `sf-input--radius-rounded` for fully rounded ends, preserving the icon inset, or `sf-input--radius-square` for square corners.

:::example {id="components/inputs/composition" label="Composition"}
:::

### Character count

Place the counter at the end of the row below the field. Use `sf-input-message` for the row, `sf-input-hint-text-wrap` for the hint, and `sf-input-count` for the count, which uses tabular digits. Hide the visible count from screen readers (`aria-hidden="true"`). Provide the count in an invisible `sf-input-count-said` with `aria-live="polite"` immediately after the wrapper. The smart field updates it automatically. With custom markup, your script updates it. When text exceeds the limit, apply both `sf-input--over` and `error` to the wrapper. The first colors the counter and the second adds the error border. The smart field applies both automatically.

:::example {id="components/inputs/counter" label="Character count"}
:::

### Input mask

Set `data-mask="true"` on `label.sf-input` or its input to enable a mask. Supply the pattern in `data-mask-pattern`, or full settings as JSON in `data-mask-options` (`{"mask": "+{7}(000)000-00-00"}`). Input settings take precedence over wrapper settings, and `data-mask-options` takes precedence over `data-mask-pattern`.

Interpret the pattern as follows:

- `0` matches a digit, `a` a letter, and `*` any character.
- `{…}` marks a fixed part included in the value. For example, `+{7}` displays `+7`, and the unmasked value starts with `7`.
- `\` escapes the following character. Any other character is a display-only literal excluded from the value.
- `[` and `]` are accepted and ignored. In a lazy mask, every position is optional.

`data-mask-lazy="false"` displays the entire pattern immediately. `data-mask-placeholder-char` sets the empty-position character (`_`). For a numeric mask, use `{"mask": "Number"}` with `scale` (decimal places, default 2), `radix` (default `,`), `thousandsSeparator`, `signed`, `min`, `max`, `padFractionalZeros`, and `normalizeZeros`. The mask groups digits as the user types, then applies the limits and pads with zeros when focus leaves the field.

Use an appropriate `type` and validate on the client and server even when using a mask.

:::example {id="components/inputs/mask" label="Phone number with a mask"}
:::

### Field with label help

Place a [help button](/en/smart/feedback/help-mark/) next to the label to show an explanation on demand. Inside `<label>`, the button would become the label’s control, and clicking the label would open the hint instead of focusing the input. Use `<div class="sf-input">` for the wrapper and `<label for>` with the `sf-input-text` class for the label. Place the button alongside it in `sf-input-label`.

The field script automatically finds only `label.sf-input`. For a `div` wrapper, call `SF.Input.setState(wrapper, {})` after `sf-loader-ready`. It sets `aria-labelledby`, links the hint with `aria-describedby`, and uses the same associations to display errors. Pass the wrapper itself. The function does not walk up from a child of `div`. This form of field does not receive a mask.

:::example {id="components/inputs/help-mark" label="Field with a help button next to its label"}
:::

### Field with action buttons

Place actions such as Copy, Refresh, and Delete after the field in the same row. Match their size to the field, for example size 1 buttons for a `sf-input--size-1` field. The `flex flex-wrap items-cross-end gap-1` row wraps, and the field with `grow basis-60` starts at a fraction of the row and grows to fill available space. Put the buttons in a shared `flex gap-1` group so they wrap below the field together. Use `items-cross-end` to align them to the bottom of the field rather than its label.

:::example {id="components/inputs/with-actions" label="API key with buttons"}
:::

## States

Native input attributes control field states. Only an error requires a class on the wrapper. The component handles hover and pressed states automatically.

### Disabled

The native `disabled` attribute dims the frame, text, and label. The field cannot receive focus and is omitted from form submissions.

:::example {id="components/inputs/state-disabled" label="Disabled fields in both appearances"}
:::

### Read-only

Native `readonly` keeps the field focusable and lets users select and copy its value. The value is submitted with the form. In both appearances, the read-only field has no fill and a lighter border (`--sf-outline-variant`) to distinguish it from editable fields. Hovering and pressing do not change its appearance.

:::example {id="components/inputs/state-readonly" label="Read-only"}
:::

### Error

Apply `error` to both the wrapper and input to give the frame and hint the error color. Place the message in the hint with `data-field-message="error"`. The script sets `aria-invalid="true"` on the input and associates the message through `aria-errormessage`.

:::example {id="components/inputs/state-error" label="Fields with errors in both appearances"}
:::

### Focus

Clicking or pressing Tab gives the same focus indication: a 2 px border drawn inside the field in the focus color. With no outer ring, scrolling containers cannot clip it, and nearby elements stay in place. A focused filled field takes the same surface background as a bordered field. Click the example field or press Tab to focus it.

:::example {id="components/inputs/state-focus" label="Focused field"}
:::

## Accessibility

- Supply a visible label and let the script connect it to the field. In a compact panel without a visible label, set `aria-label` on the input.
- Icons in the frame are decorative and receive `aria-hidden="true"`. The label and hint convey their meaning.
- Describe the error in text and tell the user how to correct the value.
- Keep buttons outside `<label>` if activating them should not focus the field.
- In forced colors mode, the focus ring uses a system color. The leading icon and trailing text follow markup order and switch sides in right-to-left layouts.

## JavaScript

`SF.Input.setState(target, state)` changes the field state. Pass a `label.sf-input` wrapper or one of its children as `target`. For a `div` wrapper, pass the wrapper itself. State fields include `value`, `disabled`, `error` (or `invalid`), and `errorMessage`. `value` can also change a field with `readonly`, which prevents user edits but allows programmatic changes. The script writes errors to the hint, creating one if needed. An empty string clears it. The application restores the original hint text. Changing `value` dispatches a bubbling `input` event on the field.

In the example, the page validates an address and displays the error in the field’s hint. The second button changes the value programmatically.

:::example {id="components/inputs/set-state" label="Set field state from code" preview=sandbox log="input" log_open=false}
:::

The function returns `false` if the wrapper contains no input.

The component registers the `Inputs` class. `SF.Loader` is available when `sf-loader-init` fires on `window`. Once the class is registered, `SF.Loader.ready('Inputs', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: 'Work email', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

Parameters include `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` or `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (or `invalid`) with `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon`, and `mask` with `maskPattern` or `maskOptions`. By default the class creates a required field with label `Label` and placeholder `placeholder`. Set `label`, `required`, and `placeholder` explicitly.

## Classes

| Role | Classes |
| :--- | :--- |
| Block | `sf-input` |
| Parts | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| Modifiers | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| Sizes | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-input`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-input-background-color` | Field fill at rest. Focus, error, and disabled states use their own fills. | `var(--sf-transparent)`, varies by appearance |
| `--sf-input-border-color` | Field border at rest. | `var(--sf-outline)`, varies by appearance |
| `--sf-input-color` | Entered text color. | `inherit` |
| `--sf-input-radius` | Field corner radius. | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | Inline padding before and after the content. | `calc(var(--sf-space-1) - var(--sf-px))`, varies by size |
| `--sf-input-padding-block` | Field padding above and below the content. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varies by size |
| `--sf-input-invalid-border-color` | Field border in the error state for the bordered appearance. | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rule (`.sf-input`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | unset; modifiers set it, for example `.sf-input.sf-input--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | unset; modifiers set it, for example `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | unset; modifiers set it, for example `.sf-input .sf-input-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | unset; modifiers set it, for example `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | unset; modifiers set it, for example `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | unset; modifiers set it, for example `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | unset; modifiers set it, for example `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | unset; modifiers set it, for example `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | unset; modifiers set it, for example `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`: `none` | `box-shadow` |
| `--sf-input-field--line-color` | unset; modifiers set it, for example `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`: `var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | unset; modifiers set it, for example `.sf-input .sf-input-hint`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | unset; modifiers set it, for example `.sf-input .sf-input-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | unset; modifiers set it, for example `.sf-input.sf-input--bordered .sf-input-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | unset; modifiers set it, for example `.sf-input .sf-input-field input`: `transparent` | `background-color` |
| `--sf-input-input--color` | unset; modifiers set it, for example `.sf-input.sf-input--bordered input`: `var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | unset; modifiers set it, for example `.sf-input .sf-input-label`: `transparent` | `background-color` |
| `--sf-input-label--gap` | unset; modifiers set it, for example `.sf-input .sf-input-label`: `var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-label`: `var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | unset; modifiers set it, for example `.sf-input .sf-input-left`: `transparent` | `background-color` |
| `--sf-input-placeholder--color` | unset; modifiers set it, for example `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | unset; modifiers set it, for example `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | unset; modifiers set it, for example `.sf-input .sf-input-required`: `var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | unset; modifiers set it, for example `.sf-input .sf-input-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | unset; modifiers set it, for example `.sf-input .sf-input-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | unset; modifiers set it, for example `.sf-input .sf-input-right`: `transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | unset; modifiers set it, for example `.sf-input .sf-input-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | unset; modifiers set it, for example `.sf-input .sf-input-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | unset; modifiers set it, for example `.sf-input .sf-input-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | unset; modifiers set it, for example `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-height-1/3)` | `line-height` |

## See also

- [Text area](/en/components/forms/textarea/)
- [Quantity](/en/components/forms/quantity/)
- [Text field smart component](/en/smart/forms/inputs/)
