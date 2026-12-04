---
title: "滚动吸附类型"
description: "设置滚动容器吸附的方向和强度，决定滚动如何停靠在元素上。"
---

# 滚动吸附类型

`snap-x`、`snap-y`、`snap-both`、`snap-mandatory`、`snap-proximity` 和 `snap-none` 通过 `scroll-snap-type` 控制容器对其元素的滚动吸附。适用于轮播、图库和分步列表，让滚动停在完整的元素上。

## 示例

### 吸附强度

横向滚动列表，在两张卡片之间松手。使用 `snap-mandatory` 时始终吸附至某张卡片，`snap-proximity` 仅在靠近卡片时才吸附，`snap-none` 允许停在任意位置。各卡片均使用 `snap-start`。

:::example {id="utilities/overscroll/scroll-snap-type" label="强制吸附、临近吸附和关闭吸附"}
:::

### 垂直轴

`snap-y` 使垂直滚动产生吸附效果。滚动列表，在接近项目起点时松开。

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="垂直吸附"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 容器和元素

在滚动容器上设置吸附类型，在各元素上通过[吸附对齐](/zh-hans/utilities/overscroll/scroll-snap-align/)类设置吸附点。元素没有对齐类时不会吸附。

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### 选择轴和强度

| 类 | 用途 |
| :--- | :--- |
| `snap-x` | 水平列表，使用浏览器默认的临近吸附 |
| `snap-y` | 垂直列表或全屏幻灯片 |
| `snap-both` | 水平和垂直方向均可滚动的区域 |
| `snap-mandatory` | 必须吸附到元素的水平列表 |
| `snap-proximity` | 仅在接近元素时吸附的水平列表 |
| `snap-none` | 关闭吸附 |

## 限制

- `snap-mandatory` 和 `snap-proximity` 自身将轴设为 `x`。与 `snap-y` 或 `snap-both` 组合会覆盖原方向。要使用垂直强制吸附，请在项目样式中设置 `scroll-snap-type: y mandatory`。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [滚动吸附对齐](/zh-hans/utilities/overscroll/scroll-snap-align/)
- [滚动吸附停止方式](/zh-hans/utilities/overscroll/scroll-snap-stop/)
- [滚动内边距](/zh-hans/utilities/overscroll/scroll-padding/)
