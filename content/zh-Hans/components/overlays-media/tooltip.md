---
title: "工具提示"
description: "指针悬停或元素获得焦点时，提供简短的补充说明。"
profile: reference
---

# 工具提示

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

指针悬停或元素通过键盘获得焦点时，工具提示可为其提供简短说明。执行操作必需的信息应直接展示，因为触摸屏用户需要长按才能查看提示。

## 示例

将指针移到按钮上，或按 Tab 键移至按钮。指针位于提示内时，它会保持可见；按 Escape 可关闭，且不会转移焦点。

:::example {id="components/tooltip/overview" label="按钮的工具提示"}
:::

## 标记结构

上方示例展示了最简标记。嵌套关系为：外层容器 `sf-tooltip-anchor` → 触发元素和提示表面 `sf-tooltip` → `sf-tooltip-content` → 含 `sf-tooltip-text` 和 `sf-tooltip-supporting-text` 的 `sf-tooltip-wrap`；最后是箭头 `sf-tooltip-tail`。

- 触发元素应为可获得焦点的原生元素，例如按钮、链接或字段。在 `<sf-button-icon>` 等智能组件标签上设置说明时，说明会与标签本身关联，而非内部按钮。因此，要显示工具提示，请使用基于类的 `sf-icon-button` 按钮。其 `data-tooltip` 属性包含提示表面的 `id`。如果 `data-tooltip` 值为空，则使用同一个外层容器内的提示表面。
- 在提示表面上设置外观、尺寸和箭头位置。`hidden` 属性使它在首次显示之前保持隐藏。
- `sf-tooltip-text` 用于主要文字，`sf-tooltip-supporting-text` 用于补充说明。快捷键放在 `sf-tooltip-text` 内的文字之后：使用 `<kbd class="sf-kbd--group sf-tooltip-shortcut">`，并为每个键提供 `<kbd>`。箭头 `sf-tooltip-tail` 对屏幕阅读器隐藏。
- 图标按钮无需另行编写重复其名称的工具提示。智能按钮[`<sf-button-icon>`](/zh-hans/smart/actions/icon-buttons/)会自行显示名称。
- 缺少外层容器和触发元素时，提示表面不会自行定位或隐藏。自行控制可见性的组件可采用这种方式，例如[范围滑块](/zh-hans/components/forms/range-slider/)。

## 变体

### 外观

`sf-tooltip--dark`、`sf-tooltip--light` · [参考](#类名)

`sf-tooltip--dark` 使用对比度高的深色表面，在各种背景上都很醒目。`sf-tooltip--light` 使用略微浮起的浅色无边框表面。两种外观均为提示和箭头绘制统一的浮层阴影。若只设置 `.sf-tooltip` 且未指定外观类，提示默认为深色。

:::example {id="components/tooltip/appearances" label="工具提示的外观"}
:::

工具提示只有一种尺寸：小号文字，字号／行高为 12/16，内边距为 4 × 8 像素。它不会随触发元素的大小改变，因此各尺寸的按钮、字段和图标都采用相同的提示。旧版 `sf-tooltip--size-*` 类不再影响样式，可以保留在已有标记中。

### 箭头位置

`sf-tooltip--arrow-inline-end`、`sf-tooltip--arrow-inline-start`、`sf-tooltip--arrow-none` · [参考](#类名)

默认没有箭头，需要时才添加箭头类。无箭头提示位于触发元素下方，间隔 4 像素；靠近窗口底部时会移到上方。使用箭头时，箭头尖端距离触发元素 4 像素。箭头类同时决定展开位置：底部箭头（`sf-tooltip--arrow-bottom-*`）将提示放在触发元素上方，顶部箭头（`sf-tooltip--arrow-top-*`）将提示放在下方，`sf-tooltip--arrow-inline-end` 放在行内起始侧，`sf-tooltip--arrow-inline-start` 放在结束侧。后缀 `center`、`inline-start` 和 `inline-end` 分别指定居中、与起始边对齐或与结束边对齐，并遵循书写方向。`sf-tooltip--arrow-none` 取消箭头。如果首选侧空间不足，提示会移至另一侧并翻转箭头。`left`、`right`、`top-left`、`top-right`、`bottom-left`、`bottom-right` 类表示对应的物理方位，不随书写方向镜像。

:::example {id="components/tooltip/arrows" label="箭头位置示例"}
:::

### 长文本

较短的提示按文字宽度显示，较长的提示以 `--sf-tooltip--max-inline-size` 限制宽度。整条提示最多两行；只有主要文字或只有说明时，超过两行会被截断，同时提供两者时则各显示一行。页面中出现过长提示时，组件会向控制台报告一次。此类较长说明应放在元素旁的问号帮助（[`sf-help-mark`](/zh-hans/smart/feedback/help-mark/)）中。

:::example {id="components/tooltip/wrapping" label="较长的工具提示"}
:::

## 无障碍

- 脚本为提示表面设置 `role="tooltip"`，再将其 `id` 加入触发元素的 `aria-describedby` 中，保留已有说明。工具提示补充元素的名称。对于图标按钮，请使用 `aria-label` 提供名称。如果提示文字只是重复名称，脚本不会将其加入 `aria-describedby`，避免屏幕阅读器重复播报。
- 指针悬停半秒后提示打开；使用键盘获得焦点时则立即打开。打开第一个提示后，移到相邻提示时无需等待。指针位于提示上方时它会保持打开，按 Escape 可关闭，焦点仍留在触发元素上。
- 在触摸屏上长按半秒可打开提示，手指按住期间提示保持可见，松开后再显示 1.5 秒。长按不会触发按钮，轻点则执行正常点击操作。
- 不要在提示中放置链接、按钮或输入字段。需要交互的内容应使用对话框或浮动面板。
- 不要为触发元素设置 `aria-expanded` 或 `aria-haspopup`；工具提示不属于受控的弹出窗口。

## JavaScript

页面加载或插入新标记时，脚本都会查找 `[data-tooltip]` 触发元素，无需额外初始化。Framework 的共用定位模块在滚动和窗口尺寸变化时同步更新位置，使提示跟随触发元素。组件不派发事件。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-tooltip` |
| 组成部分 | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| 修饰类 | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-tooltip`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-tooltip-background-color` | 提示表面及箭头的填充色。 | `var(--sf-surface-inverse)`；取决于外观。 |
| `--sf-tooltip-color` | 主要文字与说明文字的颜色。 | `var(--sf-on-surface-inverse)`；取决于外观。 |
| `--sf-tooltip-border-color` | 边框颜色。两种外观都读取此值，深色外观只有设置边框宽度后才绘制边框。 | `var(--sf-outline-variant)`；取决于外观。 |
| `--sf-tooltip-border-width` | 四周边框宽度。浅色外观使用细边框，深色外观默认无边框。 | `0`；取决于外观。 |
| `--sf-tooltip-radius` | 圆角半径。 | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | 文字在行内轴起始和结束侧的内边距。 | `var(--sf-a8)`；取决于尺寸。 |
| `--sf-tooltip-padding-block` | 文字上下两侧的内边距。 | `var(--sf-a4)`；取决于尺寸。 |
| `--sf-tooltip-gap` | 主要文字与说明文字之间的间距。 | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-tooltip`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | 未指定，由修饰类设置，例如 `.sf-tooltip--dark .sf-tooltip-content`：`var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-content`：`var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-content`：`var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-content`：`var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-content`：`var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | 未指定，由修饰类设置，例如 `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`：`var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-supporting-text--font-family` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-supporting-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-supporting-text`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-supporting-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-supporting-text`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-tooltip-tail--background-color` | 未指定，由修饰类设置，例如 `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`：`var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | 未指定，由修饰类设置，例如 `.sf-tooltip--dark .sf-tooltip-text`：`var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-text--font-family` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-wrap--background-color` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-wrap`：`transparent` | `background-color` |
| `--sf-tooltip-wrap--gap` | 未指定，由修饰类设置，例如 `.sf-tooltip .sf-tooltip-wrap`：`var(--sf-tooltip-gap, var(--sf-space-1/4))` | `gap` |

## 另请参阅

- [工具提示智能组件](/zh-hans/smart/feedback/tooltip/)
