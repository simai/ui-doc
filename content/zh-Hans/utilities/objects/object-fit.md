---
title: "内容适应方式"
description: "控制图片或视频如何适应指定区域，可完整显示、裁剪、拉伸或保持原始尺寸。"
---

# 内容适应方式

`object-*` 类为 `<img>`、`<video>` 等替换元素设置 `object-fit`。当图像的显示宽高固定，而文件的宽高比与显示区域不同时，可使用这些类。

## 示例

### 适应方式

同一张 4:3 图片放在相同的宽幅区域内，仅所用的类不同。虚线边框表示元素边界。

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度：窄屏上图片完整显示，从 `md` 起，图片填满整个区域并裁掉多余部分。

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:object-contain`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `object-cover` 适用于封面、预览图和头像。它保持比例填满区域，并裁剪多余部分。
- `object-contain` 适用于不能裁剪的标志、图表和商品图。它完整显示图像，边缘可能留白。
- `object-fill` 将图像拉伸至区域尺寸，可能改变图像比例。
- `object-none` 按原始尺寸显示图像，可使用[内容位置](/zh-hans/utilities/objects/object-position/)类选择可见部分。
- `object-scale-down` 与 `object-contain` 一样可以缩小图像，但不会将小图放大到超过原始尺寸。

只有同时指定元素的宽度和高度时，此类才有效：

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="文章封面">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="标志">
```

### 搭配位置类

图像默认在区域内居中。如需在裁剪时保留特定部分，请添加位置类：

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="肖像">
```

## 限制

- 这些类用于替换元素（`<img>`、`<video>`、`<object>` 等），不适用于背景图像和普通区块。
- 此系列没有状态前缀。

## 相关内容

- [内容位置](/zh-hans/utilities/objects/object-position/)
