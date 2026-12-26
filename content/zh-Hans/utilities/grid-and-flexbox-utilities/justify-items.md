---
title: "沿行轴对齐各网格项"
description: "控制各个网格项在单元格内的水平对齐方式。"
---

# 沿行轴对齐各网格项

`items-main-*` 设置 `justify-items`，使网格项在单元格内靠行首、居中、靠行尾或拉伸至全宽。适用于网格项比列窄且需要保持自身宽度的情况。

## 示例

### 取值

三列网格中的项目按文字宽度显示。上方标签标出容器所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:items-main-start`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `items-main-stretch` 使项目占满单元格宽度，是默认行为。可在其他视口宽度下恢复此设置。
- `items-main-start`、`items-main-center`、`items-main-end` 保留项目宽度，并将其置于单元格的行首、中央或行尾。

### 在各列中居中按钮

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">一</button>
  <button type="button">二</button>
  <button type="button">三</button>
</div>
```

单项对齐使用 [`self-main-*`](/zh-hans/utilities/grid-and-flexbox-utilities/justify-self/)，同时设置两轴使用 [`items-*`](/zh-hans/utilities/grid-and-flexbox-utilities/place-items/)。

## 限制

- 这些类仅适用于网格。`justify-items` 对弹性容器无效，弹性项的主轴对齐可使用 [`justify-*`](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/)。
- 单元格行首遵循书写方向。设置 `dir="rtl"` 时，`items-main-start` 靠右边缘对齐。

## 相关内容

- [沿行轴对齐单个网格项](/zh-hans/utilities/grid-and-flexbox-utilities/justify-self/)
- [沿交叉轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/)
- [双轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/place-items/)
