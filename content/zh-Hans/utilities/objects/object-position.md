---
title: "内容位置"
description: "当图片或视频的尺寸与元素区域不匹配时，选择要显示的部分。"
---

# 内容位置

`object-*` 通过 `object-position` 指定图像或视频在区域内的对齐点。与 `object-cover` 或 `object-none` 搭配，可以在裁剪时保留所需部分。

## 示例

### 对齐点

示例在相同区域内按原始尺寸（`object-none`）显示同一图像。位置类决定可见的部分，各示例上方标有对应类名。

:::example {id="utilities/objects/object-position" label="九个对齐点"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:object-bottom`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

图像默认居中，相当于 `object-center`。只有图像在至少一个轴上超出区域时，位置才会产生明显效果。与 `object-cover` 配合可决定裁剪哪一侧，与 `object-none` 配合则可决定显示哪个片段。

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="肖像">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="地图">
```

使用宽度前缀，可从指定视口宽度起更改位置，例如 `object-center md:object-top`。

## 限制

- `inline-start` 和 `inline-end` 是逻辑方向。从左向右书写时分别为左、右，在 `dir="rtl"` 时互换。`object-inline-start` 将图像靠行首放置。
- 这些类适用于 `<img>`、`<video>` 等替换元素。使用 `object-fill` 时，图像占满区域，更改位置没有效果。
- 此系列没有状态前缀。

## 相关内容

- [内容适应方式](/zh-hans/utilities/objects/object-fit/)
