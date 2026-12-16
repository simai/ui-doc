---
title: "Badges"
description: "Show a short status, category, or count next to an item."
profile: reference
---

# Badges

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

A badge displays a short status, category, or count next to an item. It supplements the main content. Use a button, filter, or [alert](/en/components/feedback/alerts/) for those functions. For a status without text, use a [status dot](/en/components/feedback/dot/).

## Example

:::example {id="components/badges/basic" label="Status badge"}
:::

## Markup

The example above shows the minimum markup. Nest `sf-badge-text` inside `sf-badge-text-container` inside `sf-badge`. Put an optional `sf-icon` inside `sf-badge-icon-container`.

- Give `sf-badge` one appearance class, one color class, and a size. Without appearance and color classes, the badge uses the secondary text color for its fill. The default size is `1/3`.
- Place text in `sf-badge-text`. It stays on one line and truncates with an ellipsis when space is limited.
- Place an optional icon before or after the text.

Additional badge classes:

- `sf-badge--line-text` matches the surrounding text. The badge takes the line height and the number takes the font size, without a separate size setting. A single digit forms a circle one line high.
- `sf-badge--disabled` styles a badge inside a disabled control, such as a selection card or menu item. It uses disabled colors in every appearance.
- `sf-badge--dot` shows a dot on an anchor without a number. Its size follows the anchor’s size step.
- `sf-badge-spinner` replaces the icon with a spinner while work is in progress, keeping the badge the same size.

## Variants

### Appearance

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [class reference](#classes)

The default badge has a subdued gray `neutral` fill, including when no appearance class is set. Use `sf-badge--tonal` with a role or status to tint the fill. Use `sf-badge--outline` for a border-only badge next to a heading, such as a version or type. The solid `sf-badge--main` fill is reserved for an attention count with error status (`sf-badge--main sf-badge--error`). With any other color, `main` renders as tonal.

:::example {id="components/badges/types" label="Badge appearances"}
:::

### Color

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [class reference](#classes)

Use a theme role (`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--tertiary`, or `sf-badge--on-surface`) or a status (`sf-badge--info`, `sf-badge--success`, `sf-badge--warning`, or `sf-badge--error`). Choose a status based on its meaning. The `on-surface` role has no tonal appearance.

:::example {id="components/badges/overview" label="Badge colors by appearance"}
:::

### Palette colors

`sf-badge--<hue>` • [class reference](#classes)

For data-driven colors, such as catalog sections or project labels, use only
the [static palette](/en/guide/colour/palettes/#static-palette) through a
hue class: `sf-badge--teal`, `sf-badge--pink`, `sf-badge--violet`, and so on for
any of the sixteen names from `red` to `gray`. The class sets the background to
tone 50 at fill step 24 (`--sf-teal-50--alfa-24`) and the text to
`--sf-on-surface`, so the badge stays legible in light and dark themes. Avoid
custom color codes such as `#00838f`. Use status classes for meanings such as
success or error; a hue has no effect when a status class is present. See the
HTML tab for markup.

:::example {id="components/badges/palette" label="Badges with palette colors"}
:::

### Size

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [class reference](#classes)

The three sizes, `sf-badge--size-1/3`, `sf-badge--size-1/2`, and `sf-badge--size-1`, are 24, 28, and 32 px high on both desktop and phones. Font size, padding, and icon size scale together. At a given size, `tonal`, `outline`, and `main` badges align at the same height. Match the size of the surrounding controls. For a single-digit counter, add `sf-badge--figure` to make its width equal its height and create a circle.

:::example {id="components/badges/sizes" label="Badge sizes"}
:::

Text uses `--sf-space-1/2` of padding from the edge: 12 px on desktop and 8 px on phones, following the spacing scale. The compact `sf-badge--tight` variant has its own padding.

:::example {id="components/badges/tight" label="Compact and regular badges"}
:::

### Inline with text

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [class reference](#classes)

`sf-badge--line-1/2`, `sf-badge--line-1`, and `sf-badge--line-2` align a badge with text at the corresponding size step. The badge takes the line height, and its label uses a font size one step smaller with no extra vertical padding. This preserves the height of table rows and rows of fields.

:::example {id="components/badges/line" label="Badge inline with text"}
:::

### Icons

An icon in `sf-badge-icon-container` sits at the logical start or end of the badge and takes its size and color. Supply full text in `sr-only` for icon-only badges and abbreviated counts. With `sf-badge--icon-only`, the badge becomes square and shows just the icon. The hidden text supplies its name.

:::example {id="components/badges/icons" label="Badges with icons"}
:::

### Anchored badge

Place a counter or dot inside an anchor. The Framework positions it automatically, with no positioning utilities. Use an `sf-avatar`, an `sf-icon-button`, or an `sf-badge-anchor` wrapper around an icon or any other element. The badge must be a direct child of the anchor:

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

The badge center sits at the top end of the anchor (right in left-to-right text, left in right-to-left text). On a round anchor it sits on the circumference at 45°, on a rounded anchor at the corresponding point of the corner arc, and on a square anchor at the corner itself. The badge overlaps the anchor and extends beyond it by at most half its own size. An avatar’s status indicator stays at the bottom end.

:::example {id="components/badges/anchored" label="Anchored badge"}
:::

Wrap an icon in `sf-badge-anchor`. The glyph text is its ligature, so keep the badge outside `sf-icon`. Choose `sf-badge-anchor--size-1/3`, `--size-1/2`, `--size-1`, `--size-2`, or `--size-3` (default `1`). Choose `sf-badge-anchor--square` (default), `--rounded` (control corner radius), or `--round`. The same wrapper can anchor a package element.

:::example {id="components/badges/anchor-wrapper" label="Icon wrapper"}
:::

| Attribute | Behavior |
|:---|:---|
| `data-count` | An integer. A zero (`0`), empty, or negative value hides the badge. |
| `data-dot` | A dot with no number indicates something new. It appears when `data-count` is absent. |
| `data-cap` | The threshold defaults to `99`. Larger counts appear as `99+`. |
| `data-label` | Custom wording. For a dot, supply its text equivalent. For a count, separate plural forms with `\|` and use `{count}` for the number, as in `{count} request\|{count} requests`. |

The `SF.AnchoredBadge` script observes badges, including those added or changed later. The page only needs to update attributes. Use `SF.AnchoredBadge.init(scope)` to process a subtree immediately or `update(badge)` for a single badge. One script runs per page regardless of how many elements load it. It updates the owner’s name only when necessary and avoids appending the phrase twice.

The anchor size step determines the badge size:

| Anchor size step | Counter | Dot | Ring |
|:---|:---|:---|:---|
| `1/4`, `1/3` | shown as a dot | 6px | 1px |
| `1/2` | shown as a dot | 8px | 2px |
| `1` | 16px high | 12px | 2px |
| `2` | 16px high | 12px | 2px |
| `3` | 16px high | 16px | 2px |

Values assume a 16px root font size. An icon button or wrapper uses its `--size-N` step. Avatars at `1/4`, `1/3`, `--line-1/2`, or `--line-1` use anchor step `1/3`. Avatars at `1/2` or `--line-2` use `1/2`. On `1/3` and `1/2` anchors a number appears as a dot, with the exact count in its accessible name and tooltip. Digits use tabular figures: one digit forms a circle, while two or three digits widen the badge.

An anchored counter or dot always uses the error color role to draw attention. In both themes it uses `--sf-error` for the fill and `--sf-on-error` for digits. Badge color classes have no effect on anchored badges.

A ring separates the badge from its anchor and matches the surface beneath it. An explicit `--sf-badge-ring-color` takes precedence. Otherwise the ring uses the raised Framework surface color of a dropdown, context menu, submenu, admin menu panel, drawer, popover, modal, or toast. It falls back to the page surface, `--sf-surface-page`. This works in both light and dark themes.

The [Avatar](/en/smart/content/avatar/), [Icons](/en/smart/content/icons/), and [Icon buttons](/en/smart/actions/icon-buttons/) smart elements render anchored badges from `badge-count`, `badge-dot`, `badge-cap`, and `badge-label`. In a [menu rail](/en/components/navigation/menu/#counters-and-rails), the row’s count moves onto its icon.

## Accessibility

- A badge is noninteractive text. It has no role and does not receive focus.
- Convey meaning in text, with color as reinforcement.
- Hide decorative icons with `aria-hidden="true"`. For an icon-only badge or an abbreviation such as “99+”, put the full text in `sr-only` and hide the visible part from screen readers.
- Give counts context, such as “3 new messages.” Use adjacent text or `sr-only`.
- An anchored badge supplies its own label. The digits and dot are hidden from screen readers, and the phrase is appended to the `aria-label` of the anchor or its enclosing link or button, as in “Alex Morgan, 3 unread.” A dot announces “new.” The accessible name always includes the exact count, even when the badge shows `99+`.
- If the value changes while the user is on the page, use `aria-live` or `role="status"` on the surrounding region to announce it.

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-badge` |
| Parts | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| Modifiers | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| Sizes | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these variables to customize the component. Like attributes, their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component itself (`.sf-badge`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-badge-background-color` | Badge fill. Overrides the hue class `sf-badge--<hue>`, which uses tone 50 at fill step 24. | `var(--sf-surface-container)` (varies by appearance, scheme, status, and hue) |
| `--sf-badge-color` | Text and icon color. Overrides the hue class `sf-badge--<hue>`, which uses `--sf-on-surface`. | `var(--sf-on-surface)` (varies by appearance, scheme, status, and hue) |
| `--sf-badge-border-color` | Border color, visible when the border has a width. At rest, the default tonal edge uses the graphic color only on surfaces that call for an edge, such as an inverse surface. The default width of 0 hides it. | `var(--sf-on-neutral-container-graphic)` (varies by appearance, scheme, and status) |
| `--sf-badge-border-width` | Border width on all sides, as a length. The border fits inside the badge dimensions by reducing its padding, so badges at the same size have the same height with or without a border. | `0` (varies by appearance) |
| `--sf-badge-radius` | Corner radius. | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | Inline text padding defaults to `--sf-space-1/2` at every size. `sf-badge--tight` (`sf-badge tight`) uses `--sf-space-1/3`. Single digits and class-based counters use `--sf-space-1/4` to stay circular. An icon-only badge (`sf-badge--icon-only`) uses its vertical padding on all sides to stay square. | `var(--sf-space-1/2)` (varies by size and tightness) |
| `--sf-badge-padding-block` | Padding above and below the text. | `var(--sf-ui-1/3--space-y-tightness-low)` (varies by size) |
| `--sf-badge-gap` | Gap between the icon and text. For a badge with a name and value, this is the space on either side of the separator, set to `--sf-space-1/3`. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | Color of the ring that separates a badge from its avatar, icon, or icon button anchor. Match the surface beneath the anchor. Framework surfaces (menus, lists, drawers, modals, and toasts) supply this value. Set it for custom surfaces. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | One-pixel separator between a name and a value in a single badge (“sf-wizard \| 1.5.3”). Uses the badge border color for outlined badges and `--sf-outline` for filled badges. | `var(--sf-outline)` (varies by appearance, scheme, and status) |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change in any release, so avoid setting them in project styles. Defaults come from the base block rule (`.sf-badge`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-badge--anchor-border` | Unset. Modifiers set it, for example `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | Unset. Modifiers set it, for example `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | Unset. Modifiers set it, for example `.sf-badge--outline`: `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--anchored`: `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | Unset. Modifiers set it, for example `.sf-badge:has(> .sf-badge-divider)`: `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | Unset. Modifiers set it, for example `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`: `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | Unset. Modifiers set it, for example `.sf-badge-anchor`: `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | Unset. Modifiers set it, for example `.sf-badge.sf-badge--tonal .sf-badge-text`: `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | Unset. Modifiers set it, for example `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | Unset. Modifiers set it, for example `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--line-box)` | `line-height` |

## See also

- [Status dot](/en/components/feedback/dot/)
- [Alerts](/en/components/feedback/alerts/)
- [Badges smart component](/en/smart/feedback/badges/)
