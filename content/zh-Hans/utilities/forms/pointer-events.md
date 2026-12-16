---
title: "指针事件"
description: "让鼠标和触摸操作穿透元素，或恢复元素对指针的响应。"
---

# 指针事件

`pointer-events-none` 和 `pointer-events-auto` 设置 `pointer-events`，决定点击、悬停和触摸是传递给下方元素，还是由元素自身接收。适用于按钮和链接上方的装饰层。

## 示例

每个按钮上都有一个半透明层。将指针移到上面：带 `pointer-events-none` 的层让按钮接收到指针，带 `pointer-events-auto` 的层则拦截指针。

:::example {id="utilities/forms/pointer-events" label="按钮上方的覆盖层"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

渐变、高光或边框等装饰层可设置为允许指针穿透，使下方的链接和按钮仍能使用：

```html
<div class="relative">
  <a href="/catalog/">目录</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none` 可以继承。要让区块中的某个元素重新响应指针，在该元素上添加 `pointer-events-auto`。

类名与 CSS 属性一致：`pointer-events-*`。旧名称 `pointer-event-none` 和 `pointer-event-auto` 保留至 2027-01-01。

## 限制

- 此类不能禁用元素：用户仍可按 Tab 聚焦并按 Enter 激活。请使用 `disabled` 属性禁用按钮，使用 `inert` 禁用区块。
- 设置 `pointer-events-none` 后，元素的 `hover:` 类和 `cursor-*` 指针样式均不会响应指针。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [指针样式](/zh-hans/utilities/interactivity/cursor/)
- [触摸操作](/zh-hans/utilities/interactivity/touch-action/)
- [不透明度](/zh-hans/utilities/filters/opacity/)
