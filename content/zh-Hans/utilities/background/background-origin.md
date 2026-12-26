---
title: "背景定位区域"
description: "选择以边框、内边距或内容的边缘作为背景图像定位的起点。"
---

# 背景定位区域

`bg-origin-*` 通过 `background-origin` 指定计算背景图像的位置和尺寸时使用的参考区域。可让图像从边框下方开始，也可让它与内容一起向内缩进。

## 示例

三个示例均有虚线边框和内边距，图像位于左上角且不重复。各示例仅改变定位起点。

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding 和 bg-origin-content"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:bg-origin-border`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 背景的定位起点 |
| :--- | :--- |
| `bg-origin-border` | 边框外边缘 |
| `bg-origin-padding` | 边框内边缘，浏览器默认值 |
| `bg-origin-content` | 内容边缘 |

此类影响背景图像，不影响背景颜色。图像不重复或按百分比设置尺寸时效果最明显。例如，`bg-size-100` 配合 `bg-origin-content` 会将图像拉伸至内容区域的宽度。

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

宽度前缀从指定视口宽度起生效，例如 `md:bg-origin-border`。

## 限制

- 只有背景裁剪区域包含边框时，图像才会出现在边框下。`bg-origin-border` 配合 `bg-clip-padding` 或 `bg-clip-content` 会移动图像，但位于边框下的部分不会绘制。
- 此系列没有状态前缀。

## 相关内容

- [背景裁剪](/zh-hans/utilities/background/background-clip/)
- [背景位置](/zh-hans/utilities/background/background-position/)
- [背景尺寸](/zh-hans/utilities/background/background-size/)
