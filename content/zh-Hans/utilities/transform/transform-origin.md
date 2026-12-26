---
title: "变换原点"
description: "设置元素旋转、缩放或倾斜时使用的中心、边或角。"
---

# 变换原点

`origin-*` 设置 `transform-origin`，即旋转、缩放和倾斜时保持不动的点。默认原点是元素中心。若要围绕角旋转，或从边缘展开（例如下拉菜单从按钮处展开），可使用这些类。

## 示例

### 旋转

各示例均旋转 15°（`rotate-15`），虚线表示旋转前的位置。标题标出原点类，对应保持不动的角或边。

:::example {id="utilities/transform/transform-origin" label="旋转原点"}
:::

### 缩放

示例分别朝不同的原点缩小（`scale-1/4`）。

:::example {id="utilities/transform/transform-origin-scale" label="缩放原点"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择原点

| 类 | 原点 |
| :--- | :--- |
| `origin-center` | 中心，默认值 |
| `origin-top`, `origin-bottom` | 顶边或底边的中点 |
| `origin-inline-start`, `origin-inline-end` | 左边或右边的中点 |
| `origin-top-inline-start`, `origin-top-inline-end` | 左上角或右上角 |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | 左下角或右下角 |

### 从按钮处展开菜单

按钮下方的菜单可以顶边为原点缩放，使它从按钮向下展开，而非从自身中心向外扩展：

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## 限制

- `inline-start` 和 `inline-end` 类指定物理方向 `left` 和 `right`，在从右向左书写时不会互换。
- 仅设置原点不会产生移动。请与旋转、缩放或倾斜类搭配使用。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [旋转](/zh-hans/utilities/transform/transform-rotate/)
- [缩放](/zh-hans/utilities/transform/transform-scale/)
- [倾斜](/zh-hans/utilities/transform/transform-skew/)
