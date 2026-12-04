---
title: "Steps"
description: "Show the stages of a linear process and the user’s current position."
profile: reference
---

# Steps

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Steps show a user’s progress through checkout, publication, setup, or another process by marking completed, current, and upcoming stages. Use them for three or more stages in a fixed order. Use [tabs](/en/components/navigation/tabs/) for sections without a required order. For numbered instructions such as “1. Open settings, 2. Click…,” use a [procedure](/en/components/content/procedure/). Its numbers resemble step markers without requiring `sf-steps` markup.

## Example

:::example {id="components/step/overview" label="Checkout steps"}
:::

## Markup

The [`sf-steps` smart component](/en/smart/navigation/steps/) renders the steps. The server can generate the same class-based markup. Within `sf-steps`, the `ol.sf-steps-container` list contains `li.sf-step` items. Each `sf-step-body` contains an `sf-step-marker` and `sf-step-content` with an `sf-step-container` label.

- Set the marker style (`sf-steps--marker-number` or `sf-steps--marker-dot`) and layout (`sf-steps--layout-row`, `-column`, or `-count`) on the `sf-steps` root.
- Use an `ol` with `role="list"` and an `aria-label` that names the process.
- Each step carries its `sf-step--state-<state>` class. Add `sf-step--passed` to steps before the current one to color their outgoing connectors. Give the current step `aria-current="step"`.
- Each step draws its own connector. Separate dividers are unnecessary.
- Mark the decorative marker with `aria-hidden="true"` and repeat the state as `sr-only` text inside the label.

## Variants

### Step state

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` • [reference](#classes)

Marker shapes distinguish states even without color. Completed steps use a filled checkmark, the current step a filled marker with a separated ring, upcoming steps an empty outline, errors an exclamation mark in the error color, and skipped steps a dashed outline. The smart component draws a loading indicator inside the marker for a running step. A 2 px primary-colored line connects steps up to the current one, followed by a thin line.

:::example {id="components/step/stages" label="Completed, skipped, error, current, and upcoming steps"}
:::

### Marker

`sf-steps--marker-number`, `sf-steps--marker-dot` • [reference](#classes)

Steps are numbered by default. Use dots for a simple status display or a compact card. They use the same filled, ringed, and outlined states.

:::example {id="components/step/markers" label="Numbers and dots"}
:::

### Layout

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` • [reference](#classes)

Use a row for three to six short steps. The column layout adds an `sf-step-text` line below the label for a date, time, or error explanation. In narrow spaces, the count layout shows “Step 2 of 5 · Shipping” above a progress bar. The smart component selects the layout by width with `layout="auto"`.

:::example {id="components/step/state-current" label="Column with a second line"}
:::

In the count layout, the root contains `sf-steps-count` above the hidden step list. Its `sf-steps-count-line` shows the position (“Step 2 of 4 ·”) and the current step label. Below it is a size 1/3 [progress bar](/en/components/feedback/progress-bar/).

:::example {id="components/step/count" label="Step 2 of 4"}
:::

### Size

`sf-steps--size-1/2`, `sf-step--size-1/2` • [reference](#classes)

Size 1 is the default and uses a 24 px marker. Use `1/2` for a narrow panel or dense interface, with a 20 px marker and smaller text. Markers match the line height for their size, so size 1 also uses a 20 px marker at compact density and on phones. Apply the class to both the root and each step.

:::example {id="components/step/sizes" label="Sizes 1/2 and 1"}
:::

## States

### Disabled

Use `sf-step--disabled` to dim the step and add `aria-disabled="true"`.

:::example {id="components/step/state-disabled" label="Disabled steps"}
:::

### Returning to a step

A step users can revisit is a native `button.sf-step-body.sf-step-control`. It highlights on hover and receives a keyboard focus ring. Keep the current step as plain content.

:::example {id="components/step/state-focus" label="Completed step as a button"}
:::

## Accessibility

- Use an ordered `ol` list with an `aria-label` and mark the current step with `aria-current="step"`.
- Include the state as `sr-only` text inside the label so it is available independently of the marker shape.
- Keep the screen heading and Back and Next buttons alongside the steps.
- The `sf-steps` smart component supports keyboard selection and dispatches `sf-steps-change`.

## Classes

**`sf-steps`**

| Element | Classes |
|:---|:---|
| Block | `sf-steps` |
| Parts | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| Modifiers | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| Sizes | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| Element | Classes |
|:---|:---|
| Block | `sf-step` |
| Parts | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| Modifiers | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| Sizes | `sf-step--size-1`, `sf-step--size-1/2` |

The class and variable lists come from the release stylesheet and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one requires advance notice in the change log, just as for an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-steps`) or any ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-steps-gap` | Gap between steps in a row. The connector stops this far before the next marker, matching the gap after the step label. | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | Connector between steps after the current one. | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | Label and number color for upcoming or skipped steps. | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | Outline of an empty marker for an upcoming or skipped step. | `var(--sf-outline)` |
| `--sf-steps-step-radius` | Step marker corner radius. | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | Current step marker ring (2 px with a 2 px gap). | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | Progress color for completed and current markers and the connector up to the current step. | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### Implementation

The remaining variables are internal. Modifiers set them and component parts read them. Avoid setting them in project styles because their names and behavior can change in any release. Defaults come from the base rule (`.sf-steps`, `.sf-step`). Only modifiers set variables without defaults.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | Unset. Set by modifiers such as `.sf-steps--marker-number .sf-step`: `var(--sf-step--marker)` | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## See also

- [Tabs](/en/components/navigation/tabs/)
- [Steps smart component](/en/smart/navigation/steps/)
