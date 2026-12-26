---
title: "工具类的值"
description: "工具类名称的最后一部分指定取值。不同属性支持的值不同。"
---

# 工具类的值

工具类名称以值结尾。不同属性有不同的取值范围：同一个数字可以表示间距等级、百分比或角度，具体取决于属性。

## 界面间距等级

间距等级包括 `0`、`1/4`、`1/3`、`1/2` 以及 `1` 至 `8`。内外边距与间隔工具类（`p-`、`m-`、`gap-`、`space-x-`）接受这些语义等级，每一级引用一个 `--sf-space-*` 令牌：

```css
.p-2 { padding: var(--sf-space-2); }
```

这些值是**相对等级**，重要的是它们的位置：`2` 大于 `1`，`1/2` 小于 `1`。组件尺寸使用相同的等级。分数等级适合较小间距，整数等级适合较大间距。详见[相对等级](/zh-hans/guide/size-and-type/scales/#相对等级)和[间距等级](/zh-hans/guide/size-and-type/spacing/#间距等级)。

令牌值会随设备变化。在窄屏上，`--sf-space-1` 等于 `--sf-b2`；从 `lg` 起，它等于 `--sf-b6`。因此同一个 `p-1` 类在大屏上会产生更大的内边距。常规界面间距一般无须另加宽度条件，详见[移动模式与桌面模式](/zh-hans/guide/utilities/conditions/#移动模式与桌面模式)。[间距取值表](/zh-hans/guide/size-and-type/spacing-scale/)列出了每一级在移动模式和桌面模式下的取值。

字号也遵循相同机制。`text-1` 至 `text-12` 和 `text-1/4` 至 `text-1/2` 从文字令牌获取字号和行高。详见[排版](/zh-hans/guide/size-and-type/typography/)。

## 绝对尺寸：从 `a0` 到 `i9`

需要确切尺寸时，请使用基础尺寸等级。每个值由范围字母和一位数字组成，从 `a0` 到 `i9`，对应 `--sf-a0` 至 `--sf-i9` 中一个以 `rem` 为单位的基础值。

```html
<div class="w-c4 h-b8">…</div>
<div class="p-b4">…</div>
```

尺寸、间距、定位和平移工具类都支持绝对值，如 `p-a4`、`m-top-b2`、`top-c0` 和 `translate-x-a8`。它们适用于图标、头像或固定列宽等尺寸。一般界面间距优先使用能适应设备的[界面间距等级](#界面间距等级)。

特殊值 `px` 表示一个 CSS 像素，适合细线（`h-px`）。工具类不接受其他像素值。参考表中的像素数按 `1rem = 16px` 换算，仅用于比较。

## 分数、百分比与视口尺寸

相对于父元素设置尺寸时可使用**分数**，例如 `w-1/2`、`w-2/3`、`w-3/4` 和 `w-5/12`。支持的分母为 2、3、4、5、6、12。十二分之一对应十二列网格中的一列。`full` 表示 100%（`w-full`、`h-full`）。

宽度还可以使用 1 至 99 的整数表示**百分比**。例如，`w-23` 设置 `width: 23%`。

相对于视口设置尺寸时使用 `screen`，例如 `w-screen`、`h-screen`、`h-screen-1/2`、`min-h-screen`。

移动浏览器的地址栏展开或收起时，视口高度会改变。此时可使用 `h-screen-small`、`h-screen-large` 或 `h-screen-dynamic`，它们通过令牌引用相应的视口单位。

按内容确定尺寸时使用 `min`、`max`、`fit`，例如 `w-min`、`w-fit`、`min-w-fit`。网格轨道还可以使用 `fr`，例如 `auto-cols-fr`、`auto-rows-fr`。

## 命名值与开关值

许多属性接受命名值，如 `auto`、`none`、`hidden`、`scroll`、`cover`、`contain`、`subgrid`。具有两种状态的属性采用成对的值，如 `italic` 和 `italic-none`、`visible` 和 `invisible`、`grow` 和 `grow-none`、`shrink` 和 `shrink-none`。

## 特定属性的数值

有些工具类只接受一组固定数值，含义由属性决定：

- 旋转和倾斜使用角度，如 `rotate-45`（45°）、`rotate-90` 和 `skew-x-3`。可用角度有 0、1、2、3、5、15、45、90 和 180 度，倾斜最大为 15 度。
- 不透明度以十分之一为单位，`opacity-5` 为 0.5，`opacity-full` 为 1。
- 排列顺序使用 `order-1` 至 `order-12`，以及 `order-first` 和 `order-last`。
- 层叠顺序使用 `z-0` 至 `z-9`，以及 `z--1` 和 `z-auto`。
- 宽高比按宽度与高度的比例表示，如 `aspect-16x9` 和 `aspect-1x1`。

## 颜色

颜色工具类接受**颜色角色**。角色根据浅色或深色主题提供合适的颜色。详见[颜色角色](/zh-hans/guide/colour/colour-roles/)。

```html
<div class="bg-primary color-on-primary">…</div>
<div class="bg-surface-container border-1 border-outline-variant">…</div>
```

先选背景角色（`bg-primary`、`bg-surface-container`），再为文字选用配套的 `on-` 角色（`color-on-primary`、`color-on-surface`）。控件边框使用 `border-outline`，区域边界使用 `border-outline-variant`。

特殊值包括：`inherit` 继承父元素的颜色；`current` 使用当前文字颜色，适合边框和图标；`transparent` 表示透明。

各个色板色调没有对应的工具类。界面颜色应使用角色；需要角色之外的色调时，可使用[静态色板](/zh-hans/guide/colour/palettes/#静态调色板)。

## 方向与对齐

工具类的值也可以指定方向或对齐方式：

| 值 | 用途 |
|:---|:---|
| `row`、`col` | 弹性布局方向，如 `flex-row` 和 `flex-col` |
| `x`、`y` | 重复、调整尺寸、滚动等操作的轴，如 `bg-repeat-x`、`resize-y`、`snap-x` |
| `start`、`end`、`center` | 沿轴对齐，遵循书写方向 |
| `between`、`around`、`evenly` | 分配剩余空间 |
| `stretch`、`baseline` | 拉伸或按基线对齐 |
| `top`、`middle`、`bottom` | 行内垂直对齐，如 `text-middle` |

`start` 和 `end` 是逻辑值。从右向左书写时，`text-start` 将文字右对齐。

**另请参阅：** [颜色角色](/zh-hans/guide/colour/colour-roles/)、[相对等级](/zh-hans/guide/size-and-type/scales/#相对等级)、[间距等级](/zh-hans/guide/size-and-type/spacing/#间距等级)；文字令牌见[排版](/zh-hans/guide/size-and-type/typography/)。
