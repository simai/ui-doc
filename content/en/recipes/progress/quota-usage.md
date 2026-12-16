---
title: "Plan usage"
description: "Show storage, site, and user limits on a plan card, in a settings row or user menu, or in a table cell."
---

# Plan usage

A plan might allow five sites, ten gigabytes of storage, or twenty users. Show how much is used and how much remains. Warn users before they reach the limit and explain what to do next. Usage is a fraction of a limit. It does not advance toward completion on its own, so use a meter (`meter`).

## Example

Move the Storage used slider. At 80% the bar and number switch to warning, and at 95% they switch to error. The line below the card shows how much space remains. See the JavaScript tab for the code.

:::example {id="recipes/quota-usage/overview" label="Business plan" preview=sandbox}
:::

## When to use it

| Scenario | Use |
|:---|:---|
| Usage on a plan or storage page | Card with `sf-progress-bar meter text-position="top"` and a line below the bar showing the units |
| Usage in a settings row, user menu, list row, or table cell | Inline: `sf-progress-bar meter inline` |
| Count-based limit, such as “3 of 5 sites” | Use a bar and show “3 of 5” beside it. |
| No limit | Show only the value, such as “12 sites · unlimited.” |
| Progress increases automatically as work proceeds | [Long-running operation](/en/recipes/progress/long-job/) |
| Level or rating, such as “4 of 5” | [Segmented progress scale](/en/components/feedback/progress-scale/) instead of a bar |

## Inline usage

In a settings row, user menu, or table, put the meter at the end of the row (`inline`). The track is 64 px wide and 4 px thick, with “72%” always visible before it. The number sits outside the track width so bars align in a column. At a threshold, both the number and bar take the status color. Put the name and units at the start. In tight spaces, shrink the name and preserve the track width.

:::example {id="recipes/quota-usage/rows" label="Settings row, user menu, and sites table" preview=sandbox}
:::

## Messages

| Location | Use | Avoid |
|:---|:---|:---|
| Percentage | “72 %” with a nonbreaking space | “72%” |
| Units | “7.4 of 10 GB” or “3 of 5” beneath the bar or in the row | “74%” alone |
| Near the limit | Show what remains: “1.4 GB free” | “Warning!” or “Limit almost exceeded” |
| Limit reached | Explain what stops working: “Storage full: new files cannot be saved.” | “Quota error” |
| Button | “Increase storage” or “Change plan” | “Buy” or “Learn more” |

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Usage on a card | [Progress bar](/en/smart/feedback/progress-bar/) | `meter`, `text-position="top"`, `label`, and `value-text` with units |
| Inline usage | [Progress bar](/en/smart/feedback/progress-bar/) | `meter`, `inline`. Set the track width with `--sf-progress-bar-track-size`. |
| Thresholds | [Progress bar](/en/smart/feedback/progress-bar/) | `warning-at="80"`, `error-at="95"` |
| Menu row | [List item](/en/smart/content/list-item/) | Bar in the `trailing` slot |
| Table | [Tables](/en/utilities/tables/) | `table` class |
| Plan action button | [Button](/en/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `size="1/2"` |

## Accessibility

- `meter` exposes a meter role for a fraction of a limit.
- Use `value-text` such as “74%, 7.4 of 10 GB” so screen readers announce both the percentage and units. Give the bar a `label`. In a table, identify the site and column.
- Convey thresholds with more than color. Always show the number and add text such as “1.4 GB free” or “Storage full” below the bar.
- Keep the meter out of the focus order. Avoid announcing every change.

## Guidelines

- **Pair units with percentages.** Add “7.4 of 10 GB” so users can interpret “74%.”
- **Set thresholds on the page and let the bar apply status colors.** Use `warning-at` and `error-at` to evaluate the usage.
- **Omit the bar for unlimited plans.** A meter showing 0% would misrepresent usage.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Plan usage.
Rules:
1. For usage against a limit, use sf-progress-bar meter with the meter role. Set value to the percentage, label to the name, and value-text to a string such as “74%, 7.4 of 10 GB.”
2. Set warning-at="80" and error-at="95" and let the component choose the status colors.
3. For a card, use text-position="top" and show units below the bar, for example “7.4 of 10 GB · 2.6 GB free.”
4. For a settings row, user menu (sf-list-item slot="trailing"), or table cell, use inline with a 64 × 4 track and the number before it. Omit text-position.
5. For unlimited plans, show the count in words without a bar. -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="Storage" value-text="74%, 7.4 of 10 GB"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>Storage</span><span class="text-1/2 color-on-surface-variant">7.4 of 10 GB</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="Storage" value-text="74%, 7.4 of 10 GB"></sf-progress-bar>
</div>
```

## See also

- [Progress bar](/en/smart/feedback/progress-bar/) for bar variants.
- [Long-running operation](/en/recipes/progress/long-job/) for progress that advances as work proceeds.