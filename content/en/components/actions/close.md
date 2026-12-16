---
title: "Close button"
description: "Display a close icon on a button that dismisses a dialog, panel, or alert."
profile: reference
---

# Close button

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Use a close button to dismiss a dialog, panel, or alert, or to remove a tag. This page describes the classes for custom markup. For most uses, the [Close button smart component](/en/smart/actions/close/) builds the same markup and supplies the accessible name “Close.”

## Example

:::example {id="components/close/overview" label="Close button"}
:::

## Markup

The example nests these elements in order: `button.sf-icon-button.sf-icon-button--close` → `span.sf-close` → `span.sf-close-icon`.

- Use a native `<button type="button">` with `sf-icon-button sf-icon-button--size-* sf-icon-button--close` for the icon button’s box and size. Add `sf-button-close` and its appearance and color classes, such as `sf-button-close--ghost sf-button-close--on-surface`.
- The `sf-close` wrapper provides padding and takes `aria-hidden="true"`. The `sf-close-icon` element inside it draws the ×.
- Match the glyph size `sf-close--size-*` to the button size `sf-icon-button--size-*`.
- The owning component, such as a dialog or alert, or your own script handles dismissal and restores focus. The `sf-close` component has no JavaScript of its own.

## Variants

### Size

Close buttons use icon button sizes `1/3`, `1/2`, `1`, `2`, and `3`. Match neighboring controls. In a dialog header, use the same size as the dialog’s other buttons. In a tag, use a smaller size.

:::example {id="components/close/sizes" label="Close button sizes"}
:::

### Appearance

Choose from three styles. The default, `sf-button-close--ghost`, shows a simple × in the surrounding color. On hover, it gains a translucent background with the same shape as nearby icon buttons. Add `sf-button-close--radius-rounded` for a circular background. With `sf-button-close--plain`, only the × darkens on hover, and a ring shows focus. Use this style to remove a tag or row. For clearing a field, use a [plain icon button](/en/components/actions/icon-buttons/#plain). Use `sf-button-close--media` over photos or videos for a white × on a translucent dark circle in both themes. Set the glyph color with `sf-button-close--on-surface` or `sf-button-close--on-surface-variant`. On a colored surface, add `sf-button-close--backdrop-color` to use its text color for the glyph and hover background. When disabled, the glyph uses that color at half strength.

Use the public `--sf-close-color` variable to override the glyph color. A standalone glyph defaults to `--sf-on-surface-variant`. Inside a button, its style determines the color (`--on-surface`, `--on-surface-variant`, or the surface text color) unless the variable is set.

:::example {id="components/close/appearance" label="Close button styles"}
:::

### Glyph size

The glyph supports sizes from `1/4` to `7`. Large glyphs suit special layouts, such as a large viewer. The button still determines the hit area.

:::example {id="components/close/glyph-sizes" label="Close glyph sizes"}
:::

## States

The button responds to hover and press automatically.

### Disabled

The native `disabled` attribute dims the button and glyph and prevents keyboard focus and activation.

:::example {id="components/close/state-disabled" label="Disabled"}
:::

### Focus

Tabbing to the button shows a `:focus-visible` ring. The example uses the `focus-visible` class, which CSS handles the same way as `:focus-visible`.

:::example {id="components/close/state-focus" label="Close buttons with focus"}
:::

## Accessibility

- Use `aria-label` to name the target, such as “Close dialog” or “Dismiss alert,” so users can distinguish multiple close buttons on one page.
- Hide the glyph from assistive technology with `aria-hidden="true"`. The button owns the focus, state, and action.
- After dismissal, restore focus to the element that opened the dialog or panel.
- In high contrast mode, the glyph uses the system text color or `GrayText` when disabled.

## Classes

**`sf-close`**

| Category | Classes |
|:---|:---|
| Block | `sf-close` |
| Parts | `sf-close-icon` |
| Sizes | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| Category | Classes |
|:---|:---|
| Block | `sf-button-close` |
| Modifiers | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one follows the same change journal and advance notice process as an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-close`) or an ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-close-color` | Fill color of the glyph mask. Forced colors mode supplies its own color. | `var(--sf-on-surface)` |
| `--sf-close-background-color` | Fill behind the glyph. By default the containing button supplies its own background. | `transparent` |
| `--sf-close-glyph-size` | Width and height of the glyph. | `var(--sf-text-size-1/3)`, varies by size |
| `--sf-close-padding-inline` | Padding at the inline start and end of the glyph. | `var(--sf-a4)`, varies by size |
| `--sf-close-padding-block` | Padding above and below the glyph. | `var(--sf-a4)`, varies by size |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### Internals

Modifiers set the remaining internal variables and the component’s parts read them. Their names and implementation can change in any release. Avoid setting them in your project. Defaults come from the base rules (`.sf-close`, `.sf-button-close`). Where no default is shown, only modifiers set the value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-close--padding-bottom` | Unset. Set by modifiers such as `.sf-close--size-1`: `var(--sf-a4)` | `padding-bottom` |
| `--sf-close--padding-inline-end` | Unset. Set by modifiers such as `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-end` |
| `--sf-close--padding-inline-start` | Unset. Set by modifiers such as `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-start` |
| `--sf-close--padding-top` | Unset. Set by modifiers such as `.sf-close--size-1`: `var(--sf-a4)` | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | Unset. Set by modifiers such as `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | — |
| `--sf-close-icon---webkit-mask-repeat` | Unset. Set by modifiers such as `.sf-close .sf-close-icon`: `no-repeat` | — |
| `--sf-close-icon---webkit-mask-size` | Unset. Set by modifiers such as `.sf-close .sf-close-icon`: `contain` | — |
| `--sf-close-icon--background-color` | Unset. Set by modifiers such as `.sf-close .sf-close-icon`: `var(--sf-close-color, var(--sf-on-surface-variant))` | `background-color` |
| `--sf-close-icon--font-size` | Unset. Set by modifiers such as `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-close-icon--height` | Unset. Set by modifiers such as `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `height` |
| `--sf-close-icon--mask-image` | Unset. Set by modifiers such as `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | `mask-image` |
| `--sf-close-icon--mask-repeat` | Unset. Set by modifiers such as `.sf-close .sf-close-icon`: `no-repeat` | `mask-repeat` |
| `--sf-close-icon--mask-size` | Unset. Set by modifiers such as `.sf-close .sf-close-icon`: `contain` | `mask-size` |
| `--sf-close-icon--width` | Unset. Set by modifiers such as `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `width` |
| `--sf-button-close--base` | Unset. Set by modifiers such as `.sf-icon-button.sf-button-close.sf-button-close--plain`: `var(--sf-on-surface)` | `--sf-button-close--ink` |
| `--sf-button-close--ink` | Unset. Set by modifiers such as `.sf-icon-button.sf-button-close`: `var(--sf-on-surface)` | `--sf-close-icon--background-color` |

## See also

- [Icon buttons](/en/components/actions/icon-buttons/)
- [Close button smart component](/en/smart/actions/close/)
