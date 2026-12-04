---
title: "宽高比"
description: "让元素保持固定的宽高比例，例如正方形或 16:9。"
---

# 宽高比

`aspect-{width}x{height}` 类设置 `aspect-ratio` 属性，浏览器根据一个已知尺寸计算另一个尺寸。适用于需要随可用宽度调整并保持形状的图片、视频、卡片和占位符。

## 示例

### 正方形和横向比例

下方各示例宽度相同，高度由类决定。上方标签列出所用的类。

:::example {id="utilities/layout/aspect-ratio" label="宽高比"}
:::

### 根据视口宽度切换比例

添加视口宽度前缀后，类从指定断点起生效。调整窗口宽度：低于 `sm` 时区域为正方形，从 `sm` 起宽高比为 16:9。

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 和 sm:aspect-16x9"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:aspect-1x1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 指定一个尺寸，让浏览器计算另一个

设置宽度（如 `w-full`）并让高度保持自动，浏览器会算出高度。为图片和视频添加 [`object-cover`](/zh-hans/utilities/objects/object-fit/)，即可保持比例并铺满区域。

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="头像">
<video class="w-full aspect-16x9" controls></video>
```

### 选择比例

- `aspect-1x1`：头像、图标、商品目录方块。
- `aspect-4x3`、`aspect-3x2`：横向照片。
- `aspect-16x9`：视频和封面。
- `aspect-21x9`：宽幅横幅和横条。
- `aspect-3x4`：肖像和图书封面。
- `aspect-auto`：取消比例限制，例如在窄屏上。

可用比例与图片相同。旧类 `aspect-1x2`、`aspect-2x1`、`aspect-2x3`、`aspect-3x1`、`aspect-4x1` 和 `aspect-9x16` 可用至 2027-01-01。

### 为不同视口设置不同比例

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## 限制

- 如果同时指定宽度和高度，比例不会生效。`aspect-ratio` 仅用于计算自动尺寸。
- 内容超过计算高度时会撑开元素。添加 [`overflow-hidden`](/zh-hans/utilities/layout/overflow/) 或 [`min-h-0`](/zh-hans/utilities/sizes/min-height/) 可保持比例。
- 工具类仅提供固定的比例。如需其他比例，请在项目样式中设置 `aspect-ratio`。

## 相关内容

- [对象填充方式](/zh-hans/utilities/objects/object-fit/)
- [宽度](/zh-hans/utilities/sizes/width/)
- [高度](/zh-hans/utilities/sizes/height/)
