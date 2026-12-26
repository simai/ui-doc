---
title: "最大高度"
description: "用尺寸等级、父元素高度、视口高度或内容高度限制元素的最大高度。"
---

# 最大高度

最大高度类设置 `max-height`。元素会随内容增高，直至达到指定上限。适用于需要限制高度的可滚动列表、面板和下拉菜单。

## 示例

### 尺寸等级

`max-h-a0` … `max-h-i9` 从尺寸等级中选择上限。示例中的列表同时设置 `overflow-auto`，超过上限时可以滚动。

:::example {id="utilities/sizes/max-height" label="按尺寸等级限制高度"}
:::

### 父元素高度和零高度

虚线父容器的高度为 `h-e6`。不限制高度时列表会溢出，使用 `max-h-full` 时可以在父元素内滚动。`max-h-0` 配合 `overflow-hidden` 可将内容完全隐藏。

:::example {id="utilities/sizes/max-height-full" label="max-h-full 和 max-h-0"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：列表从 `md` 起变高。

:::example {id="utilities/sizes/max-height-responsive" label="按视口宽度切换上限"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `max-h-full` | `max-height: 100%` | — |
| `max-h-screen` | `max-height: 100vh` | — |
| `max-h-min` | `max-height: -webkit-min-content; max-height: -moz-min-content; max-height: min-content` | — |
| `max-h-max` | `max-height: -webkit-max-content; max-height: -moz-max-content; max-height: max-content` | — |
| `max-h-fit` | `max-height: -webkit-fit-content; max-height: -moz-fit-content; max-height: fit-content` | — |
| `max-h-px` | `max-height: 1px` | — |
| `max-h-0` | `max-height: 0` | — |
| `max-h-{value}` | `max-height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:max-h-full`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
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

- 可滚动列表或面板：搭配使用尺寸等级上限和 `overflow-auto`。
- 不应高于指定高度父元素的块：使用 `max-h-full`。
- 不应高于视口的区域（如对话框内容）：使用 `max-h-screen`。
- 在弹性或网格布局中防止高度被拉伸，可使用 `max-h-min`、`max-h-max` 或 `max-h-fit`，按内容限制高度。
- `max-h-px` 和 `max-h-0` 分别将高度限制为一个像素和零。

```html
<ul class="max-h-f0 overflow-auto">
  <li>…</li>
</ul>

<div class="max-h-screen overflow-auto">对话框内容</div>
```

### 按视口宽度切换上限

```html
<div class="max-h-e0 md:max-h-f0 overflow-auto">…</div>
```

## 限制

- 上限本身不会滚动或裁切内容。未设置[溢出行为](/zh-hans/utilities/layout/overflow/)时，超出的内容仍可显示在元素外。
- 如果父元素没有指定高度，`max-h-full` 无效。
- `max-h-screen` 使用视口高度（`100vh`）。移动浏览器显示地址栏时，这个值可能大于实际可见高度。
- 最小高度优先于最大高度。
- 此系列没有状态前缀。

## 相关内容

- [高度](/zh-hans/utilities/sizes/height/)
- [最小高度](/zh-hans/utilities/sizes/min-height/)
- [溢出](/zh-hans/utilities/layout/overflow/)
- [尺寸等级](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级)
