---
title: "宽度"
description: "按尺寸等级、父元素的分数或百分比、内容宽度或视口宽度设置元素宽度。"
---

# 宽度

宽度类设置 `width`。需要精确的系统尺寸、父元素宽度的比例、内容宽度或视口宽度时，可选用这些类。

## 示例

### 尺寸等级

`w-a0` … `w-i9` 从尺寸等级中取值。字母表示组，数字表示组内等级。每根横条上方标出设置其宽度的类。

:::example {id="utilities/sizes/width" label="按尺寸等级设置宽度"}
:::

### 父元素宽度的比例

分数表示父元素宽度的比例。五等分、六等分和十二等分等宽度可组合成一行多列。

:::example {id="utilities/sizes/width-fractions" label="父元素宽度的比例"}
:::

### 百分比

`w-1` … `w-99` 按父元素宽度的百分比设置宽度，步长为一个百分点。

:::example {id="utilities/sizes/width-percent" label="百分比宽度"}
:::

### 按内容确定宽度

虚线框表示父元素。`w-auto` 占满可用宽度；本例中 `w-fit` 和 `w-max` 等于文本长度，`w-min` 等于最长单词的宽度。

:::example {id="utilities/sizes/width-content" label="w-auto, w-fit, w-min 和 w-max"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整窗口：窄屏时横条占满宽度，从 `md` 起占一半，从 `xl` 起占三分之一。

:::example {id="utilities/sizes/width-responsive" label="按视口宽度切换宽度"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{value}` | `width: var(--sf-viewport-width-{value})` | `small`, `large`, `dynamic` |
| `w-{value}` | `width: -webkit-{value}-content; width: -moz-{value}-content; width: {value}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{value}` | `width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{value}` | `width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:w-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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

- 图标、头像、输入框或固定宽度栏需要精确宽度时，可使用 `w-e8` 等尺寸等级类。各级数值见[尺寸等级](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级)。
- 多列布局可使用 `w-1/2`、`w-1/3`、`w-3/12` 等分数。`w-1/1` 和 `w-full` 等效。
- 任意整数百分比使用 `w-1` … `w-99`；全宽使用 `w-full`。
- 按文本设置宽度可使用 `w-fit`。元素不会宽于内容或可用的父元素空间。`w-max` 将文本排成一行，过长时可能超出父元素。
- `w-auto` 恢复默认宽度，例如覆盖窄屏下设置的宽度。

```html
<div class="flex">
  <aside class="w-3/12">菜单</aside>
  <main class="w-9/12">内容</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### 视口宽度

`w-screen` 与视口等宽。`w-screen-small`、`w-screen-large` 和 `w-screen-dynamic` 通过主题变量分别获取小、大和动态视口宽度（`svw`、`lvw`、`dvw`）。不支持这些单位时回退到普通视口宽度。

### 按视口宽度切换宽度

基础类决定窄屏时的宽度，带前缀的类从指定断点起生效。

```html
<div class="w-full md:w-1/2 xl:w-1/3">卡片</div>
```

## 限制

- 宽度包含内边距和边框，因为框架为所有元素设置 `box-sizing: border-box`。
- 分数和百分比以父元素宽度为基准。宽度对普通行内元素无效，可使用 `inline-block` 等类改变其显示方式。
- 窗口带有占用空间的垂直滚动条时，`w-screen` 可能比页面内容区更宽，从而产生水平滚动。
- 此系列没有状态前缀。

## 相关内容

- [最小宽度](/zh-hans/utilities/sizes/min-width/)
- [最大宽度](/zh-hans/utilities/sizes/max-width/)
- [高度](/zh-hans/utilities/sizes/height/)
- [尺寸等级](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级)
- [显示方式](/zh-hans/utilities/layout/display/)
