---
title: "数字字形"
description: "启用等宽数字、分数、斜线零等字体的特殊数字字形。"
---

# 数字字形

`num-*` 类启用字体的 OpenType 数字特性。表格与计数器可用 `num-tabular` 让数位上下对齐；其他特性适用于分数、序数和代码。

## 示例

### 字形

示例上方标出所用的类。只有字体支持相应特性时才会显示差异。

:::example {id="utilities/typography/font-variant-numeric" label="数字字形"}
:::

### 比例数字与等宽数字

使用 `num-tabular` 后，每个数字的宽度相同，同一列的数位可以对齐。

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional 和 num-tabular"}
:::

## 工具类

| 类 | CSS | 值 |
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

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 效果 |
|:---|:---|
| `num-tabular` | 等宽数字，适用于表格、价格和计时器 |
| `num-proportional` | 各数字宽度依字形而定，用于正文 |
| `num-lining` | 与大写字母等高的齐线数字 |
| `num-oldstyle` | 与小写字母相近、带上伸或下伸部分的旧式数字 |
| `num-slashed-zero` | 使用带斜线的数字零，与字母 O 区分 |
| `num-ordinal` | 序数词尾以上标显示，例如 1st |
| `num-diagonal` | 带斜分数线的分数 |
| `num-stacked-fractions` | 上下排列、带水平分数线的分数 |
| `num-normal` | 关闭特殊数字字形 |

```html
<td class="text-end num-tabular">1 204,50</td>
```

## 限制

- 这些类各自设置完整的 `font-variant-numeric`，层叠顺序中最后生效的声明优先。若需组合等宽数字和斜线零等特性，请自定义一个类：

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- 只有字体提供相应字形时才会显示效果；否则会显示普通数字。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [字体族](/zh-hans/utilities/typography/font-family/)
- [文本对齐](/zh-hans/utilities/typography/text-align/)
