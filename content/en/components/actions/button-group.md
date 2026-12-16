---
title: "Button group"
description: "Join related buttons into a single control with a shared outline."
profile: reference
---

# Button group

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

A button group joins related buttons into a compact control. Adjacent borders merge and the outer corners retain the button radius. Use it for related actions on the same object. To select one value from several, use the [Segmented control smart component](/en/smart/actions/segmented/), which supports buttons or a recessed track with a selection indicator.

## Example

:::example {id="components/button-group/overview" label="Button group"}
:::

## Markup

The example uses a `<div class="sf-button-group">` container with `sf-button` [buttons](/en/components/actions/buttons/) as direct children.

- The group joins only direct children. It joins `sf-icon-button` icon buttons the same way as labeled buttons.
- Give the container an accessible name with `aria-label` or `aria-labelledby`. The component script adds the `group` role if no role is set.
- The script assigns `segment-start`, `segment-middle`, and `segment-end` according to button order and updates them as buttons are added or removed. Leave these classes to the script.
- Use one size and one color scheme throughout a group. Every style shares a thin gray outer border and a single dividing line at each join. Button styles change only the fill, so even a transparent button appears outlined inside a group.
- For a button with a menu, use a [split button](/en/components/actions/buttons/#button-with-a-menu).

## Variants

### Orientation

Buttons form a row by default. Set `data-orientation="vertical"` on the container to stack them. The buttons fill the group width and share an outer border, which works well in a narrow sidebar. The script also recognizes `aria-orientation="vertical"` and copies its value to `data-orientation`.

:::example {id="components/button-group/orientation" label="Orientation"}
:::

### Icon buttons

Group icon buttons to create a formatting toolbar. Adjacent buttons share a single border, with square inner corners and the usual outer radius. You can mix icon buttons and labeled buttons of the same size.

:::example {id="components/button-group/icon-buttons" label="Grouped icon buttons"}
:::

### Overflow

When a group exceeds its container width, it switches to a full-width column with the same shared outline and single dividers as a vertical group. It returns to a row when there is room. The group never scrolls horizontally. Setting `data-orientation` disables automatic reorientation.

To keep the group in one row, set `overflow="more"`. Buttons that do not fit move into a final More segment (⋯) of the same size and style. Its menu shows each hidden button’s icon and name. Selecting an item activates the original button. Buttons move starting at the end. Use `priority` to control the order: `priority="1"` has the highest priority, and larger numbers move sooner. Buttons without the attribute move first. A button with `priority="pin"` never moves. The primary button and pressed buttons also remain visible. The script assigns `sf-button-group-out` to hidden buttons automatically.

:::example {id="components/button-group/overflow" label="Stacking and the More menu in a narrow container"}
:::

## States

### Pressed button

A button with `aria-pressed="true"` or the `active` class sits above its neighbors, so its border is drawn over the group dividers. Use `aria-pressed` only for a toggle that switches its own setting independently of other buttons. Theme selection is an exception: the Framework manages `aria-pressed` for `sf-theme-button` buttons with `data-theme`, marking the selected mode as pressed. See [Theme](/en/components/tools/theme/).

:::example {id="components/button-group/state-pressed" label="Grouped toggle buttons"}
:::

### Focus

When a user tabs to a button, its focus ring appears inside its own bounds and above the shared borders. Neighboring segments cannot clip it. Clicking with a mouse does not show the ring. The example uses the `focus-visible` class, which CSS handles the same way as `:focus-visible`.

:::example {id="components/button-group/state-focus" label="Focused button within a group"}
:::

## Accessibility

- A named container with the `group` role tells assistive technology that the buttons are related.
- Each button remains a separate Tab stop and retains its native action. The group does not intercept presses.
- For single selection, Smart Button Group provides a `radiogroup` with one Tab stop. Reserve `toolbar` for a toolbar with full arrow-key navigation.
- The script retains `aria-orientation` only for roles that support it (`toolbar`, `radiogroup`, `tablist`, `menu`, `listbox`, and `tree`). It removes the attribute from a `group`.
- The outer corners and segment borders mirror in right-to-left layouts.

## JavaScript

On page load, the script finds `.sf-button-group` elements, sets their role, orientation, and segment classes, and watches for changes to their children. Two functions support markup inserted later.

- `SF.ButtonGroup.init(target)` initializes all groups within `target` (defaults to `document`) and `target` itself if it is a group.
- `SF.ButtonGroup.sync(group)` recalculates the role, orientation, and segment classes for one group once.

The component emits no events. The `SF.ButtonGroup` object becomes available with the component script. The Loader loads it when it finds `.sf-button-group`. `SF.Loader` is available when `window` fires `sf-loader-init`. `SF.Loader.ready('ButtonGroup', callback)` calls the function once the component is registered.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## Classes

| Category | Classes |
|:---|:---|
| Block | `sf-button-group` |
| Parts | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| Modifiers | `sf-button-group--invalid` |

The same stylesheet contains the track classes for the [Segmented control](/en/smart/actions/segmented/#developer-notes). The `sf-segmented` component sets these classes automatically: `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate`, `sf-button-group-segment`. Button groups do not need them.

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one follows the same change journal and advance notice process as an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-button-group`) or an ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-button-group-background-color` | Resting fill of the segmented track. | `var(--sf-surface-container)`, varies by style |
| `--sf-button-group-padding` | Padding around the segmented track and spacing between segments. Keeps the selection indicator’s corners concentric. | `var(--sf-a4)`, varies by style and size |
| `--sf-button-group-radius` | Corner radius of the track. It uses the same system radius as nearby buttons by default. The segment and its selection indicator subtract the inner padding from that radius, with a minimum of `a2`, to keep the corners concentric. An explicit `radius` attribute takes precedence. | `var(--sf-button-radius, var(--sf-radius--ui))`, varies by style and size |
| `--sf-button-group-color` | Resting label and icon color of an unselected segment. Hover, pressed, and disabled states retain their own colors. | `var(--sf-on-surface-container-variant)`, varies by style |
| `--sf-button-group-plate-background-color` | Fill of the indicator under the selected segment. The disabled state retains its own fill. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`, varies by style and scheme |
| `--sf-button-group-plate-color` | Label, icon, and count color on the selected segment’s indicator. | `var(--sf-place--on-plate, var(--sf-on-surface))`, varies by style and scheme |
| `--sf-button-group-count-color` | Count color in an unselected segment. The selected count uses the indicator’s content color. | `currentColor`, varies by style |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### Internals

Modifiers set the remaining internal variables and the component’s parts read them. Their names and implementation can change in any release. Avoid setting them in your project. Defaults come from the base rules (`.sf-button-group`). Where no default is shown, only modifiers set the value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-button-group--count-gap` | Unset. Set by modifiers such as `.sf-button-group.sf-button-group--segmented`: `var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | Unset. Set by modifiers such as `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | Unset. Set by modifiers such as `.sf-button-group--segmented.sf-button-group--primary`: `var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | Unset. Set by modifiers such as `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | Unset. Set by modifiers such as `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | Unset. Set by modifiers such as `.sf-button-group--segmented.sf-button-group--primary`: `none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | Unset. Set by modifiers such as `.sf-button-group--segmented.sf-button-group--plate-raised`: `var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | Unset. Set by modifiers such as `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | Unset. Set by modifiers such as `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | Unset. Set by modifiers such as `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | Unset. Set by modifiers such as `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | Unset. Set by modifiers such as `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | Unset. Set by modifiers such as `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-size-1)` | `font-size` |

## See also

- [Buttons](/en/components/actions/buttons/)
- [Segmented control smart component](/en/smart/actions/segmented/)
