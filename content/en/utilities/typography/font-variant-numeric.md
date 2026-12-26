---
title: "Numeric variants"
description: "Enables numeric font features such as tabular figures, fractions, and slashed zeros."
---

# Numeric variants

`num-*` classes enable OpenType features for numbers. Use `num-tabular` in tables and counters to align digits by place value. Other variants are useful for fractions, ordinals, and code.

## Example

### Variants

The label above each example shows its class. The example changes only if the font supports that feature.

:::example {id="utilities/typography/font-variant-numeric" label="Numeric variants"}
:::

### Proportional and tabular figures

With `num-tabular`, all digits have the same width and line up in columns.

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional and num-tabular"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

| Class | Effect |
|:---|:---|
| `num-tabular` | equal-width digits for tables, prices, and timers |
| `num-proportional` | variable-width digits for body text |
| `num-lining` | figures as tall as uppercase letters |
| `num-oldstyle` | lowercase-height figures with ascenders and descenders |
| `num-slashed-zero` | a slashed zero, distinct from the letter O |
| `num-ordinal` | superscript ordinal suffixes (1st) |
| `num-diagonal` | fractions with a diagonal bar |
| `num-stacked-fractions` | fractions with a horizontal bar |
| `num-normal` | disables numeric variants |

```html
<td class="text-end num-tabular">1,204.50</td>
```

## Limitations

- Each class sets the entire `font-variant-numeric` property, so the last one in the cascade wins. To combine features such as tabular figures and a slashed zero, define a custom class:

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- The font must support the feature. Otherwise, it displays ordinary digits.
- This family has no screen width or state prefixes.

## See also

- [Font family](/en/utilities/typography/font-family/)
- [Text alignment](/en/utilities/typography/text-align/)
