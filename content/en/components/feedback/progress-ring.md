---
title: "Progress ring"
description: "Show progress in a control-sized ring using CSS classes alone."
profile: reference
---

# Progress ring

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

A progress ring displays a value from 0 to 100 within the footprint of a control in a toolbar, list row, or around an avatar. The component uses CSS alone. Set the value with a variable on the block. For a ring that changes as work progresses, use the [Progress ring smart component](/en/smart/feedback/progress-ring/). It generates the same markup and manages the value, role, and name. For a long-running task in the page body, use a [progress bar](/en/components/feedback/progress-bar/).

## Example

:::example {id="components/progress-ring/basic" label="Ring with a percentage"}
:::

## Markup

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="Loading files"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring` defines the ring’s frame. Set `--sf-progress-ring--value` to a number from 0 to 100.
- `sf-progress-ring-indicator` draws the track and fill. Give it the role, value, and accessible name for screen readers.
- `sf-progress-ring-content` holds a percentage or image in the center. Hide the percentage from screen readers because the ring already announces its value. Put a nonbreaking space before the percent sign, as in “62 %.”
- Apply `sf-progress-ring-content--long` to a four-character value such as “100 %” to reduce the text size by one step.
- When the value changes, update both the variable and `aria-valuenow` on the page.

## Variants

### Size

`sf-progress-ring--size-1/4` … `sf-progress-ring--size-3` • [class reference](#classes)

The size steps follow the avatar scale. At each step, the ring occupies the same frame as the corresponding avatar and aligns with an avatar or icon button in a row. The center displays the percentage at size `2` and larger. At smaller sizes it stays empty and the ring’s accessible name conveys the value.

:::example {id="components/progress-ring/sizes" label="Six size steps"}
:::

### Status

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` • [class reference](#classes)

Status colors the fill using the shared status palette. Without a status, the fill uses the primary theme color. Set thresholds such as “warning at 80%” on the page. The ring does not infer status from the value.

:::example {id="components/progress-ring/status" label="Default color and five statuses"}
:::

## States

### Unknown value

`sf-progress-ring--indeterminate` • [class reference](#classes)

While the fraction complete is unknown, a spinner arc moves around the track. Omit `aria-valuenow` and the percentage in the center. With reduced motion enabled, the arc stops and the ring shows a stationary tinted track.

:::example {id="components/progress-ring/indeterminate" label="Preparing a report"}
:::

## Usage

### Avatar in the center

A ring around an avatar can indicate quota usage or profile completion without moving the image. Choose an avatar one size smaller than the ring (`sf-avatar--size-1` inside a size `2` ring) to fill the center with a 2 px gap to the line. For a bounded quantity such as storage used, set the role to `meter`. Use `progressbar` for task progress.

:::example {id="components/progress-ring/avatar" label="Avatar and storage usage"}
:::

## Accessibility

- Give `sf-progress-ring-indicator` the role `progressbar` for task progress or `meter` for a bounded quantity. Set `aria-valuemin="0"`, `aria-valuemax="100"`, and the current `aria-valuenow`. Omit `aria-valuenow` while the value is unknown.
- Provide a name using `aria-label` (for example, “Uploading files”) or reference a visible label with `aria-labelledby`. Use `aria-valuetext` for a spoken value such as “3 of 5 files.”
- Hide the percentage in the center with `aria-hidden="true"` so screen readers announce the value only once.
- Announce completion or errors separately with text in a `role="status"` region. Screen readers do not announce every value change.

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-progress-ring` |
| Parts | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| Modifiers | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| Sizes | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these variables to customize the component. Like attributes, their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component itself (`.sf-progress-ring`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-progress-ring-size` | Ring dimensions. When unset, the ring matches the control height for its size. | `var(--sf-ui-1--control-height)` (varies by size) |
| `--sf-progress-ring-line-width` | Line thickness. Accepts a unitless zero. | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | Gap between the line and the center content. Accepts a unitless zero. | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | Fill color. When unset, a status supplies its own color. | `var(--sf-primary)` (varies by status) |
| `--sf-progress-ring-track-color` | Track beneath the fill. | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | Percentage in the center. | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change in any release, so avoid setting them in project styles. Defaults come from the base block rule (`.sf-progress-ring`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-progress-ring--content-size` | Unset. Modifiers set it, for example `.sf-progress-ring .sf-progress-ring-content`: `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | Unset. Modifiers set it, for example `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
      (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## See also

- [Progress ring smart component](/en/smart/feedback/progress-ring/)
- [Progress bar](/en/components/feedback/progress-bar/)
- [Spinner](/en/components/feedback/spinner/)
- [Avatars](/en/components/content/avatars/)
