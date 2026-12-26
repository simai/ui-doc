---
title: "网格列跨度"
description: "设置网格项占据的列数。"
---

# 网格列跨度

`col-span-*` 设置 `grid-column`，决定项目跨越多少列。适用于需要跨多列的卡片、表单字段或页面区域。

## 示例

### 跨越的列数

示例是六列网格，每个项目上标出所用的类。

:::example {id="utilities/grid/grid-column" label="col-span-2 … col-span-full 和 col-auto"}
:::

### 视口宽度

视口宽度前缀从指定断点起生效。调整视口：在窄屏上每项占满一行，从 `md` 起每项占六列中的两列。

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:col-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `col-span-1` … `col-span-12` 从自动放置的位置起跨越指定列数。
- `col-span-full` 从模板的第一列跨到最后一列。
- `col-auto` 取消显式跨度，使项目占一列。

要指定起点或终点，请使用 [`col-start-*`](/zh-hans/utilities/grid/grid-column-start/) 或 [`col-end-*`](/zh-hans/utilities/grid/grid-column-end/)。

### 横跨整行的表单字段

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>名字 <input type="text"></label>
  <label>姓氏 <input type="text"></label>
  <label class="md:col-span-full">评论 <textarea></textarea></label>
</form>
```

## 限制

- 指定的 `col-span-*` 超过模板列数时，网格会在模板右侧新增列，可能超出预期宽度。
- `col-span-full` 只覆盖 [`grid-col-*`](/zh-hans/utilities/grid/grid-template-columns/) 模板定义的列；没有显式模板时仅占一列。

## 相关内容

- [网格列模板](/zh-hans/utilities/grid/grid-template-columns/)
- [网格列起始线](/zh-hans/utilities/grid/grid-column-start/)
- [网格列结束线](/zh-hans/utilities/grid/grid-column-end/)
- [网格行跨度](/zh-hans/utilities/grid/grid-row/)
