---
title: "Table borders and spacing"
description: "Merge adjacent cell borders or keep cells separate and set the space between them."
---

# Table borders and spacing

Use `border-collapse` or `border-separate` to choose whether adjacent cells share a border. Use `border-spacing-*` to set the gap on the spacing scale. Choose shared borders for a continuous grid or separate borders for individually outlined cells with gaps.

## Example

### Collapsed and separate borders

Each cell has a border. With `border-collapse`, adjacent borders merge into one line. With `border-separate`, each cell keeps its own border.

:::example {id="utilities/tables/table-border-spacing" label="border-collapse and border-separate"}
:::

### Spacing scale

Each table shows one step on the spacing scale. Its class appears below it.

:::example {id="utilities/tables/table-border-spacing-scale" label="The border-spacing scale"}
:::

### Spacing on one axis

`border-spacing-x-*` separates columns and `border-spacing-y-*` separates rows.

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x and border-spacing-y"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{value}` | `border-spacing: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{value}` | `border-spacing: var(--sf-space-{value}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{value}` | `border-spacing: 0 var(--sf-space-{value})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; at lg and up: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; at lg and up: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; at lg and up: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); at lg and up: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); at lg and up: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); at lg and up: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); at lg and up: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); at lg and up: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); at lg and up: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); at lg and up: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); at lg and up: var(--sf-e0)` |

Escape the slash in CSS as in `var(--sf-space-1\/4)`.

## Usage

Cell spacing requires separate borders. Combine `border-spacing-*` with `border-separate`:

```html
<table class="border-separate border-spacing-2">…</table>
```

When a page contains a table with the class described in [Default table styles](/en/utilities/tables/tables-default-parameters/), all `table` elements on that page receive `border-collapse: collapse`. Use `border-separate` to switch a table to separate borders.

Cell spacing follows the same scale as padding and margins. The steps increase on wider screens:

| Class | Below `lg` | At `lg` and above |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

These values assume `1rem = 16px`.

## Limitations

- `border-spacing-x-*` sets horizontal spacing and resets vertical spacing to zero. `border-spacing-y-*` does the reverse. If you apply `border-spacing-x-4 border-spacing-y-2`, only one class takes effect. To set different gaps on each axis, write a `border-spacing` declaration.
- Below `lg`, each of these pairs produces the same spacing: `1/3` and `1/2`, `2` and `3`, and `5` and `6`.
- These classes apply to tables and elements with `display: table` or `inline-table`.
- These utility families have no breakpoint or state prefixes.

## See also

- [Table borders](/en/utilities/tables/table-border/)
- [Default table styles](/en/utilities/tables/tables-default-parameters/)
- [Table layout](/en/utilities/tables/table-layout/)
