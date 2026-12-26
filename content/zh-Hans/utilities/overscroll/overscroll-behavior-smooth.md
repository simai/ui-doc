---
title: "平滑滚动"
description: "为锚点跳转和脚本触发的滚动启用或关闭平滑效果。"
---

# 平滑滚动

`scroll-smooth` 和 `scroll-auto` 设置 `scroll-behavior`，决定浏览器在锚点跳转或脚本触发滚动时是平滑移动还是立即定位。框架的基础样式默认让每个元素平滑滚动，因此更常用 `scroll-auto` 来关闭平滑效果。

## 示例

在两个区域中分别点击“向下滚动 75%”。脚本执行相同的滚动操作，计数器显示各自的耗时。

:::example {id="utilities/overscroll/overscroll-behavior-smooth" label="即时滚动与平滑滚动"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `scroll-smooth` | `scroll-behavior: smooth` | — |
| `scroll-auto` | `scroll-behavior: auto` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 何时关闭平滑效果

点击目录链接时，平滑滚动有助于读者理解页面移动到了哪里。对于脚本需要频繁定位的区域，即时滚动更合适，例如始终显示最新消息的消息流、日志或可跳转到指定行的长表格。

```html
<div class="max-h-f4 overflow-auto scroll-auto">
  <!-- 脚本使其保持在底部的消息流 -->
</div>
```

### 整个页面

要控制页面锚点的跳转方式，请将类添加到根元素：

```html
<html class="scroll-auto">
```

`scroll-smooth` 可在平滑滚动被关闭后重新启用。

## 限制

- 此类不影响滚轮、键盘和手势滚动，这些交互的平滑程度由浏览器和操作系统决定。
- 如果脚本在 `scrollTo` 或 `scrollIntoView` 中显式传入 `behavior`，则由脚本决定行为。
- 系统的减少动态效果设置（`prefers-reduced-motion`）不会自动禁用平滑滚动。请在项目样式的 `prefers-reduced-motion: reduce` 媒体查询中设置 `scroll-behavior: auto`。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [滚动边界行为](/zh-hans/utilities/overscroll/overscroll-behavior/)
- [滚动外边距](/zh-hans/utilities/overscroll/scroll-margin/)
