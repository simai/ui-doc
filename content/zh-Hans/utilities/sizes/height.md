---
title: "高度"
description: "按尺寸等级、父元素的比例、内容或视口高度的比例设置元素高度。"
---

# 高度

高度类设置 `height`。可以指定尺寸等级中的精确值、已知父元素高度的比例、内容高度或视口高度。

## 示例

### 尺寸等级

`h-a0` … `h-i9` 从尺寸等级中取值。字母表示组，数字表示组内等级。每根柱子下方标出设置其高度的类。

:::example {id="utilities/sizes/height" label="按尺寸等级设置高度"}
:::

### 父元素高度的比例

分数表示父元素高度的比例。父元素需要有明确高度，本例中的虚线框使用 `h-f0`。

:::example {id="utilities/sizes/height-fractions" label="父元素高度的比例"}
:::

### 按内容确定高度

在横向弹性布局中，`h-auto` 的项目会拉伸至行高。`h-fit`、`h-min` 和 `h-max` 则按内容确定高度，项目不会拉伸。

:::example {id="utilities/sizes/height-content" label="h-auto, h-fit, h-min 和 h-max"}
:::

### 视口高度的比例

`h-screen-1/4` … `h-screen-3/4` 取视口高度的一定比例。调整窗口高度可观察柱子随之变化。

:::example {id="utilities/sizes/height-screen" label="视口高度的比例"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整窗口：从 `md` 起横条变高，从 `xl` 起再次变高。

:::example {id="utilities/sizes/height-responsive" label="按视口宽度切换高度"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{value}` | `height: var(--sf-viewport-height-{value})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{value}` | `height: -webkit-{value}-content; height: -moz-{value}-content; height: {value}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{value}` | `height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:h-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## 用法

### 选择取值

- 进度条、图标或预览等需要精确高度时，请使用 `h-d6` 等尺寸等级类。各级数值见[尺寸等级](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级)。
- 在已指定高度的块内，使用 `h-1/2` … `h-5/6` 或 `h-full` 设置比例高度。
- 默认值 `h-auto` 让高度由布局和内容决定。在弹性或网格布局中需要保持内容高度、避免拉伸时，可使用 `h-fit`、`h-min` 或 `h-max`。
- 推荐名称为 `h-min` 和 `h-max`，其别名 `h-content-min` 和 `h-content-max` 取值相同。

```html
<div class="h-f0">
  <div class="h-1/2">父元素高度的一半</div>
</div>
```

### 视口高度

`h-screen` 等于视口高度（`100vh`），`h-screen-1/2` 等类则取其相应比例。移动浏览器地址栏的显示和隐藏会改变可见高度。`h-screen-small`、`h-screen-large` 和 `h-screen-dynamic` 通过主题变量分别获取小、大和动态视口高度（`svh`、`lvh`、`dvh`）。不支持这些单位时回退到普通视口高度。

```html
<section class="h-screen-dynamic">首屏</section>
```

如果内容可能高于视口，可使用最小高度 [`min-h-screen`](/zh-hans/utilities/sizes/min-height/)，使元素仍能随内容增长。

### 按视口宽度切换高度

```html
<div class="h-d6 md:h-e6">横幅</div>
```

## 限制

- 父元素高度未确定时，`h-1/2`、`h-full` 等比例高度无法生效，元素按内容确定高度。
- 高度包含内边距和边框，因为框架为所有元素设置 `box-sizing: border-box`。
- 内容超过指定高度时可能溢出。可添加[溢出工具类](/zh-hans/utilities/layout/overflow/)来滚动或裁切内容。
- 此系列没有状态前缀。

## 相关内容

- [最小高度](/zh-hans/utilities/sizes/min-height/)
- [最大高度](/zh-hans/utilities/sizes/max-height/)
- [宽度](/zh-hans/utilities/sizes/width/)
- [尺寸等级](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级)
- [溢出](/zh-hans/utilities/layout/overflow/)
