---
title: "网格行起始线"
description: "将网格项放在指定编号的行中。"
---

# 网格行起始线

`row-start-*` 设置 `grid-row-start`，即项目在垂直方向上的起始线。可独立于标记顺序将项目放入指定行。

## 示例

### 网格线编号

此网格有三列。第 `1` 条线位于第一行上边缘。`row-start-2` 将项目放在第二行，其余项目在周围自动排列。

:::example {id="utilities/grid/grid-row-start" label="row-start-2 和 row-start-3 col-start-2"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:row-start-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `row-start-1` … `row-start-7` 指定项目起始线的编号。
- `row-start-auto` 由布局选择位置，可用于取消其他断点设置的 `row-start-*`。

配合 `row-span-*` 可指定起点和跨越的行数；配合 [`row-end-*`](/zh-hans/utilities/grid/grid-row-end/) 可指定起点和终点。再配合 [`col-start-*`](/zh-hans/utilities/grid/grid-column-start/)，即可将项目放入指定单元格。

### 按编号指定单元格

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">第二行第三列</div>
</div>
```

### 别名

每个类都有带 `grid-` 前缀的同义名称，如 `grid-row-start-2`、`grid-row-start-auto`。建议在标记中使用短名称，与列方向的 `col-start-*` 保持一致。

## 限制

- 如果指定的编号超出当前行数，会补充空行直到指定的网格线。
- 带显式行号的项目优先放置，因此视觉顺序可能与键盘焦点和屏幕阅读器遵循的标记顺序不同。

## 相关内容

- [网格行结束线](/zh-hans/utilities/grid/grid-row-end/)
- [网格行跨度](/zh-hans/utilities/grid/grid-row/)
- [网格列起始线](/zh-hans/utilities/grid/grid-column-start/)
