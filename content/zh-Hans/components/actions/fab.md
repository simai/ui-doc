---
title: "悬浮操作按钮"
description: "通过圆形按钮配图标突出显示屏幕上的主要操作。"
profile: reference
---

# 悬浮操作按钮

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

浮动按钮（FAB）—— 一个带有图标圆形按钮，用于屏幕上的主要且常用操作：创建条目、发送消息。对于无文字说明的普通操作，请使用 [带图标的按钮](/zh-hans/components/actions/icon-buttons/)。

## 示例

:::example {id="components/fab/overview" label="悬浮操作按钮"}
:::

## 标记结构

最简标记见上方示例。原生 `<button type="button">` 使用区块类 `sf-fab`、外观与配色类（`sf-fab--default sf-fab--primary`）和尺寸类（`sf-fab--size-1`），内部包含图标 `<i class="sf-icon" aria-hidden="true">`。

- 没有标签的按钮需要 `aria-label` 作为操作名称。
- 内容的定位（`fixed`，与边距）决定了布局工具类：类 `sf-fab` 仅负责按钮的外观。
- 屏幕上同时最多只允许一个浮动按钮。

## 变体

### 视图和结构

外观和样式由一对类定义，共有四种组合：`default primary`为主要操作，强调填充；`default on-surface`为对比性深色按钮（在深色主题中为浅色）；`tonal primary` 和 `tonal on-surface`为平和的填充，当按钮不应与内容产生冲突时使用。CSS中没有其他组合。

:::example {id="components/fab/variants" label="视图和结构"}
:::

### 尺寸

`1`、`2` 和 `3` 的尺寸一致地调整了内部边距和图标。`1` 适用于大多数屏幕，`2` 和 `3` 则适用于大尺寸的触控界面。

:::example {id="components/fab/sizes" label="浮动按钮的尺寸"}
:::

## 状态

悬停和点击会自动显示。它没有按下状态：浮动按钮带填充的情况不可能是开关，其上的类 `active` 或 `aria-pressed` 也不会有任何绘制（Framework 会在此处输出日志）。开关应由 [按钮](/zh-hans/components/actions/buttons/) 或 [带图标按钮](/zh-hans/components/actions/icon-buttons/) 实现，类型为 `outline` 或 `ghost`。

### 禁用

原生 `disabled` 为任何元素提供灰底背景：按钮不会获得焦点也不会响应。类 `disabled` 仅禁用悬停和点击效果。

:::example {id="components/fab/state-disabled" label="禁用"}
:::

### 焦点

按 Tab 键切换时，按钮获得焦点环（`:focus-visible`）；鼠标点击不会显示焦点环。在示例中，焦点通过类 `focus-visible` 表示，CSS 会像 `:focus-visible` 一样读取该类。

:::example {id="components/fab/state-focus" label="聚焦时的浮动按钮"}
:::

## 无障碍

- 通过 `aria-label` 提供的名称指代操作：“创建任务”，而非“加号”。
- 装饰图标：`aria-hidden="true"`。
- 固定在内容表面的按钮不应遮挡文本和输入框：应留出页面边缘的间距。
- 在 Tab 选项卡中，按钮的位置与布局中一致；将其放置在与该操作相关内容旁边。

## JavaScript

标记 `sf-fab` 无需脚本即可运行。该组件为一个已准备好的任务——“向上”按钮——注册类 `Fab`：它会在页面底部右下角创建一个固定按钮，在页面滚动超过 200 像素后显示该按钮，点击后将页面滚动回顶部（在系统设置中启用了运动减慢时，无动画效果）。参数：`icon`（默认值为 `arrow_upward`，向上箭头），`size`，`type`，`scheme`；`attrs` 会应用到按钮上。若无 `aria-label`，按钮将使用页面语言中的“向上”文字。组件不发送任何事件。

`SF.Loader` 在事件 `sf-loader-init` 上出现于 `window`；`SF.Loader.ready('Fab', callback)` 在注册时传递类。请滚动示例中的文本：按钮将出现在其右下角。代码位于 JavaScript 选项卡；其第一部分仅用于文档框架：框架不会像页面一样滚动，页面内的文本由一个文本块呈现。

:::example {id="components/fab/back-to-top" label="返回顶部按钮"}
:::

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-fab` |
| 修饰类 | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| 尺寸 | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-fab`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-fab--background-color` | 未指定，由修饰类设置，例如 `.sf-fab.sf-fab--default.sf-fab--primary`：`var(--sf-primary)` | `background-color` |
| `--sf-fab--box-shadow` | 未指定，由修饰类设置，例如 `.sf-fab:not(:disabled):not(.disabled).focus-visible`：`none` | `box-shadow` |
| `--sf-fab--focus-ink` | 未指定，由修饰类设置，例如 `.sf-fab.sf-fab--default.sf-fab--primary`：`var(--sf-on-primary)` | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | 未指定，由修饰类设置，例如 `.sf-fab:not(:disabled):not(.disabled).focus-visible`：`inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)` | `box-shadow` |
| `--sf-fab--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-fab--size-1`：`var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-fab--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-fab--size-1`：`var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-fab--size-1`：`var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-start` |
| `--sf-fab--padding-top` | 未指定，由修饰类设置，例如 `.sf-fab--size-1`：`var(--sf-ui-1--space-y-tightness-default)` | `padding-top` |

## 另请参阅

- [图标按钮](/zh-hans/components/actions/icon-buttons/)
