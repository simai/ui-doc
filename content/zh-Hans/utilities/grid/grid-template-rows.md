---
title: "网格行模板"
description: "为网格容器设置指定数量的等高行。"
---

# 网格行模板

`grid-row-*` 设置 `grid-template-rows`，指定网格容器内等高行的数量。适用于按列放置项目（`grid-flow-col`），或将固定高度的区域均分为数行。

## 示例

### 行数

`grid-flow-col` 让项目从上到下填充一列，行模板决定何时换到下一列。在高度固定的块中，各行均分高度，即使某一行包含更多文字。

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:grid-row-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `grid-row-1` … `grid-row-6` 创建等高行。
- `grid-row-none` 移除行模板，让网格随内容增加行，可用 [`auto-rows-*`](/zh-hans/utilities/grid/grid-auto-rows/) 设置其高度。
- `grid-row-subgrid` 让子网格沿用父网格的行。子网格需在父网格中跨越多行。

### 按列排列列表

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>第 1 项</li>
  <li>第 2 项</li>
  <li>第 3 项</li>
  <li>第 4 项</li>
  <li>第 5 项</li>
</ul>
```

## 限制

- `grid-row-2` 设置容器的两行模板，`row-span-2` 设置项目跨越的行数。参见[网格行跨度](/zh-hans/utilities/grid/grid-row/)。
- 行使用 `minmax(0, 1fr)` 定义。如果容器高度固定，装不下的内容可能超出行边界。

## 相关内容

- [网格列模板](/zh-hans/utilities/grid/grid-template-columns/)
- [网格行跨度](/zh-hans/utilities/grid/grid-row/)
- [网格自动放置](/zh-hans/utilities/grid/grid-auto-flow/)
