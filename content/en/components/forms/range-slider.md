---
title: "Range slider"
description: "Select one value or two endpoints on a scale with known limits."
profile: reference
---

# Range slider

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Drag a thumb along the scale to select one value or the endpoints of a range. Use a slider for approximate adjustments such as price, volume, or distance within known limits. If precision matters, add a [quantity field](/en/components/forms/quantity/) or [text field](/en/components/forms/inputs/) alongside it.

## Example

:::example {id="components/range-slider/overview" label="Volume slider" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## Markup

The example above shows the minimum markup: an empty `<div class="sf-range-slider">` with settings in `data-*` attributes and an accessible name. The script finds sliders using `.sf-range-slider` and builds the track, fill, and thumbs.

- `data-min` and `data-max` set the scale limits (defaults 0 and 100). Set `data-start` to the initial value, or to two comma-separated numbers for two thumbs.
- `data-step` sets the increment. Without it, the value changes continuously.
- Provide the accessible name using `aria-label` or `aria-labelledby` on the block. The script transfers the name to the thumbs. For two thumbs, set `data-lower-label` and `data-upper-label`.
- The script writes the current value to `data-value` on the block.
- The slider reads the writing direction at initialization. In right-to-left layouts, the minimum is on the right.

## Variants

### Single value or range

Without `data-multiple`, the slider has one thumb. Use `data-multiple="true"` with two numbers in `data-start` for lower and upper bounds. Set `data-margin` to the minimum distance between the thumbs.

:::example {id="components/range-slider/multiple" label="One and two thumbs"}
:::

### Value label

Place a visible label above the slider and the current value at the end of the same row, for example “₽5,000–₽20,000.” Use `sf-range-slider-group` as the field wrapper. Its `sf-range-slider-head` row contains the `sf-range-slider-name` label and `sf-range-slider-output` value, following the [smart slider](/en/smart/forms/range-slider/). The `data-labelledby` attribute associates the thumbs with this label. Add units with `data-prefix` and `data-suffix`.

Set `data-label` to control the thumb’s value label. With `none` (the default), the thumb has no label. With `tooltip`, a tooltip appears above the thumb only while dragging or when the thumb has keyboard focus. The legacy `text` option keeps a label below the thumb. Labels stay within the scale and merge when two thumbs are close together.

:::example {id="components/range-slider/labels" label="Value label"}
:::

### Label position

Set `data-tooltip-position` to show the tooltip above the thumb (`top`, the default) or below it (`bottom`).

:::example {id="components/range-slider/label-position" label="Label position"}
:::

### Track fill

For one thumb, the fill extends from the minimum to the thumb. Use `data-connect="upper"` to fill from the thumb to the maximum for settings such as “at least.” For two thumbs, the fill spans the distance between them.

:::example {id="components/range-slider/connect" label="Track fill"}
:::

### Step and precision

Set the increment with `data-step`, including exponential notation such as `1e-3`. The step determines the label’s decimal places. `data-precision` changes only the displayed precision. Events and assistive technology receive the full value. Numbers use the page language unless you override it with `data-locale`. Use `data-grouping="false"` to omit thousands separators for values such as years or codes.

:::example {id="components/range-slider/precision" label="Step and precision"}
:::

### Keyboard controls

By default, the thumb can receive focus. Arrow keys move it one step, and Home and End move it to the limits. Page Up, Page Down, and Shift with an arrow key move it by ten steps or by `data-page-step`. Use `data-keyboard="false"` to remove the thumb from the focus order only if the application provides another way to enter the same value by keyboard, such as an adjacent field.

:::example {id="components/range-slider/keyboard" label="Thumb with and without keyboard controls"}
:::

### Step markers

`data-ticks="true"` adds a dot at each step when the scale has at most twenty steps. These decorative markers are hidden from assistive technology.

:::example {id="components/range-slider/ticks" label="Step markers"}
:::

## States

An attribute on the block controls the disabled state. The component handles focus, dragging, and hover.

### Disabled

The `disabled` attribute or `disabled` class on the block dims the track and thumbs. The thumbs receive `aria-disabled="true"` and leave the focus order. The script reads this state at initialization. To change it later, reinitialize the slider using `SF.RangeSlider.unbind` and `SF.RangeSlider.bind`.

:::example {id="components/range-slider/state-disabled" label="Disabled sliders"}
:::

### Read-only

Set the `readonly` attribute, `readonly` class, or `data-readonly="true"` on the block to keep the thumbs focusable while preventing changes by mouse or keyboard. The thumbs receive `aria-readonly="true"`.

:::example {id="components/range-slider/state-readonly" label="Read-only"}
:::

### Focus

When the user presses Tab to focus a thumb, `:focus-visible` gives it a focus ring. Because the component generates the thumb, a small script in the example adds the `focus-visible` class to it.

:::example {id="components/range-slider/state-focus" label="Focused thumb"}
:::

## Accessibility

- Each thumb is a `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext` including the prefix and suffix. For two thumbs, each thumb’s limits account for the other thumb and `data-margin`.
- Give the slider an accessible name with `aria-label` or `aria-labelledby` on the block. For two thumbs, use `data-lower-label` and `data-upper-label`.
- Arrow keys change the value by one step. The left and right arrows reverse in right-to-left layouts. Home and End move the thumb to a limit.
- Provide an adjacent field for precise input.
- With `prefers-reduced-motion`, the thumbs move without animation. In forced colors mode, the track and thumbs use system colors.

## JavaScript

The slider dispatches bubbling events on its block. `detail` contains `value` (a number or a two-number array), `values` (always an array), `handle` (thumb index), and `component` (the block).

| Event | When it fires |
| :--- | :--- |
| `sf-range-slider-start` | The thumb starts moving. |
| `sf-range-slider-update` | The value changes while the thumb moves. |
| `sf-range-slider-end` | The movement ends. |
| `sf-range-slider-set`, `sf-range-slider-change` | The value is set. |
| `change` | The user sets the value. `setValue` does not dispatch this event. |

In the example, the page filters projects by budget when the user releases the thumb.

:::example {id="components/range-slider/change" label="Budget filter" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

Use `SF.RangeSlider` to control the slider from code.

| Function | Behavior |
| :--- | :--- |
| `SF.RangeSlider.getValue(root)` | Returns the value as a number or a two-number array. |
| `SF.RangeSlider.setValue(root, value)` | Sets the value from a number, an array, or a string such as `"20,80"`. |
| `SF.RangeSlider.bind(root)` | Reinitializes the slider, for example after `unbind`, and returns it. |
| `SF.RangeSlider.unbind(root)` | Disconnects the slider and clears its markup. |

## Classes

| Role | Classes |
| :--- | :--- |
| Block | `sf-range-slider` |
| Parts | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| Sizes | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-range-slider`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-range-slider-track-color` | Fill outside the selected portion of the track. | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | Fill for the selected portion of the track. | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | Thumb circle at rest. A disabled thumb uses its own color. | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | Center of a hollow thumb. Leave unset for a solid circle, or set a color for the center. | `transparent` |
| `--sf-range-slider-value-color` | Color of the value shown as text or in a tooltip. | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rule (`.sf-range-slider`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-range-slider--hit` | unset; modifiers set it, for example `.sf-range-slider .sf-range-slider-touch-area`: `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | unset; modifiers set it, for example `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | unset; modifiers set it, for example `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | unset; modifiers set it, for example `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | unset; modifiers set it, for example `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | unset; modifiers set it, for example `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | unset; modifiers set it, for example `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |

## See also

- [Range slider smart component](/en/smart/forms/range-slider/)
