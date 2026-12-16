---
title: "滚动边界行为"
description: "阻止嵌套区域滚动到边缘后将滚动传递给父元素或页面。"
---

# 滚动边界行为

`scroll-over-*` 设置 `overscroll-behavior`，决定滚动区域到达边缘后继续滚动会发生什么。适用于模态窗口、侧面板、聊天区和下拉列表，可防止滚动这些区域时带动底层页面。

## 示例

用滚轮或手指将内部区域滚动到底，再继续滚动。使用 `scroll-over-auto` 时滚动传递给父区域，使用 `contain` 或 `none` 时则止于内部区域。按钮可将内部区块直接移到底部，计数器显示两个区域的位置。

:::example {id="utilities/overscroll/overscroll-behavior" label="滚动链"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

| 类 | 到达边缘时 |
| :--- | :--- |
| `scroll-over-auto` | 滚动传递给父元素，浏览器默认行为 |
| `scroll-over-contain` | 滚动留在当前区域，保留回弹或发光等边缘反馈 |
| `scroll-over-none` | 滚动留在当前区域，关闭边缘反馈 |

通常使用 `scroll-over-contain` 即可。窗口下方的页面保持静止，用户仍能获得熟悉的边缘反馈。

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- 面板内容 -->
</div>
```

### 单轴

`scroll-over-x-*` 和 `scroll-over-y-*` 分别仅设置水平和垂直方向。例如，可以阻止横向列表带动页面左右移动，同时保留垂直滚动：

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- 列表中的卡片 -->
</div>
```

在根元素上设置 `scroll-over-none` 可关闭移动浏览器的下拉刷新手势。

## 限制

- 此类仅对可滚动元素生效。没有 `overflow-auto` 或 `overflow-scroll` 时，就没有要限制的滚动。
- 此属性不影响脚本滚动和锚点跳转。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [平滑滚动](/zh-hans/utilities/overscroll/overscroll-behavior-smooth/)
- [溢出](/zh-hans/utilities/layout/overflow/)
