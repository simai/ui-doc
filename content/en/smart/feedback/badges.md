---
title: "Badges"
description: "Display a short, noninteractive status, category, version, or count next to an item."
---

# Badges

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

A badge shows a short label beside an item, such as a record’s status, category, version, or count of new events. Badges are noninteractive. For labels users can select or remove, use [Tags](/en/smart/content/tags/).

The element uses the [badge classes](/en/components/feedback/badges/). Use these classes for static markup without JavaScript.

## Example

:::example {id="smart-components/badges/overview" label="Statuses and a counter"}
:::

## Markup

Give the badge some text:

```html
<sf-badge text="Draft"></sf-badge>
```

Set `text` for the label. Slots `text`, `icon-start`, and `icon-end` accept custom markup for their respective parts.

## Variants

Configure emphasis (`appearance`), color role (`scheme`), meaning (`status`), size, line alignment, icons, and activity separately.

### Appearance

`appearance` • default `tonal` • [reference](#attributes)

`appearance` sets the emphasis: `tonal` for a subdued fill (default), `outline` for a border, or `main` for a solid fill. Reserve `main` for an attention counter with `status="error"`.

:::example {id="smart-components/badges/appearance" label="Badge appearances"}
:::

Choose the appearance for the badge’s purpose:

| Purpose | Appearance |
|:---|:---|
| Status or value, such as a category, tag, or selection in a table cell | `tonal` with a `status` or role color |
| Label beside a heading, such as a version or type | `outline` |
| Count | Gray `tonal` |
| Counter that calls for attention | `main` with `status="error"` |
| Current activity | `activity` |

Match the badge size to its placement, following the conventions used by Framework components:

| Placement | Size | Configuration |
|:---|:---|:---|
| List row, table cell, or row of fields at size `1/2` or `1` | `1/3` | `line` at the same size, with `tight` in lists and tables |
| Size `2` row | `1/2` | `line="2"` |
| Size `3` section heading | `1` | `line="text"` |
| Beside a page heading | `1/2` | `outline` for a label, gray `tonal` for a number |
| Table of contents entry or tab | — | `line="text"` matches the line height and makes one digit circular |
| Change in a metric tile | One step smaller than the tile | `tonal` with `status` |

### Color

`scheme`, `status` • [reference](#attributes)

`scheme` selects a color role: `neutral`, `primary`, `secondary`, `tertiary`, or `on-surface`. `status` describes what the badge reports: `info`, `success`, `warning`, or `error`. When both are set, `status` determines the color. Use role colors for categories and statuses for an item’s state. Name the state in the label as well.

:::example {id="smart-components/badges/color" label="Color roles and statuses"}
:::

### Size

`size` • default `1/3` • [reference](#attributes)

`size` accepts `1/3` (default), `1/2`, or `1`.

:::example {id="smart-components/badges/sizes" label="Badge sizes"}
:::

Text uses `--sf-space-1/2` of padding from the edge: 12 px on desktop and 8 px on phones, following the spacing scale. The compact `sf-badge--tight` variant has its own padding.

:::example {id="smart-components/badges/tight" label="Size"}
:::

### Inline with text

`line` • [reference](#attributes)

In a table row or row of fields, set `line` (`1/2`, `1`, or `2`) to match the form text size without increasing row height.

:::example {id="smart-components/badges/line" label="Inline with text"}
:::

### Icons

`icon`, `icon-position`, `icon-start` • [reference](#attributes)

`icon` places an icon before the text. Set `icon-position="end"` to move it after the text, or use `icon-start` and `icon-end` together for two icons.

:::example {id="smart-components/badges/icons" label="Badge icons"}
:::

### Activity state

`activity`, `status`, `text` • [reference](#attributes)

`activity` describes the current stage of work: `running`, `waiting`, `done`, `stopped`, or `failed`. Each state has a localized label and icon. For `running`, a loading indicator replaces the icon. While `status` describes an outcome, `activity` describes execution. If both are set, `activity` supplies the icon, text, and color. Override the label or icon with `text` or `icon`.

`icon-only` keeps only the icon visible and uses the text as an accessible name, fitting the badge into a narrow list row. A list row is not a live region, so the badge is not announced automatically. With animation disabled, the indicator remains still.

:::example {id="smart-components/badges/activity" label="Activity state"}
:::

## Accessibility

- A badge is text. It does not receive focus or respond to the keyboard.
- Screen readers read the visible text. When context is needed for a number such as “3” or an abbreviation such as “β,” provide the full meaning in `aria-label`, for example “3 errors.” A screen reader then reads `aria-label` instead of the visible text.
- A badge without text or `aria-label`, such as a dot or icon alone, is hidden from screen readers. Provide equivalent text nearby.
- Icons are decorative.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `size` | string | `1/3` | `1/3`, `1/2`, `1` | — |
| `line` | string | empty | empty, `1/2`, `1`, `2`, `text` | Matches the corresponding form text line so a table cell or row of fields keeps its control height. With text, the badge inherits the surrounding font size and line height and has no vertical padding. The count in a contents entry, tab, or list row is as high as the line, and one digit forms a circle. |
| `appearance` | string | `tonal` | `main`, `tonal`, `outline` | Badge appearance: tonal (default, a subdued fill in the badge color), outline (a version or type beside a heading), or main (a solid attention count with error status). A main badge in another color renders as tonal and is recorded in SF.deprecations until 2027-01-01. |
| `scheme` | string | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | Badge color role such as `primary`. Status names such as `error` also work here. |
| `status` | string | empty | empty, `info`, `success`, `warning`, `error` | Semantic color, such as `success` or `error`. The alias `danger` also means `error`. |
| `hue` | string | empty | empty, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Static palette color for a data-defined badge, such as a category, tag, or table cell selection. The `sf-badge--<hue>` class applies one of sixteen hues at tone 50 and fill step 24 under `--sf-on-surface` text in both themes. Without a hue, the role or status sets the color. A status takes precedence over a hue, and `outline` keeps its colors. `--sf-badge-background-color` and `--sf-badge-color` still take priority. |
| `activity` | string | empty | empty, `running`, `waiting`, `done`, `stopped`, `failed`, `paused`, `queued` | Current activity. `running` displays a spinner. Each other state has its own icon, label, and color: `waiting` for user input, `done`, `stopped`, `failed`, `paused` for work that will resume, and `queued`. Activity takes precedence over `status` and `scheme` for icon, label, and color. Override it with `text` or `icon`. |
| `icon-only` | boolean | false | — | Shows only the icon in a square badge for a narrow list row. The text remains the accessible name. Without an icon the text stays visible. Appearance is unchanged. The legacy compact flag behaves the same until 2027-01-01, with each use recorded in SF.deprecations. |
| `tight` | boolean | false | — | Reduces side padding in dense tables, counters, and inline badges. Uses --sf-space-1/3, one step below the default --sf-space-1/2 (8, 4 in compact regions, and 8 on phones). |
| `text` | string | empty | — | — |
| `value` | string | empty | — | Second label after a thin separator, such as “sf-wizard \| 1.5.3” for a key and value. The pair stays together. Long names truncate, while the value stays visible. Without the attribute the badge shows one label. The `value` slot accepts markup here. The `value` property remains the badge state object, with this text in its `value` key. |
| `value-label` | string | — | — | Visually hidden word a screen reader speaks before the value, as in “text, value-label value” (“sf-wizard, version 1.5.3”). The default is the localized word “value.” |
| `icon` | string | empty | — | — |
| `icon-start` | string | empty | — | — |
| `icon-end` | string | empty | — | — |
| `icon-position` | string | `start` | `start`, `end` | — |
| `aria-label` | string | empty | — | — |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes on the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

No public methods.

### Events

The component has no events of its own. For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

### About this component

| | |
|:---|:---|
| Tag | `<sf-badge>`, contract `smart.badge` version `1.9.0` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | No explicit screen reader role. Provide a label or `aria-label` where appropriate. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/badge` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-badge` |

## See also

- [Badges](/en/components/feedback/badges/) in class-based markup.
- [Tags](/en/smart/content/tags/) for selectable and removable labels.
