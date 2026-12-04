---
title: "文档"
description: "为技术文档中的示例、源代码、导语及辅助背景设置样式。"
profile: reference
---

# 文档

:badge[sf-doc]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

组件用于技术文档中的示例区域、示例下方的源代码、开头的导语以及用于展示透明度的背景。适合文档页面和组件展示页。业务界面中的文档卡片应使用常规表面样式和操作组件。

## 示例

:::example {id="components/doc/overview" label="示例区域"}
:::

## 标记结构

上方示例展示了最简标记：区块 `sf-doc-example` 包含示例内容。各类独立使用，应分别添加到对应的元素上：

- `sf-doc-example` 是示例区域，提供背景、边框、圆角和内边距。若上方已有其他内容，还会添加上外边距。
- `sf-doc-pair` 包住示例及其源代码，避免内容超出正文栏的宽度。
- `sf-doc-source` 为源代码提供独立的可滚动区域。
- `sf-doc-lead` 表示导语段落。
- `sf-doc-checkerboard` 和 `sf-doc-stripes` 提供辅助背景。
- `sf-doc-code` 仅将行内代码设置为等宽字体，不会添加 `code` 元素自带的背景、内边距或缩小字号。
- 当前发布版的样式表仍支持旧名称 `.example`、`.source`、`.t-lead`、`.t-source`、`.bg-stripes`、`.bg-stripes-white`、`.bg-stripes-blue` 和 `.bg-checkered`。新标记请使用 `sf-doc-*` 类。

组件没有自己的 JavaScript。[Highlight](/zh-hans/components/content/highlight/) 提供代码高亮，[Clipboard](/zh-hans/components/actions/clipboard/) 负责复制。

## 变体

### 导语

`sf-doc-lead` 用较大字号和次要文字色展示段落，适合在详细内容之前说明本节的用途。

:::example {id="components/doc/lead" label="导语段落"}
:::

### 结果与源代码

在 `sf-doc-pair` 内将 `<pre class="sf-doc-source">` 紧接在 `sf-doc-example` 之后。示例的下部圆角和代码区的上部圆角会变为直角，使两个区块在视觉上连成整体。

:::example {id="components/doc/source-pair" label="示例与源代码"}
:::

### 辅助背景

`sf-doc-checkerboard` 使用棋盘格背景展示图片或颜色的透明度。`sf-doc-stripes` 以条纹标记辅助区域或空白区域。两者均基于表面色阶构建，在浅色和深色主题中都清晰可辨。

:::example {id="components/doc/patterns" label="棋盘格与条纹背景"}
:::

## 无障碍

- 组件只负责样式。标题、说明与阅读顺序应通过页面标记提供。
- 较长的源代码可在区块内滚动。页面上有多个示例时，应为每个示例提供可见的标签或标题。
- 辅助背景属于装饰元素，不能单独用来传达需要读者理解的信息。
- 在高对比度模式下，这些区域和背景会使用系统文字颜色作为边框。

## 类名

| 类别 | 类名 |
| :--- | :--- |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-doc`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-doc-pattern-color` | 未指定，由修饰类设置，例如 `.sf-doc-stripes`：`var(--sf-surface-area)` | `background-image` |

## 另请参阅

- [代码高亮](/zh-hans/components/content/highlight/)
- [复制](/zh-hans/components/actions/clipboard/)
