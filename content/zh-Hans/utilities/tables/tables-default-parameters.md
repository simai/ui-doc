---
title: "表格默认参数"
description: "使用 table 类设置宽度、单元格内边距、行分隔线和颜色变量，使用 table-sm 缩小内边距。"
---

# 表格默认参数

`table` 类应用框架的表格样式：占满宽度、设置单元格内边距、在每行下方绘制分隔线，并使用主题角色颜色。条纹、高亮和边框等其他表格类以它为基础。`table-sm` 将单元格内边距减半。

## 示例

### 有类和无类的表格

左侧是无类表格，右侧使用 `table`。

:::example {id="utilities/tables/tables-default-parameters" label="无类表格与使用 table 的表格"}
:::

### 缩小单元格内边距

`table-sm` 将单元格内边距从 8px 减至 4px。紧凑界面密度由页面区域设置（见[密度](/zh-hans/guide/size-and-type/density/)）；`table-sm` 只影响这张表格的内边距。

:::example {id="utilities/tables/tables-default-parameters-small" label="table 和 table table-sm"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `table` | `--sf-table-color: var(--sf-on-surface); --sf-table-head-color: var(--sf-on-surface-variant); --sf-table-border-color: var(--sf-outline-variant); --sf-table-accent-bg: var(--sf-transparent); --sf-table-stripe-color: var(--sf-on-surface); --sf-table-stripe-bg: var(--sf-surface-state-hover); --sf-table-active-color: var(--sf-on-surface); --sf-table-active-bg: var(--sf-surface-state-select); --sf-table-hover-color: var(--sf-on-surface); --sf-table-hover-bg: var(--sf-surface-state-select); width: 100%; inline-size: 100%; margin-bottom: var(--sf-b6); -webkit-margin-after: var(--sf-b6); margin-block-end: var(--sf-b6); color: var(--sf-table-color); vertical-align: top; border-color: var(--sf-table-border-color); text-align: start; null { :where(.table) { caption-side: bottom; border-collapse: collapse }; :where(.table) :where(tbody, td, tfoot, th, thead, tr) { border-color: inherit; border-style: solid; border-width: 0 } }; .table > :not(caption) > * > * { height: var(--sf-ui-1--control-height); block-size: var(--sf-ui-1--control-height); padding: calc(calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)) / 2) calc(var(--sf-space-1) / 2); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); background-image: linear-gradient(var(--sf-table-accent-bg), var(--sf-table-accent-bg)) }; .table > :not(caption) > * > :where(:first-child) { padding-inline-start: var(--sf-space-1) }; .table > :not(caption) > * > :where(:last-child) { padding-inline-end: var(--sf-space-1) }; .table > thead { vertical-align: middle }; .table > tbody { vertical-align: middle }; .table > tfoot { vertical-align: middle }; .table > thead > tr > th { text-align: start }; .table > tbody > tr > th[scope=row] { text-align: start }; .table > thead > tr > th { color: var(--sf-table-head-color); font-weight: var(--sf-weight--medium) }; .table > tbody > tr > th[scope=row] { font-weight: var(--sf-font-weight-bold) }; .table > tbody > tr:where(:hover) > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > * { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }; .table > :not(caption) > * > :where(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)) { width: 0; inline-size: 0; white-space: nowrap }; .table .table-key-line { display: none }; .table > tbody > tr > * > a:where([href]:not(.sf-button)) { color: var(--sf-link); text-decoration-color: currentColor; text-underline-offset: var(--sf-a3) }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):hover { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)).focus-visible { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):focus-visible { text-decoration-line: underline }; .table > :not(caption) > * > * > .line-clamp-2 { margin-bottom: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); -webkit-margin-after: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); margin-block-end: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px) }; .table > caption { padding-top: var(--sf-space-1/2); padding-bottom: var(--sf-space-1/2); padding-block: var(--sf-space-1/2); color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-align: start }; .table > caption.sr-only { padding: 0 }; .table .table-numeric { font-feature-settings: "tnum"; font-variant-numeric: tabular-nums; text-align: end; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) { 从视口宽度 md: word-break: normal; word-wrap: normal }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > :not(.table-key):not(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)):not(:has(> .sr-only:only-child)) { 从视口宽度 md: display: none }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key { 从视口宽度 md: white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) { 从视口宽度 md: width: 100%; inline-size: 100%; max-width: 0; max-inline-size: 0 }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) > a[href] { 从视口宽度 md: display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> .table-key-line) { 从视口宽度 md: height: var(--sf-ui-2--control-height); block-size: var(--sf-ui-2--control-height) }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) .table-key-line { 从视口宽度 md: display: block; overflow: hidden; color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-overflow: ellipsis; white-space: nowrap }` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-surface-state-hover` | `light-dark(var(--sf-neutral-50--alfa-4), var(--sf-neutral-90--alfa-4))` |
| `--sf-surface-state-select` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-b6` | `1rem` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-ui-2--control-height` | `calc(var(--sf-text--height-2) + 2 * var(--sf-ui-2--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-weight--medium` | `500` |
| `--sf-font-weight-bold` | `var(--sf-weight--bold)` |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-link` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-space-1/2` | `0.5rem; 从视口宽度 lg: 0.75rem` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-ui-1/2--control-height` | `calc(var(--sf-text--height-1\/2) + 2 * var(--sf-ui-1\/2--space-y-tightness-default))` |
| `--sf-b2` | `0.75rem` |

在 CSS 中，名称中的斜杠需要转义：`var(--sf-space-1\/2)`。

## 用法

```html
<table class="table">
  <thead>
    <tr><th>城市</th><th>国家</th></tr>
  </thead>
  <tbody>
    <tr><td>莫斯科</td><td>俄罗斯</td></tr>
  </tbody>
</table>
```

`table` 设置以下项目：

- 宽度为 `100%`，表格下方外边距为 `1rem`；
- 每个单元格的内边距为 `0.5rem`，下方有 `1px` 分隔线；
- 文字与行首对齐，普通单元格垂直靠上，表头垂直靠下；
- 定义其他表格类读取的颜色变量。

| 变量 | 默认值 | 着色对象 |
| :--- | :--- | :--- |
| `--sf-table-color` | `var(--sf-on-surface)` | 文字 |
| `--sf-table-border-color` | `var(--sf-outline-variant)` | 线条 |
| `--sf-table-accent-bg` | 透明 | 单元格背景，由条纹和高亮状态更改 |
| `--sf-table-stripe-bg`, `--sf-table-stripe-color` | `var(--sf-surface-state-hover)`、`var(--sf-on-surface)` | `table-stripe` 条纹 |
| `--sf-table-active-bg`, `--sf-table-active-color` | `var(--sf-surface-state-select)`, `var(--sf-on-surface)` | `table-active` |
| `--sf-table-hover-bg`, `--sf-table-hover-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | `table-hover` |

要仅更改一张表格的颜色，请在表格上设置变量。要更改所有表格，请在项目主题中设置。

使用 `m-bottom-0` 可以移除表格下方的外边距。

## 限制

- 加载该类时，还会为页面上的所有 `table` 元素应用 `border-collapse: collapse`，并将 `caption` 放在表格下方。
- 浏览器默认将表头单元格 `th` 居中。`table` 类在表格上设置的对齐方式不会被 `th` 继承。要让表头与数据起点对齐，请在 `th` 上添加 `text-start`。
- 不支持视口宽度或状态前缀。

## 相关内容

- [交替行色和列色](/zh-hans/utilities/tables/tables-alternating-rows-and-columns/)
- [活动行和单元格](/zh-hans/utilities/tables/tables-active-rows-and-cells/)
- [表格边框](/zh-hans/utilities/tables/table-border/)
- [表格布局](/zh-hans/utilities/tables/table-layout/)
- [表格边框与单元格间距](/zh-hans/utilities/tables/table-border-spacing/)
