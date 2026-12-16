---
title: "带外框的表格"
description: "为表格添加圆角外框、水平滚动、单元格分隔线和表头底色。"
---

# 带外框的表格

将 `table-frame` 应用于表格的包裹元素，即可获得圆角外框、内部单元格分隔线和有底色的表头。各列超出可用宽度时可在外框内水平滚动。适用于正文中的参数表、属性表和对照表，无需为 `.table` 编写额外规则。

## 示例

:::example {id="utilities/tables/table-frame" label="用 table-frame 包裹 table"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `table-frame` | `从视口宽度 md: --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background); .table-frame > .table { 从视口宽度 md: width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame > .table > :not(caption) > * > * { 从视口宽度 md: min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { 从视口宽度 md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :has(> .sr-only:only-child) { 从视口宽度 md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :first-child { 从视口宽度 md: padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > :last-child { 从视口宽度 md: padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > .text-center { 从视口宽度 md: text-align: center }; .table-frame > .table > :not(caption) > * > .text-end { 从视口宽度 md: text-align: end }; .table-frame > .table > :not(caption) > * > .table-numeric { 从视口宽度 md: text-align: end }; .table-frame > .table > :not(caption) > tr > :first-child { 从视口宽度 md: position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame > .table > :is(tbody, tfoot) > tr > :first-child { 从视口宽度 md: background-color: var(--sf-table-frame-background) }; .table-frame > .table > :not(caption) > * > *:last-child { 从视口宽度 md: border-inline-end-width: var(--sf-0) }; .table-frame > .table > :last-child > tr:last-child > * { 从视口宽度 md: border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame > .table > thead > tr > * { 从视口宽度 md: padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) { 从视口宽度 md: --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table { 从视口宽度 md: width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > * { 从视口宽度 md: min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { 从视口宽度 md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> .sr-only:only-child) { 从视口宽度 md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :first-child { 从视口宽度 md: padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :last-child { 从视口宽度 md: padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-center { 从视口宽度 md: text-align: center }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-end { 从视口宽度 md: text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .table-numeric { 从视口宽度 md: text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > tr > :first-child { 从视口宽度 md: position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :is(tbody, tfoot) > tr > :first-child { 从视口宽度 md: background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > *:last-child { 从视口宽度 md: border-inline-end-width: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :last-child > tr:last-child > * { 从视口宽度 md: border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > thead > tr > * { 从视口宽度 md: padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-surface-place` | `var(--sf-surface-page)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-e0` | `5rem` |
| `--sf-focus-room` | `var(--sf-space-1\/4)` |
| `--sf-0` | `0` |
| `--sf-table-frame-head-background` | 由主题设置 |
| `--sf-weight--medium` | `500` |

## 用法

用带 `table-frame` 类的元素包裹具有 `table` 类的表格：

```html
<div class="table-frame">
  <table class="table">
    <thead>…</thead>
    <tbody>…</tbody>
  </table>
</div>
```

此类提供公开变量以控制外框。要调整单个外框，在包裹元素上设置变量；要调整所有外框，在项目主题中设置：

| 变量 | 默认值 | 作用 |
|:---|:---|:---|
| `--sf-table-frame-border-color` | `var(--sf-outline-variant)` | 外框和单元格分隔线的颜色 |
| `--sf-table-frame-radius` | `var(--sf-radius--surface)` | 外框圆角 |
| `--sf-table-frame-background` | `var(--sf-surface-place)`，即外框所在层级的背景色 | 外框和单元格背景 |
| `--sf-table-frame-head-background` | `var(--sf-surface-container)` | 表头填充色 |
| `--sf-table-frame-head-color` | `var(--sf-on-surface)` | 表头文字颜色 |
| `--sf-table-frame-head-padding-block` | `var(--sf-space-1)` | 表头上下内边距 |
| `--sf-table-frame-cell-padding-block` | `var(--sf-space-1/2)` | 单元格上下内边距 |
| `--sf-table-frame-cell-padding-inline` | `var(--sf-space-1)` | 单元格左右内边距 |
| `--sf-table-frame-cell-min-inline-size` | `var(--sf-e0)` | 单元格最小宽度 |

## 限制

- 外框由包裹元素绘制，内部表格使用分离边框。若合并边框，表格外线会盖住外框，导致拐角看起来呈直角。
- 仅包裹元素的直接子表格获得样式，更深层嵌套的表格不受影响。
- 最后一列和最后一行不绘制外侧分隔线，该处由外框绘制。
- 不支持视口宽度或状态前缀。

## 相关内容

- [表格默认参数](/zh-hans/utilities/tables/tables-default-parameters/)
- [表格边框](/zh-hans/utilities/tables/table-border/)
