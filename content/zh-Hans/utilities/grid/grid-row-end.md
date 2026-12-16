---
title: "网格行结束线"
description: "指定网格项沿垂直方向结束的网格线。"
---

# 网格行结束线

`row-end-*` 设置 `grid-row-end`。需要按上下两条网格线指定项目范围时，可与 [`row-start-*`](/zh-hans/utilities/grid/grid-row-start/) 配合使用。

## 示例

### 起始线与结束线

此网格有三列。`row-start-1 row-end-3` 占据第一、第二行，因为第 `3` 条线是第二行的下边缘。

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 和 row-start-2 row-end-4"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:row-end-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `row-end-1` … `row-end-7` 指定结束线。未设置 `row-start-*` 时，项目占据该线前的一行。
- `row-end-auto` 由布局选择结束位置，可用于取消其他断点设置的 `row-end-*`。

### 跨三行的侧栏

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">侧栏</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### 别名

每个类都有带 `grid-` 前缀的同义名称，如 `grid-row-end-3`、`grid-row-end-auto`。建议在标记中使用短名称，与列方向的 `col-end-*` 保持一致。

## 限制

- 如果指定的编号超出当前行数，会补充空行直到指定的网格线。

## 相关内容

- [网格行起始线](/zh-hans/utilities/grid/grid-row-start/)
- [网格行跨度](/zh-hans/utilities/grid/grid-row/)
- [网格列结束线](/zh-hans/utilities/grid/grid-column-end/)
