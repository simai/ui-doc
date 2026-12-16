---
title: "双轴对齐各项"
description: "用一个类同时设置各网格项在单元格中的水平和垂直对齐。"
---

# 双轴对齐各项

`items-*` 设置 `place-items`，以同一个值设置 `align-items` 和 `justify-items`。例如，`items-center` 使每个项目在其单元格内居中。

## 示例

### 取值

示例为固定高度的三列网格，上方标签标出容器所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:items-start`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `items-start`、`items-center`、`items-end` 保留项目自身尺寸，并在单元格两轴的起点、中央或终点对齐。
- `items-stretch` 让项目填满单元格，是网格的默认行为。

### 在单元格内居中图标

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="第一项">
  <img src="2.svg" alt="第二项">
  <img src="3.svg" alt="第三项">
  <img src="4.svg" alt="第四项">
</div>
```

要分别设置一条轴，可使用 [`items-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/) 或 [`items-main-*`](/zh-hans/utilities/grid-and-flexbox-utilities/justify-items/)。

## 限制

- 在横向弹性容器中只有垂直分量生效：`flex items-center` 与 `items-cross-center` 一样都沿交叉轴居中。主轴应使用 [`justify-*`](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/)。

## 相关内容

- [沿交叉轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/)
- [沿行轴对齐各网格项](/zh-hans/utilities/grid-and-flexbox-utilities/justify-items/)
- [双轴对齐单项](/zh-hans/utilities/grid-and-flexbox-utilities/place-self/)
