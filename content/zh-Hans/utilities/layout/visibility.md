---
title: "可见性"
description: "在保留布局空间的情况下隐藏元素，并可将其重新显示。"
---

# 可见性

`visible` 和 `invisible` 设置 `visibility`。隐藏后的元素不绘制、不能点击，但仍占据原来的空间。因此可在不改变邻项位置的情况下隐藏或显示元素。

## 示例

各示例中的第二个块使用标签指定的类。第三个示例使用 [`hidden`](/zh-hans/utilities/layout/display/) 作对比，它会连同元素占用的空间一起移除。

:::example {id="utilities/layout/visibility" label="visible、invisible 和 hidden"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:visible`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 隐藏时保持邻项位置

`invisible` 让元素的位置留空，适合需要稳定布局的场景，例如选择项目后才出现的按钮。

```html
<button type="button" class="invisible">保存</button>
```

### 仅在部分视口宽度下显示

`visible` 可以覆盖 `invisible`。使用宽度前缀后，类从指定视口宽度起生效：

```html
<div class="invisible md:visible">从 md 起显示</div>
```

### 选择 invisible、hidden 或 sr-only

- `invisible`：元素不可见，但保留空间。
- [`hidden`](/zh-hans/utilities/layout/display/)：元素不可见，也不占空间。
- [`sr-only`](/zh-hans/utilities/interactivity/sr-only/)：视觉上隐藏，屏幕阅读器仍可读取。

## 限制

- `invisible` 也会使元素对屏幕阅读器和键盘不可用，无法获得焦点。
- 即使父元素为 `invisible`，显式设置 `visible` 的后代仍可见。
- 此系列没有状态前缀，不提供 `hover:visible` 等类。

## 相关内容

- [显示方式](/zh-hans/utilities/layout/display/)
- [视觉隐藏内容](/zh-hans/utilities/interactivity/sr-only/)
- [不透明度](/zh-hans/utilities/filters/opacity/)
