---
title: "Spinner"
description: "Show that an operation is running when its duration and percentage complete are unknown."
profile: reference
---

# Spinner

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

A spinner indicates that an operation is running when the percentage complete is unknown. If the percentage is known, use a [progress bar](/en/components/feedback/progress-bar/). For a form or card with a predictable layout, use a [skeleton](/en/components/feedback/skeleton/).

The spinner is the standard loading indicator in SIMAI Framework. At each size step it matches a button icon at the same step and can replace it without adjustment, as in a [loading button](/en/components/actions/buttons/#loading).

## Example

:::example {id="components/spinner/basic" label="Spinner with a label"}
:::

## Markup

Start with one empty `sf-loader-container` block and its attributes. The script builds the `sf-loader--loading-indicator` with its SVG arc and the `sf-loader--text` label.

- Set `data-infinite="true"` to repeat the animation while the spinner is on the page. Without it, the animation runs once and stops. Set this attribute when the duration is unknown.
- `data-label` sets the visible label beneath the indicator. Omitting `data-label` or leaving it empty hides the spinner from screen readers.
- `data-label-hidden="true"` keeps the label available only to screen readers. See [Screen reader-only label](#screen-reader-only-label).
- `data-delay` sets a delay in milliseconds. See [Display delay](#display-delay).
- The block centers its contents horizontally.
- Set size with the `sf-loader--size-…` class. The default size step is `1`.

The spinner has one appearance: a fixed-length arc covering about a third of the ring, rotating at one revolution per second. The legacy `data-variant` values `breathing`, `comet`, and `dots`, the `sf-loader--circles` part, and the `data-sf-spinner` attribute remain supported until January 1, 2027, and render the same arc. Omit them in new markup. The SIMAI logo splash screen shown during page loading is a separate feature.

## Variants

### Size

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` • [class reference](#classes)

The five shared size steps are `sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1`, `sf-loader--size-2`, and `sf-loader--size-3`. At each step the spinner matches the diameter and stroke width of the corresponding `sf-button` icon. The class also changes the label’s font size.

| Size step | Diameter on narrow screens | Diameter on screens wider than 60rem |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Match the size step of the adjacent button, field, or list row. Use `2` or `3` when a whole region is loading.

:::example {id="components/spinner/sizes" label="Spinner sizes"}
:::

### Color

A standalone spinner and its label use the subdued `on-surface-variant` color. The text color on an ancestor does not change it. A spinner inside a button, icon button, badge, or modal takes that element’s color. Override the color on the spinner with a utility such as `color-primary` or the `--sf-spinner-color` variable. On a colored surface, apply the matching text color, for example `color-on-primary`, so the arc stays visible.

:::example {id="components/spinner/color" label="Spinner color"}
:::

## States

### Display delay

`data-delay` sets how long the spinner waits before becoming visible, from 0 to 60000 milliseconds. It reserves space during the delay to avoid flashing during a short wait. An empty `data-delay` waits one second. With `data-delay="0"` or no attribute, the spinner appears immediately. Activate the button in the example to insert both spinners into the markup at the same time.

:::example {id="components/spinner/delay" label="Display delay"}
:::

### Screen reader-only label

Combine `data-label-hidden="true"` with `data-label` to hide the label visually while keeping a named spinner available to screen readers.

:::example {id="components/spinner/label-hidden" label="Visible and visually hidden labels"}
:::

## Accessibility

- Give the region awaiting data `aria-busy="true"` until loading finishes.
- A labeled spinner is read as ordinary text. To announce the label when it appears, set `data-announce="true"`. The script adds `role="status"` and `aria-live="polite"`.
- An unlabeled spinner is hidden from screen readers. Use adjacent text or `aria-busy` to convey the loading state.
- With reduced motion enabled, the whole ring uses the spinner color at 32% opacity. The arc disappears and rotation stops so a stationary arc cannot be mistaken for a completed fraction.

## JavaScript

The script finds `.sf-loader-container` blocks on page load and in subsequently inserted markup. After changing attributes, redraw the spinner with `SF.Spinner.render(element)`.

The component registers the `Spinner` class. `SF.Loader` is available by the time `sf-loader-init` fires on `window`. `SF.Loader.ready('Spinner', callback)` passes the class to the callback once registered.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: 'Loading', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

The parameters mirror the attributes: `label`, `infinite`, `announce`, `labelHidden`, and `delay`. A spinner built this way appears after one second by default (`delay: 1000`). Use `delay: 0` to show it immediately. The default loading label follows the page language, for example “Loading…”. You can supply your own. The `sf-loader--size-…` class sets the diameter and stroke width, defaulting to size `1`. The component dispatches no events.

## Classes

| Role | Classes |
|:---|:---|
| Parts | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| Modifiers | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| Sizes | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these variables to customize the component. Like attributes, their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component itself (`.sf-loader-container`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-spinner-color` | Arc color. When unset, a standalone spinner uses the subdued surface text color. Inside a button or other element, it takes that element’s color. | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | Ring beneath the arc, including its color and opacity. The ring has no separate opacity setting. | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | Indicator dimensions. Defaults to the corresponding button icon size. | `var(--sf-text-height-1)` (varies by size) |
| `--sf-spinner-stroke-width` | Ring stroke width in units of the 24-unit icon grid. | `2` |
| `--sf-spinner-gap` | Gap between the indicator and label. | `var(--sf-space-1/2)` (varies by size) |
| `--sf-spinner-text-color` | Label beneath the indicator. Uses the indicator’s color (`currentColor`): `on-surface-variant` for a standalone indicator or the enclosing control’s color. | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change in any release, so avoid setting them in project styles. Defaults come from the base block rule (`.sf-loader`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-loader--look-accent` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader--look-comet` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-dash` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-motion` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | Unset. Modifiers set it, for example `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader-arc-duration` | Unset. Modifiers set it, for example `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | Unset. Modifiers set it, for example `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | Unset. Modifiers set it, for example `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | Unset. Modifiers set it, for example `.sf-loader-container`: `calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | Unset. Modifiers set it, for example `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | Unset. Modifiers set it, for example `.sf-loader-container`: `calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | Unset. Modifiers set it, for example `.sf-loader-container`: `var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | Unset. Modifiers set it, for example `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | Unset. Modifiers set it, for example `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | Unset. Modifiers set it, for example `.sf-loader-container`: `var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | Unset. Modifiers set it, for example `.sf-loader-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | Unset. Modifiers set it, for example `.sf-loader-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | Unset. Modifiers set it, for example `.sf-loader-container`: `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## See also

- [Progress bar](/en/components/feedback/progress-bar/)
- [Skeleton](/en/components/feedback/skeleton/)
- [Spinner smart component](/en/smart/feedback/spinner/)
