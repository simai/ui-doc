---
title: "Switch"
description: "Turn a setting on or off immediately without submitting a form."
profile: reference
---

# Switch

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

A switch applies its setting as soon as the user activates it. If the value is submitted with a form after confirmation, use a [checkbox](/en/components/forms/checkbox/).

## Example

:::example {id="components/switch/overview" label="Switch with a label"}
:::

## Markup

The example above shows the minimum markup. Inside `label.sf-switch`, place `sf-switch-toggler` containing `<input type="checkbox">` and `sf-switch-inner`, followed by `sf-switch-container-wrap` containing the label and description.

- The `<label class="sf-switch">` wrapper with a size class provides an accessible name and clickable area. The script finds switches using `label.sf-switch`.
- The native `<input type="checkbox" role="switch">` inside `sf-switch-toggler` supplies `name`, `value`, `checked`, and `disabled`, handles focus, and participates in form submission. CSS makes it transparent and stretches it across the track.
- `sf-switch-inner` is the thumb. This decorative element receives `aria-hidden="true"`.
- Place text in `sf-switch-container-wrap`. Put the `sf-switch-text` label inside `sf-switch-container` and `sf-switch-top`, and use `sf-switch-description` for the description.
- A class-based switch occupies one line of text. Its container sets the row spacing in a settings list. For standard spacing (40 at size `1`, 60 with a description, or 32 in a compact region), stack [smart switches](/en/smart/forms/switch/) (`sf-switch`) in a column with no gap.

:::example {id="components/switch/settings-list" label="Settings list"}
:::

## Variants

### Size

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` • [Class reference](#classes)

The three sizes, `sf-switch--size-1/2`, `sf-switch--size-1`, and `sf-switch--size-2`, match form fields, checkboxes, and radio buttons. The track height matches the label’s line height at each size. Match the other fields and buttons in the form.

:::example {id="components/switch/sizes" label="Switch sizes"}
:::

### Track length

`sf-switch--short` • [Class reference](#classes)

The default track is twice as long as it is tall. For dense settings lists, `sf-switch--short` shortens the track to 1.5 times its height.

:::example {id="components/switch/track" label="Standard and short tracks"}
:::

### Thumb icon

`sf-switch-icon--off`, `sf-switch-icon--on` • [Class reference](#classes)

Place the icon in `sf-switch-inner`. No modifier is required. A single `sf-icon` is visible in both positions. To swap icons when the switch changes state, give them the `sf-switch-icon--off` and `sf-switch-icon--on` classes. Icons are decorative. The label names the setting.

:::example {id="components/switch/icons" label="Thumb icon"}
:::

### Composition

The required label gives the switch an accessible name. Use `sf-switch-description` for a description. For a hint, place a [help button](/en/smart/feedback/help-mark/) (`sf-help-mark`) next to the label in `sf-switch-top`. This separate button opens the hint without changing the setting. The script connects the label and description to the input. To change the description when the switch changes state, set both `data-sf-switch-on-text` and `data-sf-switch-off-text` on the wrapper. The script selects the appropriate text.

:::example {id="components/switch/composition" label="Composition"}
:::

### Position

The order of the parts inside `<label>` determines the switch’s position. Place it at the start in typical forms or at the end in settings rows. For an end position, put `sf-switch-container-wrap` first and add `content-main-between` to the wrapper.

:::example {id="components/switch/position" label="Position"}
:::

## States

The native input controls the state. The script keeps the wrapper’s `active` and `disabled` classes in sync with it. With `active`, the thumb moves and the icons change. The component handles hover and pressed states automatically.

### On

The native `checked` attribute fills the track with the primary color and moves the thumb to the logical end.

:::example {id="components/switch/state-checked" label="Off and on"}
:::

### Disabled

The native `disabled` attribute dims the track, thumb, and text in either position. The switch cannot receive focus and is omitted from form submissions.

:::example {id="components/switch/state-disabled" label="Disabled switches"}
:::

### Focus

When the user presses Tab to focus the switch, `:focus-visible` gives the track a focus ring. The example applies the `focus-visible` class to the input, which the component styles the same way as `:focus-visible`.

:::example {id="components/switch/state-focus" label="Focused switch"}
:::

## Accessibility

- Set `role="switch"` on the input so screen readers identify it as a switch and announce its state as on or off.
- Name the setting in the label, for example “Notifications” instead of “Enable notifications.” Place the label inside the same `<label>` as the input.
- A switch applies its setting immediately. Use a checkbox if the change requires confirmation or form submission.
- Space toggles the switch. The component provides visible focus. In forced colors mode, the track and thumb use system colors.
- The thumb and icons are hidden from assistive technology. The input conveys the state.
- With `prefers-reduced-motion`, the thumb moves without animation. In right-to-left layouts, it moves in the opposite direction.

## JavaScript

`SF.Switch.setState(input, state)` updates the native switch state and redraws the wrapper.

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

The function accepts only `<input type="checkbox">` and the fields `checked` and `disabled`. It returns `false` for another element. It does not dispatch `change`. The script handles form resets automatically.

The component registers the `Switch` class, which builds a switch from its parameters. `SF.Loader` is available when `sf-loader-init` fires on `window`. Once the class is registered, `SF.Loader.ready('Switch', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: 'Autosave', on: 'On', off: 'Off', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

Parameters include `title` (or `label`), `description`, `help` (hint icon name), `size` (`1/2`, `1`, or `2`), `name`, `value`, `checked`, `disabled`, and the pair `on` and `off` (descriptions for the two positions). The component applies `attrs` to the input and the class from `attrs.class` to the wrapper.

## Classes

| Role | Classes |
| :--- | :--- |
| Block | `sf-switch` |
| Parts | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| Modifiers | `sf-switch--short` |
| Sizes | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-switch`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-switch-background-color` | Track fill when off. On, pressed, and disabled states use their own fills. | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | Track border at rest. Hover and disabled states use their own borders. | `var(--sf-outline)` |
| `--sf-switch-border-width` | Track border width. Thumb position is measured from the outer edge, so it stays in place. | `var(--sf-px)` |
| `--sf-switch-radius` | Track corner radius. | `var(--sf-radius-circle)` |
| `--sf-switch-color` | Label color. The disabled state uses its own color. | `var(--sf-on-surface)` |
| `--sf-switch-gap` | Gap between the track and its label. All sizes use --sf-space-1/2 for inline spacing (12 by default, 8 in compact layouts and on phones). | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rule (`.sf-switch`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | unset; modifiers set it, for example `.sf-switch--size-1/2`: `var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | unset; modifiers set it, for example `.sf-switch.sf-switch--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | unset; modifiers set it, for example `.sf-switch .sf-switch-container`: `transparent` | `background-color` |
| `--sf-switch-container--color` | unset; modifiers set it, for example `.sf-switch .sf-switch-container`: `var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | unset; modifiers set it, for example `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | unset; modifiers set it, for example `.sf-switch .sf-switch-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | unset; modifiers set it, for example `.sf-switch .sf-switch-container`: `var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | unset; modifiers set it, for example `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | unset; modifiers set it, for example `.sf-switch .sf-switch-container-wrap`: `transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | unset; modifiers set it, for example `.sf-switch .sf-switch-container-wrap`: `var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | unset; modifiers set it, for example `.sf-switch .sf-switch-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | unset; modifiers set it, for example `.sf-switch .sf-switch-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | unset; modifiers set it, for example `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | unset; modifiers set it, for example `.sf-switch .sf-switch-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | unset; modifiers set it, for example `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | unset; modifiers set it, for example `.sf-switch .sf-switch-inner`: `var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | unset; modifiers set it, for example `.sf-switch .sf-switch-inner`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | unset; modifiers set it, for example `[dir=rtl] .sf-switch .sf-switch-inner`: `-1` | `transform` |
| `--sf-switch-inner--height` | unset; modifiers set it, for example `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | unset; modifiers set it, for example `.sf-switch .sf-switch-inner`: `0px` | `transform` |
| `--sf-switch-inner--width` | unset; modifiers set it, for example `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `solid` | `border-style` |
| `--sf-switch-toggler--border-width` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | unset; modifiers set it, for example `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`: `none` | `box-shadow` |
| `--sf-switch-toggler--height` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | unset; modifiers set it, for example `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | unset; modifiers set it, for example `.sf-switch .sf-switch-top`: `transparent` | `background-color` |
| `--sf-switch-top--gap` | unset; modifiers set it, for example `.sf-switch.sf-switch--size-1/2 .sf-switch-top`: `var(--sf-space-1/4)` | `gap` |

## See also

- [Checkbox](/en/components/forms/checkbox/)
- [Switch smart component](/en/smart/forms/switch/)
