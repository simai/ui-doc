---
title: "Progress scale"
description: "Show progress in ten segments, one for every ten percentage points."
profile: reference
---

# Progress scale

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

A progress scale divides an operation into ten segments, one per ten percentage points. Use it when a continuous bar would be too abstract, such as for profile completion or setup steps. For a smoothly changing value, use a [progress bar](/en/components/feedback/progress-bar/). With `data-steps`, the scale displays a level in 2–10 segments, such as “4 of 5.”

## Example

:::example {id="components/progress-scale/basic" label="Scale at 60 percent"}
:::

## Markup

Start with one empty `sf-progress-scale` block and its attributes. The script builds the `sf-progress-scale-container` with ten `sf-progress-scale-block` segments and an `sf-progress-scale-text` label showing the percentage.

- Set `data-value` from 0 to 100. The filled segment count rounds down: 31% fills three segments, and the fourth fills at 40%.
- Use `data-meter="true"` for a bounded quantity (`role="meter"`) rather than task progress.
- Set size with `data-size` and status with `data-tone`. The script applies the matching `sf-progress-scale--size-*`, `sf-progress-scale--<status>`, and `sf-progress-scale--<multiple-of-ten>` classes and removes the others. Leave these classes to the script.
- Set `data-steps` from 2 to 10 to display that many segments (see [Level](#level)).
- `data-warning-at` and `data-error-at` set percentage thresholds. The first applies the warning color and the second the error color unless `data-tone` specifies a more severe status.
- `data-show-text="false"` hides the numeric label.
- Set the scale’s name with `data-label` and supply alternative wording for screen readers with `data-value-text`.

## Variants

### Status

Status sets the fill color of completed segments. Without a status attribute, they use the primary theme color. `data-tone` accepts `neutral` (gray), `info`, `success`, `warning`, and `error`.

:::example {id="components/progress-scale/status" label="Progress scale statuses"}
:::

### Level

`sf-progress-scale--level` • [class reference](#classes)

Set `data-steps` between 2 and 10 to show a level rather than a percentage. With `data-steps="5"` and `data-value="80"`, four segments light up, the label shows “4 of 5,” and a screen reader announces 4 of 5. Segment counts round down, as percentages do. Use `data-value-text` for a descriptive value such as “Good” for password strength. The script applies `sf-progress-scale--level` automatically.

:::example {id="components/progress-scale/level" label="Five-segment level"}
:::

### Size

The five `data-size` steps (`1/3`, `1/2`, `1`, `2`, and `3`) change the segment height and label font size. The number of segments stays the same. The default size is `1`.

:::example {id="components/progress-scale/sizes" label="Progress scale sizes"}
:::

### Inline with text

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` • [class reference](#classes)

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, and `sf-progress-scale--line-2` fit the scale into a line of text at the corresponding size step. The block takes the line height and the label sits to the right of the segments, preserving the height of table or list rows.

:::example {id="components/progress-scale/line" label="Progress scale inline with text"}
:::

## Accessibility

- The script sets `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"`, and `aria-valuenow` on the block. It hides the segment container with `aria-hidden="true"`.
- Set the name with `data-label` or link a visible label with `aria-labelledby`. Without a name, screen readers announce only the number.
- If a percentage is unclear, use `data-value-text` for a value such as “3 of 10 steps.” It becomes `aria-valuetext`.

## JavaScript

The script finds `.sf-progress-scale` blocks on page load and in subsequently inserted markup. Update a rendered scale with `SF.ProgressScale.setState(element, state)`. The fields `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt`, and `errorAt` correspond to the attributes. `SF.ProgressScale.getState(element)` returns the current values.

:::example {id="components/progress-scale/update" label="Change the value from a script"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

The component registers the `ProgressScale` class. `SF.Loader` is available by the time `sf-loader-init` fires on `window`. `SF.Loader.ready('ProgressScale', callback)` passes the class to the callback once registered.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: 'Profile completion'}});
  document.querySelector('#profile').append(scale.render());
}));
```

Parameters: `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt`, and `errorAt`. The component dispatches no events.

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-progress-scale` |
| Parts | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| Modifiers | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| Sizes | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these variables to customize the component. Like attributes, their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component itself (`.sf-progress-scale`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-progress-scale-fill-color` | Fill color for completed segments. When unset, they use the primary theme color or the current status color. | `var(--sf-primary)` (varies by status) |
| `--sf-progress-scale-track-color` | Unfilled segments. | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | Gap between the ten segments. | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | Corners of each segment. | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | Visible percentage. | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | Gap between the segments and the percentage. | `var(--sf-space-1/4)` (varies by size) |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change in any release, so avoid setting them in project styles. Defaults come from the base block rule (`.sf-progress-scale`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | Unset. Modifiers set it, for example `.sf-progress-scale--size-1/3`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | Unset. Modifiers set it, for example `.sf-progress-scale--size-1/3`: `var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | Unset. Modifiers set it, for example `.sf-progress-scale--size-1/3`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | Unset. Modifiers set it, for example `.sf-progress-scale--size-1/3 .sf-progress-scale-container`: `var(--sf-a4)` | `height` |

## See also

- [Progress bar](/en/components/feedback/progress-bar/)
- [Progress scale smart component](/en/smart/feedback/progress-scale/)
