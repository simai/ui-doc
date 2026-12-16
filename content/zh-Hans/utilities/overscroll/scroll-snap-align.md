---
title: "滚动吸附对齐"
description: "指定滚动停止后元素与容器起点、中心或终点对齐。"
---

# 滚动吸附对齐

`snap-start`、`snap-center`、`snap-end` 和 `snap-align-none` 设置 `scroll-snap-align`，指定滚动吸附时元素与容器对齐的点。将其应用于已设置[吸附类型](/zh-hans/utilities/overscroll/scroll-snap-type/)的容器中的各个元素。

## 示例

横向滚动各列表后松手。标题标出卡片上的类，卡片会在列表的起点、中心或终点停下。

:::example {id="utilities/overscroll/scroll-snap-align" label="起点、中心和终点"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择对齐方式

| 类 | 卡片的停止位置 |
| :--- | :--- |
| `snap-start` | 容器起点，适合从左到右阅读的列表 |
| `snap-center` | 容器中心，适合一次突出一张卡片的轮播 |
| `snap-end` | 容器终点 |
| `snap-align-none` | 不吸附，适用于希望单独排除的列表项 |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

通过[滚动内边距](/zh-hans/utilities/overscroll/scroll-padding/)或[滚动外边距](/zh-hans/utilities/overscroll/scroll-margin/)设置容器边缘与卡片的距离。

## 限制

- 如果容器没有设置吸附类型，这些类不会生效。
- `start` 和 `end` 为逻辑边缘。从右向左书写时，水平列表的起点在右侧。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [滚动吸附类型](/zh-hans/utilities/overscroll/scroll-snap-type/)
- [滚动吸附停止方式](/zh-hans/utilities/overscroll/scroll-snap-stop/)
