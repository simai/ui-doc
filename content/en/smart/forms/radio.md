---
title: "Radio buttons"
description: "Select one option from a visible group and submit its value with the form."
---

# Radio buttons

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

Radio buttons let users choose one of several mutually exclusive options that are all visible. For independent options, use a [checkbox](/en/smart/forms/checkbox/). For a long list, use a [dropdown](/en/smart/navigation/dropdown/).

For the class-based equivalent, see [Radio buttons](/en/components/forms/radio/). The `<sf-radio>` element builds the markup from its attributes.

## Example

:::example {id="smart-components/radio/overview" label="Result" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Give each radio button the shared group name, its own value, and a label.

```html
<sf-radio name="publish" value="now" label="Now"></sf-radio>
```

`label` supplies the visible option name. Clicking the text also selects the option. To use markup instead of `label` and `description` strings, supply the corresponding named slots.

## Variants

### Size

`size` • default `1` • [Reference](#attributes)

Set `size` to a size on the scale: `1/2`, `1`, or `2`.

:::example {id="smart-components/radio/sizes" label="Radio button sizes"}
:::

### Composition

`description`, `help` • [Reference](#attributes)

`description` adds a description below the label. `help` adds a help button after the label. Clicking it opens the optional explanation. Its accessible name includes the label (“More about …”).

:::example {id="smart-components/radio/composition" label="Label, description, and help button"}
:::

## States

### Selected

`checked`, `name` • [Reference](#attributes)

`checked` selects the option and clears all other radio buttons with the same `name`. The `checked` attribute stays in sync across the group.

:::example {id="smart-components/radio/state-checked" label="Unselected and selected"}
:::

### Disabled

`disabled` • [Reference](#attributes)

`disabled` disables the option.

:::example {id="smart-components/radio/state-disabled" label="Disabled radio buttons"}
:::

### Error

`invalid` • [Reference](#attributes)

`invalid` indicates an invalid state using color and sets `aria-invalid` on the internal radio button. Put the error message next to the group.

:::example {id="smart-components/radio/state-error" label="Group with an error"}
:::

## Behavior

### Group and value

Radio buttons with the same `name` in the same form make up a group. Selecting one clears the others. `value` supplies the option’s machine-readable value. The form submits the selected value, or `on` if `value` is omitted, as with a native radio button. Give all options for a question the same name and use distinct names for different questions.

Wrap the group in `<fieldset>`. Put the shared question in `<legend>` instead of repeating it in every option label. If the question has a sensible default, preselect one option using `checked`.

### Form value

Inside `<sf-radio>` is a native `<input type="radio">`. The selected option appears in `FormData` and in form submissions. Resetting the form restores the selection from the markup.

### Programmatic selection and events

A user selection dispatches a native `change` event on the internal radio button. It bubbles through `<sf-radio>` and has no `detail`. Listen on `<fieldset>` or the form and read `event.target.value`.

`setChecked(true)` selects the option programmatically and `setDisabled()` disables it. Neither dispatches `change`.

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

In the example, selecting “Scheduled” reveals the date field. The button below the group selects Draft programmatically. Since no `change` fires, the page hides the date field itself.

:::example {id="smart-components/radio/schedule" label="Conditional field" preview=sandbox log="change" log_open=false}
:::

## Accessibility

- Give each radio button a visible `label`. The component has no separate `aria-label`.
- Give the group a shared name with `<legend>` inside `<fieldset>`.
- The group is one `Tab` stop. Focus moves to the selected option or the first option if none is selected. Arrow keys move between options and select them. `Space` selects the focused option.
- The error state uses color alone. Associate an error message with the group using `aria-describedby`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/2`, `1`, `2` | Radio size token. |
| `label` | string | empty | — | — |
| `description` | string | empty | — | — |
| `help` | string | empty | — | The explanation behind a “?” button (sf-help-mark) after the label text: --sf-space-1/4 after the label's last word, on its last line when the label wraps; a press on the button opens it and never changes the control. The help slot takes an sf-help-mark of the page's own. |
| `position` | string | `start` | `start`, `end` | Logical indicator position relative to the text, as with sf-checkbox. `end` places it after the text column at the end of the row. Placement follows the writing direction. |
| `disabled` | boolean | false | — | — |
| `name` | string | empty | — | — |
| `value` | string | `on` | — | What a checked radio submits; without it, "on", as a native radio (standard 1.3.8 §17.1 item 2). |
| `invalid` | boolean | false | — | The shown invalid state: the error look and aria-invalid on the native input. |
| `checked` | boolean | false | — | — |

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
| `getInputElement()` | object or null | Returns the inner native input (.sf-radio-button input[type="radio"]), or null before render. |
| `setChecked(nextValue?: boolean)` | object | Sets the checked property and state of the inner input; does not dispatch change. |
| `setDisabled(nextValue?: boolean)` | object | Sets or clears disabled on the host and the inner input. |
| `setState(nextState: object)` | object | Applies checked and disabled (checking also refreshes the rest of the named group) to the inner input and reflects them to host attributes; before render it falls back to the base setState. |
| `onChange(handler: function, options?: object\|boolean)` | object | Adds a listener for the native change event that bubbles from the inner input. |
| `onFocus(handler: function, options?: object\|boolean)` | object | Adds a focusin listener on the host. |
| `onBlur(handler: function, options?: object\|boolean)` | object | Adds a focusout listener on the host. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `null` | The selection changed; the native event bubbles from the inner radio, which is its target. The name to bind. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-radio>`, contract `smart.radio` version `1.4.6` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | No initial placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a radio button. Supply a label or `aria-label`. Keyboard support: `Tab`, arrow keys, and `Space`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/radio` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-radio` |

## See also

- [Checkbox](/en/smart/forms/checkbox/) for independent options.
- [Dropdown](/en/smart/navigation/dropdown/) for one option from a long list.
- [Class-based radio buttons](/en/components/forms/radio/) for the same control in static markup.
- Recipes: [Filter drawer](/en/recipes/find/filter-drawer/), [Settings form](/en/recipes/edit/settings-form/)
