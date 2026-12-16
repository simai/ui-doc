---
title: "网格自动放置"
description: "控制未指定位置的项目按行还是按列排列，以及是否回填网格空位。"
---

# 网格自动放置

`grid-flow-*` 设置 `grid-auto-flow`，分别控制未定位项目的放置方向和是否回填空位。可用于按列排列内容或紧凑排列不同宽度的卡片。

## 示例

### 行与列

`grid-flow-row` 先填满一行，再移至下一行；`grid-flow-col` 从上到下填满一列再换列。此处的列向示例使用两行网格。

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row 和 grid-flow-col"}
:::

### 回填空位

第 2 项和第 3 项较宽。常规放置会在行内留下空格；`grid-flow-row-dense` 允许后续项目回填空位，因此视觉顺序可能改变。

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row 和 grid-flow-row-dense"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:grid-flow-row`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `grid-flow-row` 按行放置，是网格容器的默认值。可在某个视口断点恢复此行为。
- `grid-flow-col` 按列放置。请用 [`grid-row-*`](/zh-hans/utilities/grid/grid-template-rows/) 模板指定行数，否则所有项目都会排在一行。
- `grid-flow-row-dense` 和 `grid-flow-col-dense` 使用相同的方向，但允许项目填入较宽邻项留下的空位。

### 紧凑图库

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">宽幅照片</figure>
  <figure class="col-span-3">全景图</figure>
  <figure>照片</figure>
  <figure>照片</figure>
</div>
```

## 限制

- 回填可能使视觉顺序与键盘焦点和屏幕阅读器遵循的标记顺序不一致。因此应避免用于依赖顺序的链接列表、表单和操作步骤。

## 相关内容

- [网格列模板](/zh-hans/utilities/grid/grid-template-columns/)
- [网格行模板](/zh-hans/utilities/grid/grid-template-rows/)
- [隐式列宽](/zh-hans/utilities/grid/grid-auto-columns/)
