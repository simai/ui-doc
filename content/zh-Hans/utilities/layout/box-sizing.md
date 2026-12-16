---
title: "盒尺寸计算方式"
description: "指定元素的宽度和高度是否包含边框与内边距。"
---

# 盒尺寸计算方式

`box-border` 和 `box-content` 设置 `box-sizing`，决定指定的宽高是否已经包含边框和内边距。可以用它们精确指定内容区尺寸，或恢复框架默认的计算方式。

## 示例

两个示例的宽度、高度、内边距和边框相同。虚线表示指定尺寸，上方标签显示所用的类。

:::example {id="utilities/layout/box-sizing" label="box-border 和 box-content"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `box-border` | `box-sizing: border-box` | — |
| `box-content` | `box-sizing: content-box` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 默认计算方式

框架的基础样式为所有元素及其 `::before`、`::after` 伪元素设置 `box-sizing: border-box`。指定的宽度或高度已包含边框和内边距。通常仅当其他样式覆盖了此设置时才需要 `box-border`，例如在第三方小部件内部。

### 指定内容区尺寸

`box-content` 将宽高仅应用于内容区。加上内边距和边框后，实际外部尺寸会更大。适用于画布或带边框的图片等需要准确内容尺寸的情况。

```html
<div class="box-content w-f2 h-e6 p-3 border-8 border-primary">
  内容区尺寸恰好为 w-f2 × h-e6
</div>
```

## 限制

- 此系列没有视口或状态前缀，在所有屏幕宽度下都生效。
- 对设置 `w-full` 的元素使用 `box-content` 时，宽度加上边框和内边距会超出父元素。

## 相关内容

- [宽度](/zh-hans/utilities/sizes/width/)
- [高度](/zh-hans/utilities/sizes/height/)
- [内边距](/zh-hans/utilities/indents/padding/)
