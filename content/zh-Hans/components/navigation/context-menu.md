---
title: "上下文菜单"
description: "在选定对象旁边显示其操作的简短列表。"
profile: reference
---

# 上下文菜单

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

上下文菜单为是一个弹出的面板，包含针对所选对象（如表格行、文件、卡片）的简短操作列表：面板宽度会自动调整至最长条目的长度。在表单中选择值时，请使用 [下拉列表](/zh-hans/components/navigation/dropdown/)。

## 示例

:::example {id="components/context-menu/overview" label="操作菜单"}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系如下：`sf-context-menu` → `relative` → 面板 `sf-context-menu-content`。

- 根 `sf-context-menu` 产生阴影。
- 中间包装层必须包含工具包 `relative`：通过它，CSS 会限制面板的尺寸。
- `sf-context-menu-content`面板搭配工具`flex flex-col`可提供背景、圆角和滚动功能，当选项数量超过显示范围时。
- 条目为菜单中的行 `sf-context-menu-item`（按钮或链接），是直接的后代元素 `sf-context-menu-content`；其布局展示于 [条目](#行) 部分。按钮 `sf-button` 直接置于面板中时，菜单也将其视为条目——如上例所示；条目文本不会换行。
- 组件——仅负责外观。打开对象的菜单，将其置于旁边，按 Escape 关闭并返回焦点——这是调用代码或智能组件的责任 `<sf-menu-context>`。

## 变体

### 行

`sf-context-menu-item`、`sf-context-menu-heading`、`sf-context-menu-separator` · [参考](#类名)

菜单栏项为`sf-context-menu-item`：带有图标 `sf-context-menu-item-icon` 的首列项 `sf-context-menu-item-lead`，标签 `sf-context-menu-item-label` 位于 `sf-context-menu-item-text` 内，末尾为值 `sf-context-menu-item-value` 或快捷键组合（组件 [键位](/zh-hans/components/content/kbd/)，`sf-context-menu-item-shortcut`）。组标题为`sf-context-menu-heading`，组间分隔线为`sf-context-menu-separator`。危险操作为需要修饰符 `sf-context-menu-item--danger`。图标和文本距面板边缘 16 px（在紧凑密度和手机端为 12 px），行高亮距边缘 4 px。智能组件 `<sf-menu-context>` 也采用相同的布局。

:::example {id="components/context-menu/rows" label="菜单行与组及键盘组合键"}
:::

### 密度

菜单栏高度等于控件层级的高度：在常规密度下为 32 px，紧凑模式下为 28 px（`data-sf-density="compact"` 在区域或在 `<html>`）。触控时每行高度不得低于 44 px。

:::example {id="components/context-menu/density" label="普通和紧凑的密度"}
:::

### 条目大小

大小由按钮自行设定：`sf-button--size-1/2`、`sf-button--size-1` 或 `sf-button--size-2`。菜单将条目编号向右对齐至与该字段文本起始处同一条线，因此菜单与字段对齐。在同一个菜单中，只包含同一种大小的条目。

:::example {id="components/context-menu/sizes" label="三个尺寸的条目"}
:::

### 查找

`sf-context-menu-content--search` · [参考](#类名)

在搜索菜单中，面板获取修饰符 `sf-context-menu-content--search` 之后将不再可滚动。顶部是一个输入字段 `sf-context-menu-search`，包含输入框 `sf-context-menu-search-input`，其下方是 `sf-context-menu-list`，该区域拥有独立的滚动区域，用于显示菜单项和“未找到”提示。输入字段保持原位，滚动条则从其下方开始。字段四周有 8 px（`--sf-space-1/3`）的间距，与面板的边距一致，菜单两侧和底部的边距也相同，因此菜单项位置与无搜索时保持一致。示例中菜单高度由包装器 `h-f6` 设置；菜单按钮限制了菜单的高度。

:::example {id="components/context-menu/search" label="按城市搜索的菜单"}
:::

## 状态

### 所选行

`sf-context-menu-item--chosen` · [参考](#类名)

`sf-context-menu-item--chosen` 标记列表中的选定行，单选：柔和填充 `--sf-primary-container`（浅色主题为第12级，深色主题为第24级；已选和当前状态为同一角色），悬停时显示下一等级。没有复选框及其对应的末尾位置，因此值 `sf-context-menu-item-value` 在面板右侧边距处结束。若可多选，则复选框 `sf-context-menu-item-check` 位于左侧，位于图标列 `sf-context-menu-item-lead` 中；所有行均拥有该列，以确保标签对齐在同一行。

:::example {id="components/context-menu/chosen" label="所选行"}
:::

## 无障碍

- 静态布局 `sf-context-menu` 不定义角色。除非完全实现了键盘菜单模型，否则不要为其 `role="menu"`。
- 对于操作平面列表，使用智能组件 `<sf-menu-context>` 与 `aria-label`：它为直接按钮和链接赋予角色 `menuitem`，保持 Tab 顺序中的一个项目，并通过上下箭头键、Home 和 End 键传递焦点。
- 一个打开菜单的按钮，通过 `aria-expanded` 通知其状态；关闭后，焦点会返回到该按钮。
- 填充 `sf-context-menu-item--chosen` 仅能被眼睛看到：选定的行需要 `aria-checked="true"` 并具有 `menuitemradio` 角色，而带有勾选框的行则需要 `menuitemcheckbox`。这些角色和按键由 `<sf-menu-context>` 提供。
- 不要将唯一通往主要操作的路径隐藏在上下文菜单中。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-context-menu` |
| 组成部分 | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| 修饰类 | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| 尺寸 | `sf-context-menu--size-1` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-context-menu`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-context-menu-background-color` | 菜单填充与固定底板一起。 | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | 空闲状态行标签文字字的颜色；当前、危险及不可达行的标签文字字具有独立颜色。 | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | 菜单周围细线的颜色。 | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | 菜单周围的线条厚度。 | `var(--sf-px)` |
| `--sf-context-menu-radius` | 菜单及其阴影的角隅圆角。 | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | 菜单边缘到行高亮左侧和右侧的间距；该间距处还包含搜索栏标题文本及滑块两侧的滚动条边距。 | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | 第一行高亮区域上方和最后一行高亮区域下方的边距；搜索栏的标题高度为一行高度，加上上方和下方的边距。 | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | 行高亮的圆角：鼠标悬停、选中及当前状态时生效；默认与控件元素一致。 | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | 行间距。 | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | 固定宽度的导航栏（`submenu="drill"`），设置面板的自定义宽度：它不会因某一层最长单词或值而扩展。默认为 `--sf-popup-menu-max-width`，即菜单的最大宽度，符合密度要求。 | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-context-menu`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-context-menu--block-space` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-space-1/3)` | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | 未指定，由修饰类设置，例如 `.sf-context-menu[data-sf-sheet]`：`var(--sf-shadow-modal)` | `box-shadow` |
| `--sf-context-menu--field-space-x` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-ui-1/2--space-x)` | — |
| `--sf-context-menu--inner-height` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-ui-1/3--control-height)` | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-text-height-1/3)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-ui-1/3--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-context-menu--inset-end` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu--row-padding)` | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu--row-padding)` | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))` | — |
| `--sf-context-menu--label-inset-2` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))` | — |
| `--sf-context-menu--line` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-space-1/2)` | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu-row-radius, var(--sf-radius--ui))` | `border-radius` |
| `--sf-context-menu--row-step` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`max(var(--sf-context-menu--row-height), var(--sf-d1))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`：`var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))` | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-ui-1/2--space-y)` | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-context-menu--thumb` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-scroll-thumb-width)` | `--sf-context-menu--track` |
| `--sf-context-menu--track` | 未指定，由修饰类设置，例如 `.sf-context-menu--panel .sf-context-menu-body`：`calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))` | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | 未指定，由修饰类设置，例如 `.sf-context-menu-choice-option.sf-context-menu-item`：`min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))` | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu-background-color, var(--sf-surface-popup))` | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | 未指定，由修饰类设置，例如 `.sf-context-menu .sf-context-menu-content`：`var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | 未指定，由修饰类设置，例如 `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`：`var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))` | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | 未指定，由修饰类设置，例如 `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`：`currentColor` | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | 未指定，由修饰类设置，例如 `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`：`max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))` | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | 未指定，由修饰类设置，例如 `.sf-context-menu-item-switch:dir(rtl)`：`-1` | `transform` |
| `--sf-context-menu-switch--seat` | 未指定，由修饰类设置，例如 `.sf-context-menu-item-switch`：`var(--sf-a2)` | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | 未指定，由修饰类设置，例如 `.sf-context-menu-item-switch`：`calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | 未指定，由修饰类设置，例如 `.sf-context-menu-item-switch`：`var(--sf-context-menu--line)` | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## 另请参阅

- [下拉菜单](/zh-hans/components/navigation/dropdown/)
- [按钮](/zh-hans/components/actions/buttons/)
- [上下文菜单为智能组件](/zh-hans/smart/navigation/context-menu/)
