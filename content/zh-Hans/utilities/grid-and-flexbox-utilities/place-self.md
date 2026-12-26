---
title: "双轴对齐单项"
description: "用一个类同时设置单个网格项在其单元格中的水平和垂直对齐。"
---

# 双轴对齐单项

`self-*` 设置 `place-self`，以同一值设置 `align-self` 和 `justify-self`。它独立于容器的 [`items-*`](/zh-hans/utilities/grid-and-flexbox-utilities/place-items/)，可将某个项目置于单元格角落或中央。

## 示例

### 取值

示例网格只有一个固定高度的单元格，上方标签标出项目所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:self-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `self-auto` 让项目跟随容器，是默认值，可在其他断点取消 `self-*`。
- `self-start`、`self-center`、`self-end` 保留项目自身尺寸，并在单元格两轴的起点、中央或终点对齐。
- `self-stretch` 让项目填满单元格。

### 卡片角落的标签

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="照片">
  <span class="row-start-1 col-start-1 self-start">新品</span>
</div>
```

## 限制

- 在弹性容器中只有 `align-self` 分量生效，即沿交叉轴对齐，与 [`self-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-self/) 相同。
- 将类加在项目自身。

## 相关内容

- [双轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/place-items/)
- [沿交叉轴对齐单项](/zh-hans/utilities/grid-and-flexbox-utilities/align-self/)
- [沿行轴对齐单个网格项](/zh-hans/utilities/grid-and-flexbox-utilities/justify-self/)
