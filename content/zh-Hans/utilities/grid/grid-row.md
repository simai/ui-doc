---
title: "网格行跨度"
description: "设置网格项占据的行数。"
---

# 网格行跨度

`row-span-*` 设置 `grid-row`，决定项目跨越多少行。适用于需要与几项相邻内容等高的卡片、图片或侧栏。

## 示例

### 跨越的行数

示例是三列网格，高亮项目标出其所用的类。`row-span-full` 需要显式行模板，此处为 `grid-row-3`。

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3 和 row-span-full"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:row-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `row-span-1` … `row-span-6` 从自动放置的位置起跨越指定行数。
- `row-span-full` 从 [`grid-row-*`](/zh-hans/utilities/grid/grid-template-rows/) 模板的第一行跨到最后一行。
- `row-auto` 取消显式跨度，使项目占一行。

要指定起点或终点，请使用 [`row-start-*`](/zh-hans/utilities/grid/grid-row-start/) 或 [`row-end-*`](/zh-hans/utilities/grid/grid-row-end/)。

### 图库中的大卡片

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">主图</figure>
  <figure>照片</figure>
  <figure>照片</figure>
  <figure>照片</figure>
  <figure>照片</figure>
</div>
```

### 别名

各类均有带 `grid-` 前缀的别名，如 `grid-row-span-2`、`grid-row-span-full`、`grid-row-auto`。建议在标记中使用短名称，与列方向的 `col-span-*` 保持一致。

## 限制

- `row-span-full` 只覆盖模板定义的行；没有模板时仅占一行。
- `row-span-2` 设置项目跨两行，`grid-row-2` 则用于容器，定义两行的模板。

## 相关内容

- [网格行模板](/zh-hans/utilities/grid/grid-template-rows/)
- [网格行起始线](/zh-hans/utilities/grid/grid-row-start/)
- [网格行结束线](/zh-hans/utilities/grid/grid-row-end/)
- [网格列跨度](/zh-hans/utilities/grid/grid-column/)
