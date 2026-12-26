---
title: "跨行盒子的装饰"
description: "控制行内元素换行时，背景、边框、内边距和圆角是连续绘制一次，还是在每行重新绘制。"
---

# 跨行盒子的装饰

`box-slice` 和 `box-clone` 设置 `box-decoration-break`。行内元素换行时会分成多个片段，这两个类决定装饰是在换行处切开，还是在每个片段上完整重绘。适用于可能换行且有背景或边框的高亮文字、标签和链接。

## 示例

两个示例将同一个带背景、边框、内边距和圆角的行内元素分为三行。示例上方标出所用的类。

:::example {id="utilities/layout/box-decoration-break" label="box-slice 和 box-clone"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

`box-slice` 是浏览器的默认值。装饰按一个完整元素绘制，再沿换行处分割。只有第一行开头和最后一行末尾有完整的边框和圆角，换行边缘不会增加内边距。

`box-clone` 将每个片段视为独立元素：每行都有完整的边框、圆角、内边距和阴影，背景也会重新绘制。

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    跨多行显示的高亮文字
  </span>
</p>
```

行内元素的垂直内边距不会撑开行距。使用背景和边框时，可增大行高，例如添加 [`line-loose`](/zh-hans/utilities/typography/line-height/)，防止片段叠在一起。

## 限制

- 只有元素因换行而产生多个片段时才能看出差别。单行元素使用这两个类的效果相同。
- 此系列没有视口或状态前缀。

## 相关内容

- [行高](/zh-hans/utilities/typography/line-height/)
- [内边距](/zh-hans/utilities/indents/padding/)
