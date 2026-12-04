---
title: "Avatars"
description: "Represent a person, organization, or object with a photo, initials, or an icon."
profile: reference
---

# Avatars

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

An avatar helps users recognize a person, organization, or system object by its photo, initials, or icon. It represents an identity. Wrap it in a link or button to make it interactive.

## Example

:::example {id="components/avatars/overview" label="Avatars next to names"}
:::

## Markup

The example above shows the minimal markup: an element with the block class `sf-avatar`, a content variant, and a size class (`sf-avatar--size-1`).

- Use one of three kinds of content: a photo `<img class="sf-avatar-image">`, initials with `sf-avatar--text`, or an icon `sf-icon` with `sf-avatar--placeholder`.
- The component sets size, shape, and colors. Use `flex items-cross-center content-main-center` utilities to center the content.
- If a visible name accompanies the avatar, hide the avatar from assistive technology (`aria-hidden="true"` on the avatar and `alt=""` on the photo).
- Make the avatar a link or button only when it navigates or performs an action, such as opening a profile: `<a class="sf-avatar">` or `<button class="sf-avatar">`.

## Variants

### Content

`sf-avatar--text`, `sf-avatar--placeholder` • [Reference](#classes)

A photo makes a person easiest to recognize. Use initials (`sf-avatar--text`) when you know the name but have no photo. Use an icon (`sf-avatar--placeholder`) for a guest or unknown object. Initials and icons use a neutral fill.

:::example {id="components/avatars/content" label="Photo, initials, and icon"}
:::

### Size

The `1/4`, `1/3`, `1/2`, `1`, `2`, and `3` scale aligns avatars with controls of the same size. Choose a size based on density: `1/2` or `1` for a list or table and `2` or `3` for a profile card.

:::example {id="components/avatars/sizes" label="Avatar sizes"}
:::

### Match the line height

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` • [Reference](#classes)

Use `sf-avatar--line-1/2`, `sf-avatar--line-1`, or `sf-avatar--line-2` instead of a size class to match the line height of text at the same size. This works inside a sentence, comment, or table cell.

:::example {id="components/avatars/line" label="Avatar at text line height"}
:::

### Shape

`sf-avatar--square` • [Reference](#classes)

Use a circle for a person. Use `sf-avatar--square` to round the corners with the control radius for organizations, applications, and other objects where a circular profile photo would be misleading.

:::example {id="components/avatars/shapes" label="Round and square avatars"}
:::

### Status

`sf-online-indicator--online`, `sf-online-indicator--offline` • [Reference](#classes)

The `sf-online-indicator` indicator in the corner shows availability: `sf-online-indicator--online` for online and `sf-online-indicator--offline` for offline. The `sf-avatar-badge sf-avatar-badge--company` badge identifies an associated organization. Match the indicator and badge size (`--size-1/4` through `--size-3`) to the avatar size. Position them with `relative` on the avatar and `absolute bottom-0 inline-end-0` on the indicator. The indicator conveys status through color alone and the avatar is hidden from assistive technology. Add visible text such as “Anna Bell — online.”

:::example {id="components/avatars/status" label="Status"}
:::

### Count and dot

Place an unread count or new-item dot directly inside the avatar. Use `<span class="sf-badge sf-badge--anchored" data-count="3"></span>`, or the same element with `data-dot`, as a direct child of `sf-avatar`. The Framework positions it automatically. The badge center sits at the top end of the avatar (right in left-to-right text, left in right-to-left text). On a round avatar it sits on the circumference at 45°; on a square `sf-avatar--square` avatar it sits at the equivalent point on the rounded corner. The status indicator stays at the bottom end so both remain visible.

:::example {id="components/avatars/badge-sizes" label="Count and dot"}
:::

Badge size depends on avatar size.

| Avatar size | Count | Dot | Ring |
|:---|:---|:---|:---|
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | Shown as a dot | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | Shown as a dot | 8px | 2px |
| `sf-avatar--size-1` | 16px high | 10px | 2px |
| `sf-avatar--size-2` | 20px high | 12px | 2px |
| `sf-avatar--size-3` | 24px high | 14px | 2px |

Values assume a 16px root font size. Small avatars (`1/4`, `1/3`, `1/2`) show a dot because digits would be hard to read. The accessible name and tooltip retain the count. One digit fits in a circle. Two or three digits expand the badge horizontally. Values above `data-cap` (default `99`) display as `99+`.

:::example {id="components/avatars/badge-kinds" label="Threshold and dot"}
:::

The digits and dot are hidden from assistive technology. The badge script appends a localized phrase to the avatar’s `aria-label`, for example “Anna Bell, 3 unread” or “Anna Bell, new.” Count labels follow the page language’s plural rules for values such as 1, 3, 5, 21, 101, and 120. The name always includes the exact count: if the badge displays `99+`, the name can still say “Anna Bell, 120 unread.” At `0`, the badge disappears and the original name returns. Customize the wording with `data-label`. See [Badge on an anchor](/en/components/feedback/badges/#anchored-badge).

A ring in the surrounding surface color separates the badge from the avatar. On raised Framework surfaces, including dropdowns, context menus, submenus, admin menu panels, drawers, popovers, modal dialogs, and toasts, the ring automatically matches the surface in either theme. Set `--sf-badge-ring-color` for a custom surface.

### Label

Use `sf-avatar-label-group` to place a name (`sf-avatar-label-group-title`) and a second line (`sf-avatar-label-group-text`) next to the avatar inside `sf-avatar-label-group-container`. Match group size `sf-avatar-label-group--size-*` to the avatar size to coordinate text and spacing.

:::example {id="components/avatars/label" label="Labeled avatar"}
:::

### Group

`sf-avatar-group--size-xs` • [Reference](#classes)

Use `sf-avatar-group` for a stack of participants. Avatars overlap inside `sf-avatar-group-avatars`. Set the overlap with `sf-avatar-group--size-xs`, `--size-sm`, or `--size-md`. Add a `sf-add-button` wrapper around an outline icon button to end the group with an Add action.

:::example {id="components/avatars/group" label="Avatar groups"}
:::

### Card

`sf-avatar-card--square`, `sf-avatar-card--portrait` • [Reference](#classes)

Use `sf-avatar-card` to show a large photo with a name (`sf-avatar-card-title`) and a line of text (`sf-avatar-card-row`) below it. Use `sf-avatar-card--square` for a 1:1 image and `sf-avatar-card--portrait` for 9:16. Utilities set the card surface and padding.

:::example {id="components/avatars/cards" label="Card"}
:::

### Initials color

For initials only, use `.sf-avatar--text.sf-hue-<name>` with any of the sixteen [static palette](/en/guide/colour/palettes/#static-palette) hues. The muted fill and legible foreground come from the hue’s `--sf-hue-container` and `--sf-on-hue-container` roles in either theme. Images and placeholders keep their appearance, and `--sf-avatar-background-color` and `--sf-avatar-color` retain priority. See the [smart avatar](/en/smart/content/avatar/#initials-color) page for selecting a color from a name on the server.

:::example {id="components/avatars/tones" label="Eight colors for initials"}
:::

## States

### Focus

The avatar link `a.sf-avatar` and avatar button `button.sf-avatar` show a thin accent border on hover and a focus ring on `:focus-visible` when users tab to them. The example uses `focus-visible`, which the CSS handles like `:focus-visible`.

:::example {id="components/avatars/state-focus" label="Focused avatar link"}
:::

## Accessibility

- Give a meaningful photo descriptive `alt`. If the name appears next to it, use `alt=""`.
- Hide initials, icons, indicators, and badges from assistive technology when adjacent text already conveys their meaning.
- Convey status in text as well as through the indicator color. For example, write “online” next to the avatar or include it in the link’s accessible name.
- Give an avatar link an accessible name with `aria-label` or visible text, such as “Profile: Anna Bell.”
- Use `role="group"` with a group name and count, such as “Participants: 3.” Give each avatar `role="img"` and the participant’s name in `aria-label`, as the smart component does.
- The indicator, badge, and group stack use logical positioning and mirror in right-to-left layouts.

## Classes

**`sf-avatar`**

| Item | Classes |
|:---|:---|
| Block | `sf-avatar` |
| Parts | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| Modifiers | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| Sizes | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| Item | Classes |
|:---|:---|
| Block | `sf-online-indicator` |
| Modifiers | `sf-online-indicator--away`, `sf-online-indicator--online` |
| Sizes | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| Item | Classes |
|:---|:---|
| Block | `sf-add-button` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-avatar`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-avatar-background-color` | Fill behind initials or a placeholder. A photo covers it. | `var(--sf-surface-container)`, depending on the variant |
| `--sf-avatar-color` | Color of the initials and placeholder icon. | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | Resting border color. Hover has its own color. | `transparent` |
| `--sf-avatar-border-width` | Border width on all sides. | `var(--sf-px)` |
| `--sf-avatar-radius` | Corner radius for both round and square variants. | `var(--sf-radius-circle)`, depending on the variant |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and structure may change in any release, so avoid setting them in projects. Defaults come from the base rules (`.sf-avatar`, `.sf-online-indicator`, `.sf-add-button`). Only modifiers set variables with no base value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | Unset. Set by modifiers, for example `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | Unset. Set by modifiers, for example `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | Unset. Set by modifiers, for example `.disabled .sf-avatar`: `transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | Unset. Set by modifiers, for example `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | Unset. Set by modifiers, for example `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | Unset. Set by modifiers, for example `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | Unset. Set by modifiers, for example `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | Unset. Set by modifiers, for example `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`: `var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | Unset. Set by modifiers, for example `.sf-avatar--size-1`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-avatar--glyph-size` | Unset. Set by modifiers, for example `.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | Unset. Set by modifiers, for example `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | Unset. Set by modifiers, for example `.sf-avatar--size-1`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | Unset. Set by modifiers, for example `.sf-avatar--square`: `var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | Unset. Set by modifiers, for example `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | Unset. Set by modifiers, for example `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | Unset. Set by modifiers, for example `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | Unset. Set by modifiers, for example `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | Unset. Set by modifiers, for example `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | Unset. Set by modifiers, for example `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | Unset. Set by modifiers, for example `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | Unset. Set by modifiers, for example `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `solid` | `border-style` |
| `--sf-avatar-badge--border-width` | Unset. Set by modifiers, for example `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | Unset. Set by modifiers, for example `.sf-avatar-badge--size-1`: `var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | Unset. Set by modifiers, for example `.sf-avatar-group .sf-avatar-group-avatars > *`: `var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | Unset. Set by modifiers, for example `.sf-avatar-group .sf-avatar--size-1/4`: `var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | Unset. Set by modifiers, for example `.sf-avatar-label-group`: `var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | Unset. Set by modifiers, for example `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | Unset. Set by modifiers, for example `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | Unset. Set by modifiers, for example `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | Unset. Set by modifiers, for example `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | Unset. Set by modifiers, for example `.sf-online-indicator--online`: `var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## See also

- [Avatar smart component](/en/smart/content/avatar/)
- [Avatars smart component](/en/smart/content/avatars/)
- [Tags](/en/components/content/tags/)
