---
title: "文本对齐"
description: "将文本与行首、中心或行尾对齐，也可两端对齐。"
---

# 文本对齐

这些类设置块内文本行的对齐方式。`text-start` 和 `text-end` 遵循书写方向：在右到左的文档中，行首位于右侧。可用这两个类按逻辑方向对齐。

## 示例

### 取值

上方标签显示各示例所用的类。

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### 书写方向

比较同一个类在左到右和右到左的内容块中的效果。

:::example {id="utilities/typography/text-align-direction" label="dir=ltr 和 dir=rtl 下的 text-start 与 text-end"}
:::

### 视口宽度

调整视口：从 `md` 起，文本与行首对齐。

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:text-start`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

对齐设置影响块内的文字、链接、图标和行内块。要移动块本身，可使用 flex 布局或外边距。

```html
<td class="text-end num-tabular">1 204,50</td>
<p class="text-center md:text-start">卡片说明</p>
```

表格中的数字可采用行尾对齐并配合 `num-tabular`，让上下行的数位对齐。

## 限制

- `text-justify` 会拉伸词间空格。窄栏中如果没有启用断词（`hyphens`），可能出现明显的空白。
- 长段落居中会降低可读性。`text-center` 更适合标题和短标签。

## 相关内容

- [文本方向](/zh-hans/guide/size-and-type/directions/)
- [数字字形](/zh-hans/utilities/typography/font-variant-numeric/)
