---
title: "Progress ring"
description: "Show progress as a control-sized ring in a panel or row, or around an avatar."
---

# Progress ring

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

A progress ring displays a value from 0 to 100 in the footprint of a control in a toolbar or sidebar, or around an avatar. For a long-running task in the page body, use a [progress bar](/en/smart/feedback/progress-bar/). For work with no known fraction complete, use a [spinner](/en/smart/feedback/spinner/).

The element uses the [progress ring classes](/en/components/feedback/progress-ring/). Use these classes for static markup without JavaScript.

## Example

:::example {id="smart-components/progress-ring/overview" label="File upload"}
:::

## Markup

The markup is a single `<sf-progress-ring>` with `label` and `value`. The page supplies both the value and the accessible name.

```html
<sf-progress-ring label="Uploading files" value="62"></sf-progress-ring>
```

- `value` is a percentage between 0 and 100. Out-of-range values are clamped.
- `label` names the operation. Without it, the ring uses `aria-label` on the element.
- `value-text` supplies wording such as “3 of 5 files,” which screen readers read instead of the percentage.
- `show-text` displays the percentage in the center starting at size `2`. At size `1` and below, the value appears on hover in a dark tooltip (“62 %”). Screen readers still read `aria-valuenow` and `aria-valuetext`. A four-character value (“100%”) uses text one step smaller. At size `2` in a compact region on a wide screen, that value also moves into the tooltip.
- The `content` slot replaces the percentage in the center. The space excludes the line and a 2 px gap on each side so the image stays clear of the stroke. An avatar one step smaller fits exactly (`size="1/2"` inside ring size `1`, `size="1"` inside ring size `2`).

## Variants

### Size

`size` • default `1` • [reference](#attributes)

`size` uses the shared size steps: `1/2`, `1` (default), and `2`. At each step the ring takes the same space as a matching icon button or avatar and aligns with it in a row.

:::example {id="smart-components/progress-ring/sizes" label="Three size steps"}
:::

### Status

`status` • default `neutral` • [reference](#attributes)

`status` expresses a shared meaning: `neutral` (default), `info`, `success`, `warning`, or `error`. The page specifies the status or threshold, for example “warning at 80%.” The ring does not infer it from the value alone.

:::example {id="smart-components/progress-ring/statuses" label="Five statuses"}
:::

### Progress and metered quantities

`meter` • [reference](#attributes)

Use `meter` for a bounded quantity such as quota usage. The role becomes `meter` instead of `progressbar`.

:::example {id="smart-components/progress-ring/meter" label="Quota with an avatar in the center"}
:::

## States

### Unknown value

`indeterminate` • [reference](#attributes)

Set `indeterminate` when work is in progress but its completed fraction is unknown. A spinner arc travels around the ring and no value is announced.

:::example {id="smart-components/progress-ring/indeterminate" label="Preparing with an unknown total"}
:::

## Behavior

### Set the value from a script

Update `value` as work proceeds. The ring updates its fill and `aria-valuenow`. The `chunk({done, total})` action sets `value` to `done` as a percentage of `total` (default
100) and returns `applied` or `refused`.

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', 'Files uploaded');
```

:::example {id="smart-components/progress-ring/upload" label="One file at a time" preview=sandbox}
:::

### Ring around an image

A ring around an avatar shows the fraction complete while keeping the image in place. The ring carries the role and value. Slotted content is its sibling so the image keeps its own name. For a ring inside a button, give the button an accessible name that includes the value.

```html
<button type="button" class="account" aria-label="Anna Kim, using 62% of quota">
  <sf-progress-ring value="62" meter label="Used">
    <sf-avatar slot="content" size="1/2" text="AK"></sf-avatar>
  </sf-progress-ring>
</button>
```

### Without JavaScript

For a ring whose value stays fixed after page load, use the same classes the component renders before its script starts. The `sf-progress-ring` block with size `sf-progress-ring--size-*` and status `sf-progress-ring--success`, `--warning`, `--error`, or `--info` takes the fraction from `--sf-progress-ring--value` (0 to 100). Inside, `sf-progress-ring-indicator` carries the `progressbar` role and value for screen readers. Optional `sf-progress-ring-content` text is hidden from screen readers. `sf-progress-ring--indeterminate` displays a wait with no known fraction.

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="Uploading files"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

For a class-based ring, update both the variable and `aria-valuenow` yourself. For changing progress, use `<sf-progress-ring>`.

:::example {id="smart-components/progress-ring/static" label="Class-based ring"}
:::

### Styling

Public variables include `--sf-progress-ring-size`, `--sf-progress-ring-line-width` (2 px), `--sf-progress-ring-gap` (2 px), `--sf-progress-ring-fill-color`, `--sf-progress-ring-track-color`, and `--sf-progress-ring-color` for the percentage. The line width and gap each accept zero. Fill transitions smoothly between values. With reduced motion enabled, both fill transitions and the indeterminate arc remain still.

## Accessibility

- The ring uses `progressbar` or, with `meter`, `meter`, along with `aria-valuemin="0"`, `aria-valuemax="100"`, and the current `aria-valuenow`. With `indeterminate`, there is no value.
- `label` supplies the accessible name of the operation. `value-text` is read instead of the percentage.
- The ring does not receive focus or respond to keys. When it is inside a button, the button supplies the name.
- Announce completion or failure separately with `role="status"` text or an [alert](/en/smart/feedback/alert/). Screen readers do not announce every value change.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | Uses the avatar scale. The ring matches sf-avatar at steps 1/4 through 3: 16 / 24 / 32 / 40 / 48 / 56 px on wide screens, 16 / 20 / 28 / 36 / 44 / 52 on phones, and 16 / 20 / 24 / 32 / 40 / 48 in compact regions (1/4 always measures 16). A ring can replace an avatar of its size and surround the next smaller avatar starting at 1/3 on wide screens or 1/2 on phones and in compact regions (there 1/3 is 20 with a 12 px center). At 1/4 no smaller avatar exists. Size 3 also fits the full-page empty state circle. Percentages are shown starting at 1. |
| `value` | number | `0` | 0 to 100, pattern `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | Percentage from 0 to 100. Out-of-range values are clamped. |
| `status` | string | empty | empty, `neutral`, `info`, `success`, `warning`, `error` | Semantic status. Empty (default) uses the theme primary color. Neutral is gray, as on sf-dot and sf-badge. Info, success, warning, and error use their respective roles. Legacy primary still means the default. With warning-at or error-at, the more severe of the status and reached threshold wins. |
| `warning-at` | number | — | 0 to 100 | Warning threshold as a percentage. At 83% disk usage with warning-at 80, the ring shows warning. The page sets the threshold and the component compares it. Unset means no threshold. |
| `error-at` | number | — | 0 to 100 | Error threshold as a percentage. At 83% disk usage with error-at 80, the ring shows error. The page sets the threshold and the component compares it. Unset means no threshold. When both thresholds are set, this must exceed warning-at. |
| `indeterminate` | boolean | false | — | Unknown value. A moving arc replaces the percentage. |
| `meter` | boolean | false | — | Show a bounded quantity such as quota usage with role `meter` instead of `progressbar`. |
| `show-text` | boolean | false | — | Show the percentage in the center starting at size `2`. At size `1` and below it appears in a tooltip. At sizes `2` and `3`, a four-character value (“100%”) uses text one step smaller. At size `2` in a compact region on a wide screen, that value moves into the tooltip. Slotted content replaces the percentage when supplied. |
| `label` | string | empty | — | Accessible name. Falls back to `aria-label` on the element. |
| `value-text` | string | empty | — | Value in words (“3 of 5 files”), read instead of the percentage. |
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
| `chunk(args: object)` | object | Displays completed work (`chunk {done, total}`) by setting `value` to `done` as a percentage of `total`. The default `total` is 100. Accepts `chunk({done, total})` or `chunk(done, total)`. |

### Events

The component has no events of its own. For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

### About this component

| | |
|:---|:---|
| Tag | `<sf-progress-ring>`, contract `smart.progress-ring` version `1.8.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a meter. Supply a label or `aria-label`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-ring` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-ring` |

## See also

- [Progress bar](/en/smart/feedback/progress-bar/) for a long-running task in the page body.
- [Progress scale](/en/smart/feedback/progress-scale/) for large steps instead of a percentage.
- [Spinner](/en/smart/feedback/spinner/) when the total is unknown and a ring would take too much space.
- Recipes:  [File upload progress](/en/recipes/progress/file-upload-progress/)
