---
title: "操作步骤"
description: "从上到下排列带编号的步骤，每个步骤可包含任意内容。"
profile: reference
---

# 操作步骤

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

操作步骤从上到下展示安装、配置或迁移等流程。每一步都可包含段落、列表或代码。圆形编号标记与步骤首行对齐，并以线条连接到下一步。组件无需 JavaScript，编号通过 CSS 计数器生成，连线由伪元素绘制。

## 示例

:::example {id="components/procedure/overview" label="含已完成步骤的操作说明"}
:::

## 标记结构

最简标记见上方示例：`<ol class="sf-procedure">` 内每一步使用一个 `<li class="sf-procedure-step">`，其中包含 `sf-procedure-title` 和 `sf-procedure-content`。

- `.sf-procedure` 使用原生 `ol` 列表。组件移除列表的默认标记，从 1 开始编号。
- `.sf-procedure-step` 使用原生 `li` 表示一步。第一列放置标记，第二列放置标题和内容。
- `.sf-procedure-title` 是与标记中心对齐的简短步骤标题。标题可省略，此时内容的第一行紧邻标记。
- `.sf-procedure-content` 将步骤内容排列为一列，移除各区块自身的外边距，并使用统一的正文间距。

连接线延伸到下一步的起点，无论步骤内容占用多少高度，标记之间都会保持连接。

操作步骤用于阅读说明。如需标出用户目前位于流程的哪个界面，请使用[`sf-steps`](/zh-hans/components/navigation/step/)。步骤编号与 `sf-steps` 标记外观相同，都是与一行文字等高的空心编号圆圈（24 像素，手机和紧凑区域为 20 像素）。

内容区块 `content.steps` 使用此组件渲染。`props.current` 将之前的步骤标记为已完成，并将所指步骤标记为当前步骤；`props.layout` 可取 `timeline` 或 `list`。参见[内容区块](/zh-hans/guide/layouts/content-and-data/content-types/)。

## 变体

### 隐藏连线

`sf-procedure--list` · [参考](#类名)

`sf-procedure--list` 隐藏连线，适用于较短的列表。

:::example {id="components/procedure/list" label="简短的步骤列表"}
:::

## 状态

若用户依次执行说明中的操作，可以显示当前进度。`sf-procedure-step--complete` 用主色填充已完成步骤的标记，`sf-procedure-step--current` 为当前步骤添加描边。省略这些类时，所有标记均使用中性色。

:::example {id="components/procedure/states" label="已完成步骤、当前步骤与下一步"}
:::

## 无障碍

同时使用 `aria-current="step"` 标记当前步骤，方便屏幕阅读器播报。在强制颜色模式下，标记边缘和连线使用 `CanvasText` 颜色。
## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-procedure` |
| 组成部分 | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| 修饰类 | `sf-procedure--list` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-procedure`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-procedure-marker-background-color` | 步骤标记的填充色。默认无填充，与 sf-steps 标记一样呈空心圆；已完成和当前步骤有各自的填充色。旧名称 --sf-procedure-marker-background 可继续用于此处，直至 2027-01-01。 | `transparent` |
| `--sf-procedure-marker-color` | 待执行步骤的编号颜色，使用与 sf-steps 标记相同的说明文字色。已完成步骤显示对勾，当前步骤使用 on-primary 颜色显示编号。 | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | 当前标记与下一标记之间的连线颜色。 | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | 标记之间的连线宽度。 | `var(--sf-px)` |
| `--sf-procedure-gap` | 步骤间距。 | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | 标记与步骤内容之间的间距。在所有宽度和密度下都是 12，与 sf-steps 标记和标签之间的间距相同。 | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-procedure`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
