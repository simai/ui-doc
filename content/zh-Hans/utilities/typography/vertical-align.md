---
title: "垂直对齐"
description: "将行内元素与文本行的基线、顶部、中部或底部对齐。"
---

# 垂直对齐

这些类设置行内元素或表格单元格的垂直对齐方式：基线、顶部、中部、底部、上标或下标。可用于文本中的图标和图片，也可用于表格单元格。

## 示例

### 行内位置

方块是文本行中的行内元素。背景显示行高。

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### 上标和下标

`text-sup` 和 `text-sub` 分别将元素升高和降低，形成上标和下标效果。

:::example {id="utilities/typography/vertical-align-indices" label="text-sup 和 text-sub"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

将类加在行内元素自身：

```html
<p>已保存 <span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">与表格行顶部对齐的单元格</td>
```

公式、计量单位等有语义的上下标应使用 `sup` 和 `sub` 标签。如果只需视觉效果，可使用 `text-sup` 和 `text-sub`。

## 限制

- 这些类只作用于行内元素和表格单元格。flex 和 grid 容器中的块可用 `items-*` 与 `self-*` 对齐。
- `text-sup` 和 `text-sub` 不会缩小文字。如需较小字号，请添加 `text-1/2`。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [文本对齐](/zh-hans/utilities/typography/text-align/)
