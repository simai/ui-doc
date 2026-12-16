---
title: "活动行和单元格"
description: "高亮表格中选中的行、单元格，以及指针所在行。"
---

# 活动行和单元格

`table-active` 为选中的行或单元格添加选中背景，`table-hover` 高亮指针所在行。适用于可选中或点击打开行的表格。

## 示例

### 选中的行和单元格

将 `table-active` 放在 `tr` 上可高亮整行，放在 `td` 上则只高亮该单元格。

:::example {id="utilities/tables/tables-active-rows-and-cells" label="为行或单元格应用 table-active"}
:::

### 指针所在行

将指针移到带 `table-hover` 类的表格行上。

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-table-active-bg` | 由主题设置 |
| `--sf-table-active-color` | 由主题设置 |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | 由主题设置 |
| `--sf-table-hover-color` | 由主题设置 |

## 用法

这两个类都在带 `table` 类的表格中使用。`table` 绘制单元格背景，状态类只改变其 `--sf-table-accent-bg` 变量。

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

将 `table-hover` 应用于表格，它只高亮 `tbody` 中的行，表头不受影响。将 `table-active` 应用于当前选中的行或单元格。

以下表格变量控制颜色：

| 变量 | 在 `table` 类中的值 |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## 限制

- 选中背景与 [`table-stripe` 条纹](/zh-hans/utilities/tables/tables-alternating-rows-and-columns/)的底色相同，因此在带条纹的表格中，选中行与条纹无法仅靠颜色区分。条纹和悬停高亮都在单元格上设置背景，会覆盖行上的 `table-active`；此时请将 `table-active` 应用于单元格。
- 颜色高亮还应搭配可供屏幕阅读器识别的选中标记。例如，在角色为 `grid` 的表格中使用 `aria-selected="true"`。
- 不支持视口宽度或状态前缀；`table-hover` 本身会响应指针悬停。

## 相关内容

- [交替行色和列色](/zh-hans/utilities/tables/tables-alternating-rows-and-columns/)
- [表格默认参数](/zh-hans/utilities/tables/tables-default-parameters/)
