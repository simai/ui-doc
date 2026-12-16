---
title: "Icon buttons"
description: "Run a compact action represented by a single icon."
profile: reference
---

# Icon buttons

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

An icon button runs an action without a visible label, such as editing, deleting, or opening settings. Use it where space is limited and the icon is familiar. If the action is ambiguous, use a [button](/en/components/actions/buttons/) with a text label.

## Example

:::example {id="components/icon-buttons/overview" label="Icon button"}
:::

## Markup

The example uses a native `<button type="button">` with the `sf-icon-button` block class and classes for content (`sf-icon-button--icon`), appearance (`sf-icon-button--default`), color scheme (`sf-icon-button--primary`), and size (`sf-icon-button--size-1`). Place an `<i class="sf-icon" aria-hidden="true">` icon inside.

- Supply `aria-label`. It provides the button’s only accessible name.
- Appearance and scheme colors apply only with the `sf-icon-button--icon` or `sf-icon-button--close` content class.
- The icon scales with the button. It does not need its own size class.

## Variants

Choose one value for each independent aspect of the button: appearance, scheme, content, size, radius, and segment position.

### Appearance

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` • [Class reference](#classes)

As with a labeled [button](/en/components/actions/buttons/), appearance sets the emphasis. Use `default` for the primary action, `tonal` for an important secondary action, and `outline` for a secondary action. The lightest style, `ghost`, shows a background only on hover.

:::example {id="components/icon-buttons/variants" label="Icon button styles"}
:::

### Plain

`sf-icon-button--plain` • [Class reference](#classes)

Use a plain button for an icon inside another element, such as a password visibility control, a clear button in a field, a help icon beside a heading, or a copy button in a code block. It has no background in any state. The icon starts muted (`--sf-on-surface-variant`), uses the normal color on hover (`--sf-on-surface`), and uses the primary color and a filled glyph when pressed or toggled on (`--sf-primary`). Its focus ring and hit area match those of other icon buttons of the same size. The plain style is always neutral and ignores scheme classes. Use `ghost` or `outline` for a dangerous or colored action. In panels and toolbars, use a style with a background. On the smart component, set `appearance="plain"`.

:::example {id="components/icon-buttons/plain" label="Plain icon buttons"}
:::

### Toggle

`sf-icon-button--toggle` • [Class reference](#classes)

Use this low-emphasis on/off button in a row of controls, for example to switch a view, show a panel, or mark a favorite. The background shows the state. The icon stays outlined in both states. When off, the button has no fill or border and uses `--sf-on-surface-icon`. On hover, it gains a surface container fill. When on (`aria-pressed="true"` or `sf-icon-button--pressed`), it has a soft `--sf-primary-container` fill and a 1 px `--sf-primary` border inside the button without changing size. The border makes the state recognizable without relying on color alone. The style stays neutral and ignores scheme and status classes. On the [sf-button-icon](/en/smart/actions/icon-buttons/) smart component, use `appearance="toggle"`.

:::example {id="components/icon-buttons/toggle" label="Toggle buttons"}
:::

### Color scheme

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` • [Class reference](#classes)

Use `primary` for an accent action, `on-surface` for a neutral action, and `on-surface-variant` for a more muted neutral action. Use `danger` for destructive or irreversible actions such as Delete. The button initiates the action. Ask for confirmation in a [modal dialog](/en/smart/overlays/modal/) and act after the user confirms. While the operation runs, use `loading` instead of `disabled` so the dialog can return focus to the button (see [Disabled](#disabled)).

:::example {id="components/icon-buttons/schemes" label="Appearance and scheme combinations"}
:::

Add `sf-icon-button--on-surface-variant` alongside `sf-icon-button--on-surface` to keep the neutral fill and border but use `--sf-on-surface-variant` for the icon. On hover, it darkens to `on-surface`. With the `default` style, the icon keeps its `on-surface` color against the dark fill.

| Context | Appearance and scheme |
|:---|:---|
| Editor panel or toolbar | `ghost` + `on-surface` |
| Table row or dialog header | `ghost` + `on-surface-variant` |
| Icon in a field, beside a heading, or in a code block | `plain` |
| Add action in a list header | `default` + `primary` |
| Delete a record | `ghost` or `outline` + `danger`, followed by confirmation |

### Content

`sf-icon-button--icon`, `sf-icon-button--close` • [Class reference](#classes)

Use `sf-icon-button--icon` for an icon from the `sf-icon` font. Use `sf-icon-button--close` for a [close glyph](/en/components/actions/close/) built with `sf-close`. The class applies the scheme color to the glyph.

:::example {id="components/icon-buttons/content" label="Icon and close glyph"}
:::

### Size

Sizes `1/3`, `1/2`, `1`, `2`, and `3` scale the button’s hit area and icon together. Match the size of adjacent fields and buttons in the same row.

:::example {id="components/icon-buttons/sizes" label="Icon button sizes"}
:::

### Radius

The button uses the semantic control radius (`radius-ui`). Use `radius-square` for square corners or `radius-rounded` for a circular button. Icon buttons do not share the `--sf-button-radius` variable used by labeled buttons. Set the radius class on each icon button.

:::example {id="components/icon-buttons/radius" label="Icon button radius"}
:::

### Segments

Join neighboring buttons with `segment-start`, `segment-middle`, and `segment-end`. Inner corners become square and each shared border is drawn once. This arrangement suits independent toggles such as bold, italic, and underline. Give the group `role="group"` and an accessible name. A [button group](/en/components/actions/button-group/) usually sets the segment classes automatically. For single selection, such as alignment or a list view, use a [segmented control](/en/smart/actions/segmented/).

:::example {id="components/icon-buttons/segments" label="Segments"}
:::

## States

The button responds to hover and press automatically.

### Pressed

Combine `active` with `aria-pressed="true"` to keep a toggle pressed. This persistent state is available on neutral `outline` or `ghost` buttons using `on-surface` or `on-surface-variant`, and on plain buttons. A pressed button uses a soft primary fill and a filled glyph (`sf-icon--filled`), so color is not the only cue. Filled, tonal, danger, and primary buttons ignore `aria-pressed` visually, and the Framework logs a message that the button is not a toggle. Keep the accessible name stable. The `aria-pressed` attribute communicates state.

:::example {id="components/icon-buttons/state-active" label="Pressed"}
:::

### Disabled

Native `disabled` dims any style and prevents focus and activation. The `disabled` class only suppresses hover, press, and focus effects. While an operation runs, set `loading`, `aria-busy="true"`, and `aria-disabled="true"` and report the result in text. The `loading` class shows a spinner in place of the icon and blocks pointer input. The button retains focus, and `Enter` can still activate it, so the handler must ignore activation while `aria-busy` is set. Native `disabled` would move focus to `body` and leave a confirmation dialog without a button to restore focus to when it closes.

:::example {id="components/icon-buttons/state-disabled" label="Disabled icon buttons"}
:::

### Focus

Tabbing to a button shows a `:focus-visible` ring. Clicking with a mouse does not. The example uses the `focus-visible` class, which CSS handles the same way as `:focus-visible`.

:::example {id="components/icon-buttons/state-focus" label="Icon buttons with focus"}
:::

### Loading

Combine `loading sf-icon-button-state-loading` to replace the icon with a [spinner](/en/components/feedback/spinner/) of the same size and block pointer input. The constructor draws the spinner automatically. In custom markup, replace the icon with the spinner block. The button keeps its accessible name from `aria-label`, and `aria-busy="true"` indicates work in progress. With native `disabled`, the spinner takes the disabled button color. Set `--sf-loader--color` to override it. The [spinner](/en/components/feedback/spinner/) uses an arc. With reduced motion, it shows a full ring at 32% opacity.

:::example {id="components/icon-buttons/state-loading" label="Loading"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="Refresh">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

See [Loading](/en/components/actions/buttons/#loading) for loading and idle buttons side by side at each size.

## Accessibility

- Name both the action and its object in `aria-label`, such as “Delete row” for a trash icon.
- Give the decorative icon `aria-hidden="true"`.
- Keep `aria-label` even if you supply a `title` tooltip. Keyboard and touch users cannot see that tooltip.
- Use `aria-pressed` for a toggle and provide a state cue independent of color.
- Use native `disabled` to disable the button.
- Logical spacing and segment edges mirror in right-to-left layouts.

## JavaScript

The `sf-icon-button` markup works without JavaScript. The component registers the `IconButtons` class, which builds a button from `icon`, `size`, `type` (appearance: `default`, `tonal`, `outline`, `ghost`, or `plain`), `scheme`, `height` (`low`, `high`, or `highest`), `radius`, `disabled`, and `loading` (replaces the icon with a spinner and sets `aria-busy` and `disabled`). The button receives the attributes in `attrs`. It emits no events. `SF.Loader` is available when `window` fires `sf-loader-init`. Once the class is registered, `SF.Loader.ready('IconButtons', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': 'Edit row'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## Classes

| Category | Classes |
|:---|:---|
| Block | `sf-icon-button` |
| Parts | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| Modifiers | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| Sizes | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one follows the same change journal and advance notice process as an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-icon-button`) or an ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-icon-button-background-color` | Resting fill. Hover, pressed, focus, and disabled states have their own fills. | `var(--sf-primary)`, varies by style and scheme |
| `--sf-icon-button-color` | Resting icon and close glyph color. The disabled state supplies its own. | `var(--sf-on-primary)`, varies by style and scheme |
| `--sf-icon-button-border-color` | Resting border color. Visible when the border width exceeds zero. | `transparent`, varies by style |
| `--sf-icon-button-border-width` | Border width on all sides (`var(--sf-px)` for `outline` and `surface`). | `0`, varies by style |
| `--sf-icon-button-radius` | Corner radius. | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | Padding before and after the icon. | `var(--sf-ui-1--space-y-tightness-default)`, varies by size and spacing |
| `--sf-icon-button-padding-block` | Padding above and below the icon. | `var(--sf-ui-1--space-y-tightness-default)`, varies by size and spacing |
| `--sf-icon-button-pressed-background-color` | Fill for a toggle in its on state (`pressed`, `aria-pressed="true"`). Hover, press, and disabled styles take precedence. | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | Icon color of a toggle in its on state. | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### Internals

Modifiers set the remaining internal variables and the component’s parts read them. Their names and implementation can change in any release. Avoid setting them in your project. Defaults come from the base rules (`.sf-icon-button`). Where no default is shown, only modifiers set the value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-icon-button--anchor-radius` | Unset. Set by modifiers such as `.sf-icon-button.radius-default`: `var(--sf-radius--ui)` | — |
| `--sf-icon-button--background-color` | Unset. Set by modifiers such as `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | Unset. Set by modifiers such as `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | Unset. Set by modifiers such as `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | Unset. Set by modifiers such as `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | Unset. Set by modifiers such as `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `solid` | `border-style` |
| `--sf-icon-button--border-top-left-radius` | Unset. Set by modifiers such as `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | Unset. Set by modifiers such as `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | Unset. Set by modifiers such as `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `var(--sf-icon-button-border-width, var(--sf-px))` | `border-width` |
| `--sf-icon-button--box-shadow` | Unset. Set by modifiers such as `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`: `inset 0 0 0 var(--sf-px) var(--sf-primary)` | `box-shadow` |
| `--sf-icon-button--focus-ink` | Unset. Set by modifiers such as `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`: `var(--sf-on-primary)` | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | Unset. Set by modifiers such as `.sf-icon-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-icon-button--join-ink` | Unset. Set by modifiers such as `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`: `var(--sf-icon-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | Unset. Set by modifiers such as `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | Unset. Set by modifiers such as `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | Unset. Set by modifiers such as `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | Unset. Set by modifiers such as `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-start` |
| `--sf-icon-button--padding-top` | Unset. Set by modifiers such as `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## See also

- [Buttons](/en/components/actions/buttons/)
- [Close button](/en/components/actions/close/)
- [Button group](/en/components/actions/button-group/)
- [Icon buttons smart component](/en/smart/actions/icon-buttons/)
