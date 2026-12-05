---
title: "Progress scale"
description: "Show measured progress in ten percentage segments or a level with two to ten segments."
---

# Progress scale

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

A progress scale uses ten segments for the completed percentage, or two to ten segments for a level when `steps` is set. Use it when large increments are easier to read, for example for profile completion, preparation stages, or storage usage. For continuous upload progress, use a [progress bar](/en/smart/feedback/progress-bar/).

The element uses the [progress scale classes](/en/components/feedback/progress-scale/). You can use the same classes for static markup without JavaScript.

## Example

:::example {id="smart-components/progress-scale/overview" label="Profile completion and disk usage"}
:::

## Markup

Give the scale a value and an accessible name:

```html
<sf-progress-scale label="Profile completion" value="40"></sf-progress-scale>
```

`value` is the percentage complete, from `0` to `100`. Out-of-range values are clamped. The filled segment count rounds down: `41` fills four segments and the fifth fills at `50`. The label and `aria-valuenow` retain the exact value.

## Variants

### Value label

`show-text` • [reference](#attributes)

`show-text` (enabled by default) shows the percentage. Use `show-text="false"` to display only the scale.

:::example {id="smart-components/progress-scale/show-text" label="With and without the label"}
:::

### Status

`status` • [reference](#attributes)

`status` accepts `neutral` (gray), `info`, `success`, `warning`, and `error`. Without a status the segments use the primary theme color. Use `warning-at` and `error-at` for percentage thresholds. For example, a disk that is 83% full with `warning-at="80"` shows a warning. The application sets the thresholds and the component compares the value.

:::example {id="smart-components/progress-scale/status" label="Progress scale statuses"}
:::

### Size

`size` • default `1` • [reference](#attributes)

`size` accepts `1/3`, `1/2`, `1`, `2`, or `3`.

:::example {id="smart-components/progress-scale/sizes" label="Progress scale sizes"}
:::

### Inline with text

`line` • [reference](#attributes)

In a table cell or row of fields, set `line` (`1/2`, `1`, or `2`) to align the scale and value in a single text line at the corresponding form size.

:::example {id="smart-components/progress-scale/line" label="Inline with text"}
:::

### Level

`steps` • [reference](#attributes)

Set `steps` from 2 to 10 to show a level. With `steps="5"` and `value="80"`, four segments light up, the end label shows “4 of 5,” and a screen reader announces 4 of 5. The segment count rounds down. Supply `value-text` for a descriptive level such as “Good” for password strength.

:::example {id="smart-components/progress-scale/level" label="Five-segment level"}
:::

## Behavior

### Update from a script

Update `value` to change the scale without rebuilding it. Read the current value from `value`.

:::example {id="smart-components/progress-scale/steps" label="Profile steps" preview=sandbox}
:::

## Accessibility

- The scale has `role="progressbar"` with values from `0` to `100`. Set `label` to tell users what it measures.
- `value-text` replaces the number with wording such as “90% used, 2 GB remaining” when a percentage alone is unclear.
- Convey warnings in `value-text` or nearby text as well as through color.
- The scale does not receive focus or announce changes automatically. Announce important transitions such as completion with separate `role="status"` text.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `line` | string | empty | empty, `1/2`, `1`, `2` | Fits a line of text at this size in a table cell or field row, preserving the row height. |
| `value` | number | `0` | 0 to 100, pattern `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `steps` | number | — | 2 to 10 | Level out of N (C185 (5)). Draws 2–10 segments and lights the number reached, rounded down (80% of 5 lights 4). Without this setting, the scale draws ten segments and shows a percentage below the track. With it, the value appears at the end as “4 of 5” or the label supplied in `value-text`. `aria-valuemax` and `aria-valuenow` count steps. |
| `show-text` | boolean | true | — | — |
| `status` | string | empty | empty, `neutral`, `info`, `success`, `warning`, `error` | Semantic status. Empty (default) uses the primary theme color. Neutral is gray, as on sf-dot and sf-badge. Info, success, warning, and error use their respective roles. The legacy value primary still means the default. With warning-at or error-at, the more severe of the explicit status and reached threshold wins. |
| `warning-at` | number | — | 0 to 100 | Warning threshold as a percentage. At 83% disk usage with warning-at 80, the ring shows warning. The page sets the threshold and the component compares it. Unset means no threshold. |
| `error-at` | number | — | 0 to 100 | Error threshold as a percentage. At 83% disk usage with error-at 80, the ring shows error. The page sets the threshold and the component compares it. Unset means no threshold. When both thresholds are set, this must exceed warning-at. |
| `meter` | boolean | false | — | Displays a bounded quantity, such as used quota or disk usage, with role meter instead of progressbar. A meter always has a value and cannot be indeterminate. Appearance stays the same. |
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
| `getProgress()` | number | Returns the value as a number clamped to 0–100. Nonnumeric input is read as 0. |
| `setProgress(nextValue: number\|string)` | object | Sets the value attribute. Passing null or undefined removes it. |

### Events

The component has no events of its own. For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

### About this component

| | |
|:---|:---|
| Tag | `<sf-progress-scale>`, contract `smart.progress-scale` version `1.5.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a progress indicator. Supply a label or `aria-label`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-scale` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-scale` |

## See also

- [Progress scale](/en/components/feedback/progress-scale/) in class-based markup.
- [Progress bar](/en/smart/feedback/progress-bar/) for continuous progress.
