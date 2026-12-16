---
title: "头像"
description: "显示人、组织或对象的图片、首字母缩写或图标。"
profile: reference
---

# 头像

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

头像可帮助用户快速通过照片、首字母或图标识别人物、组织或系统对象。它表示的是身份，而非操作：只有包裹链接或按钮本身是可点击的。

## 示例

:::example {id="components/avatars/overview" label="名字旁边的人物头像"}
:::

## 标记结构

上方示例展示了最小的布局：一个带有块级类 `sf-avatar`、内容类型和尺寸（`sf-avatar--size-1`）的元素。

- 内容为三种之一：照片 `<img class="sf-avatar-image">`，带修饰符的首字母 `sf-avatar--text` 或带修饰符的图标 `sf-icon` `sf-avatar--placeholder`。
- 该组件定义了尺寸、形状和颜色，但不定义布局：内容的居中由工具类 `flex items-cross-center content-main-center` 负责。
- 在可见姓名旁隐藏头像，以避免辅助技术（`aria-hidden="true"` 在头像上，`alt=""` 在照片上）的检测。
- 仅用于真实跳转或操作（例如打开个人资料）时，链接或按钮应使用头像：`<a class="sf-avatar">` 或 `<button class="sf-avatar">`。

## 变体

### 内容

`sf-avatar--text`、`sf-avatar--placeholder` · [参考](#类名)

照片是了解一个人的最佳方式。当没有照片但知道姓名时，使用首字母缩写（`sf-avatar--text`）；当是客人或未知对象时，使用标志（`sf-avatar--placeholder`）。首字母缩写和标志都位于中性背景上。

:::example {id="components/avatars/content" label="照片、姓名首字母和图标"}
:::

### 尺寸

刻度 `1/4`, `1/3`, `1/2`, `1`, `2` 和 `3` 使头像与同等级控制条的高度对齐。尺寸根据界面密度选择：在列表和表格中为 `1/2` 或 `1`，在个人资料卡片中为 `2` 或 `3`。

:::example {id="components/avatars/sizes" label="头像尺寸"}
:::

### 每行文本的大小

`sf-avatar--line-1/2`、`sf-avatar--line-1`、`sf-avatar--line-2` · [参考](#类名)

`sf-avatar--line-1/2`、`sf-avatar--line-1` 和 `sf-avatar--line-2` 使头像的高度等于同级文本行的高度——对于位于句中、评论或单元格内的头像而言。请用它们替代尺寸类。

:::example {id="components/avatars/line" label="行高 avatars"}
:::

### 形状

`sf-avatar--square` · [参考](#类名)

圆为人的头像形状。`sf-avatar--square` 以控制栏半径圆润角点：这类设计方式常用于组织、应用及其他对象，因为圆形“照片”会成为不恰当的隐喻。

:::example {id="components/avatars/shapes" label="圆形和方形头像"}
:::

### 状态类型

`sf-online-indicator--online`、`sf-online-indicator--offline` · [参考](#类名)

头像角上的 `sf-online-indicator` 可表示是否在线：`sf-online-indicator--online` 表示在线，`sf-online-indicator--offline` 表示离线。`sf-avatar-badge sf-avatar-badge--company` 徽标用于显示关联组织。指示器和徽标的尺寸（`--size-1/4` 至 `--size-3`）应与头像相同。为头像设置 `relative` 工具类，为指示器设置 `absolute bottom-0 inline-end-0` 工具类，即可将其定位在角上。指示器的状态仅由颜色区分，且头像对辅助技术隐藏，因此应在旁边用文字标明状态，例如“林安，在线”。

:::example {id="components/avatars/status" label="状态类型"}
:::

### 计数器和点

未读消息计数器或“有新内容”的标记直接显示在头像中：`<span class="sf-badge sf-badge--anchored" data-count="3"></span>` 或同个元素使用 `data-dot`为是 `sf-avatar` 的直接后代。位置由框架决定，无需额外工具类。徽标中心位于头像的顶部末端（从右到左书写时位于左侧）：对于圆形头像，位于45°弧线处；对于方形头像 `sf-avatar--square`，位于其圆角弧线的同一位置。状态指示器位于底部末端，因此计数器和状态指示器可同时可见。

:::example {id="components/avatars/badge-sizes" label="计数器和点"}
:::

徽标的大小设定avatar的大小：

| 头像大小 | 计数器 | 点 | 环 |
| :--- | :--- | :--- | :--- |
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | 以点绘制 | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | 以点绘制 | 8px | 2px |
| `sf-avatar--size-1` | 高度 16px | 10px | 2px |
| `sf-avatar--size-2` | 高度 20px | 12px | 2px |
| `sf-avatar--size-3` | 高度 24px | 14px | 2px |

值为在基础字体大小为 16px 的情况下。在小型头像上（`1/4`, `1/3`, `1/2`），数字以点的形式绘制：该位置无法读取数字。数字本身不会丢失为它会保留在无障碍名称和弹出提示中。一个符号以圆形绘制，两个和三个符号则徽标向左右扩展。当数值超过阈值 `data-cap`（默认值为 `99`）时，显示为 `99+`。

:::example {id="components/avatars/badge-kinds" label="阈值和点"}
:::

徽标的数字和圆点对辅助技术隐藏。徽标脚本会将一段说明追加至头像的 `aria-label`，例如“林安，3 条未读消息”。俄语会根据数量选择词形：1、21、101 使用单数形式，3、5、120 使用相应的复数形式。圆点表示“有新内容”；英文页面对应的播报为“3 unread”和“new”。无障碍名称始终包含确切的数量，例如屏幕显示 `99+`，而名称中仍是“林安，120 条未读消息”。设置 `0` 后，徽标会隐藏，名称会恢复原值。通过 `data-label` 可以自定义播报文案，参见[附着于元素的徽标](/zh-hans/components/feedback/badges/#锚状徽标)。

徽标会从头像处分离出一个颜色环，该颜色环对应于头像所处表面的颜色。在提升的表面上，例如下拉列表、上下文菜单、子菜单、管理菜单面板、遮罩、弹出层、模态窗口和提示框中，该颜色环将自动采用该表面的颜色，无论是在浅色还是深色主题中。在自身表面中，请按 `--sf-badge-ring-color` 设置其颜色。

### 标签文字

`sf-avatar-label-group` 在头像旁边显示姓名（`sf-avatar-label-group-title`）和第二行文字（`sf-avatar-label-group-text`），内容置于 `sf-avatar-label-group-container` 内。组的大小 `sf-avatar-label-group--size-*` 应设置为头像的大小：这样可以确保文字与间距协调一致。

:::example {id="components/avatars/label" label="带有标签文字的头像"}
:::

### 组

`sf-avatar-group--size-xs` · [参考](#类名)

`sf-avatar-group` 显示了堆叠中的参与者：头像位于 `sf-avatar-group-avatars` 中，并相互重叠。重叠程度由 `sf-avatar-group--size-xs`、`--size-sm` 和 `--size-md` 设置。包裹 `sf-add-button` 包含带有图标轮廓按钮，通过“添加”操作完成组操作。

:::example {id="components/avatars/group" label="头像分组"}
:::

### 卡片

`sf-avatar-card--square`、`sf-avatar-card--portrait` · [参考](#类名)

`sf-avatar-card` 显示了带有名称（`sf-avatar-card-title`）的放大照片，其下方有一行文字（`sf-avatar-card-row`）。`sf-avatar-card--square` 使图像比例为 1:1，`sf-avatar-card--portrait`为9:16。卡片的表面和边距定义了工具的布局。

:::example {id="components/avatars/cards" label="卡片"}
:::

### 首字母颜色

仅在初始字母处：`.sf-avatar--text.sf-hue-<名称>`，其中名称为十六种色调之一 [静态色板](/zh-hans/guide/colour/palettes/#静态调色板)。模糊填充和可读的墨水，分别来自色调 `--sf-hue-container` 和 `--sf-on-hue-container`。图像和遮罩不变，而 `--sf-avatar-background-color` 和 `--sf-avatar-color` 依然更重要。如何根据名称在服务器上选择颜色——参见 [智能头像](/zh-hans/smart/content/avatar/#姓名首字母的颜色) 页面。

:::example {id="components/avatars/tones" label="八色首字母"}
:::

## 状态

### 焦点

作为链接的头像 `a.sf-avatar` 和作为按钮的头像 `button.sf-avatar` 在悬停时显示强调色细边框，通过 Tab 获得焦点时则由 `:focus-visible` 绘制焦点环。示例使用 `focus-visible` 类模拟焦点，CSS 对其与 `:focus-visible` 的处理相同。

:::example {id="components/avatars/state-focus" label="可跳转的头像获得焦点"}
:::

## 无障碍

- 承载意义的图片获得意义 `alt`；如果名字写在旁边——`alt=""`。
- 在相邻文本已表达其含义时，应隐藏初始字母、标志、指示器和徽标，以避免对辅助技术造成干扰。
- 状态不应仅通过指示器的颜色来传达：请重复其文本形式，例如「在线」，或在可访问的链接名称中体现。
- 作为链接的头像应通过 `aria-label` 或可见文字提供名称，例如“林安的个人资料”。
- 对头像组使用 `role="group"`，并提供名称和人数，例如“成员：3”。每个头像使用 `role="img"`，在 `aria-label` 中填写成员姓名，与智能组件生成的标记一致。
- 组徽标、徽标和堆栈位于逻辑边缘，并在从右向左书写时镜像。

## 类名

**`sf-avatar`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-avatar` |
| 组成部分 | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| 修饰类 | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| 尺寸 | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-online-indicator` |
| 修饰类 | `sf-online-indicator--away`, `sf-online-indicator--online` |
| 尺寸 | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-add-button` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-avatar`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-avatar-background-color` | 用于初始字母或堵头的填充；其图像会遮盖它。 | `var(--sf-surface-container)`；取决于外观。 |
| `--sf-avatar-color` | 首字母和遮罩标志的颜色。 | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | 空闲时的边框颜色；悬停时为自定义。 | `transparent` |
| `--sf-avatar-border-width` | 所有边的边框宽度。 | `var(--sf-px)` |
| `--sf-avatar-radius` | 圆角处理——圆形和方形形态均相同。 | `var(--sf-radius-circle)`；取决于外观。 |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### 组成结构

其他变量——组件的内部布线：修饰符为它们赋值，而其他部分则读取这些值。它们的名称和结构在任一版本中都可能发生变化，因此项目中不定义它们。默认值来自模块的基本规则（`.sf-avatar`，`.sf-online-indicator`，`.sf-add-button`）；没有这些规则的变量仅由修饰符来设定。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | 未指定，由修饰类设置，例如 `.sf-avatar--square`：`var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | 未指定，由修饰类设置，例如 `.sf-avatar--square`：`var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | 未指定，由修饰类设置，例如 `.disabled .sf-avatar`：`transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | 未指定，由修饰类设置，例如 `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`：`solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | 未指定，由修饰类设置，例如 `.sf-avatar--square`：`var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | 未指定，由修饰类设置，例如 `.sf-avatar--square`：`var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | 未指定，由修饰类设置，例如 `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`：`var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | 未指定，由修饰类设置，例如 `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`：`var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | 未指定，由修饰类设置，例如 `.sf-avatar--size-1`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-avatar--glyph-size` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | 未指定，由修饰类设置，例如 `.sf-avatar--size-1`：`var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | 未指定，由修饰类设置，例如 `.sf-avatar--size-1`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | 未指定，由修饰类设置，例如 `.sf-avatar--square`：`var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | 未指定，由修饰类设置，例如 `.sf-avatar--size-1`：`var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`：`var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`：`var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`：`var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`：`var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`：`var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`：`var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`：`solid` | `border-style` |
| `--sf-avatar-badge--border-width` | 未指定，由修饰类设置，例如 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`：`var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | 未指定，由修饰类设置，例如 `.sf-avatar-badge--size-1`：`var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | 未指定，由修饰类设置，例如 `.sf-avatar-group .sf-avatar-group-avatars > *`：`var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | 未指定，由修饰类设置，例如 `.sf-avatar-group .sf-avatar--size-1/4`：`var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | 未指定，由修饰类设置，例如 `.sf-avatar-label-group`：`var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | 未指定，由修饰类设置，例如 `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`：`var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | 未指定，由修饰类设置，例如 `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`：`var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | 未指定，由修饰类设置，例如 `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`：`var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | 未指定，由修饰类设置，例如 `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`：`var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | 未指定，由修饰类设置，例如 `.sf-online-indicator--online`：`var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## 另请参阅

- [头像为智能组件](/zh-hans/smart/content/avatar/)
- [头像为智能组件](/zh-hans/smart/content/avatars/)
- [标签](/zh-hans/components/content/tags/)
