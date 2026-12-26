---
title: "轮廓样式"
description: "将轮廓设为实线、虚线、点线或双线，也可以移除轮廓。"
---

# 轮廓样式

`outline-{style}` 类通过 `outline-style` 设置外轮廓的线型。使用这些类可以显示指定样式的轮廓，也可以移除轮廓。

## 示例

每个示例下方标有样式类。`outline-primary outline-offset-2` 指定颜色和偏移量。

:::example {id="utilities/outline/outline-style" label="轮廓样式"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 线型 |
| :--- | :--- |
| `outline-solid` | 实线 |
| `outline-dashed` | 虚线 |
| `outline-dotted` | 点线 |
| `outline-double` | 双线，宽度达到 `outline-3` 时可清楚辨认 |
| `outline-none` | 无轮廓 |

轮廓样式默认为 `none`。要显示轮廓，请添加样式类或核心类 `outline`。

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">插入位置</div>
```

## 限制

- 当前版本的 `outline-hidden` 无效，因为 `outline-style` 不接受 `hidden`，浏览器会忽略此声明。要移除轮廓，请使用 `outline-none`。
- 对已获得焦点的元素使用 `outline-none` 会隐藏可见的焦点指示。移除前，请提供其他醒目的焦点样式。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [轮廓宽度](/zh-hans/utilities/outline/outline-width/)
- [轮廓颜色](/zh-hans/utilities/outline/outline-color/)
- [焦点](/zh-hans/guide/size-and-type/focus/)
