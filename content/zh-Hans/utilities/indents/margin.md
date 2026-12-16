---
title: "外边距"
description: "在元素所有边、一边或一个轴上设置外部留白，支持负值和自动值。"
---

# 外边距

`m-*` 设置 `margin`，即元素外部与相邻元素及父元素边缘之间的空间。可用于分隔内容块，用 `auto` 将元素推向一边，或使用负外边距移动元素。

## 示例

### 间距等级

深色块位于虚线框内，两者之间的浅色区域是外边距。上方标签标出深色块所用的类。

:::example {id="utilities/indents/margin" label="m-0 … m-4"}
:::

### 单边和单轴

`m-top-*` 与 `m-bottom-*` 设置上、下外边距，`m-inline-start-*` 与 `m-inline-end-*` 设置行首、行尾外边距。`m-inline-*` 和 `m-block-*` 分别同时设置行轴或块轴的两侧。

:::example {id="utilities/indents/margin-sides" label="单边和单轴"}
:::

### 行首与行尾

`inline-start` 和 `inline-end` 遵循书写方向。使用 `dir="rtl"` 时，行首位于右侧，行首外边距也随之移到右侧。

:::example {id="utilities/indents/margin-direction" label="LTR 和 RTL 中的 m-inline-start"}
:::

### 负外边距

在类名前加负号会向外拉动元素，使其覆盖相邻块或越过父元素边缘。

:::example {id="utilities/indents/margin-negative" label="-m-top-3 和 -m-inline-start-3"}
:::

### 自动外边距

`auto` 会吸收该侧的剩余空间，可用于将固定宽度的块居中，或将弹性项推到容器另一端。

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto, m-top-auto"}
:::

### 固定尺寸等级

`m-a4`、`m-c4` 等类从 `--sf-a0` … `--sf-i9` 取值，不随视口宽度变化。

:::example {id="utilities/indents/margin-ext" label="m-a4 … m-d0"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口宽度：从 `md` 起，块周围的外边距增大。

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `m-{value}` | `margin: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{value}` | `margin-top: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{value}` | `margin-inline-end: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{value}` | `margin-bottom: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{value}` | `margin-inline-start: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{value}` | `margin-left: var(--sf-space-{value}); margin-right: var(--sf-space-{value}); margin-inline: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{value}` | `margin-top: var(--sf-space-{value}); margin-bottom: var(--sf-space-{value}); margin-block: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{value}` | `margin: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{value}` | `margin-top: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{value}` | `margin-inline-end: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{value}` | `margin-bottom: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{value}` | `margin-inline-start: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{value}` | `margin-left: calc(0rem - var(--sf-space-{value})); margin-right: calc(0rem - var(--sf-space-{value})); margin-inline: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{value}` | `margin-top: calc(0rem - var(--sf-space-{value})); margin-bottom: calc(0rem - var(--sf-space-{value})); margin-block: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:m-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-space-auto` | `auto` |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 从视口宽度 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 从视口宽度 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 从视口宽度 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 从视口宽度 lg: var(--sf-e0)` |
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

CSS 变量名中的斜杠需转义，如 `var(--sf-space-1\/4)`。

## 用法

### 选择等级

主要等级 `m-0` … `m-8` 读取 `--sf-space-*`，与 `p-*`、`gap-*`、`space-*` 共用间距体系。从 `lg` 起，多数值自动增大，无需额外前缀。窄屏下部分等级取值相同：`1/3` 与 `1/2`、`2` 与 `3`、`5` 与 `6`。

当外边距需要与宽度、高度或半径使用同一基础尺寸，且不随视口变化时，可选 `m-a0` … `m-i9`。该系列提供全部单边和负值变体，没有 `m-inline-*` 或 `m-block-*` 轴向类。

### 各边

横向外边距使用 `inline-start` 和 `inline-end`，同一标记即可适应从右到左的书写方向。

```html
<div class="m-bottom-3">带下外边距的段落</div>
<span class="m-inline-start-1">文本后的图标</span>
<section class="m-block-4">上下都有外边距的区段</section>
```

### 居中和靠边

```html
<div class="w-f4 m-inline-auto">水平居中的区块</div>

<div class="flex gap-1">
  <a href="#">区段</a>
  <a href="#">区段</a>
  <button type="button" class="m-inline-start-auto">登录</button>
</div>
```

### 负外边距

负外边距可让图片跨过卡片内边距而占满整张卡片，也可使项目重叠。视口宽度前缀写在负号前，例如 `md:-m-top-2`。

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>卡片正文</p>
</div>
```

## 限制

- CSS 中虽有 `-m-auto`、`-m-top-auto`、`-m-inline-auto` 等类，但负的 `auto` 不是有效值。浏览器会丢弃声明，外边距通常为零。请避免使用。
- 常规文档流中，相邻块的正垂直外边距会折叠，间距取两者中较大者。弹性和网格容器中的外边距不会折叠。
- 这些系列没有状态前缀，不提供 `hover:m-1` 等类。

## 相关内容

- [内边距](/zh-hans/utilities/indents/padding/)
- [相邻子项间距](/zh-hans/utilities/indents/space/)
- [显示方式](/zh-hans/utilities/layout/display/)
