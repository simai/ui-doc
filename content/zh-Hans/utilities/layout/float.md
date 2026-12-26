---
title: "浮动元素"
description: "将元素移到行首或行尾，让文字沿另一侧环绕。"
---

# 浮动元素

`float-*` 设置 `float`。元素离开常规流，移到行首或行尾，文字及其他行内元素在旁边环绕。适用于正文中的图片和插图。

## 示例

### 环绕方向

每个示例上方的标签显示图片所用的类。

:::example {id="utilities/layout/float" label="float-inline-start、float-inline-end 和 float-none"}
:::

### 根据视口宽度启用环绕

使用宽度前缀后，该类从指定宽度起生效。调整窗口宽度：小于 `md` 时图片位于正文上方，从 `md` 起正文环绕图片。

:::example {id="utilities/layout/float-responsive" label="float-none 和 md:float-inline-start"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:float-inline-end`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 逻辑方向

`float-inline-start` 让元素浮动到行首，`float-inline-end` 让其浮动到行尾。左到右的文档分别对应左、右边缘，右到左（`dir="rtl"`）则相反。与文字相邻的一侧也应使用逻辑外边距：`float-inline-start` 搭配 `m-inline-end-*`，`float-inline-end` 搭配 `m-inline-start-*`。

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="照片">
<p>文字沿图片另一侧环绕，并在下方继续。</p>
```

### 仅在宽屏上环绕

窄屏上文字可能被挤得过窄。以 `float-none` 为基础值，仅从合适的视口宽度启用浮动：

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="照片">
```

### 容器与后续块

浮动元素不会撑高父容器。要让容器包住它，请使用 [`flow-root`](/zh-hans/utilities/layout/display/)。要让下一个块从浮动元素下方开始，请为该块添加 [`clear-*`](/zh-hans/utilities/layout/clear/)。

## 限制

- `float` 对 flex 和 grid 容器的直接子项无效。多列布局应使用 [flex](/zh-hans/utilities/layout/display/) 或 grid；浮动用于让文字环绕元素。
- 此系列没有状态前缀。

## 相关内容

- [清除浮动](/zh-hans/utilities/layout/clear/)
- [显示方式](/zh-hans/utilities/layout/display/)
- [外边距](/zh-hans/utilities/indents/margin/)
