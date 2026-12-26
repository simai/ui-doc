---
title: "表格边框与单元格间距"
description: "合并相邻单元格的边框，或分别保留边框并设置单元格之间的距离。"
---

# 表格边框与单元格间距

`border-collapse` 和 `border-separate` 决定相邻单元格的边框是否合并为一条线，`border-spacing-*` 根据间距等级设置单元格的间隔。可用于绘制连续的表格网格，也可将单元格排成彼此分开的色块。

## 示例

### 合并和分离边框

每个单元格都有边框。使用 `border-collapse` 时，相邻边框合并为一条线；使用 `border-separate` 时，每个单元格保留自己的边框。

:::example {id="utilities/tables/table-border-spacing" label="border-collapse 和 border-separate"}
:::

### 间距等级

示例按等级设置单元格间距。各表格下方标有所用的类。

:::example {id="utilities/tables/table-border-spacing-scale" label="border-spacing 间距等级"}
:::

### 沿单一轴设置

`border-spacing-x-*` 增大列间距，`border-spacing-y-*` 增大行间距。

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x 和 border-spacing-y"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{value}` | `border-spacing: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{value}` | `border-spacing: var(--sf-space-{value}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{value}` | `border-spacing: 0 var(--sf-space-{value})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 从视口宽度 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 从视口宽度 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 从视口宽度 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 从视口宽度 lg: var(--sf-e0)` |

在 CSS 中，名称中的斜杠需要转义：`var(--sf-space-1\/4)`。

## 用法

单元格间距只在边框分离模式下生效，因此将 `border-spacing-*` 与 `border-separate` 搭配使用：

```html
<table class="border-separate border-spacing-2">…</table>
```

当页面上有使用 [`table`](/zh-hans/utilities/tables/tables-default-parameters/) 类的表格时，所有 `table` 元素都会采用 `border-collapse: collapse`。可用 `border-separate` 为特定表格切换至边框分离模式。

单元格间距与常规间距使用同一套等级，在宽屏上取值更大：

| 类 | 小于 `lg` | 从 `lg` 起 |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

以下数值以 `1rem = 16px` 为准。

## 限制

- `border-spacing-x-*` 设置水平间距并将垂直间距清零，`border-spacing-y-*` 则相反。组合 `border-spacing-x-4 border-spacing-y-2` 时仅一个类生效。若要为两轴设置不同的间距，请自行设置 `border-spacing`。
- 小于 `lg` 时，`1/3` 与 `1/2`、`2` 与 `3`、`5` 与 `6` 的间距分别相同。
- 这些类仅适用于表格以及使用 `display: table` 或 `inline-table` 的元素。
- 这些类不支持视口宽度或状态前缀。

## 相关内容

- [表格边框](/zh-hans/utilities/tables/table-border/)
- [表格默认参数](/zh-hans/utilities/tables/tables-default-parameters/)
- [表格布局](/zh-hans/utilities/tables/table-layout/)
