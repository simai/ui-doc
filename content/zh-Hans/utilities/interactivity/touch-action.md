---
title: "触摸操作"
description: "指定由浏览器处理的触摸手势，包括各轴滚动、缩放，或将所有手势交给脚本。"
---

# 触摸操作

`touch-*` 设置 `touch-action`，决定哪些手势由浏览器处理，如水平滚动、垂直滚动或双指缩放。其他手势交给页面脚本处理。适用于地图、轮播、绘图区和滑块。

## 示例

在触摸屏或开发者工具的触摸模拟模式中，向不同方向滑动示例区域。此类不会影响鼠标操作。

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 浏览器自行处理的手势 |
| :--- | :--- |
| `touch-auto` | 所有手势 |
| `touch-none` | 无，手势由脚本处理 |
| `touch-pan-x` | 水平滚动 |
| `touch-pan-y` | 垂直滚动 |
| `touch-pan-left`, `touch-pan-right` | 初始方向为向左或向右的滚动 |
| `touch-pan-up`, `touch-pan-down` | 初始方向为向上或向下的滚动 |
| `touch-pinch-zoom` | 双指缩放 |
| `touch-manipulation` | 滚动和缩放，不包括双击缩放 |

水平方向的轮播，保留页面的垂直滚动：

```html
<div class="touch-pan-y">…由脚本切换的幻灯片…</div>
```

地图或绘图区，所有手势均由脚本处理：

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation` 移除浏览器为了识别双击而保留的点击延迟。

## 限制

- 在大区块上使用 `touch-none` 会使用户在该区域内无法滚动或缩放页面。
- 各浏览器对 `pan-left`、`pan-right`、`pan-up`、`pan-down` 和 `pinch-zoom` 的支持程度不同，请在目标设备上检查。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [指针事件](/zh-hans/utilities/forms/pointer-events/)
- [滚动边界行为](/zh-hans/utilities/overscroll/overscroll-behavior/)
