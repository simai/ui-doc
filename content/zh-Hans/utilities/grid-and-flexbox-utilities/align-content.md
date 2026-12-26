---
title: "沿交叉轴对齐内容"
description: "当容器有剩余空间时，沿交叉轴对齐换行的弹性行或网格行。"
---

# 沿交叉轴对齐内容

`content-cross-*` 设置 `align-content`。当容器高于各行的总高度时，这些类决定行的位置以及剩余空间如何分配。适用于高度固定且允许子项换行的区域。

## 示例

### 取值

示例是设有 `flex-wrap` 的固定高度弹性容器。五个项目排成两行，上方标签显示容器所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:content-cross-start`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `content-cross-start`、`content-cross-center`、`content-cross-end` 让各行紧靠在一起，并位于交叉轴的起点、中央或终点。
- `content-cross-between`、`content-cross-around`、`content-cross-evenly` 在各行之间分配剩余空间，方式与 [`justify-between`、`justify-around`、`justify-evenly`](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/) 相同。
- `content-cross-stretch` 拉伸各行以均分高度，是弹性容器的默认行为。

### 固定高度区域中的标签

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>标签</span>
  <span>标签</span>
  <span>标签</span>
</div>
```

## 限制

- 在弹性容器中，需使用 [`flex-wrap`](/zh-hans/utilities/flex/flex-wrap/) 或 `flex-wrap-reverse`，这些类才会生效。
- 对齐需要剩余高度。未指定高度时，容器通常刚好包住各行，没有余量可分配。
- `content-cross-*` 移动整行。行内各项的对齐由 [`items-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/) 控制。

## 相关内容

- [沿交叉轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/)
- [双轴对齐内容](/zh-hans/utilities/grid-and-flexbox-utilities/place-content/)
- [弹性项换行](/zh-hans/utilities/flex/flex-wrap/)
