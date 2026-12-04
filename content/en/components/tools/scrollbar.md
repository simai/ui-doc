---
title: "Scrollbar"
description: "Scrollable regions share a scrollbar that appears during scrolling and hides when idle. Its space stays reserved."
profile: reference
---

# Scrollbar

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Every scrollable region in SIMAI Framework automatically gets the same scrollbar. The scrollbar is 14 px wide: 4 px between the content and the thumb, a 6 px thumb, and 4 px to the region’s edge. The track is transparent, and the thumb has rounded ends. It uses the surface’s border color (`--sf-outline`) and takes the surface’s secondary text color while held. The region reserves space for the scrollbar so text stays in place when it appears or hides.

By default, the scrollbar appears when the region scrolls, the pointer approaches its edge, or focus is inside it. It also appears once when the region first appears. It hides after one second of inactivity. Touchscreens and forced-colors mode use the system scrollbar. Firefox uses the same color and hiding behavior but determines its own scrollbar width.

`sf-scrollbar` wraps one `sf-scrollbar__viewport`. It gives the viewport a keyboard focus stop and an accessible name, fades edges where more content is available, and maps `data-mode` keywords to scrollbar classes.

## Example

:::example {id="components/scrollbar/overview" label="Scrollable list"}
:::

## Markup

The example above shows the minimum markup: an `sf-scrollbar` root with an `sf-scrollbar__viewport` direct child containing the content.

- Set the height in the surrounding layout, or the width for horizontal scrolling. The content scrolls within that space.
- Only the direct `sf-scrollbar__viewport` child scrolls.
- Give the region an accessible name with `aria-label` or `aria-labelledby`.

## Variants

### Scrollbar appearance

Apply classes to the scrollable region and combine them as needed. On an `sf-scrollbar` wrapper, list the corresponding keywords in `data-mode`, separated by spaces, as in `data-mode="thin flush"`.

| Class | `data-mode` keyword | Effect | Where to use it |
|:---|:---|:---|:---|
| `scrollbar-always` | `always` | Always visible | Tables, logs, code, and long feeds |
| `scrollbar-thin` | `thin` | 2 px wide, expanding to 6 px at the edge | Side navigation and tables of contents |
| `scrollbar-flush` | `flush` | Removes the gap at the outer edge | Borderless regions at the edge of a window or panel |
| `scrollbar-square` | `square` | Square ends | Rectangular regions and media |
| `scrollbar-hidden` | `hidden` | Hides the scrollbar | Rows of chips or tabs with fading edges or arrows |

Use the defaults for menus, option lists, side panels, dialogs, bordered lists, text fields, and the page itself.

:::example {id="components/scrollbar/modes" label="Default, always, thin, and hidden scrollbars"}
:::

### Axis

Use `data-axis="horizontal"` for a horizontal strip. The viewport scrolls sideways, and the horizontal fade follows the writing direction.

:::example {id="components/scrollbar/horizontal" label="Horizontal scrolling"}
:::

## Usage

### Edge fade

When more content lies beyond an edge, the edge fades to indicate that the user can scroll further. The script marks these edges in `data-sf-scrollbar-more` (`start`, `end`, or `both`). The fade extends inward by `--sf-scrollbar-fade-size` (default `--sf-space-2`). An edge has no fade when the user reaches it or all the content fits. Set the size to `0px` to disable the fade for a region. The scrollbar sits beside the viewport, outside the fade.

### Legacy names

These names work until 2027-01-01. `SF.deprecations` records their use along with the replacement:

| Legacy name | Replacement |
|:---|:---|
| `data-mode="overlay"`, `data-mode="standard"` | Omit the attribute to use the default behavior. |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | Omit the class. The scrollbar hides automatically. |
| `scroll-subtle`, `scroll-bg-*`, color-specific `scroll-*` | Omit the class. The color comes from the surface. |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | Omit the class for rounded ends or use `scrollbar-square`. |
| `scroll-1…4`, `scroll-bg-1…4` | Omit the class for the standard width or use `scrollbar-thin`. |
| `scrollbar` class | Omit the class. Every scrollable region has a scrollbar. |

## Accessibility

- The `sf-scrollbar__viewport` region receives the `region` role and, if no tabindex is present, `tabindex="0"`. Its accessible name comes from its `aria-label` or `aria-labelledby`, then the wrapper’s `aria-label`, then “Scroll” in the page language. Users can scroll with the arrow keys, Page Up, Page Down, Home, and End.
- Avoid `scrollbar-hidden` when the scrollbar is the only indication of more content. Keep an edge of the clipped content visible.
- With reduced motion enabled, the scrollbar appears and hides without animation.

## JavaScript

The script finds `.sf-scrollbar` roots on page load and in markup added later. `SF.Scrollbar.init(target)` initializes roots inside `target`, and `SF.Scrollbar.destroy(root)` removes event handlers. The script writes `data-sf-scrollbar-overflow` (`true` when the content overflows) and `data-sf-scrollbar-more` on the root. The component emits no events.

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-scrollbar` |
| Parts | `sf-scrollbar__viewport` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads its own variables, and modifiers set their values. The table shows how these values affect its appearance. Component variables are internal and can change. To customize the project, use shared tokens. To change a smart component’s presentation more extensively, edit its template (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-scrollbar`). Only modifiers set variables without a default.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-scrollbar--fade-direction` | Set by modifiers, for example `.sf-scrollbar__viewport`: `to bottom` | `mask-image` |
| `--sf-scrollbar--fade-end` | Set by modifiers, for example `.sf-scrollbar__viewport`: `0px` | `mask-image` |
| `--sf-scrollbar--fade-start` | Set by modifiers, for example `.sf-scrollbar__viewport`: `0px` | `mask-image` |

## See also

- [Table of contents](/en/smart/navigation/contents/)
