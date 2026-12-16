---
title: "缩放"
description: "沿双轴或单轴缩放元素，可用于悬停反馈和入场效果。"
---

# 缩放

`scale-*` 围绕元素中心缩小或放大元素，保留原有布局空间。适用于卡片和按钮的悬停反馈、入场效果或沿单轴压缩元素。

## 示例

### 角度等级

虚线表示缩放前的尺寸。标题标有所用的类。

:::example {id="utilities/transform/transform-scale" label="缩放等级"}
:::

### 单轴缩放

`scale-x-*` 仅改变宽度，`scale-y-*` 仅改变高度。

:::example {id="utilities/transform/transform-scale-axis" label="沿单轴缩放"}
:::

### 悬停

使用 `hover:` 前缀可在悬停时缩放元素。将指针移到示例上查看效果。`transition-transform` 让缩放平滑过渡。

:::example {id="utilities/transform/transform-scale-hover" label="悬停时缩放"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `hover:`。例如 `hover:scale-0`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 角度等级

等级数字并非缩放倍数。小于 1 的等级会缩小元素，大于 1 的等级会放大元素。

| 等级 | 缩放比例 |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

`scale-*`、`scale-x-*` 和 `scale-y-*` 使用相同等级。悬停反馈通常使用 `scale-2` 或 `scale-3` 即可；`scale-1/2` 适合按下效果。

```html
<div class="transition-transform hover:scale-2">卡片</div>
```

### 隐藏与显示

`scale-0` 将元素缩成一个点，但布局空间仍然保留，屏幕阅读器也仍能读取。要彻底隐藏元素，请结合[可见性](/zh-hans/utilities/layout/visibility/)类使用。

## 限制

- 旋转、缩放、倾斜和平移都会设置完整的 `transform` 属性，因此同一元素上只有一类变换生效。`rotate-45 scale-2` 无法同时旋转并放大。仅 `x` 和 `y` 平移可以组合。
- 变换不会改变布局。相邻元素仍在原位，放大或旋转的元素可能与它们重叠。
- 放大会拉伸已绘制的元素。`scale-4` 可能使小号文字和细线变得模糊。
- 仅支持 `hover:`，不支持视口宽度前缀。

## 相关内容

- [变换原点](/zh-hans/utilities/transform/transform-origin/)
- [旋转](/zh-hans/utilities/transform/transform-rotate/)
- [过渡属性](/zh-hans/utilities/animation/animation-transition-property/)
