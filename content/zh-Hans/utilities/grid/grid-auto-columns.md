---
title: "隐式列宽"
description: "设置网格在列模板之外自动创建的列宽。"
---

# 隐式列宽

`auto-cols-*` 设置 `grid-auto-columns`，即网格自动创建的隐式列的宽度。列数取决于项目数时，可与 `grid-flow-col` 配合，用于按钮栏、选项卡和横向卡片列表。

## 示例

### 列宽

此网格使用 `grid-flow-col`，没有显式列模板，因此每项各占一列。上方标签标出容器所用的类。

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:auto-cols`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `auto-cols` 按内容确定宽度，并在各列间分配剩余空间。这是默认值。
- `auto-cols-min` 按最长单词确定宽度。文本会换行，列尽可能窄。
- `auto-cols-max` 按不换行的文本宽度设置列宽，剩余空间留空。
- `auto-cols-fr` 让所有列等宽，列数不限。

### 等宽按钮

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">返回</button>
  <button type="button">保存草稿</button>
  <button type="button">下一步</button>
</div>
```

## 限制

- 这些类只控制模板以外的列。使用 `grid-col-*` 时，它们作用于项目在模板右侧新增的列。

## 相关内容

- [网格自动放置](/zh-hans/utilities/grid/grid-auto-flow/)
- [隐式行高](/zh-hans/utilities/grid/grid-auto-rows/)
- [网格列模板](/zh-hans/utilities/grid/grid-template-columns/)
