---
title: "网格列结束线"
description: "指定网格项结束位置所在的列线。"
---

# 网格列结束线

`col-end-*` 设置 `grid-column-end`。需要按起点和终点指定项目范围时，可与 [`col-start-*`](/zh-hans/utilities/grid/grid-column-start/) 配合使用。

## 示例

### 网格线编号

此网格有六列，上方标出列号。第 `7` 条线是第六列的右边缘，因此 `col-start-1 col-end-7` 会占满整行。

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:col-end-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `col-end-1` … `col-end-13` 指定结束线的编号。如果没有 `col-start-*`，项目占据该线前的一列。
- `col-end-auto` 让布局自动选择结束位置，可用于取消其他断点设置的 `col-end-*`。

### 起始线与结束线

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">从第二列到第五列</div>
</div>
```

## 限制

- 编号超过模板的网格线数时，会在模板右侧添加列。
- 网格线按书写方向编号。设置 `dir="rtl"` 时，最后一条线位于网格左边缘。

## 相关内容

- [网格列起始线](/zh-hans/utilities/grid/grid-column-start/)
- [网格列跨度](/zh-hans/utilities/grid/grid-column/)
- [网格行结束线](/zh-hans/utilities/grid/grid-row-end/)
