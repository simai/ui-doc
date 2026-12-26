---
title: "元素之前的分隔"
description: "指定元素是否从新的一栏或一页开始。"
---

# 元素之前的分隔

`break-before-*` 设置 `break-before`，允许、避免或强制在元素前换栏或分页。在多栏区块（[`layout-col-*`](/zh-hans/utilities/layout-break/column/)）或打印布局中，若区段应从新栏或新页开始，可使用这些类。

## 示例

### 换栏

左侧自动分栏；右侧第 2 项使用 `break-before-column`，因此它和后续项目从第二栏开始。

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:break-before-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 分栏

即使上一栏还有空间，`break-before-column` 也会让当前元素从新栏开始。

```html
<div class="layout-col-2">
  <section>第一部分</section>
  <section class="break-before-column">第二部分，从新栏开始</section>
</div>
```

### 打印

`break-before-page` 使元素从新页开始。双面打印时，`break-before-left` 和 `break-before-right` 会分页一次或两次，使元素从左页或右页开始。`break-before-all` 同时中断所有嵌套区域，包括栏和页。可在打印预览中查看效果。

```html
<section>第 1 章</section>
<section class="break-before-page">第 2 章，从新页开始</section>
```

### 避免分隔

`break-before-avoid` 要求避免在元素前换栏或分页，例如使图注与上方图片保持在一起。`break-before-avoid-page` 仅要求避免分页，`break-before-auto` 则交由浏览器决定。

```html
<figure>
  <img src="chart.png" alt="图表">
  <figcaption class="break-before-avoid">图表说明</figcaption>
</figure>
```

## 限制

- 这些类仅在多栏区块或打印时生效，不能用它们让弹性或网格容器换栏。
- 避免分隔是向浏览器提出的请求。元素放不下时仍会分隔；浏览器对分栏中的 `avoid` 支持程度不同。
- 此系列没有状态前缀。

## 相关内容

- [元素之后的分隔](/zh-hans/utilities/layout-break/break-after/)
- [元素内部的分隔](/zh-hans/utilities/layout-break/break-inside/)
- [分栏](/zh-hans/utilities/layout-break/column/)
- [打印时的显示方式](/zh-hans/utilities/print/display-print/)
