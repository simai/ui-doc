---
title: "默认文本"
description: "核心如何为未设置类的文本指定字体、段落与标题间距，以及各文本角色如何从变量获取尺寸。"
---

# 默认文本

即使没有添加类，核心也会为文本设置样式。`body` 从变量读取字体、字号和行高，段落和列表有下边距，`h1` 至 `h6` 各有对应的角色。要调整整个项目的文本，请修改这些变量。

## 适用场景

如果未设置类的文本显示与预期不符，或需统一调整全站字体、标题字重或段间距，可查阅此页。有关如何按用途选择文本角色，请参阅[排版](/zh-hans/guide/size-and-type/typography/)。

## 文本变量

`body` 读取六项设置：字体样式、字号、行高、字重、字体族和字距。未自行设置这些属性的子元素会继承它们。

| 变量 | 默认值 | 用途 |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | 正文字号 |
| `--sf-text--height` | `var(--sf-text--height-1)` | 正文行高 |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | 正文字体族 |
| `--sf-text--weight` | `400` | 正文字重 |
| `--sf-text--style` | `inherit` | 常规或斜体 |
| `--sf-text--tracking` | `inherit` | 字距 |
| `--sf-heading--family` | 与正文相同的字体列表 | 标题字体族 |
| `--sf-heading--weight` | `700` | 标题字重 |
| `--sf-display--family` | 与正文相同的字体列表 | 展示文本字体族 |
| `--sf-display--weight` | `300` | 展示文本字重 |

标题和展示文本各有自己的字体族变量和默认值。更改项目字体时，需同时设置这两个变量和正文字体族变量。

字号和行高会自适应：`--sf-text--size-1` 和 `--sf-text--height-1` 随屏幕宽度变化。即使标记中没有条件，未设置类的文本也会在宽屏上变大。

## 文本间距

段落、列表、表格、引用和标题之间的距离由间距变量控制。各等级的数值见[间距](/zh-hans/guide/size-and-type/spacing/)。

| 元素 | 上边距 | 下边距 |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

`--sf-text--space-bottom` 和 `--sf-heading--space-bottom` 等于 `--sf-content--space-text`，`--sf-heading--space-top` 等于 `--sf-content--space-section`。因此，章节标题前的间距大于段间距。

## 文本角色

一个角色类同时设置字号和行高。`h1` 至 `h6` 自动获得相应角色，其他角色通过类设置。

| 类或标签 | 字号 | 行高 |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

完整的 `.sf-…` 类还会设置字体族和字重。标题和展示文本分别使用各自的变量，`body` 和 `label` 使用正文字体族及字重 `400`。`body` 类还会添加段落下边距。简写类 `.text-*` 和 `.label-*` 仅设置字号和行高，字体族和字重继承自父元素。

展示文本也有简写：`.display1` … `.display6` 和 `.d1` … `.d6` 分别等同于 `.sf-display-1` … `.sf-display-6`。

各角色变量的取值来自同一套尺寸等级：

| 角色 | 字号 | 行高 |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1`（见[标题等级](/zh-hans/guide/size-and-type/typography/#标题等级)） |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

文本角色没有针对视口宽度或状态的前缀变体。尺寸变量已考虑屏幕宽度：标题、展示文本和 `body` 会在宽屏上变大，`label` 的尺寸保持固定。

## 示例

在同一屏幕上比较默认文本和不同角色：

:::example {id="guide/fundamentals/default-text" label="默认文本和文本角色"}
:::

在 `:root` 上设置几个变量，即可更改整个项目的字体和标题字重：

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

在非标题元素上使用文本角色：

```html
<p class="sf-h-4">卡片副标题</p>
<span class="text-1/4">昨天更新</span>
```
