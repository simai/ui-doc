---
title: "Featured icon"
description: "Highlight the subject of a card, status, or empty state with an icon on a colored background."
profile: reference
---

# Featured icon

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

A featured icon places an [icon](/en/components/content/icons/) on a colored background to introduce a card, section, status, or empty state. Use one at the start of a content block. An icon inside a line of text or button needs no separate background.

## Example

:::example {id="components/featured-icon/overview" label="Featured icon"}
:::

## Markup

The example above shows the minimal markup: `<span class="sf-featured-icon">` containing the `<i class="sf-icon">` icon.

- Without modifiers, the background is a gray `--sf-surface-container` circle with a muted `--sf-on-surface-variant` icon at size `1`. Primary and other colors are optional. Each modifier controls one aspect of the appearance.
- The gap between the icon and adjacent text is 12 px (`gap-1/2`), or 8 px on phones and in compact regions.
- The background element sets the icon’s size and color. Omit size classes on `sf-icon`.

## Variants

### Appearance

`sf-featured-icon--soft`, `sf-featured-icon--solid` • [Reference](#classes)

Choose `sf-featured-icon--soft`, the default soft tone, for most cards. Use `sf-featured-icon--solid`, a solid fill in the role color, for a single primary accent. Legacy `--medium`, `--light`, `--mid`, `--modern`, and `--elevated` use the soft tone, and `--dark` uses the solid fill. They work until 2027-01-01 and are recorded in `SF.deprecations`. The icon has no shadow.

:::example {id="components/featured-icon/tones" label="Soft tone and solid fill"}
:::

### Color

Select the role color: `primary` for the product theme, `neutral` for a neutral section, or `info`, `success`, `warning`, and `error` for statuses.

:::example {id="components/featured-icon/colors" label="Featured icon colors"}
:::

### Shape

`sf-featured-icon--circle`, `sf-featured-icon--square` • [Reference](#classes)

`sf-featured-icon--circle` is the default circular shape. `sf-featured-icon--square` rounds the corners with a radius appropriate to the size and works well on rectangular cards.

:::example {id="components/featured-icon/shapes" label="Round and square backgrounds"}
:::

### Size

Sizes `1/3`, `1/2`, `1`, `2`, and `3` adjust the padding, icon size, and square corner radius together. Choose the size of the adjacent heading.

:::example {id="components/featured-icon/sizes" label="Featured icon sizes"}
:::

## Accessibility

- If adjacent text conveys the meaning, hide the entire background element with `aria-hidden="true"`.
- Give a meaningful standalone icon `role="img"` and a short name via `aria-label`. Keep its inner `sf-icon` hidden.
- Pair status colors with a label or adjacent text.
- In high-contrast mode the background uses the system background color with a border in the text color.

:::example {id="components/featured-icon/accessibility" label="Decorative and meaningful icons"}
:::

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-featured-icon` |
| Modifiers | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| Sizes | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads these internal variables and its modifiers set them. The table shows how they affect its appearance. Their names and structure may change. Use shared tokens to style a project and a smart component’s template to customize its internal presentation (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-featured-icon`). Only modifiers set variables with no base value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## See also

- [Icons](/en/components/content/icons/)
