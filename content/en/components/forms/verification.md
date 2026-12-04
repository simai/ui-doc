---
title: "Verification code"
description: "Accept a one-time code in a single input and display it in separate cells."
profile: reference
---

# Verification code

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

The verification code control accepts a one-time code from a message or app and displays each character in its own cell. A single native input underlies the cells, so paste, SMS autofill, password managers, and screen readers work with the entire code.

## Example

:::example {id="components/verification/overview" label="Six-digit code" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## Markup

The example above shows the minimum markup. Inside `div.sf-verification-form`, place a `label.sf-verification-form-label` label, `sf-verification` containing `input.sf-verification-input`, and a `sf-verification-form-hint` hint.

- The `sf-verification-form` wrapper carries the size class and settings. Set `data-length` to the number of characters (default 6, maximum 12) and `data-mode` to the accepted character set. The script finds controls using `.sf-verification-form`.
- `sf-verification` with the same size class frames the cells. The script adds the `sf-verification-cell` cells and hides them from assistive technology.
- One `input.sf-verification-input` with `type="text"` holds the entire code. It is transparent and overlays the cells. The script sets `maxlength` to the code length and adds `autocomplete="one-time-code"` and, for a numeric code, `inputmode="numeric"`, if these attributes are missing.
- Use `label` with `for` pointing to the input’s `id`. Put the hint next to the label and associate it with the input using `aria-describedby`. Screen readers use the label as the name and read the hint as the description.
- The label and hint are optional. If you omit the label, give the input an `aria-label`.
- `sf-verification-separator` is a short divider between groups of cells. `sf-verification-form-wrap` belongs to the older markup with one input per cell. CSS still supports it, but new markup needs neither part.

## Variants

### Appearance

`sf-verification--filled` • [Class reference](#classes)

By default, each cell has a border. Set `sf-verification--filled` on `sf-verification` to use a tonal fill instead. While the field has focus, the cells use a surface background and border. In both variants, the cell for the next character uses the primary color.

:::example {id="components/verification/styles" label="Bordered and filled cells"}
:::

### Size

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` • [Class reference](#classes)

Choose one of five sizes from `sf-verification--size-1/3` to `sf-verification--size-3` on the frame, with matching `sf-verification-form--size-*` on the wrapper. Cell heights match buttons and fields at the same size: 28, 32, 40, 48, and 56 px, or 24, 28, 36, 44, and 52 px on phones. Sizing scales the cells and their text together. Match the other fields in the form.

:::example {id="components/verification/sizes" label="Verification code sizes"}
:::

### Characters

`data-mode="numeric"` (the default) accepts only digits. `data-mode="alphanumeric"` accepts Latin letters and digits. Any other value accepts all characters except spaces. The script filters characters during typing and pasting.

The [smart code input](/en/smart/forms/code-input/) supports a custom alphabet that excludes easily confused characters such as 0, O, 1, and I, uppercase conversion, and grouping such as 3 + 3. Use its `charset`, `uppercase`, and `groups` attributes.

:::example {id="components/verification/modes" label="Characters"}
:::

### Length

`data-length` sets the number of cells and the input limit. If omitted, the control uses the input’s `maxlength`. If both are missing, the default is six characters.

:::example {id="components/verification/length" label="Four- and six-character codes"}
:::

## States

The native input controls focus and the disabled state. A wrapper class indicates an error. The component handles hover automatically.

### Error

The `error` wrapper class gives the cells and hint the error color. Connect the error message to the input using `aria-describedby`. The input receives `aria-invalid="true"`. As soon as the user starts entering the code again, the script clears both the class and `aria-invalid`.

:::example {id="components/verification/state-error" label="Invalid code"}
:::

### Disabled

The native `disabled` attribute dims the cells. The field cannot receive focus and is omitted from form submissions.

:::example {id="components/verification/state-disabled" label="Disabled code field"}
:::

### Focus

Focus highlights the cell that will receive the next character. Clicking or pressing Tab produces the same focus style, as in text fields. A 2 px border in the focus color sits inside the cell without changing its size or adding an outer ring. Click the example field or press Tab to focus it.

:::example {id="components/verification/state-focus" label="Focused code field"}
:::

## Accessibility

- A single input holds the code, so screen readers read the entire value. The individual cells are hidden from assistive technology.
- `autocomplete="one-time-code"` lets a phone autofill a code from a message. Pasting also fills in the entire code.
- Code digits always run from left to right, including in right-to-left layouts.
- Use the hint to tell the user how many characters to enter and where to find the code. Describe errors in text.
- In forced colors mode, the cells and focus border use system colors.

## JavaScript

Entering the final character dispatches the bubbling `verification:complete` event on the wrapper. `detail.value` contains the code. The application decides whether to submit the form.

:::example {id="components/verification/complete" label="Verify the code" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` exposes three functions. Pass the wrapper or any element inside it as `target`.

| Function | Behavior |
| :--- | :--- |
| `SF.Verification.getValue(target)` | Returns the entered code filtered according to `data-mode`. |
| `SF.Verification.setValue(target, value)` | Sets the code, redraws the cells, and returns `true`. Dispatches `verification:complete` for a complete code. |
| `SF.Verification.initAll(root)` | Initializes code fields inside `root`. The script initializes new code fields on the page automatically. |

## Classes

**`sf-verification`**

| Role | Classes |
| :--- | :--- |
| Block | `sf-verification` |
| Parts | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| Modifiers | `sf-verification--filled` |
| Sizes | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| Role | Classes |
| :--- | :--- |
| Block | `sf-verification-form` |
| Parts | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| Modifiers | `sf-verification-form--filled` |
| Sizes | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-verification`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-verification-background-color` | Cell fill at rest: a surface background for bordered cells or a tonal fill for filled cells. Focused filled cells, error states, and disabled fields use their own fills. | `var(--sf-transparent)`, varies by appearance |
| `--sf-verification-border-color` | Cell border at rest. Hover, current, error, and disabled states use their own borders. Filled cells have no resting border. | `var(--sf-outline)` |
| `--sf-verification-border-width` | Cell border width. | `var(--sf-px)` |
| `--sf-verification-radius` | Corner radius of cells and the focus ring around them. | `var(--sf-radius--ui)` |
| `--sf-verification-color` | Character color. Error and disabled states use their own colors. | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | Cell width and height. If set, this value applies at every size. | `var(--sf-ui-1--control-height)`, varies by size |
| `--sf-verification-gap` | Spacing between cells. | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | Cell border for a code error. | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rules (`.sf-verification`, `.sf-verification-form`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | unset; modifiers set it, for example `.sf-verification--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | unset; modifiers set it, for example `.sf-verification--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## See also

- [Text fields](/en/components/forms/inputs/)
