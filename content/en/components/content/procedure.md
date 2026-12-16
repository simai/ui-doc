---
title: "Procedure"
description: "Display numbered steps in reading order, each with its own content."
profile: reference
---

# Procedure

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

A procedure shows a sequence of actions from top to bottom, such as installation, configuration, or migration. Each step can contain paragraphs, lists, code, or other content. A circular number marker aligns with the first line of each step, with a line connecting it to the next marker. A CSS counter supplies the numbers and a pseudo-element draws the line. No JavaScript is required.

## Example

:::example {id="components/procedure/overview" label="Steps with a completed step"}
:::

## Markup

The example above shows the minimal markup: `<ol class="sf-procedure">` containing one `<li class="sf-procedure-step">` per step with `sf-procedure-title` and `sf-procedure-content`.

- Use `.sf-procedure` on a native `ol`. The component removes the default list markers and numbers the steps from 1.
- Use `.sf-procedure-step` on a native `li` for each step. The marker sits in the first column and the heading and content occupy the second.
- `.sf-procedure-title` is a short, optional heading centered alongside the marker. Without it, the first line of content appears next to the marker.
- `.sf-procedure-content` stacks step content in one column with text spacing and resets its block margins.

The connecting line reaches the start of the next step, keeping markers connected at any step height.

To show which screen a user has reached in a workflow, use [`sf-steps`](/en/components/navigation/step/). A procedure presents readable instructions. Its number looks like a `sf-steps` marker: a hollow circle as high as a text line (24 px, or 20 on phones and in compact regions).

The `content.steps` content block uses this component. `props.current` marks earlier steps as complete and the specified step as current. Set `props.layout` to `timeline` or `list`. See [Content blocks](/en/guide/layouts/content-and-data/content-types/).

## Variants

### Without a connector

`sf-procedure--list` • [Reference](#classes)

Use `sf-procedure--list` to remove the connecting line in a short list.

:::example {id="components/procedure/list" label="Short list of steps"}
:::

## States

A procedure can track the reader’s place. Use `sf-procedure-step--complete` to fill a completed step’s marker with the primary color and `sf-procedure-step--current` to outline the current step. Without these classes all markers are neutral.

:::example {id="components/procedure/states" label="Completed, current, and upcoming steps"}
:::

## Accessibility

Also mark the current step with `aria-current="step"` so screen readers can identify it. In forced colors mode the marker outlines and connecting line use `CanvasText`.
## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-procedure` |
| Parts | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| Modifiers | `sf-procedure--list` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-procedure`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-procedure-marker-background-color` | Step marker fill. The default is an unfilled circle like an sf-steps marker. Completed and current steps have their own fills. The legacy --sf-procedure-marker-background name remains available as a fallback until 2027-01-01. | `transparent` |
| `--sf-procedure-marker-color` | Number in an upcoming step marker, in the same hint text color as an sf-steps marker. A completed step shows a check mark. The current step shows its number in the on-primary color. | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | Color of the line to the next marker. | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | Width of the line between markers. | `var(--sf-px)` |
| `--sf-procedure-gap` | Gap between steps. | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | Gap between the marker and step content: 12 at all widths and densities, matching the gap between the marker and label in sf-steps. | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-procedure`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
