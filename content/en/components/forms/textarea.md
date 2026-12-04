---
title: "Text area"
description: "Enter a comment, description, or other text spanning multiple lines."
profile: reference
---

# Text area

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

A text area accepts a comment, description, or other free-form text with line breaks. For a short value on one line, use a [text field](/en/components/forms/inputs/).

## Example

:::example {id="components/textarea/overview" label="Comment field with a hint"}
:::

## Markup

The example above shows the minimum markup. Inside `label.sf-textarea`, place the `sf-textarea-label` label, the native `<textarea>`, and the `sf-textarea-hint-text-wrap` hint.

- Use `<label class="sf-textarea">` with a size class, an appearance class (`sf-textarea--bordered` or `sf-textarea--filled`), and the `flex flex-col` utilities. The script finds fields using `label.sf-textarea`.
- Place `sf-textarea-text` inside `sf-textarea-label` for the label. The script associates it with the field using `aria-labelledby`, connects the hint via `aria-describedby`, and assigns the field an `id` if it lacks one.
- The native `<textarea>` holds the value, `name`, `rows`, `maxlength`, `minlength`, `placeholder`, `autocomplete`, `inputmode`, `spellcheck`, and `wrap`. The browser validates and submits it without extra code. Set the number of visible lines with `rows`.
- The hint is optional. Keep a separate label because the placeholder disappears as the user types.

## Variants

### Appearance

`sf-textarea--bordered`, `sf-textarea--filled` • [Class reference](#classes)

Use `sf-textarea--bordered` for a thin border against the page background or `sf-textarea--filled` for a tonal surface in dense forms inside cards. When a filled field has focus, it takes the same surface background as a bordered field. Both variants behave the same way in all states. Use one appearance throughout a form.

:::example {id="components/textarea/variants" label="Bordered and filled fields"}
:::

### Borderless

`sf-textarea--flush` • [Class reference](#classes)

Use `sf-textarea--flush` inside a composite control such as a message composer, where the parent supplies the border, background, shadow, and focus indicator. The field has no border, background, shadow, rounding, inline padding, resize handle, or focus ring of its own, including on hover and press. Its vertical padding matches that of a bordered field including the border width. Text aligns with text fields and buttons of the same size, and a single-line text area matches their height. Automatic height (`data-auto-grow`, `data-min-rows`, `data-max-rows`) works as it does for other appearances.

Show focus on the composite control using an outline with `:has(:focus-visible)`, as in the example. The field itself draws no focus indicator. Give the field an accessible name through a visible label or `aria-label`. The parent controls padding around the text. `--sf-textarea-padding-block` and `--sf-textarea-padding-inline` still adjust the field’s own padding.

:::example {id="components/textarea/flush" label="Borderless"}
:::

### Size

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` • [Class reference](#classes)

The five sizes, `sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, and `sf-textarea--size-3`, match text fields and buttons. A single-line text area is as tall as a text field of the same size (28, 32, 40, 48, or 56 px on desktop). Sizing scales the label, text, hint, and padding together. Match the other fields and buttons in the form.

On touchscreen phones, field text is at least 16 px to prevent iOS Safari from zooming on focus. The line height and field height still follow the size setting. This rule applies to all Framework fields and to your page’s own `input`, `textarea`, and `select` elements.

:::example {id="components/textarea/sizes" label="Text area sizes"}
:::

### Width

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Class reference](#classes)

Choose the width for the expected value. Use `short` for 20 characters on the width scale (date, number, code), `medium` for 28 (name, phone), or `long` for 44 (path, email, address). Apply the class to the root (`.sf-textarea`). The field cannot exceed either that width or its container. Widths scale with text size, density, and phone layout: 160, 224, and 352 px for 16 px text, or 140, 196, and 308 px at compact density and on phones. Without a width class, the field fills its container. The `sf-input-textarea` smart component applies the same class using `width="short | medium | long"`, so its width is correct on first paint.

:::example {id="components/textarea/width" label="Text area width"}
:::

### Composition

The label is required. The `sf-textarea-required` asterisk marks a required field visually and is hidden from assistive technology. Set the `required` attribute on `<textarea>` to convey the requirement. If the label includes the asterisk, the script sets `required` automatically. Use `sf-textarea-hint-text-wrap` for a persistent hint below the field.

:::example {id="components/textarea/composition" label="Composition"}
:::

### Resizing

`sf-textarea--resize` • [Class reference](#classes)

The field has no resize handle by default. In forms, it grows with the text (see “Automatic height”). Use `sf-textarea--resize` only when a fixed-height field needs a vertical resize handle. Touchscreens never show the handle because the corner target is too small for a finger.

:::example {id="components/textarea/resize" label="Resize modes"}
:::

### Automatic height

`sf-textarea--auto-grow` • [Class reference](#classes)

Set `data-auto-grow` on `<textarea>`, or the `sf-textarea--auto-grow` class on the root, to fit the field height to its text. Set bounds with `data-min-rows` (default 1) and `data-max-rows` (no maximum by default). Once it reaches the maximum, the field scrolls internally. It shrinks again when text is removed. One line matches a text field of the same size. Each additional line adds one line height. The field cannot be resized manually, and `Enter` inserts a line break. In script, use `autoGrow`, `minRows`, and `maxRows`.

:::example {id="components/textarea/auto-grow" label="Automatic height"}
:::

### Character count

`sf-textarea--over` • [Class reference](#classes)

Place the counter at the end of the row below the field. Use `sf-textarea-message` for the row, `sf-textarea-hint-text-wrap` for the hint, and `sf-textarea-count` for the count, which uses tabular digits. Hide the visible counter from screen readers. Provide the count in an invisible `sf-textarea-count-said` with `aria-live="polite"` immediately after the wrapper. When text exceeds the limit, apply both `sf-textarea--over` and `error` to the wrapper. The first colors the counter and the second adds the error border. The smart field displays the counter at 80% of the limit and applies both classes when the limit is exceeded.

:::example {id="components/textarea/counter" label="Character count"}
:::

### Code

`sf-textarea--code` • [Class reference](#classes)

`sf-textarea--code` displays text in a monospaced code font without wrapping. Long lines scroll horizontally inside the field. To disable spell checking, give `<textarea>` the `spellcheck="false"` attribute.

:::example {id="components/textarea/code" label="Code field"}
:::

### Input mask

Use a mask only for a specific multiline format. Set `data-mask="true"` and `data-mask-pattern` on `<textarea>` to enable it. In the pattern, `0` represents a digit. The mask inserts other characters, including the `&#10;` line break. Leave free-form text unmasked.

:::example {id="components/textarea/mask" label="Two-line masked field"}
:::

## States

Native `<textarea>` attributes control field states. Only an error requires a class on the wrapper. The component handles hover automatically.

### Disabled

The native `disabled` attribute dims the field and its text. The field cannot receive focus and is omitted from form submissions.

:::example {id="components/textarea/state-disabled" label="Disabled fields in both appearances"}
:::

### Read-only

The native `readonly` attribute keeps the field focusable and lets users select and copy text. Its value is submitted with the form. Both variants remove the background and use a lighter border (`--sf-outline-variant`). Hover leaves the appearance unchanged.

:::example {id="components/textarea/state-readonly" label="Read-only"}
:::

### Error

Set `error` on the wrapper and `<textarea>` to give the border and hint the error color. Put the error message in the hint with `data-field-message="error"`. The script marks the field with `aria-invalid="true"` and connects the message using `aria-errormessage`.

:::example {id="components/textarea/state-error" label="Fields with errors in both appearances"}
:::

### Focus

Clicking or pressing Tab gives the same focus indication: a 2 px border drawn inside the field in the focus color, with no outer ring. A focused filled field takes the same surface background as a bordered field. Click the example field or press Tab to focus it.

:::example {id="components/textarea/state-focus" label="Focused field"}
:::

## Accessibility

- Supply a visible label and let the script connect it to the field. If there is no visible label, set `aria-label` on `<textarea>`.
- The script associates hints and error messages with the field using `aria-describedby`. Explain how to correct the value in the error message.
- State the character limit in the hint. With `maxlength` alone, the browser silently truncates input.
- Describe errors in text so users can identify them independently of color. In forced colors mode, the focus ring uses a system color.
- Enter inserts a line break without submitting the form.

## JavaScript

`SF.Textarea.setState(target, state)` changes the field state. Pass the wrapper or one of its children as `target`. State fields include `value`, `disabled`, `error` (or `invalid`), and `errorMessage`. The script writes errors to the hint, creating one if needed. An empty string clears it. The application restores the original hint text. When `value` changes, the field receives an `input` event.

In the example, the page checks the comment length on submission and clears the error once the comment is long enough.

:::example {id="components/textarea/set-state" label="Set an error from code" preview=sandbox}
:::

The function returns `false` if the wrapper contains no `<textarea>`.

The component registers the `Textarea` class. `SF.Loader` is available when `sf-loader-init` fires on `window`. Once the class is registered, `SF.Loader.ready('Textarea', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: 'Comment', name: 'comment', required: false, placeholder: '', hint: 'Up to 500 characters', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

Parameters include `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` or `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (or `invalid`) with `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap`, and `mask` with `maskPattern` or `maskOptions`. Without parameters, the field is optional and has no label or placeholder. Set `label`, and supply `required` and `placeholder` when needed.

## Classes

| Role | Classes |
| :--- | :--- |
| Block | `sf-textarea` |
| Parts | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| Modifiers | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| Sizes | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-textarea`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-textarea-background-color` | Field fill at rest. Hover, focus, read-only, error, and disabled states use their own fills. | `var(--sf-transparent)`, varies by appearance |
| `--sf-textarea-border-color` | Field border at rest. | `var(--sf-outline)`, varies by appearance |
| `--sf-textarea-color` | Entered text color. The disabled state uses its own color. | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | Field corner radius. | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | Inline padding before and after the text. | `calc(var(--sf-space-1) - var(--sf-px))`, varies by size |
| `--sf-textarea-padding-block` | Padding above and below the text. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varies by size |
| `--sf-textarea-invalid-border-color` | Field border in the error state for the bordered appearance. | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rule (`.sf-textarea`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | unset; modifiers set it, for example `.sf-textarea textarea`: `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--auto-grow textarea[rows]`: `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | unset; modifiers set it, for example `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-label`: `transparent` | `background-color` |
| `--sf-textarea-label--gap` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | unset; modifiers set it, for example `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | unset; modifiers set it, for example `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-required`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-text`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | unset; modifiers set it, for example `.sf-textarea .sf-textarea-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | unset; modifiers set it, for example `.sf-textarea textarea`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | unset; modifiers set it, for example `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | unset; modifiers set it, for example `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | unset; modifiers set it, for example `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | unset; modifiers set it, for example `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | unset; modifiers set it, for example `.sf-textarea textarea:not(:disabled):not(.disabled):focus`: `none` | `box-shadow` |
| `--sf-textarea-textarea--color` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | unset; modifiers set it, for example `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | unset; modifiers set it, for example `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## See also

- [Text fields](/en/components/forms/inputs/)
- [Text area smart component](/en/smart/forms/textarea/)
