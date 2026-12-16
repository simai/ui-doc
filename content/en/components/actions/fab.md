---
title: "Floating action button"
description: "Highlight a screen’s primary action with a round icon button."
profile: reference
---

# Floating action button

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

Use a floating action button (FAB) for a screen’s most important frequent action, such as creating a record or composing a message. For other unlabeled actions, use an [icon button](/en/components/actions/icon-buttons/).

## Example

:::example {id="components/fab/overview" label="Floating action button"}
:::

## Markup

The example uses a native `<button type="button">` with the block class `sf-fab`, appearance and color scheme classes (`sf-fab--default sf-fab--primary`), and a size class (`sf-fab--size-1`). Place an icon inside using `<i class="sf-icon" aria-hidden="true">`.

- Give the unlabeled button an `aria-label` that names its action.
- Use layout utilities for placement above the content, including `fixed` positioning and edge offsets. The `sf-fab` class controls appearance only.
- Use at most one floating action button per screen.

## Variants

### Appearance and color scheme

Pair an appearance class with a scheme class. CSS supports four combinations. Use `default primary` for an accent fill that marks the main action. Use `default on-surface` for a high-contrast button that is dark in a light theme and light in a dark theme. Use `tonal primary` or `tonal on-surface` for a softer fill that keeps the focus on the content.

:::example {id="components/fab/variants" label="Appearance and color scheme"}
:::

### Size

Sizes `1`, `2`, and `3` scale the padding and icon together. Size `1` suits most screens. Use `2` and `3` for larger touch interfaces.

:::example {id="components/fab/sizes" label="Floating action button sizes"}
:::

## States

The button responds to hover and press automatically. Filled floating action buttons do not support a persistent pressed state. Neither the `active` class nor `aria-pressed` produces a visual change, and the Framework logs a message in the console. For a toggle, use a [button](/en/components/actions/buttons/) or an [icon button](/en/components/actions/icon-buttons/) with `outline` or `ghost` styling.

### Disabled

The native `disabled` attribute gives every variant a gray fill and prevents focus and activation. The `disabled` class only suppresses hover and press effects.

:::example {id="components/fab/state-disabled" label="Disabled"}
:::

### Focus

Tabbing to the button displays a `:focus-visible` ring. Clicking with a mouse does not. The example uses the `focus-visible` class, which CSS handles the same way as `:focus-visible`.

:::example {id="components/fab/state-focus" label="Floating action buttons with focus"}
:::

## Accessibility

- Use `aria-label` to name the action, such as “Create task” for a plus icon.
- Mark the decorative icon with `aria-hidden="true"`.
- Leave room at the edge of the page so a fixed button does not cover text or fields.
- Tab order follows the markup. Place the button near the content its action affects.

## JavaScript

The `sf-fab` markup works without JavaScript. For a back-to-top button, the component registers the `Fab` class. It creates a fixed button at the bottom inline-end corner, shows it after the page has scrolled more than 200 pixels, and returns to the top when activated. It skips animation when the system requests reduced motion. Options include `icon` (defaults to the up arrow `arrow_upward`), `size`, `type`, and `scheme`. The button receives the attributes in `attrs`. Without an `aria-label`, its accessible name is “Back to top” in the page language. The component emits no events.

`SF.Loader` is available when `window` fires `sf-loader-init`. Once the class is registered, `SF.Loader.ready('Fab', callback)` passes it to the callback. Scroll the text in the example to reveal the button in the bottom corner. The JavaScript tab contains the code. Its first part is specific to the documentation frame, which uses a scrollable text block in place of the page.

:::example {id="components/fab/back-to-top" label="Back-to-top button"}
:::

## Classes

| Category | Classes |
|:---|:---|
| Block | `sf-fab` |
| Modifiers | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| Sizes | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads its own variables, and modifiers set their values. These variables are internal and may change. Customize the project with shared tokens. For more extensive smart component changes, edit its template (see [Component variables](/en/guide/components/what-is/#component-variables)). The default comes from the base rule (`.sf-fab`). Where no default is shown, only modifiers set the variable.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-fab--background-color` | Unset. Set by modifiers such as `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-primary)` | `background-color` |
| `--sf-fab--box-shadow` | Unset. Set by modifiers such as `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `none` | `box-shadow` |
| `--sf-fab--focus-ink` | Unset. Set by modifiers such as `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-on-primary)` | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | Unset. Set by modifiers such as `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)` | `box-shadow` |
| `--sf-fab--padding-bottom` | Unset. Set by modifiers such as `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-fab--padding-inline-end` | Unset. Set by modifiers such as `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | Unset. Set by modifiers such as `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-start` |
| `--sf-fab--padding-top` | Unset. Set by modifiers such as `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top` |

## See also

- [Icon buttons](/en/components/actions/icon-buttons/)
