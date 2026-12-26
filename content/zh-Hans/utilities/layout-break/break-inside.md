---
title: "元素内部的分隔"
description: "控制是否允许元素跨栏或跨页拆分。"
---

# 元素内部的分隔

`break-inside-*` 设置 `break-inside`，允许或避免将元素分到不同栏或不同页。在多栏区块（[`layout-col-*`](/zh-hans/utilities/layout-break/column/)）或打印布局中，可用于保持卡片、表格和图片完整。

## 示例

### 保持卡片完整

未设置类时，较高的第 2 张卡片会被拆到两栏。应用 `break-inside-avoid` 或 `break-inside-avoid-column` 后，整张卡片移入下一栏。

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid 和 break-inside-avoid-column"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:break-inside-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `break-inside-avoid`：避免跨栏或跨页拆分元素。
- `break-inside-avoid-column`：避免跨栏拆分，打印时仍可跨页拆分。
- `break-inside-avoid-page`：避免打印时跨页拆分，仍可跨栏拆分。
- `break-inside-auto`：交由浏览器决定，与未设置类时相同。

### 多栏中的卡片

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">卡片 1</article>
  <article class="break-inside-avoid">卡片 2</article>
  <article class="break-inside-avoid">卡片 3</article>
</div>
```

### 打印表格

```html
<table class="break-inside-avoid-page">
  <!-- 表格行 -->
</table>
```

## 限制

- 这些类仅在多栏区块或打印时生效。
- 避免分隔是向浏览器提出的请求。元素高于整栏或整页时仍会拆分。
- 此系列没有状态前缀。

## 相关内容

- [元素之前的分隔](/zh-hans/utilities/layout-break/break-before/)
- [元素之后的分隔](/zh-hans/utilities/layout-break/break-after/)
- [分栏](/zh-hans/utilities/layout-break/column/)
