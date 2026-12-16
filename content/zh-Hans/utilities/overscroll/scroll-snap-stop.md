---
title: "滚动吸附停止方式"
description: "防止快速滚动时跳过元素，让列表逐项停靠。"
---

# 滚动吸附停止方式

`snap-always` 和 `snap-normal` 设置 `scroll-snap-stop`，决定快速滚动时能否跳过吸附元素。不可跳过步骤的分步列表和幻灯片可使用 `snap-always`。

## 示例

在触控板或触摸屏上快速滑动列表。每张卡片与列表同宽。`snap-normal` 允许越过多张卡片，`snap-always` 会在下一张停下。

:::example {id="utilities/overscroll/scroll-snap-stop" label="跳过与强制停止"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

| 类 | 快速滚动时 |
| :--- | :--- |
| `snap-normal` | 可以跳过元素，默认行为 |
| `snap-always` | 每个元素都必须停靠 |

在各元素上将停止方式与对齐类一起使用：

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">第 1 步</section>
  <section class="snap-start snap-always shrink-none w-full">第 2 步</section>
</div>
```

## 限制

- 元素必须设置吸附对齐，其容器也必须设置吸附类型。
- 鼠标滚轮通常按步进滚动，不会越过多个元素。触控板和触摸屏上的差异更明显。
- 长列表使用 `snap-always` 后必须逐项翻动。产品目录和图库通常保留 `snap-normal`。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [滚动吸附类型](/zh-hans/utilities/overscroll/scroll-snap-type/)
- [滚动吸附对齐](/zh-hans/utilities/overscroll/scroll-snap-align/)
