---
title: "Switch"
description: "Turn a setting on or off immediately without separate confirmation."
---

# Switch

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

A switch applies a setting as soon as the user activates it. Label it with the state or feature, such as “Notifications” or “Compact mode.” Its position already indicates whether the setting is on or off. If the value is submitted only after confirmation, use a [checkbox](/en/smart/forms/checkbox/).

For the class-based equivalent, see [Switch](/en/components/forms/switch/). The `<sf-switch>` element builds that markup from its attributes.

## Example

:::example {id="smart-components/switch/overview" label="Result" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Give the switch a label. In a form, also provide a name and value.

```html
<sf-switch name="compact" value="on" label="Compact mode"></sf-switch>
```

- A name is required. Supply a visible label in `label`, or set `aria-label` if the page displays the label separately. Use `description` for a description. To supply markup instead of strings, use the `label` and `description` slots.
- If the page supplies the label, for example in a record panel that displays it beside the switch, omit `label` and pass `aria-label`. The native input receives the name without displaying the label twice. With a visible label, `aria-label` has no effect.
- To submit the value with a form, set `name` and `value`. Without `value`, an enabled switch in the on position submits `on`.
- The component renders a native `<input type="checkbox" role="switch">` with the supplied `name` and `value`. The track and thumb style that input.

## Variants

### Size

`size` • default `1` • [Reference](#attributes)

Set `size` to `1/2`, `1`, or `2` on the size scale. Match the fields and buttons in the same form.

:::example {id="smart-components/switch/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Track length

`short` • default false • [Reference](#attributes)

In a dense settings list, the short track takes less room. Its length is 1.5 times its height instead of twice its height.

:::example {id="smart-components/switch/track" label="Standard and short tracks"}
:::

### Composition

`label`, `description`, `help` • [Reference](#attributes)

`label` names the setting and `description` explains what it changes. `help` adds a help button after the label. It opens an optional explanation on activation. Its accessible name includes the label (“More about …”).

:::example {id="smart-components/switch/labels" label="Composition"}
:::

## States

### On

`checked` • [Reference](#attributes)

`checked` turns the switch on. The attribute follows the current position and is added or removed when the user activates the switch.

:::example {id="smart-components/switch/state-checked" label="Off and on"}
:::

### Disabled

`disabled` • [Reference](#attributes)

`disabled` prevents position changes. A disabled switch is omitted from form submissions.

:::example {id="smart-components/switch/state-disabled" label="Disabled"}
:::

## Behavior

### Form value

An on switch appears in `FormData` and in form submissions. An off switch is omitted. Resetting the form restores the position set by `checked` in the markup.

### Apply a setting and handle changes

Activating the switch dispatches a native `change` event on the internal input. It bubbles through `<sf-switch>` and has no `detail`. Read the new position from `event.target.checked` and apply the setting immediately.

`setChecked()` and `setDisabled()` change the position and disabled state programmatically without dispatching `change`. If saving fails, restore the previous position.

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

In the example, compact mode immediately reduces the list’s spacing. Turn on “Server unavailable” to make saving fail and restore both the switch and list to their previous state.

:::example {id="smart-components/switch/apply" label="Setting with rollback" preview=sandbox}
:::

## Accessibility

- Give the switch a visible name in `label`. If the page supplies the label, set `aria-label`, which is applied to the internal input.
- The internal input’s `role="switch"` tells screen readers that it is a switch and announces its position as on or off.
- Each switch is a separate `Tab` stop. Press `Space` to toggle it.
- The thumb is hidden from assistive technology. The input conveys the position.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/2`, `1`, `2` | Switch size token. |
| `short` | boolean | false | — | A shorter track, one and a half times its height instead of two, for a tight row. The class sf-switch--short of the class markup, as a setting. |
| `label` | string | empty | — | — |
| `description` | string | empty | — | — |
| `help` | string | empty | — | The explanation behind a “?” button (sf-help-mark) after the label text: --sf-space-1/4 after the label's last word, on its last line when the label wraps; a press on the button opens it and never changes the control. The help slot takes an sf-help-mark of the page's own. |
| `position` | string | `start` | `start`, `end` | Logical indicator position relative to the text, as with sf-checkbox. `end` places it after the text column at the end of the row. Placement follows the writing direction. |
| `icon` | string | empty | — | Decorative thumb icon, corresponding to the class-based `.sf-switch-inner .sf-icon`. A single icon stays visible in both positions. With `icon-on`, it represents the off state, and the two icons switch as the thumb reaches the edge. The label still names the setting. |
| `icon-on` | string | empty | — | Thumb icon when on, corresponding to `.sf-switch-icon--on` in class-based markup. In this case `icon` supplies the off icon (`.sf-switch-icon--off`). |
| `disabled` | boolean | false | — | — |
| `name` | string | empty | — | — |
| `value` | string | `on` | — | What a checked switch submits; without it, "on", as a native checkbox (simai/ui-source#38). |
| `invalid` | boolean | false | — | The shown invalid state: the track's edge in the error role and aria-invalid on the native switch. |
| `error-message` | string | empty | — | The text shown under the control while it is invalid, in the error color: what is wrong, as every field of the family says it (sf-input, sf-input-choice); the native control is described by it. Nothing is drawn without invalid. |
| `checked` | boolean | false | — | — |
| `aria-label` | string | empty | — | Accessible name for a switch rendered without a visible label, as in a record panel that draws the label itself. |
| `inherited-value` | string | empty | — | Whether the switch is on while it holds no value of its own: true/on or false/off. The knob stands where it says, quieter, with an “inherited” marker, and the checkbox submits nothing. With it set, “off” chosen by a person is kept as checked="false" -- a value of its own -- and no `checked` at all means the inherited state; a reset button returns there. |
| `inherited-text` | string | empty | — | Text of the inherited-value marker. Defaults to the page language (“Inherited”). |
| `reset-label` | string | empty | — | Accessible name of the button that restores the inherited value. Defaults to the page language (“Reset to inherited”). |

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
| `getInputElement()` | object or null | Returns the inner native input (.sf-switch input[type="checkbox"]), or null before render. |
| `setChecked(nextValue?: boolean)` | object | Sets the checked property and state of the inner input; does not dispatch change. |
| `setDisabled(nextValue?: boolean)` | object | Sets or clears disabled on the host and the inner input. |
| `setState(nextState: object)` | object | Applies checked and disabled to the inner input and reflects them to host attributes; before render it falls back to the base setState. |
| `onChange(handler: function, options?: object\|boolean)` | object | Adds a listener for the native change event that bubbles from the inner input. |
| `onFocus(handler: function, options?: object\|boolean)` | object | Adds a focusin listener on the host. |
| `onBlur(handler: function, options?: object\|boolean)` | object | Adds a focusout listener on the host. |
| `resetToInherited()` | boolean | Returns the field to its inherited value, as the reset button does: fires the cancellable sf-field-reset, then empties the own value and focuses the control. Returns whether it was reset (false without an inherited value, without an own value, while disabled or readonly, or when the event was prevented). |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `null` | The on state changed; the native event bubbles from the inner checkbox, which is its target. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | The person pressed the reset back to the inherited value. The event of the trait field-inherit@1: one name for every field of the family, so a form hears them all at once and tells them apart by detail.tag. Fired before the field is emptied and cancellable: preventDefault keeps the value. When it is not prevented the field empties, says so with its ordinary change, shows the inherited value again and takes focus back. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-switch>`, contract `smart.switch` version `1.10.3` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | No initial placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a switch. Supply a label or `aria-label`. Keyboard support: `Tab`, `Space`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/switch` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-switch` |

## See also

- [Checkbox](/en/smart/forms/checkbox/) for a value submitted only after confirmation.
- [Class-based switch](/en/components/forms/switch/) for the same control in static markup.
- Recipe: [Settings form](/en/recipes/edit/settings-form/)
