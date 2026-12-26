---
title: "显示方式"
description: "控制元素以块、行内元素、flex 或 grid 容器、表格部件等方式参与布局，或将其隐藏。"
---

# 显示方式

显示类设置 `display`，可将元素显示为块、行内元素、flex 或 grid 容器、表格部件，也可完全隐藏。需要改变标签默认布局行为，或按视口宽度显示或隐藏元素时，可使用这些类。

## 示例

### 块与行内元素

同一个元素位于段落内部，设置了宽度和内边距。上方标签显示各示例所用的类。

:::example {id="utilities/layout/display" label="inline、inline-block 和 block"}
:::

### Flex 和 grid

`flex` 和 `grid` 控制直接子项的布局。带 `inline-` 的变体以相同方式排列子项，但容器本身位于文本行内。

:::example {id="utilities/layout/display-flex-grid" label="Flex 和 grid 容器"}
:::

### 浮动块和外层容器

`flow-root` 包住内部的浮动块。`content` 移除外层元素自己的盒子，其子项像父元素的直接子项一样参与布局。红色边框标出了外层元素：不加该类时，它是单个 flex 项。

:::example {id="utilities/layout/display-flow" label="flow-root 和 content"}
:::

### 表格

表格类把普通块按行列排布，每列的宽度由其中最宽的单元格决定。

:::example {id="utilities/layout/display-table" label="表格布局"}
:::

### 根据视口宽度隐藏

`hidden` 将元素移出布局。带视口前缀的类从指定宽度起生效。调整窗口：从 `md` 起，某些示例出现，另一些隐藏，最后一个改为横向排列。

:::example {id="utilities/layout/display-responsive" label="hidden 和宽度前缀"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `block` | `display: block` | — |
| `inline-{value}` | `display: inline-{value}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{value}` | `display: table-{value}` | `caption`, `cell`, `column`, `row` |
| `table-{value}-group` | `display: table-{value}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:block`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 块与行内元素

`block` 另起一行并占据整行宽度。`inline` 放在文本行内，不接受宽度设置，垂直内边距也不会撑开行距。`inline-block` 也位于行内，但可像块一样设置尺寸和间距。`list-item` 将块显示为带标记的列表项。

```html
<span class="inline-block p-1">行内元素，也有内边距</span>
```

### Flex 和 grid

`flex` 和 `grid` 只启用布局。方向、换行、对齐和列数分别由对应类别的工具类设置。

```html
<div class="flex gap-1">
  <span class="flex-1">元素 1</span>
  <span class="flex-1">元素 2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- 网格项 -->
</div>
```

### 表格布局

`table`、`table-row-group`、`table-row`、`table-cell` 等可让普通元素按表格排版。`display-table` 是 `table` 的别名。表示表格数据时请使用 `<table>`，因为这些类只影响外观，不会赋予元素表格语义。

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">单元格 1</div>
      <div class="table-cell">单元格 2</div>
    </div>
  </div>
</div>
```

### 不生成盒子的外层元素

`content` 设置 `display: contents`，使外层元素不再单独生成盒子，其子项如同父元素的直接子项一样参与布局。

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### 根据视口宽度显示或隐藏

组合一个基础类和一个带宽度前缀的类，即可在不同宽度下切换显示状态。

```html
<nav class="hidden md:block">从 md 起显示</nav>
<button type="button" class="md:hidden">小于 md 时显示</button>
```

## 限制

- `content` 元素不生成盒子，因此不会绘制自己的背景、边框或内边距。避免将其加在按钮、列表或表头等语义元素上，否则辅助技术可能无法识别其角色。
- `hidden` 也会对屏幕阅读器隐藏元素。如需仅在视觉上隐藏文本，请使用 [`sr-only`](/zh-hans/utilities/interactivity/sr-only/)。
- 此系列没有状态前缀，不提供 `hover:hidden` 等类。

## 相关内容

- [Flex 弹性](/zh-hans/utilities/flex/flexibility/)
- [网格列模板](/zh-hans/utilities/grid/grid-template-columns/)
- [浮动元素](/zh-hans/utilities/layout/float/)
- [可见性](/zh-hans/utilities/layout/visibility/)
- [视觉隐藏内容](/zh-hans/utilities/interactivity/sr-only/)
