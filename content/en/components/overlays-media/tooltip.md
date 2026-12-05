---
title: "Tooltip"
description: "Show a short explanation when a user hovers over an element or focuses it with the keyboard."
profile: reference
---

# Tooltip

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.3]{variant=outline scheme=on-surface size=1/2}

A tooltip gives a short explanation when a user hovers over an element or focuses it with the keyboard. Keep information needed to complete the action visible on the page. On touchscreens, users must press and hold to see a tooltip.

## Example

Hover over the button or press Tab to focus it. The tooltip stays open while the pointer is over it. Press Escape to close it without moving focus.

:::example {id="components/tooltip/overview" label="Button tooltip"}
:::

## Markup

The example above shows the minimum markup. The `sf-tooltip-anchor` wrapper contains the trigger and the `sf-tooltip` surface. Inside the surface, `sf-tooltip-content` contains `sf-tooltip-wrap`, which holds `sf-tooltip-text` and `sf-tooltip-supporting-text`, followed by the `sf-tooltip-tail`.

- Use a native focusable element such as a button, link, or input as the trigger. On a smart component such as `<sf-button-icon>`, the description applies to the custom element itself rather than its inner button. Use a class-based `sf-icon-button` for a tooltip trigger. Set its `data-tooltip` attribute to the surface’s `id` or leave `data-tooltip` empty to use the surface in the same wrapper.
- Set the appearance, size, and arrow position on the surface. The `hidden` attribute hides it until it first opens.
- Use `sf-tooltip-text` for the main text and `sf-tooltip-supporting-text` for the explanation. Place a keyboard shortcut after the label inside `sf-tooltip-text`, using `<kbd class="sf-kbd--group sf-tooltip-shortcut">` with one `<kbd>` per key. Screen readers ignore `sf-tooltip-tail`.
- The smart icon button [`<sf-button-icon>`](/en/smart/actions/icon-buttons/) displays its own name. You do not need to add a tooltip that repeats it.
- A surface without a wrapper or trigger stays visible and has no automatic positioning. Components that manage visibility themselves, such as the [range slider](/en/components/forms/range-slider/), use it this way.

## Variants

### Appearance

`sf-tooltip--dark`, `sf-tooltip--light` • [Class reference](#classes)

`sf-tooltip--dark` provides a high-contrast dark surface against any background. `sf-tooltip--light` provides a raised light surface without a border. Both use a popup shadow shared by the surface and tail. A plain `.sf-tooltip` uses the dark appearance.

:::example {id="components/tooltip/appearances" label="Tooltip appearances"}
:::

Tooltips have one size: 12 px text with 16 px line height and 4 × 8 px padding. They stay compact regardless of the button, field, or icon size. The legacy `sf-tooltip--size-*` classes have no visual effect and can remain in the markup.

### Arrow position

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` • [Class reference](#classes)

A tooltip has no arrow by default. Add an arrow class only where needed. Without an arrow, the tooltip sits 4 px below the trigger and flips above it near the bottom of the viewport. With an arrow, its tip stays 4 px from the trigger. The arrow class also sets placement. A bottom arrow (`sf-tooltip--arrow-bottom-*`) places the tooltip above the trigger, and a top arrow (`sf-tooltip--arrow-top-*`) places it below. Use `sf-tooltip--arrow-inline-end` to place the tooltip before the trigger and `sf-tooltip--arrow-inline-start` to place it after. The suffixes `center`, `inline-start`, and `inline-end` align it with the trigger’s center, start, or end in the writing direction. Use `sf-tooltip--arrow-none` to remove the arrow. When space runs out, the tooltip flips to the opposite side and reverses its arrow. The physical positions `left`, `right`, `top-left`, `top-right`, `bottom-left`, and `bottom-right` do not mirror with the writing direction.

:::example {id="components/tooltip/arrows" label="Arrow positions"}
:::

### Long text

Short tooltips fit their text. Longer ones are limited by `--sf-tooltip--max-inline-size`. A tooltip has at most two lines in total. Main or supporting text alone is clipped after the second line. When both are present, each gets one line. A longer tooltip logs a warning once per page. Put longer explanations in a question-mark help control ([`sf-help-mark`](/en/smart/feedback/help-mark/)) beside the element.

:::example {id="components/tooltip/wrapping" label="Tooltip with long text"}
:::

## Accessibility

- The script gives the surface `role="tooltip"` and appends its `id` to the trigger’s `aria-describedby`, preserving any existing descriptions. The tooltip supplements the trigger’s name. Give an icon button a name with `aria-label`. If the tooltip only repeats the name, the script omits it from `aria-describedby` so screen readers announce the name once.
- The tooltip opens after half a second on hover and immediately on keyboard focus. After the first tooltip opens, neighboring tooltips open without delay. The tooltip stays open while the pointer is over it. Pressing Escape closes it and leaves focus on the trigger.
- On a touchscreen, press and hold for half a second. The tooltip stays visible until 1.5 seconds after the user lifts their finger. A long press does not activate the button. A short tap activates it normally.
- Keep links, buttons, and fields out of tooltips. Use a dialog or popover for interactive content.
- Omit `aria-expanded` and `aria-haspopup` from the trigger. A tooltip is a description rather than a user-controlled popup.

## JavaScript

The component script finds `[data-tooltip]` triggers at page load and in markup added later. New tooltips work without an initialization call. The Framework’s shared positioning module keeps each tooltip anchored to its trigger during scrolling and resizing. The component emits no events.

## Classes

| Element | Classes |
|:---|:---|
| Block | `sf-tooltip` |
| Parts | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| Modifiers | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

The class and variable lists come from the release CSS and are updated with each release.

## Variables

### Customization

These variables customize the component. Renaming or removing one requires advance notice in the change log, just like an attribute change. The Framework leaves them unset, so you can define them on the component (`.sf-tooltip`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles still take effect.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-tooltip-background-color` | Fill color for the surface and tail. | `var(--sf-surface-inverse)`; varies by appearance |
| `--sf-tooltip-color` | Color of the main and supporting text. | `var(--sf-on-surface-inverse)`; varies by appearance |
| `--sf-tooltip-border-color` | Border color for both appearances. The dark appearance draws a border only when a width is set. | `var(--sf-outline-variant)`; varies by appearance |
| `--sf-tooltip-border-width` | Border width on all sides. The light appearance has a thin line. The dark appearance has no border until a width is set. | `0`; varies by appearance |
| `--sf-tooltip-radius` | Corner radius. | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | Padding before and after the text on the inline axis. | `var(--sf-a8)`; varies by size |
| `--sf-tooltip-padding-block` | Padding above and below the text. | `var(--sf-a4)`; varies by size |
| `--sf-tooltip-gap` | Gap between the main and supporting text. | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them, and the component’s parts read them. Their names and structure may change in any release. Avoid setting them in a project. Defaults come from the base block rule (`.sf-tooltip`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | Unset. Set by modifiers such as `.sf-tooltip--dark .sf-tooltip-content`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | Unset. Set by modifiers such as `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-supporting-text--font-family` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-tooltip-tail--background-color` | Unset. Set by modifiers such as `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | Unset. Set by modifiers such as `.sf-tooltip--dark .sf-tooltip-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-text--font-family` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-text--font-weight` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-wrap--background-color` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-wrap`: `transparent` | `background-color` |
| `--sf-tooltip-wrap--gap` | Unset. Set by modifiers such as `.sf-tooltip .sf-tooltip-wrap`: `var(--sf-tooltip-gap, var(--sf-space-1/4))` | `gap` |

## See also

- [Tooltip smart component](/en/smart/feedback/tooltip/)
