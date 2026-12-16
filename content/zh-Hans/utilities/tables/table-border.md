---
title: "表格边框"
description: "为每个单元格和整张表格绘制边框。"
---

# 表格边框

`table-border` 在列之间添加垂直线，并为整张表格添加外框。行的顶部和底部以及单元格的左右两侧均有边框。适用于需要明确分列的密集数据表。

## 示例

左侧仅使用 `table`，各行下方有水平线；右侧额外使用 `table-border`，每个单元格都带边框。

:::example {id="utilities/tables/table-border" label="table 和 table table-border"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## 用法

在 `table` 元素上同时使用此类与 `table` 类，后者设置线条颜色和单元格内边距：

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

线条采用 `table` 类的 `--sf-table-border-color`，默认为 `outline-variant` 角色。要为单张表格更换线条颜色，请直接在表格上设置此变量。

## 限制

- 外框由行和单元格的边框共同组成，仅在合并边框模式下完整可见。含 `table` 类的页面默认使用此模式。使用 `border-separate` 时不会绘制行边框。
- 此类影响直接子元素 `thead`、`tbody`、`tfoot` 及其内部行。表格说明 `caption` 不会获得边框。
- 不支持视口宽度或状态前缀。

## 相关内容

- [表格默认参数](/zh-hans/utilities/tables/tables-default-parameters/)
- [表格边框与单元格间距](/zh-hans/utilities/tables/table-border-spacing/)
