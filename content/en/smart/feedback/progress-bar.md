---
title: "Progress bar"
description: "Show measured progress on a continuous bar from 0 to 100 percent."
---

# Progress bar

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.7]{variant=outline scheme=on-surface size=1/2}

Use a progress bar for a process with a known fraction complete, such as uploading a file, importing data, or running a check. Use a [spinner](/en/smart/feedback/spinner/) when the fraction is unknown or a [progress scale](/en/smart/feedback/progress-scale/) when larger increments are easier to read.

The element uses the [progress bar classes](/en/components/feedback/progress-bar/). These classes can also provide static markup without JavaScript.

## Example

:::example {id="smart-components/progress-bar/overview" label="Loading and completion"}
:::

## Markup

Supply a value and an accessible name:

```html
<sf-progress-bar label="Uploading files" value="40"></sf-progress-bar>
```

`value` is the percentage complete, from `0` to `100`. Out-of-range values are clamped. `label` names the operation, while `value-text` describes the value in words.

## Variants

### Status

`status` • default empty • [reference](#attributes)

Without `status`, the bar uses the primary theme color. The shared statuses are `neutral` (gray, as on dots and badges), `info`, `success`, `warning`, and `error`. The application sets completion or error status explicitly. For a bounded quantity, use `warning-at` and `error-at` to set thresholds (see [Meter](#meter)).

:::example {id="smart-components/progress-bar/status" label="Progress bar statuses"}
:::

### Size

`size` • default `1` • [reference](#attributes)

`size` sets the thickness. Steps `1/3` and `1/2` are 4 px thick, `1` (default) and `2` are 8 px, and `3` is 12 px. Ends are rounded and the thickness stays the same on phones.

:::example {id="smart-components/progress-bar/sizes" label="Bar thickness"}
:::

### Value position

`text-position` • default `none` • [reference](#attributes)

`text-position` sets the number’s position. Use `top` for a row above the bar with the label at the start and the number at the end, `inline-end` for the number after the track, or `none` (default) to hide it.

:::example {id="smart-components/progress-bar/text-position" label="Number beside the bar"}
:::

### Meter

`meter`, `warning-at`, `error-at` • [reference](#attributes)

Use `meter` for a quantity within known bounds, such as disk space or quota used. The bar looks the same, but screen readers announce a meter. Set percentage thresholds with `warning-at` and `error-at` to change color automatically, for example a warning at 80% and an error at 95%. With an explicit `status`, the more severe status wins.

:::example {id="smart-components/progress-bar/meter" label="Storage used"}
:::

## States

### Unknown amount of work

`indeterminate` • [reference](#attributes)

`indeterminate` indicates that work has started but its total size is unknown. A fill segment travels along the track and the component announces no number. Once the total is known, remove the attribute to fill the same bar from its value.

:::example {id="smart-components/progress-bar/indeterminate" label="Unknown amount of work"}
:::

### Paused state

`paused` • [reference](#attributes)

`paused` indicates that work has stopped. The bar uses the warning color and a screen reader announces, for example, “35%, paused.”

:::example {id="smart-components/progress-bar/states" label="Paused state"}
:::

## Behavior

### Update from a script

Update `value` as work proceeds. The component updates the bar and `aria-valuenow` without rebuilding it. If you know the completed and total amounts, call `chunk({done, total})`. The bar shows `done` as a percentage of `total` (default 100). Read the current value from `value`.

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', 'Files uploaded');
});
```

This example simulates an upload, dispatching `progress` and `load` and passing them to the bar via `chunk()`.

:::example {id="smart-components/progress-bar/upload" label="Upload progress" preview=sandbox}
:::

## Accessibility

- With `meter`, the bar uses `role="meter"` and screen readers announce a quantity.
- The bar uses `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"`, and the current `aria-valuenow`. Supply `label` to name the operation. Without it, a screen reader announces only the number.
- `value-text` replaces the number with wording such as “3 of 5 files uploaded” or “Check complete.”
- The bar does not receive focus. Screen readers do not announce every change, so announce completion or failure with separate `role="status"` text or an [alert](/en/smart/feedback/alert/).
- Mark the region awaiting results with `aria-busy="true"` until the process finishes.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `value` | number | `0` | 0 to 100, pattern `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `text-position` | string | `none` | `none`, `top`, `inline-end` | Percentage position: top places the label and value at opposite ends above the track, inline-end places the value after the track, and none hides it. The legacy values bottom and right map to top and inline-end until 2027-01-01. |
| `status` | string | empty | empty, `neutral`, `info`, `success`, `warning`, `error` | Semantic status. Empty (default) uses the theme primary color. Neutral is gray, as on sf-dot and sf-badge. Info, success, warning, and error use their corresponding roles. The legacy value primary still maps to the default. If warning-at or error-at is set, the bar uses the more severe of the explicit status and reached threshold. |
| `warning-at` | number | — | 0 to 100 | Percentage at which the bar switches to warning, for example 83% disk usage with `warning-at="80"`. No threshold applies when unset. |
| `error-at` | number | — | 0 to 100 | Percentage at which the bar switches to error. When both thresholds are set, this must be higher than `warning-at`. No threshold applies when unset. |
| `indeterminate` | boolean | false | — | The total amount of work is unknown. A segment moves along the track and no `aria-valuenow` is set. When the total becomes known, remove the attribute and the same bar fills once from its value. With reduced motion the segment stays still. |
| `paused` | boolean | false | — | Work is paused. The bar uses warning unless the status or threshold indicates an error. Without a custom `value-text`, a screen reader announces “35%, paused” (C34). Set this only when work has actually stopped. |
| `meter` | boolean | false | — | Displays a bounded quantity, such as used quota or disk usage, with role meter instead of progressbar. A meter always has a value and cannot be indeterminate. Appearance stays the same. |
| `inline` | boolean | false | — | Inline meter for a settings row, table cell, or list row end (C203, 2026-11-15). The track has its own width of 64, configurable with `--sf-progress-bar-track-size`. The number does not consume track space. Thickness stays 4 at every size, density, and viewport width. The value appears before the track, always visible (“72 %”), and takes the status color when a threshold is reached. `text-position` has no effect. Use with `meter`. Full-width bars follow C131. |
| `label` | string | empty | — | — |
| `value-text` | string | empty | — | — |
| `aria-label` | string | empty | — | — |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes on the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `chunk(args: object)` | object | The chunk action. |
| `getProgress()` | number | Returns the value attribute as a number, or 0 if missing, without clamping it. |
| `setProgress(nextValue: number\|string)` | object | Sets the value attribute. Passing null or undefined removes it. |
| `setTextPosition(nextValue: string)` | object | Sets text-position. Passing null or undefined removes it. |

### Events

The component has no events of its own. For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

### About this component

| | |
|:---|:---|
| Tag | `<sf-progress-bar>`, contract `smart.progress-bar` version `1.5.7` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a progress indicator. Supply a label or `aria-label`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-bar` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-bar` |

## See also

- [Progress bar](/en/components/feedback/progress-bar/) in class-based markup.
- [Progress scale](/en/smart/feedback/progress-scale/) for progress in ten steps.
- [Spinner](/en/smart/feedback/spinner/) for an unknown fraction complete.
- Recipes:  [Onboarding checklist](/en/recipes/progress/onboarding-checklist/)
