---
title: "旋转"
description: "将元素旋转 1° 至 180°，可用于倾斜标签、箭头和图标。"
---

# 旋转

`rotate-*` 将元素顺时针旋转指定的角度。可改变箭头和尖括号图标的方向，绘制倾斜标签，或让卡片略微倾斜，呈现随意摆放的效果。

## 示例

### 角度等级

虚线表示元素旋转前的位置。示例以中心为原点旋转，标题标出所用的类。

:::example {id="utilities/transform/transform-rotate" label="旋转角度"}
:::

### 悬停

`hover:` 前缀仅在指针悬停时旋转元素。将指针移到示例上查看效果。`transition-transform` 让旋转平滑过渡。

:::example {id="utilities/transform/transform-rotate-hover" label="悬停时旋转"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `hover:`。例如 `hover:rotate-0`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择角度

`rotate-1` 至 `rotate-5` 用于轻微倾斜，`rotate-15` 和 `rotate-45` 提供更明显的倾斜效果，`rotate-90` 和 `rotate-180` 可以改变图标朝向。类名中的数字表示角度。

### 改变箭头方向

可在悬停时或通过脚本添加类，旋转可展开区块中的尖括号图标：

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

使用[变换原点](/zh-hans/utilities/transform/transform-origin/)类指定旋转中心。

## 限制

- 旋转、缩放、倾斜和平移都会设置完整的 `transform` 属性，因此同一元素上只有一类变换生效。`rotate-45 scale-2` 无法同时旋转并放大。仅 `x` 和 `y` 平移可以组合。
- 变换不会改变布局。相邻元素仍在原位，放大或旋转的元素可能与它们重叠。
- 没有负角度类；逆时针旋转需在项目样式中设置。
- 仅支持 `hover:`，不支持视口宽度前缀。

## 相关内容

- [变换原点](/zh-hans/utilities/transform/transform-origin/)
- [缩放](/zh-hans/utilities/transform/transform-scale/)
- [过渡属性](/zh-hans/utilities/animation/animation-transition-property/)
