---
title: "最小高度"
description: "按父元素、视口或内容设置最小高度，也可取消弹性项自动计算的最小高度。"
---

# 最小高度

最小高度类设置 `min-height`。元素可以继续长高。需要让块至少与父元素或视口等高，同时允许内容撑高时可使用这些类。

## 示例

### 父元素高度

虚线父元素使用 `h-e6`。`min-h-full` 会将子项拉伸至父元素高度，优先于子项自身的 `h-c0`。

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### 内容高度

所有示例都设置了低于文本高度的 `h-a8`。没有最小高度时文本溢出背景。`min-h-min`、`min-h-max` 和 `min-h-fit` 使元素至少与内容等高。

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max 和 min-h-fit"}
:::

### 在纵向弹性布局中滚动

弹性项默认不会低于其内容高度，因此内部列表可能被边框裁切，无法滚动。`min-h-0` 取消这个自动最小值，使弹性项占用剩余空间，并让内部列表滚动。

:::example {id="utilities/sizes/min-height-flex" label="纵向弹性布局中的 min-h-0"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:min-h-full`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- 页面或首屏至少与视口等高，也能随内容增长：使用 `min-h-screen`。
- 块至少与已设置高度的父元素等高：使用 `min-h-full`。
- 内容需要在弹性项或网格项内部滚动：使用 `min-h-0`。
- 已设置固定高度的元素不能裁掉文本：使用 `min-h-fit`。

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">滚动区域</div>
  </div>
</div>
```

### 按视口宽度切换最小高度

带宽度前缀的类从指定断点起生效。

```html
<section class="md:min-h-screen">首屏</section>
```

## 限制

- 此系列不提供基础尺寸等级。需要精确高度时，请使用[高度工具类](/zh-hans/utilities/sizes/height/)。
- 父元素没有明确高度时，`min-h-full` 无效。
- `min-h-screen` 使用视口高度（`100vh`）。移动浏览器显示地址栏时，可能超过实际可见高度。
- 最小高度优先于高度和最大高度。
- 此系列没有状态前缀。

## 相关内容

- [高度](/zh-hans/utilities/sizes/height/)
- [最大高度](/zh-hans/utilities/sizes/max-height/)
- [最小宽度](/zh-hans/utilities/sizes/min-width/)
- [溢出](/zh-hans/utilities/layout/overflow/)
