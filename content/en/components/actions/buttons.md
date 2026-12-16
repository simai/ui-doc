---
title: "Buttons"
description: "Run an action on the current page, such as saving changes, submitting a form, or confirming a selection."
profile: reference
---

# Buttons

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

A button runs an action on the current page, such as saving changes, submitting a form, or confirming a selection. For navigation, use a link. For actions without a visible label, use an [icon button](/en/components/actions/icon-buttons/).

## Example

:::example {id="components/buttons/basic" label="Basic button"}
:::

## Markup

The example shows the two required parts.

1. A native `<button>` with the `sf-button` block class and classes for appearance (`sf-button--default`), color scheme (`sf-button--primary`), and size (`sf-button--size-1`).
2. A `<span class="sf-button-text-container">` containing the visible label.

- Use `type="button"` to avoid unintended form submission. Use `type="submit"` for the form’s submit action or `type="reset"` to reset it.
- Place an `<i class="sf-icon" aria-hidden="true">` icon before or after the label container.
- The `sf-button` class tells the Loader to load the component’s CSS and JavaScript.

### Choosing an element

| Task | Element |
|:---|:---|
| Run an action on the current page | `<button>` with `sf-button` |
| Navigate to a page or section | An `<a href>` link. To style the link as a button, use the `sf-button` classes and parts ([example](/en/guide/components/surfaces-and-accessibility/#component-accessibility)). |
| Show only an icon for the action | An [icon button](/en/components/actions/icon-buttons/) with an accessible name |
| Toggle one setting | A toggle button with `aria-pressed` |

Keep navigation links as links when styling them as buttons. The correct element preserves expected keyboard, browser, and assistive technology behavior.

## Variants

Choose one value for each independent aspect of a button: appearance, color scheme, size, icons, density, radius, and segment position.

### Appearance

Use `sf-button--{style}` to set the emphasis. Use `default` for the main action, usually once per screen. Use `tonal` for an important secondary action with a soft fill. Use `outline` in the neutral `on-surface` scheme for a prominent secondary action such as Export, Filters, or Back. Use the lower-emphasis `ghost` in a table row, card, or beside text. Always use `ghost on-surface` for Cancel. Reserve `outline primary` for a secondary call to action above the fold on a website. Use `surface` on colored backgrounds or over images. Its fill and border use translucent steps from the [neutral scale](/en/guide/colour/palettes/), so the same markup works in both themes and on any background.

:::example {id="components/buttons/variants" label="Button styles"}
:::

### Color scheme

Use `sf-button--{scheme}` to select a color. Choose `primary` for an accent action, `on-surface` for a neutral action, and `danger` for an irreversible or dangerous action such as Delete. Danger uses the red error color. Only `outline danger` has a colored outline. Other outlined schemes share a gray border. Every style also supports `secondary`.

:::example {id="components/buttons/schemes" label="Appearance and color scheme combinations"}
:::

For a low-emphasis button beside a field or in a panel header, combine `sf-button--on-surface sf-button--on-surface-variant`. Its fill, border, and states follow `on-surface`, while the text and icon use `--sf-on-surface-variant`. The `default` variant retains its inverse foreground color.

The secondary palette is close to neutral, so `tonal secondary` looks about as gray as `tonal on-surface`. For a soft colored button, use `tonal primary`.

### Button with a menu

A split button combines a primary action with an arrow that opens alternative ways to perform it. The `<span class="sf-button-split">` wrapper contains `.sf-button` for the action and a square `.sf-icon-button` of the same size with the `expand_more` icon. Give the arrow `aria-haspopup="menu"`, `aria-expanded`, and an `aria-label`. The two controls touch, with square inner corners and a 1 px divider. Use `default primary` for the main variant or `outline on-surface` for a regular action. Combine `sf-button-split--full-width` with a full-width button to fill the row. The smart component equivalent is `<sf-button menu split>`.

:::example {id="components/buttons/split" label="Split button"}
:::

### Size

Sizes `1/3`, `1/2`, `1`, `2`, and `3` scale height, padding, text, and icons together. Size `1` is standard for forms and toolbars. Match the size of fields in the same row.

:::example {id="components/buttons/sizes" label="Button sizes"}
:::

### Icons

Place icons before the label, after it, or on both sides. HTML determines their order. Icons scale with the button. Give decorative icons `aria-hidden="true"`.

:::example {id="components/buttons/icons" label="Icons in buttons"}
:::

### Height

Override the height to align a button with neighboring controls or give it more emphasis while keeping the text and icons at their original size. Add a height class alongside `sf-button--size-*`. Without a height class, the button uses the standard height for its size.

:::example {id="components/buttons/height" label="Button height"}
:::

| Class | Height with `sf-button--size-1` | When to use it |
|:---|:---|:---|
| `sf-button--height-low` | 32 | Dense tables and toolbars |
| No height class | 40 | Most contexts |
| `sf-button--height-high` | 48 | A large standalone action |
| `sf-button--height-highest` | 56 | The largest standalone action |

Each height corresponds to a step on the button’s [size scale](/en/guide/size-and-type/size-ladder/). Side padding increases with height to maintain the edge-to-icon spacing. In a compact region (`data-sf-density="compact"`), every height shifts down one step. The `--sf-button-padding-block` and `--sf-button-padding-inline` variables override the height class.

### Radius

Buttons use the semantic control radius (`radius-ui`). Use `radius-square` for square corners or `radius-rounded` for fully rounded ends. The legacy `radius-default` class applies the same `--sf-radius--ui` control radius. Other `radius-*` classes have no effect. The `--sf-button-radius` variable in the Variables section does not apply to `sf-icon-button`. For a square icon button, apply `radius-square` to each button.

:::example {id="components/buttons/radius" label="Button radius"}
:::

### Segments

The `segment-start`, `segment-middle`, and `segment-end` classes join adjacent buttons into one control with square inner corners and single shared borders. Add `role="group"` and an accessible name to the group. Each segment can be an independent toggle using `outline`, the `on-surface` scheme, and `aria-pressed`. For single selection, such as a view, period, or theme, use [`sf-segmented`](/en/smart/actions/segmented/).

:::example {id="components/buttons/segments" label="Segmented buttons"}
:::

## States

The button responds to hover and press automatically. Markup controls its other states. State classes only change appearance. The application must set them before starting a request, remove them afterward, and announce the result.

### Focus

Tabbing to a button shows a `:focus-visible` ring. Clicking with a mouse does not. The example uses the `focus-visible` class, which the component CSS handles the same way as `:focus-visible`.

:::example {id="components/buttons/state-focus" label="Buttons with focus"}
:::

### Pressed

A toggle with a stable label exposes its state through `aria-pressed="true"` or `"false"`. If the label changes to express the state (“Add to favorites” → “In favorites”), omit `aria-pressed` and use `sf-button--pressed` for the same appearance. Both the attribute and the class are reserved for toggles using `outline` or `ghost` and the neutral `on-surface` scheme (decision C211). Filled, tonal, and primary buttons perform actions. The `active` class represents a momentary press or the current item.

:::example {id="components/buttons/state-active" label="Toggle buttons"}
:::

### Disabled

The native `disabled` attribute gives all button styles a gray appearance and prevents focus and activation. The `disabled` class only suppresses hover, press, and focus effects, except on `sf-button--surface`, where it also applies disabled styling. By itself, `aria-disabled="true"` does not change styling or prevent activation.

:::example {id="components/buttons/state-disabled" label="Disabled buttons"}
:::

### Loading

Combine `loading sf-button-state-loading` with native `disabled` and `aria-busy="true"` to prevent repeated activation. Every variant takes on its disabled appearance and shows a [spinner](/en/components/feedback/spinner/) sized to match its icon.

- On a labeled button with an icon, the spinner replaces the leading icon or, if absent, the trailing one.
- On a button without an icon, the spinner overlays the label. The label stays in place and becomes transparent, preserving the button width.
- On an [icon button](/en/components/actions/icon-buttons/), the spinner replaces the icon.

The label remains in the markup as the button’s accessible name, and `aria-busy="true"` indicates work in progress. The spinner uses the disabled label color. Set `--sf-loader--color` on the button or an ancestor to override it. The [spinner](/en/components/feedback/spinner/) uses an arc. When the system requests reduced motion, it shows a full ring at 32% opacity.

:::example {id="components/buttons/state-loading" label="Loading buttons"}
:::

At each size, the example shows a labeled button with an icon, a text-only button beside its idle counterpart (both keep the same width), and an icon-only button.

:::example {id="components/buttons/loading-sizes" label="Loading at every size"}
:::

The `Buttons` constructor renders the spinner automatically. In custom markup, place the spinner in the icon’s position. For a text-only button, place the spinner before the label and give it `sf-button-spinner--overlay`.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">Save</span>
</button>
```

The `sf-button--loading` modifier in the class list only removes the fill from `sf-button--default` combined with `sf-button--primary` or `sf-button--danger`. It does not render a spinner. Use `loading sf-button-state-loading` for the loading state.

## Accessibility

- Name the result in the label, such as “Save” instead of “Yes.”
- Give unlabeled buttons an accessible name through `aria-label`. See [Icon buttons](/en/components/actions/icon-buttons/).
- Use `aria-pressed` for a toggle and an `<a>` link for navigation.
- Use native `disabled` to disable the button. Color or a class alone is insufficient.
- During loading, set `aria-busy="true"` and keep the label. The spinner must not be the only indication of activity. The label beneath it remains the accessible name.
- After an asynchronous action, report the result next to the button or in a status region.
- Windows high contrast mode applies the same fill to all buttons. Filled and tonal buttons draw a 1 px border within the button height to distinguish them from outlined buttons.
- Logical spacing and segment edges mirror in right-to-left layouts (`dir="rtl"`). Use utilities on the container to wrap or stretch buttons on narrow screens. The component has no viewport-width modifiers.

## JavaScript

The component registers the `Buttons` class, which builds a button from its parameters. `SF.Loader` is available when `window` fires `sf-loader-init`. `SF.Loader.ready('Buttons', callback)` passes the class to the callback immediately if already registered, or once registration completes.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: 'Save', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| Parameter in `param` | Default | Purpose |
|:---|:---|:---|
| `text` | Empty | Label |
| `type` | `default` | Appearance: `default`, `tonal`, `outline`, `surface`, or `ghost` |
| `scheme` | `primary` | Color scheme |
| `size` | `1` | Size |
| `icon`, `iconPosition` | —, `start` | Icon and position (`start` or `end`) |
| `iconLeft`, `iconRight` | — | Explicit icons before and after the label |
| `height` | `default` | Height: `low`, `default`, `high`, or `highest`. Adds `sf-button--height-{value}`. |
| `radius` | — | Adds the `radius-{value}` class. |
| `loading` | `false` | Sets `loading`, `aria-busy="true"`, and `disabled` and renders a spinner. |
| `disabled` | `false` | Sets native `disabled`. |

The `<button>` receives the attributes in `attrs`. If `attrs` omits `type`, the button gets `type="button"`.

## Classes

| Category | Classes |
|:---|:---|
| Block | `sf-button` |
| Parts | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| Modifiers | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| Sizes | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one follows the same change journal and advance notice process as an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-button`) or an ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-button-background-color` | Resting fill. Hover, pressed, and disabled states use their own fills. | `var(--sf-primary)`, varies by style and scheme |
| `--sf-button-color` | Resting label color. | `var(--sf-on-primary)`, varies by style and scheme |
| `--sf-button-border-color` | Resting border color. Visible when the border width exceeds zero. | `transparent`, varies by style and scheme |
| `--sf-button-border-width` | Border width on all sides (`var(--sf-px)` for the outlined style). | `0`, varies by style |
| `--sf-button-radius` | Corner radius. | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | Padding before and after the content on the inline axis. | `var(--sf-ui-1--space-x)`, varies by size |
| `--sf-button-padding-block` | Padding above and below the content. | `var(--sf-ui-1--space-y-tightness-default)`, varies by size and spacing |
| `--sf-button-max-width` | Maximum width before `overflow="truncate"` adds an ellipsis. The `max-width` attribute takes precedence, and the container width remains the upper limit. | `100%` |
| `--sf-button-pressed-background-color` | Fill for a toggle in its on state (`pressed`, `aria-pressed="true"`). Hover, press, and disabled styles take precedence. | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | Label and icon color of a toggle in its on state. | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### Internals

Modifiers set the remaining internal variables and the component’s parts read them. Their names and implementation can change in any release. Avoid setting them in your project. Defaults come from the base rules (`.sf-button`). Where no default is shown, only modifiers set the value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-button--background-color` | Unset. Set by modifiers such as `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-button--border-bottom-left-radius` | Unset. Set by modifiers such as `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | Unset. Set by modifiers such as `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | Unset. Set by modifiers such as `.sf-button.sf-button--outline.sf-button--primary`: `var(--sf-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | Unset. Set by modifiers such as `.sf-button--outline`: `solid` | `border-style` |
| `--sf-button--border-top-left-radius` | Unset. Set by modifiers such as `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | Unset. Set by modifiers such as `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | Unset. Set by modifiers such as `.sf-button--outline`: `var(--sf-px)` | `border-width` |
| `--sf-button--focus-ink` | Unset. Set by modifiers such as `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-on-primary)` | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | Unset. Set by modifiers such as `.sf-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-button--join-ink` | Unset. Set by modifiers such as `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-button--on-place-ink` | Unset. Set by modifiers such as `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | Unset. Set by modifiers such as `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | Unset. Set by modifiers such as `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | Unset. Set by modifiers such as `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | Unset. Set by modifiers such as `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | Unset. Set by modifiers such as `.sf-button .sf-button-text-container`: `transparent` | `background-color` |
| `--sf-button-text-container--color` | Unset. Set by modifiers such as `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`: `var(--sf-button-color, var(--sf-on-primary))` | `color` |
| `--sf-button-text-container--font-family` | Unset. Set by modifiers such as `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-button-text-container--font-size` | Unset. Set by modifiers such as `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-button-text-container--font-weight` | Unset. Set by modifiers such as `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-button-text-container--line-height` | Unset. Set by modifiers such as `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-text-container--padding-inline-end` | Unset. Set by modifiers such as `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | Unset. Set by modifiers such as `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |

## See also

- [Icon buttons](/en/components/actions/icon-buttons/)
- [Button group](/en/components/actions/button-group/)
- [Buttons smart component](/en/smart/actions/buttons/)
