---
title: "Checkbox"
description: "Select independent options and submit the checked values with a form."
---

# Checkbox

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

Each checkbox can be selected or cleared independently. Use [radio buttons](/en/smart/forms/radio/) to select one option from a group or a [switch](/en/smart/forms/switch/) for a setting that takes effect immediately.

For the class-based equivalent, see [Checkbox](/en/components/forms/checkbox/). The `<sf-checkbox>` element builds that markup from its attributes.

## Example

:::example {id="smart-components/checkbox/overview" label="Result" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Give the option a label. In a form, also provide a name and value.

```html
<sf-checkbox name="terms" value="accepted" label="I accept the terms"></sf-checkbox>
```

`label` supplies the visible option name. If the checkbox has no visible label, for example when selecting a table row, provide its name with `aria-label`. To use markup instead of `label` and `description` strings, supply the corresponding named slots.

## Variants

### Size

`size` • default `1` • [Reference](#attributes)

Set `size` to a size on the scale: `1/2`, `1`, or `2`.

:::example {id="smart-components/checkbox/sizes" label="Checkbox sizes"}
:::

### Composition

`description`, `help` • [Reference](#attributes)

`description` adds a description below the label. Both are inside the same `<label>` as the checkbox, so clicking the text toggles it. `help` adds a help button after the label. Clicking the button opens the optional explanation. Its accessible name includes the label (“More about …”).

:::example {id="smart-components/checkbox/composition" label="Label, description, and help button"}
:::

### Indicator position

`position` • default `start` • [Reference](#attributes)

`position="end"` places the checkbox after the text at the end of the row. By default (`start`), it appears at the start.

:::example {id="smart-components/checkbox/position" label="Indicator position"}
:::

## States

### Checked

`checked`, `indeterminate` • [Reference](#attributes)

`checked` selects the checkbox. The element’s `checked` and `indeterminate` attributes track its state.

:::example {id="smart-components/checkbox/state-checked" label="Unchecked and checked"}
:::

### Mixed

`controls`, `indeterminate` • [Reference](#attributes)

For a parent checkbox, set `controls` to the space-separated IDs of the checkboxes it controls. The parent is checked when all children are checked, mixed when some are checked, and unchecked when none are checked. Activating it selects all children or clears them if all were selected. Each changed child dispatches `change`. No page script is required.

On a checkbox without `controls`, `indeterminate` displays the mixed state without changing the value. Clicking the checkbox clears the mixed state.

:::example {id="smart-components/checkbox/select-all" label="Mixed"}
:::

### Disabled

`disabled` • [Reference](#attributes)

`disabled` disables the checkbox in any selection state.

:::example {id="smart-components/checkbox/state-disabled" label="Disabled checkboxes"}
:::

### Error

`invalid` • [Reference](#attributes)

`invalid` shows the invalid state and sets `aria-invalid` on the internal checkbox. The component does not display the error text. Place it next to the group and associate it using `aria-describedby`.

:::example {id="smart-components/checkbox/state-error" label="Checkbox with an error"}
:::

## Behavior

### Option group

Group related checkboxes in a `<fieldset>`: put the shared question in
`<legend>`, and each checkbox keeps its own label. The same `name` on the
checkboxes of a group (`notifications[]` in the example) collects the checked values into
one list when the form is submitted. Check some options and click “Save”:
the log shows the list that the form will send.

:::example {id="smart-components/checkbox/group" label="Group in a form" preview=sandbox log_console=true log_open=false}
:::

### Form value

Inside `<sf-checkbox>` is a native `<input type="checkbox">` with the supplied `name` and `value`. Checked values appear in `FormData` and in form submissions automatically. Without `value`, a checked box submits `on`, the native default. Resetting the form restores the initial state from the `checked` attribute in the markup.

### Programmatic state and events

A user action dispatches a native `change` event on the internal checkbox. It bubbles through `<sf-checkbox>` and has no `detail`. Read the state from `event.target.checked` or call `isChecked()`.

`setChecked()`, `setIndeterminate()`, and `setDisabled()` update state programmatically without dispatching `change`. For an element created with `SF.createAsync`, append it to the page and await `whenRendered()` before calling these methods.

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: 'I accept the terms',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

The example creates a checkbox in script. Checking it dispatches `change`, which enables Continue. Clearing it programmatically produces no event, so the page disables the button itself.

:::example {id="smart-components/checkbox/from-code" label="Create a checkbox in script" preview=sandbox log="change" log_open=false}
:::

## Accessibility

- Give each checkbox an accessible name with a visible `label`, or use `aria-label` when there is no visible label, as with a table row selector. The name is applied to the internal checkbox.
- Each checkbox is a separate `Tab` stop. Press `Space` to toggle it. Focus is visible on the checkbox itself.
- The group’s `<legend>` names the shared question. Screen readers announce it before the first option.
- Screen readers announce the mixed state as partially checked.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/2`, `1`, `2` | Checkbox size token. |
| `label` | string | empty | — | — |
| `description` | string | empty | — | — |
| `help` | string | empty | — | The explanation behind a “?” button (sf-help-mark) after the label text: --sf-space-1/4 after the label's last word, on its last line when the label wraps (position end too); a press on the button opens it and never changes the control. The help slot takes an sf-help-mark of the page's own. |
| `position` | string | `start` | `start`, `end` | Logical placement of the indicator relative to its text. |
| `controls` | string | empty | — | For a parent checkbox, supply child IDs separated by spaces, as in `aria-controls`. The parent tracks their states: checked when all are checked, mixed when some are checked, and unchecked when none are checked. Activating it toggles all editable children, clearing them if all editable children are already checked. Each changed child dispatches `change`. Disabled children count toward the parent state but never change. The internal `input` receives `aria-controls`. Empty gives a regular checkbox. |
| `disabled` | boolean | false | — | — |
| `name` | string | empty | — | — |
| `value` | string | `on` | — | What a checked box submits; without it, "on", as a native checkbox (standard 1.3.8 §17.1 item 2). |
| `invalid` | boolean | false | — | The shown invalid state: the error look and aria-invalid on the native input. |
| `error-message` | string | empty | — | The text shown under the control while it is invalid, in the error color: what is wrong, as every field of the family says it (sf-input, sf-input-choice); the native control is described by it. Nothing is drawn without invalid. |
| `checked` | boolean | false | — | — |
| `indeterminate` | boolean | false | — | Mixed visual state for a checkbox that summarizes related options. |
| `aria-label` | string | empty | — | Accessible name for a checkbox rendered without a visible label. |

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
| `getInputElement()` | object or null | Returns the inner native checkbox input, or null before render. |
| `isChecked()` | boolean | Return the current native checked state. |
| `setChecked(nextValue?: boolean\|string)` | object | Sets the checked state on the host attribute and the inner input through setState(). Returns the element. |
| `setIndeterminate(nextValue?: boolean\|string)` | object | Sets the indeterminate state on the host attribute and the inner input through setState(). Returns the element. |
| `setDisabled(nextValue?: boolean\|string)` | object | Sets the disabled state on the host attribute and the inner input through setState(). Returns the element. |
| `setBooleanStateAttribute(name: string, value: boolean)` | empty | Adds the named host attribute as an empty attribute when value is truthy, removes it otherwise. |
| `setState(nextState?: object)` | object | Applies checked, indeterminate and disabled to both the host attribute and the inner input; any other keys go to the base setState as host attributes. Returns the element. |
| `onChange(handler: function, options?: object\|boolean)` | object | Adds a listener for change on the host. Returns the element. |
| `onFocus(handler: function, options?: object\|boolean)` | object | Adds a listener for focusin on the host. Returns the element. |
| `onBlur(handler: function, options?: object\|boolean)` | object | Adds a listener for focusout on the host. Returns the element. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `null` | The checked state changed; the native event bubbles from the inner checkbox, which is its target. It carries no detail. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-checkbox>`, contract `smart.checkbox` version `1.6.2` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | No initial placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a checkbox. Supply a label or `aria-label`. Keyboard support: `Tab`, `Space`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## See also

- [Radio buttons](/en/smart/forms/radio/) for one choice from a group.
- [Switch](/en/smart/forms/switch/) for a setting that applies immediately.
- [Class-based checkbox](/en/components/forms/checkbox/) for the same control in static markup.
- Recipes: [Dialog with a form](/en/recipes/edit/dialog-form/), [Checkout](/en/recipes/edit/checkout/), [Filter drawer](/en/recipes/find/filter-drawer/)
