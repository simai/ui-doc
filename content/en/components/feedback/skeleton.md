---
title: "Skeleton"
description: "Reserve space for loading content by matching its final shape."
profile: reference
---

# Skeleton

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

A skeleton reserves space for content and mimics its shape, such as lines of text, an avatar, or an image. Replacing it keeps the layout stable. For a short operation with no predictable layout, use a [spinner](/en/components/feedback/spinner/). When no data is available, use a [placeholder](/en/components/feedback/placeholder/).

## Example

:::example {id="components/skeleton/basic" label="Loading a profile"}
:::

## Markup

The example above shows the minimum markup: an `sf-skeleton` container with `sf-skeleton-text` shapes inside.

- `sf-skeleton` stacks shapes vertically without gaps and carries the animation class. Without an animation class the shapes stay still.
- `sf-skeleton-text` draws one shape. Set its height with `sf-skeleton-text--size-*` and its width with width utilities (`w-full`, `w-1/2`) or Framework dimensions.
- Apply shape classes to the shape itself: `sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded`, or `sf-skeleton-icon`.
- Hide the container from screen readers with `aria-hidden="true"` and mark the region awaiting content with `aria-busy="true"`.

## Variants

### Shape

Without a shape class, the shape is a text line with the corner radius used by buttons and fields (`--sf-radius--ui`). Use `sf-skeleton-circle` for an avatar or icon, `sf-skeleton-square` for a button or thumbnail with control corners, and `sf-skeleton-rounded` for a card or image with the card radius (`--sf-radius--surface`). A shape with no explicit width or height forms a square at its size step. At size `1`, it matches the height of a button. `sf-skeleton-icon` matches the width to the height for a square icon or, with `sf-skeleton-circle`, a round avatar.

:::example {id="components/skeleton/overview" label="Skeleton shapes"}
:::

### Size

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` • [class reference](#classes)

The classes `sf-skeleton-text--size-1/7` through `sf-skeleton-text--size-7` set the shape’s height on the Framework type scale. For text, choose the eventual font size. Each bar matches the height of a capital letter (0.727 times the font size, rounded to an even pixel): 8, 10, 12, 14, and 18 px for text at 12, 14, 16, 20, and 24 px. Each bar is centered within the corresponding line height. Consecutive bars stack like text lines, reserving exactly the space the text needs so the page stays still when data arrives. Circles, squares, icons, and shapes with an explicit height take up exactly that height. `--sf-skeleton-text--height` sets the font size used to calculate the bar, icon, and shapes without explicit dimensions. Set `--sf-skeleton-text--line` separately for line height. Steps `1/7`, `1/6`, and `1/5` are thinner than any text size. Use them for a divider or a line beneath a heading.

:::example {id="components/skeleton/sizes" label="Shape sizes"}
:::

### Motion

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` • [class reference](#classes)

The container class controls motion for every shape. `sf-skeleton--animation-pulse` gently varies opacity, `sf-skeleton--animation-wave` sweeps a highlight across each shape, and `sf-skeleton--animation-none` keeps them still. The system reduced motion preference disables both pulse and wave animations.

:::example {id="components/skeleton/motion" label="Skeleton motion"}
:::

## Accessibility

- Hide shapes from screen readers with `aria-hidden="true"` and keep them out of the focus order.
- Set `aria-busy="true"` on the region while its content loads, then `aria-busy="false"` after replacement. If loading takes noticeably long, announce it using `sr-only` text or a `role="status"` region.
- On failure, replace the skeleton with a clear message and an action to recover.
- In forced colors mode, shapes use the system text color and the highlight is disabled.

## JavaScript

The component registers a `Skeleton` class that builds the container and shapes from parameters. `SF.Loader` is available by the time `sf-loader-init` fires on `window`. `SF.Loader.ready('Skeleton', callback)` passes the class to the callback once registered.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

Parameters include `count` (1–20 shapes), `size` (height step), `width` and `height` (comma-separated values, one per shape, as percentages or Framework dimensions such as `d2`), `animation` (default `pulse`, or `wave` or `none`), and `variant` (`text`, `circle`, `square`, or `rounded`). Set `type: 'icon'` for a square shape. The container receives `aria-hidden="true"` automatically. The component dispatches no events.

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-skeleton` |
| Parts | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| Modifiers | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these variables to customize the component. Like attributes, their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component itself (`.sf-skeleton`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-skeleton-background-color` | Placeholder bars and shapes. | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | Highlight that sweeps along a bar in the wave animation. | `var(--sf-surface-container-active)` (varies by animation) |
| `--sf-skeleton-radius` | Bar corners. Circles stay round. | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | Gap between repeated bars. Text lines stack without this gap. | `0` |
| `--sf-skeleton-animation-duration` | Duration of one pulse or wave. | `calc(var(--sf-duration-slow) * 3)` (varies by animation) |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change in any release, so avoid setting them in project styles. Defaults come from the base block rule (`.sf-skeleton`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | Unset. Modifiers set it, for example `.sf-skeleton-text`: `calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | Unset. Modifiers set it, for example `.sf-skeleton-text--size-1`: `var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | Unset. Modifiers set it, for example `.sf-skeleton-text--size-1`: `var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | Unset. Modifiers set it, for example `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | Unset. Modifiers set it, for example `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## See also

- [Spinner](/en/components/feedback/spinner/)
- [Placeholder](/en/components/feedback/placeholder/)
- [Skeleton smart component](/en/smart/feedback/skeleton/)
