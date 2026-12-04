---
title: "图文"
description: "图片、视频或带标签的插图；边框比例与填充或嵌入。"
profile: reference
---

# 图文

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

图展示了以指定比例呈现的图片、视频或插图及其对应的标题说明。当文章或画廊中图片需要标题说明或统一比例的矩形边框时，请使用该组件。该组件基于 `figure` 和 `figcaption` 构建，本身不包含独立的 JavaScript。

## 示例

:::example {id="components/figure/overview" label="带图注的 16:9 图片"}
:::

## 标记结构

上方示例展示了最简标记：`<figure class="sf-figure">`，其中包含`<div class="sf-figure-media">`搭配图片和可选的`<figcaption class="sf-figure-caption">`。

- `.sf-figure`为列：媒体，其下方有副标题，两者之间留有较小间距。
- `.sf-figure-media`为媒体边框。它会根据表面圆角裁剪内容。`img`、`video`、`svg`、`canvas`、`iframe` 或 `picture` 会占据其全部宽度。
- `.sf-figure-caption` 是可选的图注，使用页面的小字号和 `--sf-on-surface-variant` 颜色角色。需要署名时，在同一行用“ · ”分隔，例如“翻修后的仓库 · 摄影：林安”。

为图片 `width` 和 `height` 设置位置，以便页面提前为它们预留空间。对于仅用于装饰的图片，空置 `alt`。

内容区块 `content.figure` 由该组件绘制（`props.ratio`: `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9`; `props.fit`: `cover` 或 `contain`），并由其绘制自身图像 `content.media`。参见 [内容区块](/zh-hans/guide/layouts/content-and-data/content-types/)。

## 变体

### 比例与嵌入

`sf-figure--ratio-1x1`、`sf-figure--contain` · [参考](#类名)

没有比例时，边框会重复媒体本身的尺寸比例。指定比例——`sf-figure--ratio-1x1`，`-4x3`，`-3x2`，`-16x9` 或 `-21x9`——会设定给边框该比例，媒体将填充此比例并裁剪至边缘。从 `sf-figure--contain` 起，媒体将完整地嵌入边框中，其余边框部分由填充（`--sf-surface-container`）占据：标志或示意图将永不被裁剪。

:::example {id="components/figure/ratios" label="五分之一的比例图片"}
:::

:::example {id="components/figure/contain" label="填写与嵌入"}
:::

### 在图片上方添加标签文字

`sf-figure--caption-over`、`sf-figure--caption-plate` · [参考](#类名)

默认情况下，水印位于图片下方，图片上没有其他内容。要将水印放置在图片上，有两种方式。`sf-figure--caption-over`为白色文字位于底部，在柔和的暗色背景下，渐变向上消失。`sf-figure--caption-plate`为一条平整的深色条带位于文字下方，适用于长水印和彩色图片。两种方式在亮暗图片中均保持 4.5:1 的对比度。水印位于图片上方时，会拉伸图片，而不会溢出页面。

:::example {id="components/figure/caption-over" label="在图片上方添加标签文字"}
:::

### 带有作者的标签文字

:::example {id="components/figure/author" label="照片作者署名"}
:::

### 无图片

`sf-figure--expressive` · [参考](#类名)

无图片的媒体边框——作为遮挡：均匀填充 `--sf-surface-container`。 从装饰角度而言——`sf-figure--expressive` 在图片上或 `data-sf-style="expressive"` 在页面或容器的根部——遮挡变为封面：色调位置从一个角到另一个角逐步过渡到下一等级（图片上的色调 `sf-hue-<名称>` 或更高，否则为基本颜色）。 `data-sf-style="strict"`，默认层级，保持填充为均匀。

:::example {id="components/figure/placeholder" label="堵头和无图片的封面"}
:::

### 瓷砖

`sf-figure--tile`、`sf-figure--ratio-auto` · [参考](#类名)

`sf-figure--tile`为任意集合（图集、文件上传、聊天预览）中的单张图片卡片：图集、文件上传、聊天预览。集合中的每张图片卡片均保持统一比例为1:1，除非比例类指定其他比例；`sf-figure--ratio-auto` 为每张图片保留其独立的尺寸。卡片在第一帧即确定形状、填充和圆角，因此当新图片到来时，不会发生任何位移。`sf-figure-grid` 根据能容纳的最少卡片数量进行列数布局（每行至少容纳两列，每列宽度为 160 px；`sf-figure-grid--s`为96 px 且三列，`sf-figure-grid--l`为240 px 且一列），列间距为 8 px。

:::example {id="components/figure/tiles" label="网格中的瓷砖"}
:::

## 无障碍

标签文字与原配对齐标记 `figure` 和 `figcaption` 相关联。在强制颜色模式下，边框以颜色 `CanvasText` 绘制。
## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-figure` |
| 组成部分 | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| 修饰类 | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-figure`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-figure-background-color` | 媒体块的填充；可见于内嵌图像或视频周围。 | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | 媒体边框的边框颜色。 | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | 媒体边框的线宽；目前未设置，因此无边框。 | `var(--sf-0)` |
| `--sf-figure-radius` | 媒体框角的圆角。 | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | 标签文字的颜色。 | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | 媒体与标签文字之间的间距：8 在任何宽度下，4 在紧凑密度下。 | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-figure`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-figure--on` | 未指定，由修饰类设置，例如 `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`：`var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | 未指定，由修饰类设置，例如 `.sf-figure.sf-figure--caption-over > .sf-figure-caption`：`calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | 未指定，由修饰类设置，例如 `.sf-figure--ratio-1x1`：`1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | 未指定，由修饰类设置，例如 `.sf-figure-grid`：`2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | 未指定，由修饰类设置，例如 `.sf-figure-grid`：`var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | 未指定，由修饰类设置，例如 `.sf-figure-grid`：`var(--sf-f0)` | `grid-template-columns` |
