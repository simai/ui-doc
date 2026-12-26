---
title: "工具类命名"
description: "从工具类名称读出它改变的属性、设置的值和生效条件。"
---

# 工具类命名

工具类采用统一的命名模式。了解名称的各个部分，就能从标记中判断一个类修改了什么属性，以及何时生效。

## 名称结构

只有属性和值是必需的，其他部分按需添加。

```text
[-][条件:][限制-]属性[-参数]-值
```

| 部分 | 示例 | 含义 |
|:---|:---|:---|
| 负号 | `-m-2` | 使用负值 |
| 条件 | `md:`、`hover:`、`cq-md:` | 规则何时生效，详见[工具类生效条件](/zh-hans/guide/utilities/conditions/) |
| 限制 | `min-`、`max-` | 属性的下限或上限 |
| 属性 | `p`、`w`、`bg`、`gap` | 要更改的属性 |
| 参数 | `x`、`top`、`inline-start` | 轴、边或角 |
| 值 | `2`、`1/2`、`c4`、`primary` | 要设置的值，详见[工具类的值](/zh-hans/guide/utilities/values/) |

常见类名可以这样读：

| 类 | 含义 |
|:---|:---|
| `p-2` | 在四边设置间距等级 `2` 的内边距。 |
| `md:p-x-4` | 从 `md` 起，在行内轴两端设置等级 `4` 的内边距。 |
| `max-w-screen` | 将最大宽度限制为视口宽度。 |
| `radius-top-inline-end-2` | 将顶部行末一侧的圆角半径设为等级 `2`。 |
| `hover:bg-primary` | 悬停时，背景使用 `primary`。 |
| `-lg:m-2` | 从 `lg` 起，使用等级 `2` 的负外边距。 |

## 属性名称与缩写

多数工具类使用 CSS 属性名或其中容易识别的部分，例如 `overflow-y-auto`、`opacity-5`、`rotate-45` 和 `order-first`。常用属性有简写：

| 名称 | 属性 | 示例 |
|:---|:---|:---|
| `m`、`p` | `margin`、`padding` | `m-auto`、`p-2` |
| `w`、`h` | `width`、`height` | `w-full`、`h-screen` |
| `bg` | 背景 | `bg-primary`、`bg-cover` |
| `color` | 文字颜色 | `color-on-surface` |
| `z` | `z-index` | `z-8`、`z--1` |
| `col`、`row` | 网格定位与间距 | `col-span-2`、`row-gap-1` |
| `items`、`self`、`content` | 弹性布局和网格的对齐方式 | `items-cross-center` |

如果一个值足以唯一确定属性，类名可以只写值。常见例子包括显示方式（`block`、`flex`、`grid`、`hidden`）、定位（`static`、`relative`、`absolute`、`sticky`、`fixed`）、字体族（`sans`、`serif`、`mono`）、字重或字形（`bold`、`italic`）及文本截断（`truncate`）。

确切名称应以工具类参考手册为准。例如，宽度可简写为 `w-`，但不透明度始终使用 `opacity-`，没有 `o-` 简写。

## 轴、边与角的参数

参数位于属性名之后，指定属性作用于元素的哪个部位。

**轴。** `x` 表示水平，`y` 表示垂直，如 `overflow-x-auto`、`gap-y-2`、`scale-x-2`。弹性布局和网格的对齐类使用布局轴：主轴 `main` 沿排列方向延伸，交叉轴 `cross` 与之垂直，例如 `items-cross-center`、`self-main-end`。

**边。** 上下两侧使用物理名称 `top` 和 `bottom`。水平两侧使用**逻辑名称** `inline-start` 和 `inline-end`。从左向右书写时，行首在左侧；从右向左书写时，行首在右侧。

```html
<p class="p-inline-start-2 m-bottom-1">…</p>
```

水平两侧和对齐只使用逻辑名称，例如 `p-inline-start-*`、`m-inline-end-*`、`inline-start-0`、`text-start` 和 `float-inline-start`。这些类没有 `left` 或 `right` 形式，原因见[主题与书写方向](/zh-hans/guide/utilities/conditions/#主题与书写方向)。

同时设置一条轴的两端时，内边距使用 `x` 或 `y`（如 `p-x-2`、`p-y-2`），外边距使用 `inline` 或 `block`（如 `m-inline-auto`、`m-block-2`）。两者都映射到逻辑属性，例如 `p-x-2` 设置 `padding-inline-start` 和 `padding-inline-end`。没有同时设置两侧的 `m-x-*` 或 `p-inline-*` 形式。

**角。** 先写垂直方向，再写水平逻辑方向，如 `radius-top-inline-start-2`、`radius-bottom-inline-end-1/2`。要同时设置一边的两个角，只写边名即可，如 `radius-top-2`、`radius-inline-end-2`。

参数之后一定有值。`p-top-2` 中的 `top` 是参数，而 `bg-top` 和 `text-start` 的最后一部分是值。

## 使用 `min-` 和 `max-` 设置限制

限制写在属性名**之前**，例如 `min-w-0`、`min-w-fit`、`max-w-full`、`max-w-screen` 和 `max-h-screen`。

```text
max-w-screen
│   │ └──── 值
│   └────── 属性
└────────── 限制
```

根据位置判断 `min` 的含义。`w-min` 中的 `min` 是值（最小内容宽度）；`min-w-0` 中它表示设置下限。

## 负值

负号写在**整个类名之前**，有条件前缀时也一样，例如 `-m-2`、`-m-top-1`、`-translate-x-1`、`-lg:m-2`。只有外边距、位置、平移等支持负值的属性才能这样写，内边距不能为负。

`z--1` 中的负号属于 `z-index` 的值 `-1`，因此出现在分隔符之后。

## 类名中的特殊字符

工具类名称可包含冒号（`md:p-2`）或斜杠（`w-1/2`）。在 `class` 属性中直接写这些字符。在 CSS 选择器和传给 `querySelector` 的选择器中需要转义，写作 `.md\:p-2` 和 `.w-1\/2`。

**另请参阅：** [工具类的值](/zh-hans/guide/utilities/values/)、[工具类生效条件](/zh-hans/guide/utilities/conditions/)；有关逻辑方向，见[主题与书写方向](/zh-hans/guide/utilities/conditions/#主题与书写方向)。
