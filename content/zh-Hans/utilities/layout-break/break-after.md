---
title: "元素之后的分隔"
description: "指定元素之后是否另起一栏或一页。"
---

# 元素之后的分隔

`break-after-*` 设置 `break-after`，允许、避免或强制在元素后换栏或分页。在多栏区块（[`layout-col-*`](/zh-hans/utilities/layout-break/column/)）或打印布局中，若希望某个区段结束当前栏或当前页，可使用这些类。

## 示例

### 换栏

左侧由浏览器自动分栏；右侧在第 2 项上设置 `break-after-column`，因此第 3 项从第二栏开始。

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:break-after-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 分栏

`break-after-column` 在元素后结束当前栏，即使还有空间，下一项也会从新的一栏开始。

```html
<div class="layout-col-2">
  <section class="break-after-column">第一部分</section>
  <section>第二部分，从新栏开始</section>
</div>
```

### 打印

`break-after-page` 在元素后另起一页。双面打印时，`break-after-left` 和 `break-after-right` 会分页一次或两次，使下一页为左页或右页。`break-after-all` 同时中断所有嵌套区域，包括栏和页。可在打印预览中查看效果。

```html
<section class="break-after-page">第 1 章</section>
<section>第 2 章，从新页开始</section>
```

### 避免分隔

`break-after-avoid` 要求避免在元素后换栏或分页，例如防止标题与正文分离。`break-after-avoid-page` 仅要求避免分页。`break-after-auto` 恢复浏览器自行决定的行为。

```html
<h2 class="break-after-avoid">区段标题</h2>
<p>区段首段</p>
```

## 限制

- 这些类仅在多栏区块或打印时生效，不能用它们让弹性或网格容器换栏。
- 避免分隔是向浏览器提出的请求。元素放不下时仍会分隔；浏览器对分栏中的 `avoid` 支持程度不同。
- 此系列没有状态前缀。

## 相关内容

- [元素之前的分隔](/zh-hans/utilities/layout-break/break-before/)
- [元素内部的分隔](/zh-hans/utilities/layout-break/break-inside/)
- [分栏](/zh-hans/utilities/layout-break/column/)
- [打印时的显示方式](/zh-hans/utilities/print/display-print/)
