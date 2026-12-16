---
title: "网格列起始线"
description: "将网格项放在指定编号的列中。"
---

# 网格列起始线

`col-start-*` 设置 `grid-column-start`，即项目开始的网格线。可以将项目向右移，在左侧留出空列，也可独立于标记顺序指定其所在列。

## 示例

### 网格线编号

此网格有六列，上方标出列号。第 `1` 条线位于第一列左边缘，因此 `col-start-3` 将项目放在第三列。

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:col-start-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `col-start-1` … `col-start-13` 指定项目起始线的编号。十二列网格有十三条列线。
- `col-start-auto` 让布局自动选择位置，可在其他断点取消 `col-start-*`。

配合 `col-span-*` 可指定起点和跨度；配合 [`col-end-*`](/zh-hans/utilities/grid/grid-column-end/) 可指定起点和终点。

### 网格中居中的内容块

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">文章正文</article>
</div>
```

## 限制

- 编号超过模板网格线的数量时，会在模板右侧新增列。
- 网格线按书写方向编号。设置 `dir="rtl"` 时，第 `1` 条线位于网格右边缘。

## 相关内容

- [网格列结束线](/zh-hans/utilities/grid/grid-column-end/)
- [网格列跨度](/zh-hans/utilities/grid/grid-column/)
- [网格行起始线](/zh-hans/utilities/grid/grid-row-start/)
