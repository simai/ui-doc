---
title: "Range slider"
description: "Select a value or two bounds by dragging a thumb along a scale with known limits."
---

# Range slider

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

Use a range slider with one or two thumbs to adjust an approximate price, volume, or distance. For precise entry, add a [text field](/en/smart/forms/inputs/) beside it.

For the class-based equivalent, see [Range slider](/en/components/forms/range-slider/). The `<sf-slider-range>` element builds it from its attributes.

## Example

:::example {id="smart-components/range-slider/overview" label="Result" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Give the slider an accessible name and a value.

```html
<sf-slider-range aria-label="Volume" value="30"></sf-slider-range>
```

The thumb receives `aria-label` or `aria-labelledby` from `<sf-slider-range>`. Set the scale limits with `min` and `max`, which default to 0 and 100. `value` holds the current value. For two thumbs, use two comma-separated numbers. Out-of-range values are clamped to the nearest limit.

## Variants

### Single value or range

`value`, `multiple`, `margin` • [Reference](#attributes)

Two numbers in `value` or the `multiple` attribute create two thumbs for the lower and upper bounds. `margin` sets their minimum separation. Give each thumb its own accessible name using `lower-label` and `upper-label`.

:::example {id="smart-components/range-slider/handles" label="One and two thumbs"}
:::

### Name and value

`label`, `value-display`, `prefix-text`, `suffix` • [Reference](#attributes)

`label` provides a visible label above the slider and names the thumbs. `value-display` controls how the value appears. With `none` (the default), the value is visually hidden but announced by each thumb. `text` displays the number at the end of the label row. `tooltip` shows a tooltip above the thumb while dragging or when it has keyboard focus. Add units with `prefix-text` and `suffix`.

:::example {id="smart-components/range-slider/labels" label="Name and value"}
:::

### Range input

`field` • [Reference](#attributes)

`field` adds a field at the end of the track row. It shows one number for one thumb or a range such as “₽5,000–₽20,000” for two. It matches the height of a field of the same size, aligning the slider with neighboring form fields. Typing a value and pressing `Enter` or leaving the field moves the thumb. Dragging the thumb updates the field.

:::example {id="smart-components/range-slider/field" label="Range input"}
:::

### Scale ticks and labels

`ticks`, `scale`, `marks` • [Reference](#attributes)

`ticks` adds a dot at each step when there are at most twenty steps. `scale` labels both ends below the track. `marks` labels specific values, for example `"1:poor,3:average,5:excellent"`.

:::example {id="smart-components/range-slider/ticks" label="Ticks and labels"}
:::

### Track fill

`connect` • [Reference](#attributes)

`connect` controls which segment is filled. For one thumb, `lower` (the default) fills from the minimum to the thumb. `upper` fills from the thumb to the maximum for settings such as “at least.” For two thumbs, the fill spans the distance between them. `connect="false"` removes the fill.

:::example {id="smart-components/range-slider/connect" label="Track fill"}
:::

### Step and precision

`step`, `page-step`, `precision` • [Reference](#attributes)

`step` sets the step. Without it, the value changes continuously. `page-step` sets the increment for `PageUp` and `PageDown`, defaulting to ten steps. `precision` sets the number of displayed decimal places. Otherwise the precision comes from `step`. Thousands separators follow the page locale, for example “20,000” in US English.

:::example {id="smart-components/range-slider/step" label="Step and precision"}
:::

## States

### Disabled

`disabled` • [Reference](#attributes)

`disabled` disables the slider. Call `setDisabled()` to do the same programmatically.

:::example {id="smart-components/range-slider/state-disabled" label="Disabled slider"}
:::

### Read-only

`readonly` • [Reference](#attributes)

`readonly` displays the value without allowing edits. A light read-only border matches the field height, and the thumb and fill are gray. Thumbs remain in the `Tab` order and announce their values.

:::example {id="smart-components/range-slider/readonly" label="Read-only"}
:::

## Behavior

### Value and event

Releasing a thumb, clicking the track, or moving a thumb by keyboard dispatches a bubbling `change` event. Its `event.detail` contains:

| Field | Contents |
| :--- | :--- |
| `value` | A number, or a two-number array for two thumbs |
| `values` | Array of all thumb values |
| `handleCount` | Number of thumbs: 1 or 2 |
| `handle` | Zero-based index of the thumb that moved |

Setting a value programmatically does not dispatch `change`. While dragging, the value changes continuously. `onUpdateValue(handler)` calls the handler at every step with the current value as its first argument.

:::example {id="smart-components/range-slider/range" label="Price range"}
:::

### Programmatic and form values

The `value` property returns the current value as a string, comma-separated for two thumbs. Assignment or `setValue()` accepts a string, number, or array. The `value` attribute tracks the thumbs.

Set `name` to submit the slider with a form. A single thumb submits one number. Two thumbs submit two entries under the same name (`price=5000&price=20000`). A disabled slider submits nothing.

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### Keyboard controls

Arrow keys move one step. `PageUp` and `PageDown` move by `page-step`. `Home` and `End` move to the limits available to the thumb. `keyboard="false"` disables keyboard input. Keep it enabled unless another control accepts the same value.

## Accessibility

- Give the slider a visible `label` or set `aria-label` on `<sf-slider-range>` to name the thumb. For two thumbs, supply separate names using `lower-label` and `upper-label`.
- Each thumb is a separate `Tab` stop with the `slider` role. It announces its current value with `prefix-text` and `suffix`, and its limits account for the other thumb.
- Arrow keys move one step. `Home` and `End` move to the available limits. `keyboard="false"` disables keyboard input. Keep it enabled unless another control accepts the same value.
- In right-to-left layouts, the minimum is on the right.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `min` | number | `0` | — | — |
| `max` | number | `100` | — | — |
| `start` | string | empty | — | — |
| `multiple` | boolean | false | — | — |
| `step` | number | — | — | — |
| `page-step` | number | — | — | How far PageUp, PageDown and Shift with an arrow move a handle; ten steps when empty, as sf-input-quantity. |
| `ticks` | boolean | false | — | Draw a dot at each step when there are at most twenty steps, using the slider’s underlying surface color. |
| `scale` | boolean | false | — | Show the minimum and maximum below the track using the slider’s locale and digits. |
| `marks` | string | empty | — | Labels below the track at selected values. Supply comma-separated value:text pairs such as "1:poor,3:average,5:excellent". A value without text shows the number. Replaces endpoint labels. |
| `field` | boolean | false | — | Range entry field. When the slider itself is at least 26rem wide, one field at the end of the track row shows a range or a single number. Below that width, two full-width From and To fields sit beneath the track. They wrap if both complete numbers cannot fit in one row. Put the unit in the label, such as “Price, $.” The field follows the component’s size. Enter a number with or without a unit and press Enter or leave the input to move the thumb. Dragging updates the number. Suppresses the value at the end of the label row. |
| `margin` | string | empty | — | — |
| `connect` | string | empty | — | — |
| `keyboard` | boolean | true | — | — |
| `label` | string | empty | — | Visible field label above the slider. Names the thumbs unless aria-label, aria-labelledby, or lower-label/upper-label supplies their names. Until 2027-01-01, none, text, and tooltip here still configure value-display. |
| `hint` | string | empty | — | Hint below the field, like `hint` on sf-input. Uses the hint color and text one step smaller than the value. It describes each thumb and range input through `aria-describedby`. |
| `help` | string | empty | — | Help text behind the sf-help-mark after the label, like `help` on sf-input. The mark uses the label’s size, one step smaller than the value, without increasing row height. It is excluded from the thumbs’ accessible names. |
| `value-display` | string | `none` | `none`, `text`, `tooltip` | Value display: visually hidden (each thumb still announces it), text at the end of the label row, or a tooltip above the thumb while dragging or keyboard-focused. The legacy label name is accepted until 2027-01-01. |
| `size` | string | `1` | `1/2`, `1`, `2` | Size of the step, as every form field: the slider row is the control height (32 / 40 / 48, phone 28 / 36 / 44), the handle 20 / 24 / 28 (S5). |
| `prefix-text` | string | empty | — | — |
| `suffix` | string | empty | — | — |
| `lower-label` | string | empty | — | — |
| `upper-label` | string | empty | — | — |
| `precision` | integer | — | 0 to 20 | Digits after the decimal mark in the value shown and read out; empty takes them from `step` (0.5 has one), as sf-input-quantity, and fewer than the step's are never shown, so a value is not rounded off its step. Formerly `decimals`, an alias until 2027-01-01. |
| `grouping` | boolean | true | — | Group thousands the page's language's way (“20,000”); `grouping="false"` writes the digits together, for a year or a code. |
| `locale` | string | empty | — | Locale for formatting the value. Defaults to the page language (`lang`), including localized digits, separators, and units. |
| `tooltip-position` | string | empty | — | Where the value bubble stands while a handle is dragged: top (default) or bottom. |
| `label-position` | string | empty | — | — |
| `disabled` | boolean | false | — | — |
| `readonly` | boolean | false | — | Displays and submits the value without editing. Uses a light field-height border with a neutral thumb and fill. Thumbs stay focusable, expose aria-readonly, and announce their value. Pointer and keyboard input cannot change it. |
| `name` | string | empty | — | The name the value is submitted under in a form: the handle's number, or with two handles two entries under the one name (price=5000&price=20000). Nothing while disabled. |
| `value` | string | empty | — | — |
| `aria-label` | string | empty | — | — |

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
| `getSliderRoot()` | object or null | Returns the inner slider root (.sf-range-slider), or null before render. |
| `getValue()` | number, array, or null | Returns the slider's current value: a number with one handle, an array of two numbers with two; null before the slider is built. |
| `setValue(nextValue: number\|string\|array)` | object | Sets the value from code (a number, a comma-separated string or an array). The handle count follows the value unless multiple is set explicitly; the value admitted by range, step and margin is reflected to the value attribute. Does not dispatch change. |
| `setDisabled(nextValue?: boolean)` | object | Sets or removes the disabled attribute and re-renders. |
| `setState(nextState: object)` | object | Applies keys: value goes through setValue, multiple fixes the handle count explicitly, disabled through setDisabled; any other key is written as its kebab-case attribute (false, null, undefined or empty removes it, true sets it empty). |
| `onUpdateValue(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-range-slider-update; the handler is called with (value, detail, event). Ignores a non-function handler. |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | object | Same as onUpdateValue. |
| `onChange(handler: function, options?: object)` | — | Bind change, the committed value: handler(value, detail, event). Returns the element. |
| `onSliderChange(handler: function, options?: object\|boolean)` | object | Same as onChange: listens to change, the canonical name. |
| `onSet(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-range-slider-set; the handler is called with (value, detail, event). Ignores a non-function handler. |
| `onSliderSet(handler: function, options?: object\|boolean)` | object | Same as onSet. |
| `onStart(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-range-slider-start; the handler is called with (value, detail, event). Ignores a non-function handler. |
| `onSliderStart(handler: function, options?: object\|boolean)` | object | Same as onStart. |
| `onEnd(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-range-slider-end; the handler is called with (value, detail, event). Ignores a non-function handler. |
| `onSliderEnd(handler: function, options?: object\|boolean)` | object | Same as onEnd. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | A value was committed by the user (drag end, click, key); bubbles from the slider root with values, value, handleCount and handle. A value set from code is not a change. The name to bind. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-slider-range>`, contract `smart.slider-range` version `1.8.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a slider. Supply a label or `aria-label`. Keyboard support: `Tab`, `←`, `→`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, and `End`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/slider-range` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-slider-range` |

## See also

- [Quantity](/en/smart/forms/quantity/) for precise numbers with minus and plus buttons.
- [Text field](/en/smart/forms/inputs/) for exact entry beside a scale.
- [Class-based range slider](/en/components/forms/range-slider/) for the same control in static markup.
