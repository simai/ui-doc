---
title: "交替行色和列色"
description: "为表格的行或列交替着色，以便读者沿行或列阅读。"
---

# 交替行色和列色

`table-stripe` 为表格主体的奇数行着色，`table-stripe-col` 为偶数列着色。适用于较长或较宽、容易看错行列的表格。

## 示例

左侧沿行显示条纹，右侧沿列显示条纹。

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe 和 table-stripe-col"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-table-stripe-bg` | 由主题设置 |
| `--sf-table-stripe-color` | 由主题设置 |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## 用法

在表格上同时使用条纹类与 `table` 类：`table` 绘制单元格背景，条纹类则更改相应变量。

```html
<table class="table table-stripe">…</table>
```

| 类 | 着色范围 |
| :--- | :--- |
| `table-stripe` | `tbody` 内第 1、3、5… 行，不包括表头 |
| `table-stripe-col` | 所有行中的第 2、4… 列，包括表头 |

条纹颜色由 `--sf-table-stripe-bg` 定义，默认为 `var(--sf-surface-state-hover)`，即不透明度为 4% 的悬停层。条纹内的文字颜色由 `--sf-table-stripe-color` 定义。半透明背景适合不同表面和两种主题。

## 限制

- 条纹背景会覆盖行上的 `table-active`，并与其颜色相同。详见[活动行和单元格](/zh-hans/utilities/tables/tables-active-rows-and-cells/)。
- 行号在每个 `tbody` 内重新计算。
- 不支持视口宽度或状态前缀。

## 相关内容

- [活动行和单元格](/zh-hans/utilities/tables/tables-active-rows-and-cells/)
- [表格默认参数](/zh-hans/utilities/tables/tables-default-parameters/)
