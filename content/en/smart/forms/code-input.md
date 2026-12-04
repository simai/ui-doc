---
title: "Verification code"
description: "Enter a one-time code from a message, app, or email, with individual cells, full-code paste, and autofill."
---

# Verification code

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

Use this field for a one-time code received in a message, authenticator app, or email. It displays one character per cell but submits a single value. Users can type or paste the code. For a PIN or password the user creates, use a [text field](/en/smart/forms/inputs/) with `input-type="password"`.

For the class-based equivalent, see [Verification code](/en/components/forms/verification/). The `<sf-input-code>` element builds that markup from its attributes.

## Example

:::example {id="smart-components/code-input/overview" label="Six digits from a message" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## Markup

For minimal markup, supply the tag with `label` and `name`.

```html
<sf-input-code label="Verification code" name="code"></sf-input-code>
```

- The form value comes from one native input with name `name` and `autocomplete="one-time-code"`, allowing browser autofill and WebOTP to enter the entire code.
- Without a visible label, `aria-label` names the group and the field.
- Use `hint` to explain how many characters to enter and where to find the code.

## Variants

### Appearance

`appearance` • default `bordered` • [Reference](#attributes)

`appearance="bordered"` (the default) outlines each cell. `appearance="filled"` applies a tonal fill. Filled cells receive a border on focus.

:::example {id="smart-components/code-input/appearance" label="Bordered and filled appearances"}
:::

### Size

`size` • default `1` • [Reference](#attributes)

Set `size` to a form field size: `1/2`, `1`, or `2`.

:::example {id="smart-components/code-input/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Characters

`mode` • default `numeric` • [Reference](#attributes)

`mode="numeric"` (the default) accepts digits and opens a numeric keyboard. `mode="alphanumeric"` accepts Latin letters and digits. The field filters other characters during typing and pasting.

:::example {id="smart-components/code-input/mode" label="Numeric and alphanumeric codes"}
:::

### Custom character set and groups

`charset`, `uppercase`, `groups` • [Reference](#attributes)

Use `charset` instead of `mode` to allow only a custom set of characters, for example to exclude easily confused 0, O, 1, and I. `uppercase` converts typed and pasted letters to uppercase, so pasting `ab12cd` gives `AB12CD`. `groups` separates cells into groups such as 3 + 3 or 4 + 4. The visual separator is omitted from the value, clipboard, and screen reader output.

:::example {id="smart-components/code-input/charset" label="Groups and custom character set"}
:::

### Length

`length` • default `6` • [Reference](#attributes)

`length` sets the code length from 1 to 12, with one cell per character.

Cells shrink to fit a narrow column, down to a minimum of 28 px. Eight cells fit within a 328 px phone column.

:::example {id="smart-components/code-input/length" label="Four-, six-, and eight-character codes"}
:::

### Masked code

`mask` • [Reference](#attributes)

`mask` displays a dot for each character. The field becomes a password input, and screen readers do not announce the code aloud.

:::example {id="smart-components/code-input/mask" label="Code masked with dots"}
:::

## States

### Error

`invalid`, `error-message` • [Reference](#attributes)

When the application rejects a code, set `invalid` and `error-message`. The cells and message take the error color, and the field receives `aria-invalid`. The application also clears this state.

:::example {id="smart-components/code-input/state-error" label="Rejected code"}
:::

### Disabled

`disabled` • [Reference](#attributes)

`disabled` prevents input and excludes the value from form submission.

:::example {id="smart-components/code-input/state-disabled" label="Disabled field"}
:::

### Read-only

`readonly` • [Reference](#attributes)

`readonly` displays the code without allowing edits.

:::example {id="smart-components/code-input/state-readonly" label="Read-only field"}
:::

## Behavior

### Typing and pasting

One native input underlies the cells, which reflect its state. Only the current cell shows the caret and focus border. Typing fills the next cell. `Backspace` moves back and erases. Pasting fills the cells and discards excess or disallowed characters. Users can select and copy the code like ordinary text. Browser autofill and phone message autofill enter the entire code.

In the example below, paste `246 810`. The space is discarded and the code fills the cells.

### Code validation and events

When every cell is filled, the component dispatches `sf-input-code-completed` with `value` once per complete code. The application validates the code and decides when to submit the form. Standard `input` and `change` events bubble from the internal field without `detail`.

The example accepts `246810`. The application rejects any other code and displays an error. Further input clears it. The log below the example shows the events.

:::example {id="smart-components/code-input/verify" label="Verify the code" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', 'Incorrect code');
});
```

## Accessibility

- The cell group and input take their name from `label` or `aria-label`.
- When the caret moves to another cell, a polite live region announces its position, for example “Digit 3 of 6.” For alphanumeric codes it announces “Character.”
- `←` and `→` move between cells. `Home` and `End` move to the first and last cells. `Backspace` and `Delete` delete characters.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `length` | number | `6` | — | How many characters the code has, 1 to 12; one cell each. |
| `default-value` | string | empty | — | The code a form reset returns to; the field starts with it when there is no value. |
| `name` | string | empty | — | The form name of the native input, which is the form value. |
| `mode` | string | `numeric` | `numeric`, `alphanumeric` | numeric: digits, a digit keyboard; alphanumeric: Latin letters and digits. A charset takes its place. Anything else typed or pasted is left out. The inner input carries no pattern: a code that is not whole is too-short on the host, in the page's words. |
| `charset` | string | empty | — | Custom alphabet. List each allowed character once, for example 23456789BCDFGHJKMNPQRTVWXY to omit 0, O, 1, and I. Overrides mode. A digits-only alphabet uses a numeric keyboard and announces each cell as a digit. |
| `uppercase` | boolean | false | — | Convert typed and pasted letters to uppercase before checking them. For example, ab12cd becomes AB12CD, and the keyboard suggests uppercase letters (autocapitalize characters). Use with an uppercase alphabet to accept lowercase input. |
| `groups` | number | `0` | — | Number of cells per group, with a visual separator between groups. For example, 3 gives 3 + 3 and 4 gives 4 + 4. Use 2 to 6, less than the code length, or 0 (default) for no separators. Separators are excluded from the value, clipboard operations, and screen reader output. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | A step of the field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the cells and their text. |
| `appearance` | string | `bordered` | `bordered`, `filled` | bordered: cells divided by a border; filled: cells on a tonal fill, which become bordered while the code has focus. |
| `label` | string | empty | — | The visible label; it names the group and the field. |
| `hint` | string | empty | — | Text under the cells: how many characters, where the code comes from. |
| `help` | string | empty | — | Optional help text shown by an sf-help-mark after the label, like `help` on sf-input. Its size matches the label, one step below the value, without changing row height. The accessible name includes the subject, such as “More about &lt;label>.” Omitted without help text or a label. |
| `required` | boolean | false | — | The form asks for a whole code. |
| `disabled` | boolean | false | — | — |
| `readonly` | boolean | false | — | — |
| `invalid` | boolean | false | — | The code was refused: cells and hint in the error color, aria-invalid on the field. The host sets and clears it. |
| `error-message` | string | empty | — | Shown in place of the hint while invalid, and the field's aria-errormessage. |
| `mask` | boolean | false | — | Each character shows as a dot; the field is a password field, so a screen reader does not read the code out. |
| `value` | string | empty | — | The code. Written as an attribute it is controlled: the attribute follows what the person types. Kept to the mode and the length. |
| `aria-label` | string | empty | — | The name of the group and the field when there is no visible label. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
| :--- | :--- | :--- |
| `getInputElement()` | object or null | Returns the inner native input, or null before render. |
| `focus(options?: object)` | empty | Focuses the native input. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `input` | `null` | The code changed while typing, pasting or by autofill; the native event bubbles from the inner input, which is its target, with the value already kept to the mode and the length. It carries no detail. |
| `change` | `null` | The code was committed: the field lost focus with a code other than the one it had when it took focus. Sent once from the inner input. It carries no detail. |
| `sf-input-code-completed` | `{ value: string }` | The fact completed (standard 1.3.8 §8): every cell holds a character, after an edit the person made; once for each whole code, after its input event. The element never submits the form. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-code>`, contract `smart.input-code` version `1.9.5` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Works in Studio. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group. Supply a label or `aria-label`. Keyboard support: `Tab`, `Backspace`, `Delete`, `←`, `→`, `Home`, and `End`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-code` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-code` |

## See also

- [Text field](/en/smart/forms/inputs/) for a password or PIN created by the user.
- [Class-based verification code](/en/components/forms/verification/) for the same field in static markup.
