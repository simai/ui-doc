---
title: "通知"
description: "在页面内显示提示、警告、错误或结果确认。"
profile: reference
---

# 通知

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

通知会说明该页面或其部分的状态：提示、警告、错误或结果确认。它嵌入在页面流中。整个产品的状态由 [通知条](/zh-hans/smart/feedback/alert-bar/) 表示，对操作的简要响应由 [弹出消息](/zh-hans/components/feedback/toast/) 提供，带选择的提问则通过 [确认框](/zh-hans/smart/actions/confirm/) 实现。

## 示例

:::example {id="components/alerts/basic" label="信息提示"}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系如下：`sf-alert` → 图标 `sf-icon` 和 `sf-alert-wrap` → `sf-alert-content` → `sf-alert-text` 和 `sf-alert-supporting-text`。

- 在 `sf-alert` 块中——一个状态类和一个类型类。
- `sf-alert-text`为标题，`sf-alert-supporting-text`为说明。两者字体大小相同；标题使用常规粗体。
- 图标可选；它具有装饰性，并获取 `aria-hidden="true"`。
- 操作按钮放置在 `sf-alert-buttons` 内部的 `sf-alert-wrap` 中，关闭按钮作为该块的最后一个子元素。

## 变体

### 状态类型

`sf-alert--neutral`、`sf-alert--info`、`sf-alert--success` · [参考](#类名)

状态设置填充色、边框、文本和图标：`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success`, `sf-alert--warning`, `sf-alert--error`为框架状态码通用词典。对于普通提示，请使用 `neutral`；其他情况请根据消息含义选择，而非期望的颜色。

:::example {id="components/alerts/overview" label="通知状态"}
:::

### 外观

`sf-alert--default`、`sf-alert--outlined`、`sf-alert--flat` · [参考](#类名)

视图定义了通知与环境的隔离方式：`sf-alert--default`为通过填充和边框，实现独立明显的提示；`sf-alert--outlined`为仅通过边框，更平静地融入页面背景；`sf-alert--flat`为仅通过填充，位于内部表面，其边框由周围容器定义。在某一场景中，仅使用一种视图。

:::example {id="components/alerts/appearance" label="通知类型"}
:::

### 操作

操作按钮使用灰色调的 `sf-button--tonal sf-button--on-surface`，尺寸为 `1` 并采用较低的 `sf-button--height-low` 高度；次要操作使用同高度的低强调度 `sf-button--ghost sf-button--on-surface`。不同状态下均使用相同的按钮背景。关闭按钮使用相同高度的 `sf-icon-button--close` 和 `sf-close--size-1`。叉号为 16 像素（手机上 14 像素），采用 64% 不透明度的主题文字色：浅色主题为黑色，深色主题为白色。因此它在各种状态和外观中保持相同色调；悬停时则使用通知的文字颜色。

只要通知栏足够宽，按钮会排在文本行内：一个在宽度 36rem（576px）时出现，两个在 48rem（768px）时出现。在更窄的通知栏中，按钮会置于文本下方。`sf-alert--actions-under` 在任何宽度下都将按钮置于文本下方——这对于长文本来说更佳。当按钮位于文本下方时，其下方留出的空间与状态图标上方的空间相等，通知栏的底部与顶部呈现平齐。

:::example {id="components/alerts/actions-layout" label="按钮在哪里？"}
:::

### 操作前说明

操作前提示为普通通知 `sf-alert--info sf-alert--outlined`：仅包含边界，无关闭按钮和操作。文本中的链接仅指向帮助（“了解更多”），并继承通知文本的颜色；其余部分遵循 `sf-alert-buttons` 的按钮样式。

:::example {id="components/alerts/callout" label="操作前说明"}
:::

### 组成

仅需标题。说明、图标、操作按钮和关闭按钮根据需要添加；图标会自动采用状态颜色，对于 `neutral`，文本使用辅助色。通知没有固定尺寸：文本使用默认字号。

:::example {id="components/alerts/composition" label="通知部分"}
:::

## 无障碍

- 动态出现的通知，使用 `role="status"` 表示平和提示，使用 `role="alert"` 表示紧急错误。页面首次加载时已存在的通知无需动态更新。
- 含义传递文本；颜色和图标仅作辅助。
- 关闭按钮需要一个无障碍名称：`aria-label="关闭通知"`。
- 如果在关闭时焦点位于通知内部，应用会将焦点转移到下一个有意义的元素：组件会删除包含焦点的块。

## JavaScript

组件脚本处理 `.sf-alert` 内部的点击事件：

| 按钮的属性 | 发生了什么 |
| :--- | :--- |
| `data-action="值"` | 在区块上出现事件 `sf-alert-action`；通知保持不变 |
| `data-close` | 在区块上出现事件 `sf-alert-close`，然后区块被删除 |

示例中的“下载”按钮会提示用户选择并保持通知在原地，带叉号的按钮会删除该通知；关闭示例后可重新显示通知。

两个事件都会触发。`sf-alert-action` 在 `detail` 中包含字段 `action`（属性值），`alert` 和 `trigger`；`sf-alert-close` 包含 `alert` 和 `trigger`。不可用的事件按钮（`disabled` 或 `aria-disabled="true"`）不会触发。在删除块期间，块会获得类 `closing` 并平滑地淡出；在系统设置中若启用了运动减小，则块将立即被删除。

:::example {id="components/alerts/actions" label="带“下载”按钮的通知" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

操作订阅：

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-alert` |
| 组成部分 | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| 修饰类 | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-alert`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-alert-background-color` | 警告填充。 | `var(--sf-surface-container)`；取决于类型和状态 |
| `--sf-alert-border-color` | 边框颜色。 | `var(--sf-outline)`；取决于类型和状态 |
| `--sf-alert-color` | 文本颜色。 | `var(--sf-on-surface)`；取决于类型和状态 |
| `--sf-alert-border-width` | 所有边的边框宽度。 | `var(--sf-px)` |
| `--sf-alert-radius` | 圆角半径。 | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | 沿行轴内容前后的间距。 | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | 内容上下边距：第一行位于控件低元素的边框内。 | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | 图标、文本和按钮之间的间距。 | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-alert`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-alert--background-color` | 未指定，由修饰类设置，例如 `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`：`var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | 未指定，由修饰类设置，例如 `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`：`var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | 未指定，由修饰类设置，例如 `.sf-alert.closing`：`0` | `opacity` |
| `--sf-alert-buttons--background-color` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-buttons`：`transparent` | `background-color` |
| `--sf-alert-buttons--gap` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-buttons`：`var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-content`：`transparent` | `background-color` |
| `--sf-alert-content--gap` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-content`：`var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-supporting-text`：`var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-supporting-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-supporting-text`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-supporting-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-supporting-text`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-text`：`var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-text`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-text`：`var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-text`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-wrap`：`transparent` | `background-color` |
| `--sf-alert-wrap--gap` | 未指定，由修饰类设置，例如 `.sf-alert .sf-alert-wrap`：`var(--sf-space-1/2)` | `gap` |

## 另请参阅

- [轻提示](/zh-hans/components/feedback/toast/)
- [通知为智能组件](/zh-hans/smart/feedback/alert/)
