---
title: "表格布局"
description: "指定浏览器是根据所有单元格的内容，还是根据首行来计算列宽。"
---

# 表格布局

`table-auto` 和 `table-fixed` 通过 `table-layout` 设置浏览器在各列间分配表格宽度的方式。需要使列宽保持可预测、不随数据内容变化时，请使用 `table-fixed`。

## 示例

示例为相同表格应用不同的类。使用 `table-auto` 时，长文本所在列会占据几乎全部宽度；使用 `table-fixed` 时各列平分宽度，文字自动换行。

:::example {id="utilities/tables/table-layout" label="table-auto 和 table-fixed"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 列宽 |
| :--- | :--- |
| `table-auto` | 由所有单元格的内容决定；表格默认行为 |
| `table-fixed` | 由首行单元格或 `col` 元素的宽度决定，其余空间平均分配 |

使用 `table-fixed` 时，可以在首行单元格上设置列宽：

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">代码</th><th>说明</th><th class="w-f0">状态</th></tr>
  </thead>
  …
</table>
```

`table-fixed` 可以加快大表格的渲染，因为浏览器无需读取所有行来计算列宽。

## 限制

- `table-fixed` 仅在表格已设置宽度时生效。`table` 类会设置 `width: 100%`。
- 在狭窄的 `table-fixed` 列中，不带空格的长单词可能超出单元格。请为单元格启用单词换行。
- 不支持视口宽度或状态前缀。

## 相关内容

- [表格默认参数](/zh-hans/utilities/tables/tables-default-parameters/)
- [表格边框与单元格间距](/zh-hans/utilities/tables/table-border-spacing/)
