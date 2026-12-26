---
title: "Form fields"
description: "Learn how smart fields participate in forms, submit values, reset and restore state, report validation errors, and handle inherited values."
---

# Form fields

A smart field participates in an HTML form like a native control. The form can read, submit, reset, and validate it. This page covers the manifest’s `form` section, field behavior, validation, assemblies that aggregate fields, and shared traits for features such as inherited values.

## The `form` section

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

This section identifies the component value that serves as the field value. It specifies where to get the field name, default value, and required, disabled, and read-only settings. It also specifies the value to submit and the value to restore on reset.

## Field guarantees

1. **Form association.** The field is a form-associated custom element (`static formAssociated`, `ElementInternals`). Form APIs and selectors work with the element itself: `form.elements`, `FormData`, `fieldset[disabled]`, `form.reset()`, and `:invalid`.
2. **Submission format.** The submitted value is independent of the page language. For example, a field displaying `2,567.50` submits `2567.50`, with a decimal point and no grouping separators. A switch that is on and has no `value` submits `on`, just like a native checkbox.
3. **When to submit.** Disabled fields and fields without a name submit nothing. Read-only fields submit their values.
4. **Reset and restoration.** On `form.reset()`, the field restores its default value without dispatching events. It restores saved state through `formStateRestoreCallback`.
5. **Validation.** The field exposes `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`, `form`, and `labels`.
6. **Internal controls.** Components render in the light DOM, so an internal `<input>`, `<select>`, or switch with a `name` attribute would participate in the page’s form. Leave `name` off internal controls so the component contributes only its own value.

The standard calls for submitting values through `ElementInternals`. Some fields still submit their value through a hidden `input`.

## Value validation

- Each field declares the validation errors it can report. The categories correspond to the browser’s `ValidityState`:

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- `invalid` is the **visible** error state. It becomes active when validation fails after the user has interacted with the field.
- The `set-error {message}` action sets `custom-error` and prevents form submission. The standard requires the error to block submission as well as change the field’s appearance. Currently `sf-input-quantity` and `sf-input-image` provide this action.
- Use `error-message` to supply custom error text.

```js
// #amount is the quantity field <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: 'Exceeds available stock' });
amount.form.reportValidity(); // false: the form will not submit
```

## An assembly as a form

An assembly whose parts are form fields can declare `"form": {"aggregates": true}`. The build adds the following interface members:

| Member | Name | Behavior |
|:---|:---|:---|
| Value | `valid` | True when every field currently present passes validation. |
| Value | `value` | An object containing field values keyed by role, for example `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}`. |
| Action | `check-validity` | Returns `applied` if every field is valid. Otherwise it returns `refused {reason: invalid}` and shows the error on each invalid field. |
| Action | `reset` | Restores each field to its default value. |

- Parts omitted by `if` and parts in a hidden container (`hidden`) are excluded from `valid` and `value`. See [Showing and hiding parts](/en/guide/smart-components/assemblies/#showing-and-hiding-parts).
- Within the assembly, `valid` and `value` are derived keys added by the build. Rules and other derived keys can read them. Neither key has a writer. A parent assembly can bind them like any other value.
- A native `<form>` around the assembly continues to work because each field has its own form association.

Use a derived key to disable the submit button while the form is invalid:

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## The `input` and `change` events

Both events report user changes. The field dispatches `change` once when the user commits a value, for example by pressing Enter, leaving the field, or pressing a stepper button. Holding a stepper button produces one `change` for the entire sequence. A user-initiated reset to an inherited value reports a change with `source: reset`.

## Shared traits

A trait defines an interface shared by several components. Declare the trait once and include it in a component manifest:

```json
"traits": ["field-inherit@1"]
```

- A trait directory contains `trait.json` for its settings, values, events, and actions, a template fragment included with `<x-include>`, and a `lang/` directory.
- The build merges the trait into the component interface. Validation fails if a trait member and a component member have the same name.
- The documentation and Studio describe the trait once and link to it.
- A trait event uses the name `sf-<trait>-<verb>` and includes `tag` in `detail`, so the form can use one listener for all its fields. A component can add `<tag>-<verb>` as an alias.

## Inherited values with `field-inherit`

A field can display a value inherited from its section, template, or global settings. The `field-inherit` trait is used by `sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-color`, `sf-switch`, and `sf-input-quantity`. It provides these interface members:

| Member | Names |
|:---|:---|
| Settings | `inherited-value` (optional), `inherited-text` (display text), `reset-label` |
| Value | `is-inherited` |
| Action | `reset-to-inherited`, which returns `applied` or `refused` |
| Event | `sf-field-reset {tag, value, inherited-value, name}`, a cancelable event |

While the field has no value of its own:

- It displays the inherited value as a hint. In forced colors mode, the hint uses the page text color to indicate an inherited value, rather than the system placeholder color.
- The form receives an empty value, and the host has the `data-inherited` attribute.
- An inherited value **does not satisfy `required`**. The user must provide a value.

```html
<sf-input name="title" label="Heading" inherited-value="Company news"
          inherited-text="From section settings" required></sf-input>
```

## See also

- [Component model](/en/guide/smart-components/model/) explains default and current values.
- [On the page](/en/guide/smart-components/page/) covers the `change` event and cancelable requests.
- [Checks](/en/guide/smart-components/quality/) covers form field validation.
