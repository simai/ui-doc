---
title: "Metric tile"
description: "Show a dashboard metric with its label, value, change over time, limit, scale, and status hint."
---

# Metric tile

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

A metric tile highlights one number on an admin dashboard or overview page, such as server load, disk quota usage, visitors compared with last week, queue length, or license seats. It can show a label, value and unit, change over time, limit with a scale, and status with a short hint.

Use a [list](/en/smart/content/list/) or table to show several numbers about the same record.

## Example

:::example {id="smart-components/tile-metric/overview" label="Metric tiles" preview=sandbox}
:::

## Markup

Configure the tile with attributes. Set the number in `value` and its display format in `format`:

```html
<sf-tile-metric label="Disk" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

Arrange tiles in a container with `sf-tile-metric-grid`. Its grid columns are at least `--sf-tile-metric-min-width` (14rem) wide and collapse to one column on phones.

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="Visitors" value="12480" previous="11020"
    format="integer" period-text="compared with last week"></sf-tile-metric>
  <sf-tile-metric label="Disk" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

`format` displays the number in the page language. Options include `number`, `integer`, `decimal-2`, `percent` (fraction from 0 to 1), `compact` (“1.2M”), `currency-RUB`, and `unit-gigabyte`. Set another unit in `unit`, such as “requests/s” or “sites.” For a custom display string, use `value-text` and keep the numeric `value` for changes and the scale.

## Variants

### Change over time

`previous`, `delta`, `delta-format`, `period-text`, `better` • defaults: `percent` and `up` • [reference](#attributes)

Set `previous` to the previous period’s value. The tile calculates the change and displays an arrow and a word: “increase,” “decrease,” or “unchanged.” Supply `delta` for a precalculated change. `delta-format` displays a percentage (`percent`), a difference (`absolute`), or `both`. Use `period-text` to name the comparison period.

Set the color according to what an increase means. `better="up"` treats growth as favorable (visitors), `better="down"` treats growth as unfavorable (load, errors, or queue size), and `better="none"` keeps it neutral.

:::example {id="smart-components/tile-metric/change" label="Change over time" preview=sandbox}
:::

### Limit

`max`, `limit-text`, `warning-at`, `error-at` • [reference](#attributes)

`max` displays the value as “45 GB of 100 GB” with a scale beneath it for disk space, quotas, or license seats. `limit-text` replaces the text below the scale. Set `warning-at` and `error-at` as percentages of `max`. When a threshold is reached, the scale and tile take the corresponding state. The page supplies the thresholds and the tile compares the values.

:::example {id="smart-components/tile-metric/limit" label="Limit" preview=sandbox}
:::

### Status and hint

`status`, `hint` • default `neutral` • [reference](#attributes)

Set `status` to `success`, `info`, `warning`, `error`, or `neutral`. A status icon precedes the `hint` text. With thresholds, the tile uses the more severe of the specified status and the threshold reached.

:::example {id="smart-components/tile-metric/status" label="Status and hint" preview=sandbox}
:::

### Size

`size` • default `1` • [reference](#attributes)

Set `size` to `1/2` for a dense row, `1` for the default, or `2` for the page’s main metric. The label and detail rows use the next smaller text step. The value uses two steps larger.

:::example {id="smart-components/tile-metric/sizes" label="Sizes 1/2, 1, and 2" preview=sandbox}
:::

### Link or button

`href`, `openable` • [reference](#attributes)

`href` turns the entire tile into a link. `openable` turns it into a button that dispatches `sf-tile-metric-open` when activated. Keep other links and buttons outside the tile.

:::example {id="smart-components/tile-metric/target" label="Linked tile" preview=sandbox log_console=true log_open=false}
:::

### Chart

`chart` slot

The `chart` slot reserves space for a small chart below the numbers, such as `sf-chart-sparkline` from the charts package. The tile moves the actual element so the page can continue updating its data.

```html
<sf-tile-metric label="Requests" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

The example uses a simple SVG line in the chart slot.

:::example {id="smart-components/tile-metric/chart" label="Tile with chart" preview=sandbox}
:::

## States

With `loading`, the label remains visible and skeleton bars reserve space for the value, change, and scale to keep the tile stable as data arrives. Without `value`, the tile displays “—.”

:::example {id="smart-components/tile-metric/states" label="Loading and missing value" preview=sandbox}
:::

## Accessibility

- A regular tile is a group named by `label`. Without a label, it uses a localized default name (“Metric” in English).
- A linked or actionable tile is one `Tab` stop. `Enter` follows the link. `Enter` or `Space` activates the button. The focus ring surrounds the tile.
- Text describes the change alongside its arrow and color. The limit is announced as a scale with a value such as “45 GB of 100 GB.”
- The tile reports that it is busy while loading.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `label` | string | empty | — | Short metric name, such as “Disk,” “Swap,” or “Visitors.” It also names the tile for screen readers. Defaults to “Metric.” |
| `value` | number | — | — | The number. Unset, the tile says “—” |
| `value-text` | string | empty | — | Preformatted display value such as “83%” or “1.2M.” The change and scale still use the numeric `value`. |
| `format` | string | `number` | — | Format the value, change, and limit in the page language with `SF.format.number` formats: `number`, `integer`, `decimal-<n>`, `percent` (fraction 0–1), `compact`, `currency-<CODE>`, or `unit-<Intl unit>` (`unit-gigabyte`, `unit-percent`). Separate format and precision with a space. Currency defaults to whole units (`currency-RUB`). Use `currency-RUB decimal-2` for fractional units or `currency-RUB compact` for a short value such as “₽1.1M” on a narrow size `1/2` tile (C168 (2)). |
| `unit` | string | empty | — | Unit not covered by `format`, such as “requests/s” or “sites.” Displayed after the value in smaller type on the same line. |
| `previous` | number | — | — | The value of the previous period; the change is worked out from it when delta is not given |
| `delta` | number | — | — | The change itself, when the page has it; it wins over previous |
| `delta-format` | string | `percent` | `percent`, `absolute`, `both` | How the change is written: its share of the previous value, the difference in the value's format, or both. Without a previous value it is the difference |
| `period-text` | string | empty | — | Comparison period shown after the change, such as “compared with last week.” |
| `better` | string | `up` | `up`, `down`, `none` | Whether a rise is good: up for visitors, down for load, errors or a queue, none when neither. The change's tone follows its meaning, not its sign |
| `max` | number | — | — | A limit: the tile shows the value of max with a meter (a disk, a quota, licence seats) |
| `limit-text` | string | empty | — | Text beneath the meter in place of “45 GB of 100 GB.” |
| `warning-at` | number | — | 0 to 100 | A threshold in per cent of max: from it on, the meter and the tile are a warning by themselves (sf-progress-bar's warning-at). The page sets it; the tile only compares |
| `error-at` | number | — | 0 to 100 | A threshold in per cent of max: from it on, the meter and the tile are an error by themselves |
| `status` | string | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | The page's statement about the number, in the shared status vocabulary: a status icon of that tone before the hint. With warning-at or error-at the tile takes the more serious of this and the threshold the limit reached |
| `hint` | string | empty | — | Short status hint, such as “The server is low on memory.” Without a hint, a nonneutral status shows its own localized label, such as “Warning” or “Error” (status-*). |
| `href` | string | empty | — | Makes the whole tile one link to this address |
| `openable` | boolean | no | — | Without href: makes the whole tile one button that sends open |
| `loading` | boolean | no | — | The value is on its way: the label stays and each line that waits keeps the place of the line that comes -- the value, the change badge (with previous, delta or period-text, or without max), the meter and its words (with max), the status line (with status or hint) -- as pulsing skeleton bars and boxes; aria-busy is true |
| `size` | string | `1` | `1/2`, `1`, `2` | The rung of the size ladder: the label and the lines under the value are the rung below, the value two rungs up, the insets the rung's. 1/2 for a dense row, 2 for a page's headline figure |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

The component exposes no public methods.

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-tile-metric-open` | `{ id: string }` | A person pressed an openable tile (a click, Enter or Space): open {id} of vocabulary 1.1.5 §5, id being the element's id; the host opens the details |

### About this component

| | |
|:---|:---|
| Tag | `<sf-tile-metric>`, contract `smart.tile-metric`, version `1.6.4` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | While the code loads, a block skeleton occupies the component’s space. The server sets `data-sf-skeleton="block"`. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group. Provide a label or `aria-label`. A linked or actionable tile is one `Tab` stop. `Enter` follows the link. `Enter` or `Space` activates the button. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tile-metric` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tile-metric` |

## See also

- [Progress bar](/en/smart/feedback/progress-bar/) — the same scale with thresholds outside a tile.
- [Badges](/en/smart/feedback/badges/) — the tile’s change indicator.
- Recipes: [Dashboard with tiles](/en/recipes/notify/dashboard/) and [Report period](/en/recipes/find/report-period/).
