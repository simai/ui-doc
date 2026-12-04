---
title: "Form fields"
description: "Form fields share a structure and a set of rules for labels, hints, errors, sizing, and grouping."
---

# Form fields

Form fields are the largest family of components that share a common structure. This page covers the parts of a field, how labels and messages connect to the control, and how to handle errors, appearance, size, and groups.

## Parts of a field

A field includes the native `<input>` and several surrounding parts:

| Part | Class or element | Purpose |
|:---|:---|:---|
| Wrapper | `label.sf-input` | Associates the label with the control and shows the state of the entire field. |
| Label | `sf-input-label` > `sf-input-text` | Displays the field name. |
| Required marker | `sf-input-required` | Displays an asterisk. The accessible name comes from `sf-input-text`, excluding the asterisk. The `required` attribute communicates that the field is required. |
| Input area | `sf-input-field` | Provides the border, fill, and focus ring. Contains the icon, control, and any trailing text. |
| Control | Native `<input>` | Handles the name, value, type, focus, validation, submission, and reset. |
| Message | `sf-input-hint-text-wrap` | Displays a hint or an error message. |

Multiline fields, dropdowns, phone fields, and counters use the same parts for the same purposes. Checkboxes, switches, and radio buttons have an indicator, a label, and an optional description. A checkbox uses `sf-checkbox-box`, `sf-checkbox-label`, and `sf-checkbox-description`. Radio buttons and switches name their parts after their respective roots, as in `sf-radio-button-box`, `sf-radio-button-description`, and `sf-switch-description`.

**The native control owns the value.** The browser manages the value, validates it, submits the form, and resets it. The component handles presentation.

## Name, label, and hint

Each serves a different purpose:

- `name` identifies the field in submitted data.
- The label names the field for people using the form, including those using assistive technology.
- The hint explains the expected format or what happens when the user enters a value.

Use a placeholder only for a short example of the expected format. **Keep the label** because the placeholder disappears as the user types. In a compact panel, you can visually hide the label while keeping it in the accessibility tree.

With the correct markup in place, the field script assigns an ID to the control and associates its label using `aria-labelledby`, unless you have supplied an accessible name. It connects the message using `aria-describedby` and sets `aria-invalid` and `aria-errormessage` when the field has an error.

## Error

Add the `error` class to both the wrapper and the control. Place the error message in the same part that holds the hint and mark it as an error. The field script sets `aria-invalid`, `aria-describedby`, and `aria-errormessage`:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered error flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Project code</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <input class="error" type="text" value="demo space">
  </span>
  <span class="sf-input-hint-text-wrap" data-field-message="error">Use Latin letters without spaces</span>
</label>
```

To set an error from code, call `SF.Input.setState(element, {invalid: true, errorMessage: '…'})`. You can also use `error` in place of `invalid`. The function updates the classes and accessibility attributes. To clear the error and restore the hint, pass `{invalid: false, errorMessage: 'Hint text'}`. Use an empty string for `errorMessage` if the field has no hint. Passing `invalid: false` alone removes the error classes and `aria-invalid` but leaves the message text in place.

## Field appearance and size

Fields have two appearances: `bordered` and `filled` (a tonal fill). While focus is inside a filled field, it takes on the bordered appearance to indicate that the user can type. Fields with an error, disabled fields, and read-only fields retain their respective appearances.

All form fields use the same size steps (`1/2`, `1`, and `2`) and geometry. Text fields, multiline fields, dropdowns, and phone fields of the same size line up in a column with matching edges. An open dropdown list aligns with its field. See [One size scale for all components](/en/guide/components/settings/#one-size-scale-for-all-components) and [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes). The indicator on a checkbox, radio button, or switch aligns with the text and is centered vertically on the label’s first line.

## Groups and the change event

Group related checkboxes or radio buttons in a `<fieldset>` with a `<legend>` to give the group a shared accessible name. A standard control reports a value change through the native `change` event, which bubbles from the `<input>`. Smart components also use `change`. For checkboxes, radio buttons, switches, and input fields, it bubbles from the native control inside the component. Dropdowns, date pickers, and button groups dispatch it on the component element itself. Setting the value programmatically does not dispatch `change`.

## Complete form

The sign-up form below uses size `1` for its three fields, checkbox, and submit button. The fields and button have the same height and aligned edges. The checkbox indicator starts at the same edge. As in other forms, use `gap-1` (`--sf-space-1`) between fields and `gap-3` (`--sf-space-3`) between the fields and the button. The `measure` class limits the single-column form to about 65 characters so the fields stay readable on wide screens. See [Line length](/en/utilities/typography/text-max-width/).

The `novalidate` attribute turns off the browser’s validation popups. The constraints in `required`, `type`, `minlength`, and `pattern` still determine whether the value is valid. The script checks the result with `checkValidity()` and displays messages in the field’s `sf-input-hint-text-wrap`, where the hint appears. Try submitting the empty form or leaving a required field blank. The example tabs contain the markup and script. The demo displays the result locally.

:::example {id="guide/form-fields/signup" label="Sign-up form" preview=sandbox}
:::

The form handles validation as follows:

1. Initially, the fields show no errors. Validation runs when the user leaves a field (`blur`) or submits the form.
2. On submission, the form checks every field. If it finds errors, it cancels submission and moves focus to the **first invalid field**. A screen reader can announce its label and message, and a keyboard user can correct it immediately.
3. When the user corrects a field, restore its hint. Save the hint text before the first error and pass it back in `errorMessage`.
4. The application handles server-side validation. Use `SF.Input.setState` on the relevant field to display the server’s response. If the server renders the page with an existing error, `sf-input-hint-text-wrap` already contains the error message. Store the original hint in `data-hint` on the `sf-input` wrapper. The example script reads it there and restores it once the field is valid. The field script sets `aria-invalid` and `aria-errormessage` on load. Include `aria-invalid` in the server-rendered markup if the page must also work without JavaScript.
5. Hide the required asterisk from screen readers with `aria-hidden`. The `required` attribute conveys the requirement. Explain the asterisk to sighted users before the first field: `<p class="text-1/2 color-on-surface-variant">Fields marked with * are required.</p>`.
6. Put `required` on the consent checkbox’s `input`. Neither `SF.Input` nor `SF.Checkbox.setState` sets the checkbox’s error text. The form script adds `error` to `sf-checkbox`, sets `aria-invalid="true"` on the `input`, and writes the error message in `sf-checkbox-description`, referenced by `aria-describedby`. Once the user checks the box, the script clears the error. See [Checkbox errors](/en/components/forms/checkbox/#error).
7. Inside `sf-modal`, the form fields are copies that a subsequent render can replace (see [Modal slots](/en/smart/overlays/modal/#slots-render-as-copies)). Store hints by field `name` and look up the current field elements each time you validate.

**See also:** [One size scale for all components](/en/guide/components/settings/#one-size-scale-for-all-components), [States](/en/guide/components/states/), [Surfaces and accessibility](/en/guide/components/surfaces-and-accessibility/#component-accessibility), and [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes).
