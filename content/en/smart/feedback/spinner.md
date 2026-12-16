---
title: "Spinner"
description: "Show a labeled rotating arc while the duration of an operation is unknown."
---

# Spinner

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

Use a spinner while work is in progress but the remaining time is unknown, such as during a server request or report preparation. For a known fraction complete, use a [progress bar](/en/smart/feedback/progress-bar/). For a known content layout, use a [skeleton](/en/smart/feedback/skeleton/). The spinner is the shared SIMAI Framework loading indicator, also used by [buttons](/en/smart/actions/buttons/#loading) and [icon buttons](/en/smart/actions/icon-buttons/#loading) in the `loading` state.

The element uses the [spinner classes](/en/components/feedback/spinner/). Use these classes for static markup without JavaScript.

## Example

:::example {id="smart-components/spinner/overview" label="Spinner with a label"}
:::

## Markup

For an ongoing wait, provide `infinite` and a label:

```html
<sf-spinner infinite label="Updating list"></sf-spinner>
```

Use `infinite` for a wait of unknown duration. This repeats the animation while the spinner is on the page. Without it, the animation runs once and stops.

`label` is the visible text beneath the indicator. Describe the operation, for example “Refreshing list.” If `label` is missing or empty, the localized default is “Loading…” in English. Every `<sf-spinner>` therefore has a label.

The spinner has one appearance: a fixed-length arc covering about a third of the ring and rotating once per second. Legacy `kind` values (`breathing`, `comet`, `dots`), the dot attributes `dots`, `filled`, `direction`, and the page’s `data-sf-spinner` remain supported until January 1, 2027, and render the same arc. Omit them from new markup. The SIMAI logo splash screen shown during page load is separate. See [Spinner markup](/en/components/feedback/spinner/#markup) for the class-based version.

## Variants

### Size

`size` • default `1` • [reference](#attributes)

`size` uses the shared steps `1/3`, `1/2`, `1` (default), `2`, and `3`. At each step the diameter and stroke width match the icon of an `sf-button` at the same size, so the spinner aligns beside the button or directly replaces its icon.

| `size` | Diameter on narrow screens | Diameter on screens wider than 60rem |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Match the adjacent element’s size. Use `2` or `3` for a whole region.

:::example {id="smart-components/spinner/sizes" label="Size"}
:::

### Color

A standalone spinner and its label use the subdued `on-surface-variant` color independently of the ancestor text color. Inside a button, icon button, badge, or modal, the spinner takes that element’s color. Apply a color utility to the rendered element (`root-class="color-primary"`) or set `--sf-spinner-color` on `<sf-spinner>` or an ancestor. On a colored surface use the matching text color, such as `root-class="color-on-primary"`, so the arc stays visible.

:::example {id="smart-components/spinner/color" label="Spinner color"}
:::

### Screen reader-only label

`label-hidden` • [reference](#attributes)

`label-hidden` hides the visible text while retaining the accessible name. A screen reader announces “Loading orders” while the page shows only the ring. Use this when nearby text already names the loading operation, for example inside a button or table row.

:::example {id="smart-components/spinner/label-hidden" label="Visible and visually hidden labels"}
:::

## Behavior

### Display delay

`delay` • default `1000` • [reference](#attributes)

The spinner appears after `delay` milliseconds (one second by default). Short waits finish before it appears, avoiding a flash. Use `delay="0"` for immediate display. Activate Load in the example: the left spinner appears after one second and the right one immediately.

:::example {id="smart-components/spinner/delay" label="Display delay"}
:::

### Create from code

Create a spinner for a loading region and remove it when the data arrives:

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: 'Preparing report',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

Click “Prepare report”: the area gets `aria-busy="true"`, the spinner with
`announce` gets `role="status"`, and the screen reader says “Preparing report”
once. The log shows the role and label; after three seconds, the report
replaces the spinner.

:::example {id="smart-components/spinner/announce" label="Announcing a wait" preview=sandbox log_console=true log_open=false}
:::

## Accessibility

- The label is read as ordinary text. To announce it when the spinner appears, set `announce`. The element receives `role="status"` and `aria-live="polite"`. Announce a wait once per region rather than for every spinner in a list.
- Set `aria-busy="true"` on the region awaiting data. Remove the attribute and the spinner once loading finishes.
- The spinner does not receive focus. During a request, disable the button and show the spinner beside or inside it to keep the original control in place.
- With reduced motion enabled, the whole ring uses the spinner color at 32% opacity. The arc disappears and rotation stops so a stationary arc cannot be mistaken for a completed fraction.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Size step. The indicator matches a button icon at each size and can replace it directly. |
| `label` | string | — | — | When empty, uses the page language (“Loading…” in English). |
| `delay` | integer | `1000` | 0 or greater | Delay in milliseconds before the indicator appears. Shorter waits display nothing. Use 0 to show it immediately. Written as data-delay. Without the attribute, styles supply a one-second delay. |
| `label-hidden` | boolean | false | — | Hides the label visually but keeps it as the screen reader name and the text spoken by announce. Only the ring is visible. An empty label uses the default wording for both. |
| `kind` | string | empty | empty, `arc` | One appearance: an arc. Legacy breathing, comet, and dots values and the page’s data-sf-spinner render this arc until 2027-01-01. |
| `infinite` | boolean | false | — | — |
| `announce` | boolean | false | — | — |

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
| `refreshSpinner()` | object | Redraws the bound loading indicator root using its current configuration. Has no effect before binding. |
| `getSpinnerRoot()` | object or empty | Returns the internal indicator root (.sf-loader-container), or null before rendering. |

### Events

The component has no events of its own. For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

### About this component

| | |
|:---|:---|
| Tag | `<sf-spinner>`, contract `smart.spinner` version `1.5.4` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a status region. Provide a label or `aria-label` where appropriate. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## See also

- [Spinner](/en/components/feedback/spinner/) in class-based markup.
- [Progress bar](/en/smart/feedback/progress-bar/) for a known fraction complete.
- [Skeleton](/en/smart/feedback/skeleton/) to reserve content space.
- Recipes:  [First paint](/en/recipes/progress/first-paint/)
