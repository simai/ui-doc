---
title: "Quantity"
description: "Type a number or adjust it with minus and plus buttons within the specified bounds and step."
---

# Quantity

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

Use a quantity field for a small number that users adjust in steps, such as items in a cart, guests, or records per page. Users can type the number or adjust it with the minus and plus buttons. It stays within the limits.

For static markup without JavaScript, see [Class-based quantity field](/en/components/forms/quantity/).

## Example

Change the quantity in the cart to recalculate the line total and order total. For the pen,
the upper limit is the stock remaining, and the plus button is disabled at that limit. At the lower limit,
the minus button becomes a trash button (`removable`): click it, and the line leaves the cart while a
message offers “Undo”. The log below the example shows the events.

:::example {id="smart-components/quantity/overview" label="Cart" preview=sandbox log_console=true log_open=false}
:::

Give the field a label, a form name, and bounds.

```html
<sf-input-quantity label="Guests" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## When to use it

- **Small integers adjusted in steps**, such as item, guest, or seat counts, or records per page.
- **Numbers with known limits**, such as 1 up to available stock or 5 through 100.

## When to use another component

- **An amount of money, a length, or a person’s weight.** Users typically enter the entire number directly. Use a [text field](/en/smart/forms/inputs/#value-type) with `input-type="number"`.
- **A value best selected visually on a scale**, such as volume or a price range. Use a [range slider](/en/smart/forms/range-slider/).
- **Several known choices.** Use [radio buttons](/en/smart/forms/radio/).

## Common tasks

### Label help

`help` • [Reference](#attributes)

`help` adds a help button after the label without increasing its height. Clicking it opens optional guidance. Its accessible name includes the label, for example “More about items per pack.” Use `hint` for persistent help below the field.

:::example {id="smart-components/quantity/help" label="Help button beside the label"}
:::

### Limits and step

`min`, `max`, `step`, `page-step` • default `step="1"` • [Reference](#attributes)

Values outside the bounds are clamped to the nearest limit. The step determines how far the minus button, plus button, and arrow keys move the value. `page-step` sets the increment for `PageUp` and `PageDown`, defaulting to ten steps.

:::example {id="smart-components/quantity/bounds" label="Step and year"}
:::

`grouping="false"` displays digits without a thousands separator. Use it for a year or code, as in the second field.

### Decimal values

`step`, `precision` • [Reference](#attributes)

The step determines the number of decimal places. For example, `0.25` gives two. Set `precision` to specify the precision explicitly. With zero decimal places, the field prevents entry of a decimal separator.

:::example {id="smart-components/quantity/decimals" label="Weight and scale"}
:::

Write `value` with a decimal point, as in `2.5`. The field displays the number using the page locale’s decimal and thousands separators. The form receives a decimal point and no grouping separators regardless of the display format.

### Inherited value

`inherited-value`, `inherited-text`, `reset-label` • [Reference](#attributes)

An inherited value applies until the field has its own value, for example a setting inherited from a parent section. An empty field displays it in the hint color with an “Inherited” label and omits it from form submission. Enter a number and click Reset to restore the inherited value.

:::example {id="smart-components/quantity/inherited" label="Records per page"}
:::

## Appearance

### Size

`size` • default `1` • [Reference](#attributes)

Match the field size to buttons and other fields in the same row. Each field has the same height as a button of its size.

:::example {id="smart-components/quantity/sizes" label="Sizes"}
:::

The page controls the width. The examples use a width suitable for the number instead of filling the entire column.

## States

### At a limit

`min`, `max` • [Reference](#attributes)

At a limit, the button that would move past it becomes disabled.

:::example {id="smart-components/quantity/state-bound" label="At the limits"}
:::

### Read-only

`readonly` • [Reference](#attributes)

The value stays visible and is submitted with the form. Buttons and keys cannot change it.

:::example {id="smart-components/quantity/state-readonly" label="Read-only"}
:::

### Disabled

`disabled` • [Reference](#attributes)

The value stays visible but cannot be changed and is omitted from form submission.

:::example {id="smart-components/quantity/state-disabled" label="Disabled field"}
:::

### Error

`invalid`, `error-message` • [Reference](#attributes)

An error indicates an unacceptable value even when it falls within the field’s bounds, for example if stock has fallen below the requested quantity. The message replaces the hint and the field receives `aria-invalid`.

:::example {id="smart-components/quantity/state-error" label="Requested quantity exceeds stock"}
:::

## Working with code

### Value and events

`value` • [Class reference](#events)

The `value` property returns a number or `null`.

| Event | When it fires |
| :--- | :--- |
| `input` | The value changes. During typing this fires when the text represents a different number. Buttons and keys dispatch it at each step. |
| `change` | The value is committed: after typing (on `Enter` or blur), once per button hold, or on a keypress. |
| `sf-field-reset` | The user requests a reset to the inherited value |

The `detail` of `input` and `change` events includes `value`, `text`, `name`, and `source`, which identifies the source of the change. The log below the [example](#example) shows these events.

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

`setValue()`, `clear()`, `stepUp()`, and `stepDown()` change the number programmatically without dispatching events. Use `setError()` to show or clear an error.

## Accessibility

- The field is a `spinbutton` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and a locale-formatted `aria-valuetext`. Give it a name using `label` or `aria-label`. In the cart example, each field uses `aria-label` to name its product because it has no visible label.
- `↑` and `↓` adjust by one step, `PageUp` and `PageDown` by ten steps, and `Home` and `End` move to the limits. `Enter` commits typed input. `Escape` cancels it.
- Minus and plus are native buttons named “Decrease value” and “Increase value.” Override these names with `decrement-label` and `increment-label`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `name` | string | empty | — | The form name: a hidden input submits the value with a point and no grouping (`2567.50`), whatever the box shows. The box itself has no name. |
| `label` | string | empty | — | The field label above the box; it names the spinbutton. Slot `label` takes markup instead. |
| `hint` | string | empty | — | Help text under the field; slot `hint` takes markup instead. |
| `help` | string | empty | — | Help text behind the sf-help-mark button after the label. The mark uses the label’s size, one step below the value, without increasing the label row height. Its name includes the subject (“More about &lt;label>”). Empty omits the mark. |
| `placeholder` | string | empty | — | Shown in the empty box. |
| `min` | number | — | — | The lower bound: “−” is disabled on it, Home goes to it, a typed value below it is kept on commit and shown as the field's error (1.4.1). Empty for none; with none, or one below zero, a minus sign may be typed. |
| `max` | number | — | — | The upper bound: “+” is disabled on it, End goes to it, a typed value above it is lowered to it on commit. Empty for none. |
| `step` | number | `1` | — | How far “−”, “+”, ArrowUp and ArrowDown move the value. A positive number; anything else is 1. Its decimals are the field's digits unless `precision` says otherwise. |
| `page-step` | number | — | — | How far PageUp and PageDown move the value; ten steps when empty. |
| `precision` | integer | — | 0 to 20 | Digits after the decimal mark, shown and kept; empty takes them from `step` (0.25 has two). With none, a decimal mark cannot be typed. |
| `grouping` | boolean | true | — | Group thousands the page's language's way (“2,567”); `grouping="false"` writes the digits together, for a year or a code. |
| `appearance` | string | `bordered` | `bordered`, `filled` | Field appearance, like `appearance` on sf-input. `bordered` (default) draws a border. `filled` uses a filled container with a bottom line and no surrounding border, like sf-input--filled and sf-quantity--filled. |
| `steppers` | string | `sides` | `sides`, `none` | `sides` places minus and plus buttons on either side of a number that changes in small increments, such as cart quantities, guests, or records per page. `none` gives a plain numeric input for precise entry, such as a year, weight, or price. Arrow keys, Page Up/Down, and Home/End remain available. |
| `unit` | string | empty | — | Unit after the number inside the field, in a muted color, such as kg, %, or $. The spinbutton announces the unit with the value, for example “2.5 kg.” |
| `digits` | integer | — | 1 to 20 | How many characters the number place holds. Empty: the longest of min, max, the value and the inherited value at the field's decimals, at least 2, and 6 with no max. A column of fields gives each the same number so the column is straight. |
| `locale` | string | empty | — | The language the number is read and written in; unset, the page's (`lang`), so the decimal mark is a comma on a Russian page. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the frame, the steppers and the number of the same size. |
| `width` | string | empty | empty, `short`, `medium`, `long` | Width for the expected value: `short` for 20 characters (`--sf-field--width-short`, dates, numbers, codes), `medium` for 28 (names, phone numbers), or `long` for 44 (paths, emails, addresses). Width is capped by the container and scales with text size and density: 160/224/352 px with 16 px text or 140/196/308 px in compact layouts and on phones. Empty uses the full container width. |
| `required` | boolean | false | — | The field must hold a number: the box is required, so a form will not submit while it is empty. |
| `disabled` | boolean | false | — | Shown and not changed: the box and both steppers are disabled, and the hidden input is not submitted. |
| `readonly` | boolean | false | — | Shown and not changed: the box is read-only, the steppers are disabled, the keys do not step. |
| `invalid` | boolean | false | — | The error state: the edge and the message take the error color and the box carries aria-invalid. |
| `error-message` | string | empty | — | The error shown in place of the hint while the field is invalid; slot `error` takes markup instead. |
| `decrement-label` | string | — | — | Accessible name of the minus button. Defaults to “Decrease value” in the page language. |
| `increment-label` | string | — | — | Accessible name of the plus button. Defaults to “Increase value” in the page language. |
| `removable` | boolean | false | — | Cart row removal mode. At the lower bound, the minus button becomes a gray trash button in the tab order. Pressing it, or entering 0 and pressing Enter when 0 falls below `min`, dispatches the cancelable `sf-input-quantity-remove` event (`detail` contains `{value, name, source}`, see Events). Holding minus stops at the limit. Removing the row requires a new press. The page removes the row and offers Undo. Requires a lower bound. Off by default. |
| `remove-label` | string | — | — | Accessible name of the trash button in removal mode. Defaults to “Remove” in the page language. A cart can use “Remove from cart.” |
| `aria-label` | string | empty | — | The spinbutton's accessible name when no label is drawn inside the field: a form that prints the label beside it (the Framework's field renderers) names the field without a second, visible label. |
| `value` | string | empty | — | The number the field holds, written with a point (`2567.5`); empty for none. The property reads a number or null and takes a number, numeric text or null. Rounded to the field's digits. Set from code it fires nothing. |
| `inherited-value` | string | empty | — | What the field falls back to while it holds no number of its own -- a default from a parent setting. Shown in the empty box in the placeholder's ink with an “inherited” marker, never as the value: the form value stays empty. Once the field holds a number of its own, a reset button returns it here. |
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
| `clear()` | object | Empty the field from code; the same as setValue(null). Returns the element. |
| `stepUp(args?: object)` | object | Move the value up by `count` steps (1 by default), held by the bounds, as a native field's stepUp(). Fires nothing. Returns the element. |
| `stepDown(args?: object)` | object | Move the value down by `count` steps (1 by default), held by the bounds. Fires nothing. Returns the element. |
| `setError(args: object)` | object | Show an error message and the invalid state, or clear both with an empty message. Writes error-message and invalid. Returns the element. |
| `setValue(value: number\|string\|null)` | object | Set the number from code: a number, numeric text with a point, or null for none. Rounded to the field's digits, not clamped. Fires nothing, as a value set from code is not a change. Returns the element. |
| `resetToInherited()` | boolean | Return the field to its inherited value, as the reset button does: sf-field-reset first (cancellable), then input and change. Returns whether it reset. |
| `getInputElement()` | object or null | Returns the spinbutton's text box, or null before render. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | The value was committed: once per change the person made -- a commit of typed text (Enter or leaving the box), a stepper press (one for a whole held run), a key, a reset. A CustomEvent on the host; the box's own change does not leave the host. A commit that only rewrites the text fires nothing. |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | The value moved: while typing, each time the text reads as a different number; on each step of a stepper or a key; before every change whose value it has not reported yet. Same detail as change. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | The person pressed the reset back to the inherited value. The event of the trait field-inherit@1: one name for every field of the family, so a form hears them all at once and tells them apart by detail.tag. Fired before the field is emptied and cancellable: preventDefault keeps the value. When it is not prevented the field empties, says so with its ordinary change, shows the inherited value again and takes focus back. |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | Request to remove the row in removal mode, triggered by the trash button or by entering 0 and pressing Enter. The page removes the row. If the request from entering 0 is not canceled, the input reverts. If canceled, 0 is handled like any out-of-range value and remains visible with an error. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-quantity>`, contract `smart.input-quantity` version `1.13.2` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Works in Studio. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a spinbutton. Supply a label or `aria-label`. Keyboard support: `Tab`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`, `Enter`, and `Esc`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## See also

- [Range slider](/en/smart/forms/range-slider/) for a value selected on a scale.
- [Text field](/en/smart/forms/inputs/) for a number entered without buttons.
- [Class-based quantity field](/en/components/forms/quantity/) for the same control in static markup.
- Recipe: [Checkout](/en/recipes/edit/checkout/)
