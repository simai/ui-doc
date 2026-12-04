---
title: "键帽"
description: "显示说明和提示中的按键或按键组合。"
profile: reference
---

# 键帽

:badge[sf-kbd]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

显示应按哪个键或键位组合，例如键上标注的说明：“按 `Ctrl` + `S`”。在操作说明、提示和快捷键帮助中使用该内容。

## 示例

:::example {id="components/kbd/overview" label="文本中的按键"}
:::

## 标记结构

上方示例展示了最简标记：语义元素 `<kbd>` 包含键名。该组件在没有类的情况下渲染 `<kbd>`；类 `sf-kbd` 会为另一个元素提供相同的外观。

- 每个组合键的按键请分别放在一个 `<kbd>` 中。
- 取决于系统的组合，应在 `data-sf-shortcut`（`mod+k`）中以一条记录表示：组件将自动显示 ⌘（Mac）和 Ctrl（其他系统）。单独键的名称应以键盘上的实际文字书写：`Esc`，`Enter`。
- 加载器会自动在页面中查找 `<kbd>` 并加载组件的样式和脚本；无需手动加载。

## 变体

### 搭配

`sf-kbd--group` · [参考](#类名)

组合的记录有三种方式。单独的 `<kbd>`，其内部以“+”文本分隔——这是最简单的。`<kbd>`，其中包含按键，是 HTML 描述组合输入的方式：外部元素会失去边框，并将按键排成一行，间距很小。`sf-kbd--group` 对没有嵌套的 `<kbd>` 也做同样的处理。

:::example {id="components/kbd/group" label="按键组合记录"}
:::

### 文本中的组合

`data-sf-shortcut`

在普通文本中——例如帮助文本或“点击…进行搜索”这一行——组合键的书写方式与按钮和输入框的设置规则 `shortcut` 一致，写在空的 `data-sf-shortcut` 属性中（即 `<kbd>`）。组件会自动填充这些键值：`mod`为Mac 上为 ⌘，其他系统为 Ctrl。在文本中，键值单独列出，不使用“+”连接。对于屏幕阅读器，会显示页面语言的隐藏键名（如“Command K”、“回车”），而屏幕阅读器显示的键名则被隐藏，因此 `aria-label` 无需书写。组件脚本仅在页面存在该 `<kbd>` 时才会加载；在键值未填充前，空的 `<kbd>` 不会显示。

:::example {id="components/kbd/shortcut" label="文本中的组合"}
:::

### 方形按键

`sf-kbd--square` · [参考](#类名)

单字符键——字母、数字或类似 `⌘` 的符号——变为方块形：宽度等于高度。包含单词的键（`Esc`、`Enter`）保持其单词宽度。无文本的符号请通过 `aria-label` 命名。

:::example {id="components/kbd/square" label="单个符号和单词的按键"}
:::

### 原地尺寸

按键的尺寸来自其所在位置：在文本中为尺寸减一个等级，在按钮或输入框中为尺寸减一个等级。没有单独的尺寸类。

| 位置 | 标签 / 字符 |
| :--- | :--- |
| 文本 16/24 | 20 / 14 |
| 文本 14/20 | 16 / 12 |
| 按钮和字段 1/3 和 1/2 | 16 / 12 |
| 按钮和字段 1 | 20 / 14 |
| 按钮和字段 2 | 24 / 16 |
| 按钮和字段 3 | 28 / 20 |

在手机上以及在紧凑密度下，其层级遵循相同规则。文本行内的按键不会换行，且位于行的正中央。

:::example {id="components/kbd/sizes" label="文本中的三个尺寸按键"}
:::

### 在按钮和菜单中

`sf-kbd-join` · [参考](#类名)

按键的类型取决于位置：

| 位置 | 外观 | 看起来是这样 |
| :--- | :--- | :--- |
| 页面文本 | `key` | 带有细框的按键及其下边缘 |
| 按钮和输入框 | `cap` | 无边框的柔和背景采用按钮文字色，即使在带填充色的按钮上也清晰可辨。 |
| 菜单，下拉选择列表，提示 | `plain` | 无边框、大小与行内文本注释相同的标记，颜色为淡化色 |

如果位置不合适，会通过 `appearance="key"`、`"cap"` 或 `"plain"` 属性在按键或组上明确指定类型；明确类型优先于位置。

按钮内的快捷键位于文字标签后方，放在带 `aria-hidden="true"` 的 `sf-button-shortcut` 中；为按钮设置 `aria-keyshortcuts` 属性以声明快捷键。在按钮内，各按键采用键帽外观；在菜单、选择列表和工具提示中，只显示按键符号。键间的“+”属于 `sf-kbd-join` 的一部分：菜单中显示加号，按钮中则只排列键帽。

:::example {id="components/kbd/places" label="按钮和菜单中的组合"}
:::

## 无障碍

- `<kbd>` 告知辅助技术，这是键盘输入；`sf-kbd` 在另一个元素上不会提供相同含义。
- 无文字的键位符号（`⌘`, `⇧`）屏幕阅读器可能读得不准确：在说明书中请以文字形式注明键位名称，例如 `aria-label="Command"` 在键位上。
- 指令的组合应在文本编写平台所对应的平台上运行。
- 在高对比模式下，按键边框会采用系统文本颜色。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-kbd` |
| 组成部分 | `sf-kbd-join`, `sf-kbd-spoken` |
| 修饰类 | `sf-kbd--group`, `sf-kbd--square` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`kbd`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-kbd-size` | 键的高度和最小宽度：键的高度比位置的行高小一个步长。取自位置：按钮或字段的尺寸，文本类，否则为默认文本。 | `var(--sf-text-height-1\/2)` |
| `--sf-kbd-padding-inline` | 左右边距，距字符或按键的距离。 | `var(--sf-space-1\/4)` |
| `--sf-kbd-gap` | 组合键中键位之间的间隔，由分隔符或键位表示。 | `var(--sf-space-1\/4)` |
| `--sf-kbd-font-size` | 按键字母：字体大小比位置小一个字号。从位置获取：按钮或字段的大小，文本类，否则为默认文本。 | `var(--sf-text-size-1\/2)` |
| `--sf-kbd-font-family` | 标签和按键的字体。 | `var(--sf-text--family)` |
| `--sf-kbd-radius` | 徽标和按钮的圆角。 | `var(--sf-radius--ui)` |
| `--sf-kbd-background-color` | 填充背景（在按钮或输入框中）：与文本颜色混合的配色。 | `color-mix(in srgb, currentColor 8%, transparent)` |
| `--sf-kbd-color` | 按钮或字段中按键字母的文本颜色：整体对比度与按键填充色的对比度不低于 4.5:1 `sf-button`。 | `currentColor` |
| `--sf-kbd-border-color` | 按键的边框及其下边缘（文本中）。 | `var(--sf-outline-variant)` |
| `--sf-kbd-plain-color` | 无标牌图标（在菜单或选择列表中）的标志颜色。 | `var(--sf-on-surface-variant)` |

```css
kbd {
  --sf-kbd-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-kbd`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-kbd--inline-size` | 未指定，由修饰类设置，例如 `:where(kbd.sf-kbd--square, .sf-kbd.sf-kbd--square)`：`var(--sf-kbd--size)` | `width`, `inline-size` |
| `--sf-kbd--padding-inline` | 未指定，由修饰类设置，例如 `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`：`var(--sf-kbd-padding-inline, var(--sf-space-1/4))` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-kbd--size` | 未指定，由修饰类设置，例如 `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`：`var(--sf-kbd-size, var(--sf-kbd--step-size, var(--sf-text-height-1/2)))` | `margin`, `min-width`, `min-inline-size`, `height`, `block-size`, `--sf-kbd--inline-size` |
| `--sf-kbd--step-font-size` | 未指定，由修饰类设置，例如 `:where(button, [role=button], [role=combobox], [role=searchbox])`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-kbd--step-size` | 未指定，由修饰类设置，例如 `:where(button, [role=button], [role=combobox], [role=searchbox])`：`var(--sf-text-height-1/2)` | `--sf-kbd--size`, `line-height` |

## 另请参阅

- [提示](/zh-hans/components/overlays-media/tooltip/)
