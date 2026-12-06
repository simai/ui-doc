---
title: "选项卡"
description: "在同一页面内切换相关的内容分区，无需跳转。"
profile: reference
---

# 选项卡

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

选项卡可在原位置展示多个相关分区中的一个，无需打开新页面。各选项的名称应简短，并围绕同一对象。如果各部分是按顺序进行的流程阶段，请使用[步骤](/zh-hans/components/navigation/step/)。

## 示例

:::example {id="components/tabs/overview" label="带下划线的选项卡"}
:::

## 标记结构

上方示例展示了最小化的结构。各部分嵌套关系如下：`sf-tabs` → `sf-tabs-top-container` → 列表 `sf-tabs-top`（含条目），以及旁边为`sf-tabs-main-container`（带有面板 `sf-tabs-main-tab`）。

- 根元素 `sf-tabs` 使用工具类 `flex flex-col`，其修饰类决定外观和尺寸。
- `sf-tabs-top-container`（工具 `flex`）为条目绘制下边线。
- 带工具类 `flex` 和 `aria-label` 的 `sf-tabs-top` 构成条目列表，每个条目都是它的直接子元素。
- 选项使用 `sf-button` 按钮（或 `sf-icon-button`），设置按钮的外观、配色和尺寸，一般采用 `sf-button--default sf-button--primary sf-button--size-1`；文字放在 `sf-button-text-container` 中。选项卡外观会自动调整按钮颜色，条目也会自行排列图标和文字，无需在按钮上设置 `flex items-cross-center` 工具类。
- `sf-tabs-main-container` 中的 `sf-tabs-main-tab` 面板按顺序与条目关联，两者数量必须相同。
- 选项行既不换行，也不横向滚动。空间不足时，其余选项会移入行末的“更多 (n)”按钮。所选项始终可见，各项原有顺序保持不变。

## 变体

### 外观

`sf-tabs--underline`、`sf-tabs--pills` · [参考](#类名)

选项卡有两种外观。默认使用下划线样式，无需修饰类，也可通过 `sf-tabs--underline` 显式指定。各项文字紧密排列，所选项下方的线与文字等宽，适用于页面和卡片中的分区。色块样式 `sf-tabs--pills` 使各项相距 4 像素，并对所选项使用柔和的主色填充（`--sf-primary-container`）；其余项无填充和边框，仅在悬停时高亮。色块样式适用于筛选或切换时间段。

所选的标签文字是粗体，但不会改变条目宽度：在选择时邻居不会错位。

:::example {id="components/tabs/appearance" label="线条和标签"}
:::

### 尺寸

`sf-tabs--size-1-2`、`sf-tabs--size-1`、`sf-tabs--size-2` · [参考](#类名)

选项卡采用按钮的尺寸刻度。根元素的修饰类设置文字大小、内边距及图标间距；选项按钮应设置相同的尺寸（`sf-button--size-1/2`、`sf-button--size-1`、`sf-button--size-2`）。1 级选项高 40 像素，与同级按钮一致。

:::example {id="components/tabs/sizes" label="三个尺寸"}
:::

### 布局

`sf-tabs--vertical` · [参考](#类名)

默认在面板上方水平排列选项。`sf-tabs--vertical` 将选项垂直排列在面板旁，适合章节较多的设置界面。根元素使用 `flex flex-row` 工具类，列表使用 `flex flex-col`，此时键盘通过上下方向键切换。

:::example {id="components/tabs/orientation" label="布局"}
:::

### 只有图标

该元素可以是图标按钮 `sf-icon-button`为适用于紧凑工具栏。每个元素都必须有 `aria-label`，图标通过 `aria-hidden="true"` 隐藏。

:::example {id="components/tabs/icons" label="图标选项卡"}
:::

## 状态

### 已选

所选项及其面板获得 `selected` 类，其余面板设置 `hidden`。可在根元素上用 `data-active-index` 指定初始选项（索引从 0 开始），也可在选项上设置 `selected` 类。未指定时默认显示第一项。脚本会令 `data-active-index` 反映当前项，更改此属性可以切换选项。

:::example {id="components/tabs/state-selected" label="第二选项卡已打开"}
:::

### 禁用

按钮上的属性 `disabled`（或类 `disabled`，或 `aria-disabled="true"`）禁止选择该选项：点击和箭头均会被忽略。

:::example {id="components/tabs/disabled" label="不可用的选项卡"}
:::

### 焦点

获得焦点的元素会获得按钮样式环，依据 `:focus-visible`。在示例中，焦点由类 `focus-visible` 表示，该类与伪类一样被 CSS 按钮样式读取。

:::example {id="components/tabs/state-focus" label="聚焦项"}
:::

## 用法

### 以前的名称

旧名称在2027-01-01前有效，并在`SF.deprecations`中注明。

| 旧写法 | 新写法 |
| :--- | :--- |
| `sf-tabs` 无修饰符为填充按钮 | 无样式：不带标签修饰符时绘制线条 |
| `sf-tabs--full` | 下划线外观；各项平均分配一行的宽度，每项至少容纳自身的标签文字 |
| `sf-tab` 与 `nav > ul > li` 以及 `sf-tab-inactive` / `sf-tab-active` | `sf-tabs` 附带按钮在 `sf-tabs-top` |
| `data-active` 在根源上 `sf-tab` | `data-active-index` 在根或点 `selected` 在点上 |
| `SF.Tab` | `SF.Tabs.init()` 和 `SF.Tabs.activate()` |
| 事件 `sf:tab-change` | 基于类的选项卡不派发事件。可以监听 `data-active-index`，或使用派发 `sf-tabs-change` 事件的 `<sf-tabs>` |

单个标签页页面的旧地址指向此处。

## 无障碍

脚本会自行分配角色和关系：

- `sf-tabs-top` 获取 `role="tablist"` 和 `aria-orientation` (`vertical` 从 `sf-tabs--vertical`); `aria-label` 会转移到列表中，如果列表中尚无该元素；
- 为各条目设置 `role="tab"`、`aria-selected` 和 `aria-controls`，并通过标签提供名称；面板设置 `role="tabpanel"`、`aria-labelledby` 和 `tabindex="0"`。
- 在 Tab 中仅保留所选项目。

左右方向键选择并立即打开相邻的可用选项；垂直布局使用上下方向键，从右向左书写时左右方向镜像。Home 和 End 分别跳到首项和末项，Enter 或空格键可激活按钮。每组选项卡都应通过 `aria-label` 提供独立名称。

## JavaScript

脚本自动初始化所有 `.sf-tabs`，包括稍后添加的元素。它持续跟踪选项和面板，因此新增配对时无需再次初始化。由 `<sf-tabs>` 智能组件渲染的根元素会被跳过。此脚本不派发切换事件；如需 `sf-tabs-change` 事件，请使用智能组件。

:::example {id="components/tabs/dynamic" label="添加选项卡"}
:::

`SF.Tabs.activate(root, index)` 按索引打开选项卡，`SF.Tabs.init(target)` 初始化 `target` 内的根元素并重新计算已更改的标记。组件注册类 `Tabs`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用；脚本加载完成后，`SF.Loader.ready('Tabs', callback)` 会调用 `callback`。

:::example {id="components/tabs/activate" label="代码标签" preview=sandbox}
:::

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-tabs` |
| 组成部分 | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| 修饰类 | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| 尺寸 | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-tabs`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-tabs-color` | 在 `underline` 和 `full` 类型的视图中，标签标签文字和图标颜色为默认；在所选标签中，颜色为自定义。 | `var(--sf-on-surface-variant)`；取决于外观。 |
| `--sf-tabs-indicator-color` | 选中选项卡视图中线条的颜色 `underline`。 | `var(--sf-primary)`；取决于外观。 |
| `--sf-tabs-indicator-width` | 选中标签字母处的线条厚度为下划线；标签高度不变。 | `calc(var(--sf-px) * 2)`；取决于外观和尺寸。 |
| `--sf-tabs-border-color` | 选项卡栏相邻区域的分隔线颜色；对于类型 `pills`、`full` 及垂直选项卡，不适用。 | `var(--sf-outline-variant)`；取决于外观。 |
| `--sf-tabs-border-width` | 选项卡行之间的分隔线厚度；第1行`underline`位于其上。 | `var(--sf-px)`；取决于外观。 |
| `--sf-tabs-gap` | 选项卡之间的间距：以“线”形式不存在——选项卡紧密排列，选项卡之间——sf-space-1，垂直选项卡行之间——sf-space-1/4。 | `var(--sf-space-0)`；取决于外观和尺寸。 |
| `--sf-tabs-padding-inline` | 下划线和 vertical 外观中选项的水平内边距。标签自身无内边距，因此下划线与文字等宽。下划线外观使用同尺寸按钮的内边距（--sf-ui-N--space-x，N 表示尺寸）。如果未启用等宽分配（fit），首项的起始侧和末项的结束侧不留内边距。vertical 外观使用与菜单列相同的 --sf-space-1。 | `var(--sf-ui-1--space-x)`；取决于外观和尺寸。 |
| `--sf-tabs-sticky-top` | 粘性标签栏在距离窗口顶部多少距离处停止（sticky）：其固定标题栏的垂直高度。 | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-tabs`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-tabs--bar-pad` | 未指定，由修饰类设置，例如 `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | 未指定，由修饰类设置，例如 `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | 未指定，由修饰类设置，例如 `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | 未指定，由修饰类设置，例如 `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | 未指定，由修饰类设置，例如 `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | 未指定，由修饰类设置，例如 `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | 未指定，由修饰类设置，例如 `.sf-tabs-top .sf-button`：`var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | 未指定，由修饰类设置，例如 `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`：`var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | 未指定，由修饰类设置，例如 `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`：`var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | 未指定，由修饰类设置，例如 `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`：`var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | 未指定，由修饰类设置，例如 `.sf-tabs-top-container > .sf-tabs-top`：`1` | — |
| `--sf-tabs--padding-inline` | 未指定，由修饰类设置，例如 `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`：`var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | 未指定，由修饰类设置，例如 `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`：`0` | `gap` |
| `--sf-tabs-top--margin` | 未指定，由修饰类设置，例如 `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`：`0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | 未指定，由修饰类设置，例如 `.sf-tabs--pills > .sf-tabs-top-container`：`transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | 未指定，由修饰类设置，例如 `.sf-tabs--pills > .sf-tabs-top-container`：`0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | 未指定，由修饰类设置，例如 `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | 未指定，由修饰类设置，例如 `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | 未指定，由修饰类设置，例如 `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | 未指定，由修饰类设置，例如 `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## 另请参阅

- [步骤](/zh-hans/components/navigation/step/)
- [选项卡](/zh-hans/smart/navigation/tabs/)
