---
title: "Progress bar"
description: "Show progress when the completed portion of an operation can be expressed as a percentage."
profile: reference
---

# Progress bar

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

A progress bar shows how much of an operation is complete on a scale of 0 to 100 percent. Use a [spinner](/en/components/feedback/spinner/) for an operation with no known percentage or a [progress scale](/en/components/feedback/progress-scale/) to divide progress into stages.

## Example

:::example {id="components/progress-bar/basic" label="Progress with the value on the right"}
:::

## Markup

The example above shows the minimum markup. Inside `sf-progress-bar`, place the `sf-progress-bar-main` track containing the `sf-progress-bar-progress` fill.

- Set `data-value` to a number from 0 to 100. The component script sets the fill width and accessibility attributes. Without the script the bar remains empty.
- The block and track occupy the full row width. A number on the right reduces the track width by exactly the space the number needs.
- When a value position is set, the script writes the percentage to `sf-progress-bar-text`. Leave the number out of the markup.
- All bars use the same neutral track fill with rounded ends at every thickness.
- Use `data-meter="true"` to display a bounded quantity (`role="meter"`), such as storage space or quota used. The total is always known for a meter, so `data-indeterminate` has no effect when `data-meter="true"`.
- Set the bar’s name with `data-label`. Use `data-value-text` to replace the number in the screen reader announcement, for example “3 of 5 files.”

## Variants

### Status

Status sets the fill color. Without a status attribute the fill uses the primary theme color. The `data-tone` attribute accepts `neutral` (gray, as on dots and badges), `info`, `success`, `warning`, and `error`. The script applies the corresponding `sf-progress-bar--<status>` class and removes the others. Set the attribute to change status.

:::example {id="components/progress-bar/status" label="Progress bar statuses"}
:::

### Size

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` • [class reference](#classes)

Five size steps, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1`, `sf-progress-bar--size-2`, and `sf-progress-bar--size-3`, change the track thickness and the number’s font size. Without a size class the script applies step `1`.

:::example {id="components/progress-bar/sizes" label="Progress bar sizes"}
:::

### Value position

Use `data-position` to place the text. With `top`, the name and number appear at opposite ends of a row above the bar. With `inline-end`, the number appears after the track. With `none`, only the bar appears. Text always sits outside the track. Show the number when the exact value matters.

:::example {id="components/progress-bar/position" label="Value position"}
:::

## States

### Unknown amount of work

`sf-progress-bar--indeterminate` • [class reference](#classes)

While the total amount of work is unknown, set `data-indeterminate="true"`. The script applies `sf-progress-bar--indeterminate`, a fill segment moves along the track, and the number stays hidden. Once the total is known, remove the attribute and set `data-value`. The same bar now fills to that value. With reduced motion enabled, the segment stays still.

:::example {id="components/progress-bar/indeterminate" label="Unknown amount of work"}
:::

### Paused state

`sf-progress-bar--paused` • [class reference](#classes)

Set `data-paused="true"` when work has stopped. The script applies `sf-progress-bar--paused` and freezes the moving segment on an indeterminate bar. A paused bar uses the warning color unless a more severe status applies (`error` retains its error color). A screen reader announces “35%, paused” without a custom `data-value-text`. Add adjacent text explaining why work stopped and how to resume it.

:::example {id="components/progress-bar/paused" label="Paused operation"}
:::

## Accessibility

- The script sets `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"`, and `aria-valuenow` on the block and keeps them in sync with the value.
- Provide a name using `data-label` (for example, “Uploading report”) or link to a visible label with `aria-labelledby`. Without a name, screen readers announce only a number, making it difficult to distinguish multiple bars.
- When the percentage alone is unclear, set `data-value-text`. The script uses it for `aria-valuetext`.
- Give a region that is waiting for the operation `aria-busy="true"` until the operation completes.

## JavaScript

On page load the script finds `.sf-progress-bar` blocks and renders them from their attributes. To update a rendered bar, call `SF.ProgressBar.setState(element, state)`. The fields `value`, `status`, `textPosition`, `size`, `label`, `valueText`, `indeterminate`, `paused`, and `meter` correspond to the attributes. `SF.ProgressBar.getState(element)` returns the current field values. Both functions accept the block or one of its descendants.

:::example {id="components/progress-bar/update" label="Change the value from a script"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

The component registers a `ProgressBar` class that builds a bar from parameters. `SF.Loader` is available by the time the `sf-loader-init` event fires on `window`. `SF.Loader.ready('ProgressBar', callback)` passes the class to the callback once registered.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: 'Loading report'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

Parameters: `value`, `size` (`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused`, and `meter`. The component dispatches no events.

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-progress-bar` |
| Parts | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| Modifiers | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| Sizes | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these variables to customize the component. Like attributes, their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component itself (`.sf-progress-bar`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-progress-bar-fill-color` | Fill color. When unset, the fill uses the primary theme color or the color of the current status. | `var(--sf-primary)` (varies by status) |
| `--sf-progress-bar-track-color` | Track beneath the fill. | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | Track thickness. | `var(--sf-a8)` (varies by size) |
| `--sf-progress-bar-radius` | Corners of the track and fill. | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | Visible percentage. | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | Gap between the track and percentage. | `var(--sf-space-1/3)` (varies by size) |
| `--sf-progress-bar-track-size` | Intrinsic track width in the inline layout (64 when unset). The number sits beside the track. | `var(--sf-d6)` (varies by inline layout) |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change in any release, so avoid setting them in project styles. Defaults come from the base block rule (`.sf-progress-bar`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-progress-bar--font-size` | Unset. Modifiers set it, for example `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | Unset. Modifiers set it, for example `.sf-progress-bar--size-1`: `var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | Unset. Modifiers set it, for example `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | Unset. Modifiers set it, for example `.sf-progress-bar.sf-progress-bar--inline`: `var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | Unset. Modifiers set it, for example `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | Unset. Modifiers set it, for example `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | Unset. Modifiers set it, for example `.sf-progress-bar--size-1 .sf-progress-bar-main`: `var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | Unset. Modifiers set it, for example `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | Unset. Modifiers set it, for example `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## See also

- [Progress scale](/en/components/feedback/progress-scale/)
- [Spinner](/en/components/feedback/spinner/)
- [Progress bar smart component](/en/smart/feedback/progress-bar/)
