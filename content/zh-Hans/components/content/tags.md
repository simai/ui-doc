---
title: "标签"
description: "紧凑地显示类别、所选值、过滤器或状态。"
profile: reference
---

# 标签

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

标签组件简洁地展示类别、选定值、过滤器或状态。标签本身只是文本，而非操作：只有真正可选的标签才会变成按钮，而可删除的值则拥有独立的删除按钮。对于数字或状态，会在另一个元素的角落显示[徽标](/zh-hans/components/feedback/badges/)。

## 示例

:::example {id="components/tags/overview" label="栏目标签"}
:::

## 标记结构

上方示例展示了最小的布局：一个带有块级类 `sf-tag`、内容类（`sf-tag--default`）和尺寸类（`sf-tag--size-1`）的元素，内部包含标签 `<span class="sf-tag-container">`。

- 布局由工具 `inline-flex flex-row flex-nowrap items-center` 设置。
- 静态标签为`<div>` 或 `<span>` 无角色且无句点 Tab.
- 所选过滤器为原生 `<button type="button">` 与 `sf-tag--interactive` 和 `aria-pressed`。
- 可删除的值为一个静态标签，包含 `sf-tag--removable` 和一个内部的删除按钮。请勿将选择与删除功能合并到同一个标签中。
- 隐藏图标、彩色标签、头像和标记（`aria-hidden="true"`），当标签文字已传达其含义时。
- 该组件没有自带的 JavaScript：选择和删除由应用程序处理。

## 变体

### 内容

`sf-tag--default`、`sf-tag--checkbox`、`sf-tag--icon` · [参考](#类名)

内容修饰符在标签文字前添加标记：`sf-tag--default`为仅文本；`sf-tag--checkbox`为可选过滤器：未选择时无标记，选择后显示勾选框 `sf-tag-check`；`sf-tag--icon`为图标 `sf-icon`；`sf-tag--color`为颜色标签 `sf-tag-color-icon`（颜色由背景工具设定）；`sf-tag--avatar`为头像尺寸为 `1/4`。

:::example {id="components/tags/types" label="标签内容"}
:::

### 状态类型

`sf-tag--info`、`sf-tag--success`、`sf-tag--warning`、`sf-tag--error` · [参考](#类名)

`sf-tag--info`、`sf-tag--success`、`sf-tag--warning` 和 `sf-tag--error` 使用状态颜色对标签进行着色，点 [`sf-dot`](/zh-hans/components/feedback/dot/) 在标签文字前重复该颜色。中性状态为 `sf-tag--default`。请勿仅通过颜色传递状态：标签文字应以文字说明其状态。

标签——是用户选择、添加或移除的内容。仅用于传达信息且不会因点击而改变的状况——不是标签，而是语调[标记](/zh-hans/components/feedback/badges/)。

:::example {id="components/tags/statuses" label="标签状态"}
:::

### 外观

`sf-tag--appearance-outline`、`sf-tag--appearance-ghost` · [参考](#类名)

外观为独立的轴。无类标签保持在中性填充上。`sf-tag--appearance-outline` 采用弱填充和轮廓，其轮廓强度来自 [中性刻度](/zh-hans/guide/colour/palettes/)为用于颜色背景或图像上的标签。`sf-tag--appearance-ghost` 为透明；所选标签的背景在悬停时出现。外观使用中性标签（`default`, `icon`, `color`, `avatar`, `checkbox`）；不选取状态标签，以免淡化状态颜色。轮廓 `outline`为是内部阴影，而非边框：标签不会高于相邻元素。

:::example {id="components/tags/appearance" label="标签类型"}
:::

### 尺寸

`1/3`、`1/2`、`1`、`2` 和 `3` 的尺寸与文本层级标签的文本和缩进对齐；所有尺寸的圆角均相同——控制项的圆角为 `--sf-radius--ui`。在边距外，标签——楼梯高度的控件元素：高度为 N 的标签尺寸对应按钮尺寸 N（28、32、40、48、56 px），因此按钮旁边应使用相同的尺寸。在边距内，标签占其所在行的区域。组标签之间间距为 4 px，行与行之间也间隔 4 px（`gap-1/4`）。

:::example {id="components/tags/sizes" label="标签的尺寸"}
:::

### 高度

`sf-tag--height-low`、`sf-tag--height-high`、`sf-tag--height-highest` · [参考](#类名)

高度只改变上下边距，如同按钮：`sf-tag--height-low` 在普通值之上，不带类名——为普通值，`sf-tag--height-high` 和 `sf-tag--height-highest` 更高。文本和圆角保持原有尺寸。

:::example {id="components/tags/spacing" label="标签的高度"}
:::

### 链接和颜色点

`sf-tag--link`、`sf-tag-color-icon--hue` · [参考](#类名)

引导至页面的标签——带有类 `sf-tag--link` 的链接 `<a>`：不带勾选框和叉号，标签下方的文本被指针下划线强调。颜色来自数据——位于标签文本前的点，标签本身保持中性：`<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` 从两种主题配色方案中提取饱和色调。点的大小为标签尺寸的较小等级：6 px（1/3）、8 px（1/2）、12 px（1 和 2）、16 px（3）。

:::example {id="components/tags/link-and-dot" label="链接标签与带色点的标签"}
:::

### 计数器和删除

`sf-tag--removable` · [参考](#类名)

`sf-tag-count` 标签文字后显示辅助数字，例如任务数量。`sf-tag--removable` 为删除按钮准备标签：内部包含 [关闭按钮](/zh-hans/components/actions/close/)，尺寸为 `1/3`，其无障碍名称为被删除的值。

:::example {id="components/tags/actions" label="带有计数器的标签和带有删除功能的标签"}
:::

### 在行中

`sf-tag--inline`、`sf-tag--line-1/2` · [参考](#类名)

`sf-tag--inline` 将标签置于另一个元素（文本、单元格、下拉列表字段）的行上：移除顶部和底部的边距，并使删除按钮的高度等于行高。在文本行中，标签通常比周围文本小一格。行高由 `sf-tag--line-1/2`、`--line-1`、`--line-2` 或元素上的变量 `--sf-tag--line` 设置。与 `sf-tag--height-low` 一起，标签在行内变为与其尺寸匹配的紧凑标签——这样下拉列表字段便能显示所选值。

:::example {id="components/tags/inline" label="文本行中的标签"}
:::

### 长文本

标签宽度不超过 20rem 且不超出其所在区域：长标签文字以省略号截断，不会产生水平滚动，且标签不会因邻近元素而被压缩。行内换行及组内标签间的间距由容器的工具设定。

:::example {id="components/tags/wrapping" label="长文本"}
:::

## 状态

悬停和点击选定标签将显示该标签。

### 选中

类 `active` 与 `aria-pressed="true"` 一起标记了所选的过滤器：在标签文字前会出现一个复选框——图标 `sf-icon sf-tag-icon sf-tag-check`。未选中的过滤器没有复选框，且标签文字处不保留该位置。状态由 `aria-pressed` 告知，而非由类决定。

:::example {id="components/tags/state-active" label="选中"}
:::

### 禁用

类 `disabled` 为标签添加灰底并淡化标签文字。为过滤按钮添加原生 `disabled`：只有它会移除焦点和点击状态。

:::example {id="components/tags/state-disabled" label="不可用标签"}
:::

### 焦点

按 Tab 键切换时，所选标签和删除按钮会获得聚焦环（依据 `:focus-visible`）；该聚焦环在高对比度模式下仍保持可见。示例中，聚焦效果通过类 `focus-visible` 实现，CSS 会像 `:focus-visible` 一样读取该类。

:::example {id="components/tags/state-focus" label="聚焦状态的标签"}
:::

## 无障碍

- 静态标签不会获取角色和 Tab 点。
- 所选过滤器为`<button>` 与 `aria-pressed`；将过滤器组包裹在带有 `role="group"` 的元素中，并设置通用无障碍名称。
- 删除按钮的提示文字为：“删除「重要」标签”。删除后，请将焦点转移到相邻的标签或输入框。
- 状态请通过附注中的文字说明，而不仅通过颜色表示。
- 标签文字前的标记和删除按钮位于逻辑两侧，并在从右到左书写时镜像显示。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-tag` |
| 组成部分 | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| 修饰类 | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| 尺寸 | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-tag`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-tag-background-color` | 标签在空闲状态下的填充；在悬停、点击、选择及不可用状态下的表现各不相同。 | `var(--sf-surface-container)`；取决于类型和状态 |
| `--sf-tag-color` | 签章和计数器在空闲状态的色彩；在不可用状态时为属性值。 | `var(--sf-on-surface)`；取决于状态。 |
| `--sf-tag-radius` | 圆角半径。 | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | 内容前后的缩进；行内标记保留其父元素的缩进。 | `var(--sf-ui-1--space-x)`；取决于尺寸。 |
| `--sf-tag-padding-block` | 上、下内容的边距；行内标记保持其父元素的边距。 | `var(--sf-ui-1--space-y-tightness-default)`；取决于大小、间距 |
| `--sf-tag-gap` | 标签各部分之间的间隔（每个尺寸设置为 0：注解分离其自身层级）。 | `0`；取决于尺寸。 |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-tag`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-tag--background-color` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`：`var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`：`inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--inline.sf-tag--inline`：`var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--inline.sf-tag--inline`：`0` | `padding-inline-end` |
| `--sf-tag--label-start` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--inline.sf-tag--inline`：`0` | `padding-inline-start` |
| `--sf-tag--line` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--line-1/2`：`var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--size-1/3`：`var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`：`var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | 未指定，由修饰类设置，例如 `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`：`var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | 未指定，由修饰类设置，例如 `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`：`var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`：`var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--color .sf-tag-color-icon`：`var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`：`var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`：`var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`：`var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | 未指定，由修饰类设置，例如 `.sf-tag .sf-tag-container`：`transparent` | `background-color` |
| `--sf-tag-container--color` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--color .sf-tag-container`：`var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`：`var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`：`var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`：`var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--default .sf-tag-count`：`transparent` | `background-color` |
| `--sf-tag-count--color` | 未指定，由修饰类设置，例如 `.sf-tag.sf-tag--default .sf-tag-count`：`var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`：`var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`：`var(--sf-space-1/3)` | `padding-inline-end` |

## 另请参阅

- [徽标](/zh-hans/components/feedback/badges/)
- [头像](/zh-hans/components/content/avatars/)
- [标签为智能组件](/zh-hans/smart/content/tags/)
