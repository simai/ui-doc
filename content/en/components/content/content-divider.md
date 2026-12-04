---
title: "Divider"
description: "Separate adjacent content with a line that can include a label or buttons."
profile: reference
---

# Divider

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

A divider separates adjacent content or actions with a line. Use `<hr>` for a simple boundary between sections. Use this component for a vertical divider or a line with a button or label, such as “or” or a section name.

## Example

:::example {id="components/content-divider/overview" label="Horizontal divider"}
:::

## Markup

The example above shows the minimal markup: `<hr class="sf-divider sf-divider-horizontal">`.

- `sf-divider` sets the line color and width. The orientation class (`sf-divider-horizontal` or `sf-divider-vertical`) sets its direction.
- An empty horizontal divider is a continuous line. If it contains a label or buttons, the line extends on either side.
- The component has no JavaScript of its own.

## Variants

### Orientation

`sf-divider-horizontal` spans the width between blocks. Use `sf-divider-vertical` between items in a row to draw a vertical line that stretches to the row height. Add `role="separator"` and `aria-orientation="vertical"` to a vertical divider.

:::example {id="components/content-divider/orientation" label="Orientation"}
:::

### Label

`sf-divider-content--bold`, `sf-divider-content--small` • [Reference](#classes)

Use `sf-divider-content` to center small, muted text on the line, with no border. Text uses 14/20 typography, or 12/16 on phones and in compact regions. Use `sf-divider-content--bold` for a bold section name. Legacy names `sf-divider-content--small` and `sf-divider-content-border` draw the same plain label, which no longer has a border. They work until 2027-01-01 and are recorded in `SF.deprecations`.

:::example {id="components/content-divider/content" label="Labels on a divider"}
:::

### Buttons on a divider

`sf-divider-buttons` • [Reference](#classes)

`sf-divider-buttons` places regular [buttons](/en/components/actions/buttons/) (`sf-button`) and [icon buttons](/en/components/actions/icon-buttons/) (`sf-icon-button`) on the line. Use size 1/2 with `outline`. The gap is 8 px, or 4 px in a compact region. Legacy `sf-divider-button` buttons (with `--left`, `--right`, and `--solo`) work until 2027-01-01 and are recorded in `SF.deprecations`. Use `sf-button` for new markup. Editors use these buttons to insert or reorder blocks.

:::example {id="components/content-divider/buttons" label="Buttons on a divider"}
:::

### Block borders

`sf-divider sf-divider-borders` draws lines along the top and bottom edges over the content to highlight a strip without affecting its dimensions.

:::example {id="components/content-divider/borders" label="Block with top and bottom lines"}
:::

## States

### Focus

When users tab to a button on the line, its `:focus-visible` focus ring appears above the adjacent button. The example uses `focus-visible`, which the CSS handles like `:focus-visible`.

:::example {id="components/content-divider/state-focus" label="Focused button on a divider"}
:::

## Accessibility

- `<hr>` communicates a thematic break through its native semantics. Give a different divider element `role="separator"` if the boundary is meaningful. Decorative lines need no role.
- When a divider label repeats an obvious meaning such as “or,” you can hide the label (`aria-hidden="true"`) and name the divider with `aria-label`.
- Give an icon-only divider button `aria-label`. Put a pair of buttons in a named group.
- In high-contrast mode lines and borders use the system text color and the focus ring uses the highlight color.

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-divider` |
| Parts | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads these internal variables and its modifiers set them. The table shows how they affect its appearance. Their names and structure may change. Use shared tokens to style a project and a smart component’s template to customize its internal presentation (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-divider`). Only modifiers set variables with no base value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | `var(
      --sf-divider-borders--border-color, var(--sf-outline-variant) )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | Unset. Set by modifiers, for example `.sf-divider-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## See also

- [Accordion](/en/components/content/accordion/)
