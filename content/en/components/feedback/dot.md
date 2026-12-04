---
title: "Status dot"
description: "Use a colored dot to show availability, activity, or an outcome."
profile: reference
---

# Status dot

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

A status dot uses color to indicate whether a person or service is available, work is in progress, or an operation has finished with a particular outcome. Use it in list rows or other places where a text [badge](/en/components/feedback/badges/) would take up too much space.

## Example

:::example {id="components/dot/basic" label="Dot beside a label"}
:::

## Markup

The example above shows the minimum markup: an `sf-dot` block containing one `sf-dot-item`.

- `sf-dot` is an inline container sized to the circle, with no outer padding. Set size, status, and shape on this container.
- Put the label inside `sf-dot` after `sf-dot-item`. The inline label gap is 12 px, or 8 px in a compact region or on a phone. Hide `sf-dot-item` from screen readers so they read the label.
- `sf-dot-item` draws the dot. Without it, the block is empty.
- Without a status class, the dot uses the primary color. The default size step is `1`.

## Variants

### Status

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` • [class reference](#classes)

Set the dot color with `sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, or `sf-dot--error`. Use `sf-dot--neutral` for no status. Choose a class that describes the item’s actual state. Without a modifier, the dot uses the primary theme color (`sf-dot--primary`). In the default theme this is the same blue as `info`, so use `info` when indicating status.

:::example {id="components/dot/tones" label="Dot statuses"}
:::

### Size

`sf-dot--size-1/4`, `sf-dot--size-1/3`, `sf-dot--size-1/2`, `sf-dot--size-1`, `sf-dot--size-2`, `sf-dot--size-3` • [class reference](#classes)

Six size steps control the diameter. Match the step of the adjacent text. A colored dot is always at least 6 px wide.

| Size step | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
|:---|:---|:---|:---|:---|:---|:---|
| Diameter, px | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="Dot sizes"}
:::

### Shape

`sf-dot--ring`, `sf-dot--hollow` • [class reference](#classes)

Shape reinforces the status color. The default solid dot marks a ready or enabled state or a general status. To mark the current item, use `sf-dot--ring`: a dot surrounded by a matching ring with a gap showing the background. Use `sf-dot--hollow` for an upcoming item or an away status. It draws an unfilled ring inside the same diameter. A hollow dot is gray unless a status sets its color.

:::example {id="components/dot/forms" label="Three dot shapes"}
:::

## Accessibility

- Color alone is insufficient. Add a visible label beside the dot and mark the decorative dot with `aria-hidden="true"`.
- Without a visible label, give the block `role="img"` and an accessible name via `aria-label`. Hide `sf-dot-item` with `aria-hidden="true"`.
- In forced colors mode the dot uses the system text color and a contrasting outline.

:::example {id="components/dot/label" label="Dots with accessible names"}
:::

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-dot` |
| Parts | `sf-dot-item` |
| Modifiers | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| Sizes | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

Modifiers set the internal variables the component reads. The table shows how these values determine its appearance. Their names and implementation can change. Use shared tokens to style a project or edit a smart component’s template for deeper customization (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-dot`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | Unset. Modifiers set it, for example `.sf-dot .sf-dot-item`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## See also

- [Badges](/en/components/feedback/badges/)
