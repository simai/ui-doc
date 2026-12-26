---
title: "清除浮动"
description: "让块元素移到指定一侧浮动元素的下方。"
---

# 清除浮动

`clear-*` 类设置 `clear`，让块从前面指定一侧的浮动元素下方开始。如果[浮动](/zh-hans/utilities/layout/float/)图片或插图后面的内容需要另起一行，可使用这些类。

## 示例

每个示例在块前都有两个浮动元素：行首的元素较矮，行尾的较高。上方标签显示块所用的类。

:::example {id="utilities/layout/clear" label="clear-none、clear-inline-start、clear-inline-end 和 clear-both"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:clear-inline-start`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择清除的一侧

- `clear-inline-start`：块从 `float-inline-start` 元素下方开始。
- `clear-inline-end`：块从 `float-inline-end` 元素下方开始。
- `clear-both`：块从所有浮动元素下方开始。
- `clear-none`：允许块与浮动元素并排，可取消其他类或较小断点设置的清除行为。

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="照片">
<p>文字环绕图片。</p>
<h2 class="clear-both">下一节从图片下方开始</h2>
```

### 仅在部分视口宽度下清除浮动

使用视口宽度前缀后，该类从指定宽度开始生效：

```html
<div class="clear-both md:clear-none"></div>
```

### 包含浮动元素的容器

要让容器包住浮动子元素，请在容器上使用 [`flow-root`](/zh-hans/utilities/layout/display/)，无需在末尾添加带 `clear-both` 的空块。

## 限制

- 无论文本方向如何，`clear-inline-start` 均设置 `clear: left`，`clear-inline-end` 均设置 `clear: right`。在从右向左书写的文档（`dir="rtl"`）中，这两侧与 [`float-inline-start`](/zh-hans/utilities/layout/float/) 和 `float-inline-end` 不对应，请使用 `clear-both`。
- flex 和 grid 容器的直接子项不发生浮动环绕，因此 `clear` 对它们无效。
- 此系列没有状态前缀。

## 相关内容

- [浮动元素](/zh-hans/utilities/layout/float/)
- [显示方式](/zh-hans/utilities/layout/display/)
