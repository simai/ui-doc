---
title: "Segmented control"
description: "Choose one period, list view, filter, or theme using joined buttons or segments on a track."
---

# Segmented control

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.6]{variant=outline scheme=on-surface size=1/2}

A segmented control selects exactly one value and applies it immediately, for example a reporting period, list view, filter, or theme. The default style uses a track with an indicator behind the selected segment. The alternative uses joined buttons with a fill on the selected button. Both styles have the same selection behavior, keyboard controls, events, and form support.

For independent actions that users can activate in any combination, use a [button group](/en/smart/actions/buttons/#button-group). For class-based joined buttons without selection behavior, see [Button group](/en/components/actions/button-group/).

## Example

:::example {id="smart-components/button-group/overview" label="Task list view" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="Reporting period"}
:::

Give the control a name, options, and a selected value. Without `appearance` it uses a track. Set `appearance="buttons"` for joined buttons:

```html
<sf-segmented aria-label="Reporting period" value="week"
  items="day::Day|week::Week|month::Month"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="Reporting period" value="week"
  items="day::Day|week::Week|month::Month"></sf-segmented>
```

Without `value`, the control leaves every option unselected.

## When to use it

- **One choice among two to five values.** Use for a reporting period, list view, mode, or filter when selection updates the page immediately.
- **Buttons or track.** Use buttons for the main choice on a screen. Use a lower-emphasis track for a secondary choice beside the primary action.
- **Short labels.** Use a [dropdown](/en/smart/navigation/dropdown/) or [radio buttons](/en/smart/forms/radio/) for longer labels or many options.
- **Switching content panels:** use [tabs](/en/smart/navigation/tabs/), which have associated content panels.
- **Independent actions:** use [joined buttons](/en/smart/actions/buttons/#button-group).
- **Room for one button:** use a [cycle button](/en/smart/actions/buttons/#cycle-through-values) for playback speed, sorting, or theme. Each activation advances to the next value.

## Common tasks

### Theme switch

`theme-switch` • [reference](#attributes)

The built-in theme switch offers three icon-only options: system, light, and dark.

:::example {id="smart-components/segmented/theme-switch" label="Theme switch" preview=sandbox log_console=true log_open=false}
:::

The documentation site controls the examples’ theme. The example selection stays fixed and emits no `change` event. On your own page the switch changes the theme immediately.

Omit `items`. The option labels and the accessible name “Theme” use the page language. Selection applies and saves the theme immediately, then emits `change`. The selected option reflects the user’s preference: System stays selected even when the system is dark. The switch also tracks theme changes made elsewhere on the page.

If only one button fits, use `theme-cycle` on a [button](/en/smart/actions/buttons/#cycle-through-values) or [icon button](/en/smart/actions/icon-buttons/#cycle-through-values). Each activation advances to the next theme.

### Two languages in a header

For two languages, show both options directly so switching takes one click. In the example, the control changes the language of the header menu.

:::example {id="smart-components/segmented/language" label="Two language codes in a header" preview=sandbox log_console=true log_open=false}
:::

Use short language codes (`RU`, `EN`) that stay the same across page languages. On `change`, the page calls `SF.language.use(value)` and sets the document’s `lang`.

### Counts in options

`items` • `count` field • [reference](#attributes)

Display a number after the label to show how many records match each filter option.

:::example {id="smart-components/segmented/counts" label="Filter with counts" preview=sandbox log_console=true log_open=false}
:::

The count is part of the option’s accessible name and is included in `event.detail.item`. Set it in an `items` entry using the JSON array form.

## Appearance

Separate attributes control style, color, size, and shape, as with [labeled buttons](/en/smart/actions/buttons/#appearance).

### Style

`appearance` • default `track` • [reference](#attributes)

Appearance controls styling. Both styles use the same selection and keyboard behavior.

:::example {id="smart-components/button-group/appearance" label="Styles" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `track` | Track with an indicator behind the selected option. The default, low-emphasis choice. |
| `buttons` | Joined outlined buttons with the selected one filled. Use for a prominent choice beside other buttons. |

### Color

`scheme` • default `primary` • [reference](#attributes)

Sets the selected button’s fill or the color of the selection indicator on a track.

:::example {id="smart-components/button-group/scheme" label="Colors" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `primary` | Prominent choice without a primary action nearby |
| `secondary` | Low-emphasis choice beside the primary action. Track only (`appearance="track"`). |
| `on-surface` | Neutral choice independent of the project accent color |

### Selection indicator

`plate` • default `raised` • track only • [reference](#attributes)

The indicator marks the selected segment with a color or a raised surface.

:::example {id="smart-components/segmented/plate" label="Selection indicator and color" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `raised` | Neutral surface with a shadow (default). Reserves the accent color for the primary action. |
| `scheme` | Indicator in the `scheme` color. Use as an accent for a single control on the screen. |

### Size

`size` • default `1` • [reference](#attributes)

Match the size to adjacent fields and buttons using the same size scale as buttons.

:::example {id="smart-components/button-group/sizes" label="Sizes" preview=inline}
:::

The track has the same height as a button at the same size. Its inner segments are one step shorter and the track padding makes up the difference, so the control aligns with adjacent buttons.

:::example {id="smart-components/segmented/sizes" label="Track beside buttons" preview=inline}
:::

### Height

`height` • default `default` • [reference](#attributes)

`height` selects `low`, `default`, `high`, or `highest` within the size step, as on a [button](/en/smart/actions/buttons/). Text and icon sizes stay the same. Height and side padding change. The track aligns with a button of the same size and height.

:::example {id="smart-components/segmented/height" label="Four heights" preview=inline}
:::

### Density

`data-sf-density` • [density](/en/guide/size-and-type/density/)

Set `data-sf-density="compact"` on the screen or panel root to step the control down one size along with the buttons and fields. The segmented control has no separate density attribute.

:::example {id="smart-components/segmented/density" label="Regular and compact" preview=inline}
:::

### Corner radius

`radius` • [reference](#attributes)

Rounding applies to the outer corners. Omit the attribute for the standard control radius, use `square` for square corners, or `rounded` for fully rounded ends.

:::example {id="smart-components/button-group/radius" label="Button corners" preview=inline}
:::

Track and indicator corners are concentric. `square` makes the indicator rectangular. `rounded` gives both the indicator and track a pill shape.

:::example {id="smart-components/segmented/radius" label="Track corners"}
:::

### Orientation

`orientation` • default `horizontal` • [reference](#attributes)

Arrange the options in a row or column. Arrow keys on both axes work in either orientation.

:::example {id="smart-components/button-group/options" label="Orientation" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="Vertical track" preview=inline}
:::

### Icons

`items` • `icon` and `icon-only` fields • [reference](#attributes)

Place an icon before the label or use it in place of the visible label.

:::example {id="smart-components/segmented/icons" label="Icons" preview=inline}
:::

With `icon-only`, the label is visually hidden. Give the option an `aria-label` for screen readers. Reserve icon-only options for familiar symbols such as list, grid, or theme.

### Full width

`full-width` • track only • [reference](#attributes)

Stretch the track to fill its container and divide the width equally among the segments, for example beneath a card heading.

:::example {id="smart-components/segmented/full-width" label="Full card width" preview=inline}
:::

### Narrow container

The track stays on one line without widening the page. When segments do not fit, the track scrolls internally.

:::example {id="smart-components/segmented/narrow" label="Five options in a narrow column" preview=inline}
:::

Scrolling is a fallback. If the options regularly overflow, shorten the labels, use icons, or switch to a dropdown.

### Custom colors

Set public variables for track, segments, and indicator on `<sf-segmented>` or any ancestor.

:::example {id="smart-components/segmented/variables" label="Custom variables"}
:::

| Variable | Purpose |
|:---|:---|
| `--sf-button-group-background-color` | Track fill |
| `--sf-button-group-padding` | Track padding and gap between segments |
| `--sf-button-group-radius` | Segment and indicator corner radius. The track adds its padding to this radius. |
| `--sf-button-group-color` | Unselected segment label and icon |
| `--sf-button-group-plate-background-color` | Indicator fill |
| `--sf-button-group-plate-color` | Label, icon, and count on the indicator |
| `--sf-button-group-count-color` | Unselected segment count |

Use theme roles such as `--sf-secondary-container` and `--sf-on-secondary` so the control remains legible in both themes. The unselected label needs at least 4.5:1 contrast against the track fill. The `radius` attribute overrides `--sf-button-group-radius`.

## States

The control handles hover, press, and focus automatically. Use attributes and option fields for other states.

### Disabled

`disabled` • [reference](#attributes)

Set `disabled` on the control to disable the entire group, or set the `disabled` flag on an individual option to disable just that option.

:::example {id="smart-components/button-group/state-disabled" label="Disabled buttons" preview=inline}
:::

Disabled options cannot be selected and arrow keys skip them.

### Loading an option

`items` • `loading` field • [reference](#attributes)

While an option is being prepared, it shows a spinner and cannot be activated.

:::example {id="smart-components/button-group/loading" label="Loading options" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="Option loading state" preview=inline}
:::

The spinner replaces the icon or overlays the label when there is no icon, preserving the option width. Supply `items` again without `loading` to clear the state.

## Using the component from code

Create, observe, and update the segmented control from JavaScript like any other element.

### Options

`items` • [reference](#attributes)

Set `items` using shorthand or a JSON array.

:::example {id="smart-components/button-group/items" label="Option entries" preview=inline}
:::

In shorthand, separate options with `|` and each option’s parts with `::`: value, label, and comma-separated flags. For example, `day::Day|year::Year::disabled`. Add an icon with the `icon=name` flag.

| JSON field | Purpose |
|:---|:---|
| `value`, `label` | Value and label |
| `icon`, `icon-only` | Icon before or in place of the label |
| `count` | Count after the label |
| `aria-label` | Accessible name for an icon-only option |
| `disabled`, `loading` | Disabled or loading state |
| `lang` | Label language when different from the page language, so “Deutsch” is pronounced in German |

Values must be unique. Entries with duplicate values are skipped.

### Selection

`value` • [reference](#events)

Clicking or pressing an arrow selects an option and emits a bubbling `change` event. Call `select({value})` or `clear()` to change selection programmatically and emit the same event.

:::example {id="smart-components/button-group/events" label="Programmatic selection" preview=sandbox log_console=true log_open=false}
:::

| `detail` field | Contents |
|:---|:---|
| `previous` | Previous value, or an empty string if nothing was selected |
| `value` | New value, or an empty string after `clear()` |
| `item` | Selected option data, or `null` after `clear()` |

Selecting the current option again or selecting a disabled option has no effect. The page saves the choice and applies the view.

```js
const group = await SF.createAsync('button-group', {
  ariaLabel: 'Reporting period',
  appearance: 'segmented',
  items: 'day::Day|week::Week|month::Month',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### In a form

`name` • [reference](#attributes)

Set `name` to submit the selected value with the form.

:::example {id="smart-components/button-group/form" label="Form" preview=sandbox log_console=true log_open=false}
:::

The form receives `name=value` for the selected option. Resetting the form restores the initial value from the markup. Disabled controls are omitted from submission.

## Accessibility

Give the group an `aria-label`. Its option labels do not name the group. The theme switch defaults to “Theme.” An icon-only option uses its own label or `aria-label` as its accessible name. Screen readers can read its visually hidden label.

The control is a `radiogroup` with one Tab stop on the selected option. Arrow keys move and select immediately, wrapping through the available options. Home and End select the first and last available options.

The selected option exposes `aria-checked="true"`. The track’s focus ring sits inside the focused segment without overlapping its neighbors.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `name` | string | empty | — | Form field name. The selected value is submitted with the form. Reset restores the initial value. Disabled groups are omitted from submission. |
| `theme-switch` | boolean | false | — | Built-in theme switch with three icon buttons for system, light, and dark, labeled in the page language. It reflects and changes the current theme. Omit `items`. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Size of all buttons in the group, from `1/3` (smallest) to `3` (largest). |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | Control height, as on `sf-button`. `size` sets the text, icon, and internal scale. `height` selects `low`, `default`, `high`, or `highest` within that size. The track matches an `sf-button` of the same size and height. The buttons style renders `sf-button` elements with that height. An unsupported value falls back to `default` with one console warning. |
| `scheme` | string | `primary` | `primary`, `secondary`, `on-surface` | Color scheme for the selected `buttons` option or the track indicator when `plate` is `scheme`. In `buttons` style, `secondary` renders as `on-surface`, the sf-button name for it (C116). |
| `appearance` | string | `track` | `track`, `buttons` | Control style (D11c). The default, `track`, places an indicator beneath the selected option on a translucent track. `buttons` uses joined outlined buttons and fills the selected button. Use it in forms or toolbars on a regular surface beside other buttons. Selection, keyboard controls, and events work identically. Legacy `segmented` and `default` map to `track` and `buttons`, respectively. |
| `plate` | string | `raised` | `raised`, `scheme` | Indicator under the selected option on the track. The default, `raised`, uses a neutral raised surface with a shadow: white in light themes, the pressed fill step in dark themes, always lighter than the track. `scheme` fills it with the scheme color for a single prominent control on the screen. |
| `backdrop` | string | `surface` | `surface`, `color`, `media` | Track backdrop. The default, `surface`, uses a container fill on a page, card, or panel. `color` derives track and label colors from the surrounding text on colored surfaces such as a branded header or bar. `media` uses dark glass (48% black with blur) over photos or video, with white labels and indicator in both themes. |
| `full-width` | boolean | false | — | Fill the container width in track mode and divide the width equally among options. |
| `radius` | string | empty | empty, `default`, `square`, `rounded` | Corner shape, as on `sf-button`. Empty uses the standard control radius. The track indicator uses the button radius and the track adds its padding. With `rounded`, both are pill-shaped. |
| `orientation` | string | `horizontal` | `horizontal`, `vertical` | `horizontal` arranges buttons in a row and `vertical` stacks them in a column. Arrow keys follow the arrangement. |
| `disabled` | boolean | false | — | Disable the entire group. |
| `invalid` | boolean | false | — | Show an error-colored group edge around the track or the joined buttons and set `aria-invalid` on the radio group. |
| `error-message` | string | empty | — | Error message below the control in the error color, as in `sf-input` and `sf-input-choice`. It describes the native control and appears only when `invalid` is set. |
| `value` | string | empty | — | Selected button value. |
| `aria-label` | string | empty | — | Accessible name for the group. |
| `items` | list of objects | `[]` | For example `[{"value":"list","label":"List","icon":"list"},{"value":"grid","label":"Grid","icon":"grid_view"}]` or `[{"value":"all","label":"All","count":24},{"value":"light","label":"Light","count":17},{"value":"dark","label":"Dark","count":7}]` | List of buttons. Each has `value` and `label` and optionally `lang`, `icon`, `count`, `icon-only`, `disabled`, and `loading`. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the group. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a matching camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `select(args: object)` | object | Select an available button by value. |
| `clear()` | object | Clear the selection. |
| `focus()` | object or empty | Focus the selected button, or the first available button if nothing is selected. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [base interface](/en/guide/smart-components/model/#base-interface) for inherited events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | Selection changed, including through `select()` or `clear()`. Listen to this event for selection updates. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-segmented>`, contract `smart.segmented` version `1.8.6` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases. It works in Studio and has yet to be verified in products. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a radio group. Provide a label or `aria-label`. Keyboard controls: `Tab`, `←`, `→`, `↑`, `↓`, `Home`, and `End`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/segmented` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-segmented` |

### Developer notes

**Options in code.** Supply `items` as a string or a JSON array serialized into the attribute. Passing an array to `SF.create` converts it to space-separated values.

**Theme.** The theme switch applies themes through the Framework Loader (`SF.Loader.setTheme`). Without the Loader the selection does not change.

**Track classes.** The control renders the track on the [button group](/en/components/actions/button-group/) block `sf-button-group` and sets classes for the style (`sf-button-group--segmented`), segments (`sf-button-group-segment`), indicator (`sf-button-group-plate`), count (`sf-button-group-count`), schemes, corners, sizes, and track states (`--primary`, `--secondary`, `--on-surface`, `--backdrop-color`, `--backdrop-media`, `--plate-raised`, `--radius-*`, `--size-*`, `--full-width`, `--folded`, `sf-button-group-narrow`). Set them through `<sf-segmented>` attributes rather than adding the classes manually.

**Legacy names.** The legacy `sf-button-group` tag and `appearance` values `segmented` and `default` are supported through 2027-01-01. Use `sf-segmented`, `track`, and `buttons` in new markup.

## See also

- [Buttons](/en/smart/actions/buttons/) for the underlying controls and joined buttons for independent actions.
- [Cycle button](/en/smart/actions/buttons/#cycle-through-values) to advance to the next value on each click.
- [Tabs](/en/smart/navigation/tabs/) for switching between content panels.
- [Class-based button group](/en/components/actions/button-group/) for independent actions inside a shared outline.
- [Theme](/en/components/tools/theme/) for theme classes and `sf-theme-button` controls.
- Recipes: [Brand colors and themes](/en/recipes/edit/brand-theme/), [List toolbar](/en/recipes/find/list-toolbar/), [Reporting period](/en/recipes/find/report-period/), [System bar](/en/recipes/notify/system-bar/), [Record list](/en/recipes/find/resource-list/), and [Notification list](/en/recipes/notify/notifications/).