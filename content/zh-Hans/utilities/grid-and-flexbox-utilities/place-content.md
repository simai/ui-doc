---
title: "双轴对齐内容"
description: "用一个类在水平和垂直方向上排列网格或可换行弹性容器中的内容。"
---

# 双轴对齐内容

`content-*` 设置 `place-content`，为 `align-content` 和 `justify-content` 指定相同值。在网格中，它控制列和行的位置；在可换行的弹性容器中，它同时控制每行中的项目和各行的位置。可用 `content-center` 在固定高度的块内居中内容。

## 示例

### 取值

示例为使用 `flex-wrap` 的固定高度弹性容器，上方标出容器所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:content-center`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `content-start`、`content-center`、`content-end` 使内容靠在一起，并沿两轴对齐到起点、中央或终点。
- `content-between`、`content-around`、`content-evenly` 沿两轴在项目和行之间分配剩余空间。
- `content-stretch` 让各行均分高度，在横向弹性布局中，项目沿水平方向靠行首排列。

### 在块内居中内容

```html
<div class="grid content-center h-f0">
  <p>沿两轴居中</p>
</div>
```

要分别设置一条轴，可使用 [`justify-*`](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/) 和 [`content-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-content/)。

## 限制

- 在未使用 [`flex-wrap`](/zh-hans/utilities/flex/flex-wrap/) 的横向弹性容器中，垂直方向的行对齐不会生效。
- 对齐需要剩余高度。未指定高度且内容刚好撑满块时，垂直方向没有可分配的空间。
- 单独的 `content` 类设置 `display: contents`，详见[显示方式](/zh-hans/utilities/layout/display/)；带连字符的 `content-*` 用于对齐。

## 相关内容

- [沿主轴对齐内容](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/)
- [沿交叉轴对齐内容](/zh-hans/utilities/grid-and-flexbox-utilities/align-content/)
- [双轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/place-items/)
