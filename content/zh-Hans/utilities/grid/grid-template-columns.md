---
title: "网格列模板"
description: "将网格容器划分为指定数量的等宽列。"
---

# 网格列模板

`grid-col-*` 设置 `grid-template-columns`，指定网格容器内等宽列的数量。默认书写方向下，项目从左向右排列。可与 [`grid`](/zh-hans/utilities/layout/display/) 搭配，用于卡片网格、表单和页面布局。

## 示例

### 列数

上方标签显示容器所用的类。

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：窄屏显示一列，从 `sm` 起显示两列，从 `lg` 起显示四列。

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### 嵌套网格

`grid-col-subgrid` 沿用父网格的列，使子网格内的项目精确对齐父网格的列线。

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{value}` | `grid-template-columns: repeat({value}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{value}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{value})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:grid-col-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## 用法

### 选择取值

- `grid-col-1` … `grid-col-12` 创建等宽列。项目可使用 [`col-span-*`](/zh-hans/utilities/grid/grid-column/) 跨越多列。
- `grid-col-none` 移除列模板，使网格自动创建列。用 [`auto-cols-*`](/zh-hans/utilities/grid/grid-auto-columns/) 指定隐式列宽。
- `grid-col-subgrid` 适用于横跨父网格多列的子网格。

### 卡片网格

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>卡片</article>
  <article>卡片</article>
  <article>卡片</article>
</div>
```

### 十二列

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">面板</aside>
  <main class="col-span-12 md:col-span-9">内容</main>
</div>
```

## 限制

- 每列定义为 `minmax(0, 1fr)`。长单词或宽图片不会撑大列，而可能溢出。
- 工具类无法逐列指定宽度，模板中的所有列等宽。
- 列按书写方向排列。设置 `dir="rtl"` 时第一列位于右侧。

## 相关内容

- [网格列跨度](/zh-hans/utilities/grid/grid-column/)
- [网格行模板](/zh-hans/utilities/grid/grid-template-rows/)
- [项目间隙](/zh-hans/utilities/grid-and-flexbox-utilities/gap/)
- [显示方式](/zh-hans/utilities/layout/display/)
