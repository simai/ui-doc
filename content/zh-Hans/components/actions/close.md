---
title: "关闭按钮"
description: "为关闭窗口、面板或通知的按钮绘制关闭标志。"
profile: reference
---

# 关闭按钮

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

关闭按钮会关闭窗口、面板、通知或移除标签。这里列出了其对应的类名用于样式定义；通常使用智能组件 [关闭按钮](/zh-hans/smart/actions/close/)，它自身整合了相同的样式并将其命名为“关闭”。

## 示例

:::example {id="components/close/overview" label="关闭按钮"}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系为：`button.sf-icon-button.sf-icon-button--close` → `span.sf-close` → `span.sf-close-icon`。

- 按钮为原生的 `<button type="button">`，带有类名 `sf-icon-button sf-icon-button--size-* sf-icon-button--close`（盒子和带图标按钮的尺寸）以及 `sf-button-close`，具有样式和颜色：`sf-button-close--ghost sf-button-close--on-surface`。
- `sf-close` 带有 `aria-hidden="true"`，用于提供关闭符号周围的内边距，内部的 `sf-close-icon` 绘制叉号。
- 符号 `sf-close--size-*` 的大小与按钮 `sf-icon-button--size-*` 的大小相同。
- 焦点的获取与释放由组件的拥有者负责：模态窗口、通知或您的脚本。组件 `sf-close` 本身没有对应的 JavaScript。

## 变体

### 尺寸

关闭按钮会根据带有图标按钮的按钮尺寸 `1/3`, `1/2`, `1`, `2` 和 `3` 进行布局。请根据相邻控件元素选择尺寸：在窗口标题中，按窗口按钮的尺寸；在标签中，尺寸更小。

:::example {id="components/close/sizes" label="关闭按钮的尺寸"}
:::

### 外观

有三种样式。默认情况下 `sf-button-close--ghost`：一个颜色为边框色的简单叉号，鼠标悬停时其下方会出现半透明的邻近按钮形状斑块并带有图标；`sf-button-close--radius-rounded` 使斑块变为圆形。`sf-button-close--plain`为无斑块：鼠标悬停时仅叉号变暗，焦点显示环形；这样可关闭标签、清空字段、移除行（字段清空由 [无背景图标按钮](/zh-hans/components/actions/icon-buttons/#无背景) 绘制）。`sf-button-close--media`为深色半透明圆形，其上带有白色叉号，用于照片和视频场景，两种主题下均一致。叉号颜色由 `sf-button-close--on-surface` 或 `sf-button-close--on-surface-variant` 决定。在彩色标签上设置 `sf-button-close--backdrop-color`：叉号采用标签文字颜色，悬停时斑块使用相同颜色，不可用的叉号会变暗至该颜色的一半。

颜色值由公共变量 `--sf-close-color` 定义。若符号无按钮，其默认颜色为 `--sf-on-surface-variant`；在按钮中，叉号颜色决定了其样式（`--on-surface`、`--on-surface-variant` 或标签颜色），若变量已设定，则优先于样式。

:::example {id="components/close/appearance" label="关闭按钮类型"}
:::

### 符号大小

该符号支持从 `1/4` 到 `7` 的范围。大型符号需要特殊的布局，例如在大视区中；而点击区域仍由按钮定义。

:::example {id="components/close/glyph-sizes" label="关闭标志的尺寸"}
:::

## 状态

悬停和点击按钮会自动显示。

### 禁用

原生 `disabled` 会抑制按钮和符号：按钮不会获得焦点且不会触发。

:::example {id="components/close/state-disabled" label="禁用"}
:::

### 焦点

按 Tab 键切换时，按钮会获得焦点环，依据 `:focus-visible`。示例中焦点由类 `focus-visible` 表示，CSS 会像 `:focus-visible` 一样读取该类。

:::example {id="components/close/state-focus" label="获得焦点时的关闭按钮"}
:::

## 无障碍

- 按钮通过 `aria-label` 获取名称，并标明关闭操作：「关闭窗口」、「关闭通知」。如果页面上有多个此类按钮，名称将区分它们。
- 可见性对辅助技术隐藏（`aria-hidden="true"`）：焦点、状态和操作归属于按钮。
- 关闭后，将焦点返回到打开窗口或面板的元素。
- 在高对比模式下，符号将使用系统文本颜色绘制，对于不可访问的按钮，使用颜色 `GrayText`。

## 类名

**`sf-close`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-close` |
| 组成部分 | `sf-close-icon` |
| 尺寸 | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-button-close` |
| 修饰类 | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-close`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-close-color` | 叉号的颜色：它通过掩模着色绘制；强制颜色模式保持不变。 | `var(--sf-on-surface)` |
| `--sf-close-background-color` | 带叉号的填充；默认无：所在按钮会绘制自身。 | `transparent` |
| `--sf-close-glyph-size` | 十字的宽度和高度。 | `var(--sf-text-size-1/3)`；取决于尺寸。 |
| `--sf-close-padding-inline` | 十字标记开头和结尾的间距。 | `var(--sf-a4)`；取决于尺寸。 |
| `--sf-close-padding-block` | 十字图标上方和下方的间距。 | `var(--sf-a4)`；取决于尺寸。 |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### 组成结构

其余变量供组件内部使用，由修饰类设置、由组件各部分读取。变量名称和结构可能随版本变化，项目不应直接赋值。默认值来自区块的基础规则（`.sf-close`、`.sf-button-close`），没有默认值的变量只由修饰类设置。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-close--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-close--size-1`：`var(--sf-a4)` | `padding-bottom` |
| `--sf-close--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-close--size-1`：`var(--sf-a4)` | `padding-inline-end` |
| `--sf-close--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-close--size-1`：`var(--sf-a4)` | `padding-inline-start` |
| `--sf-close--padding-top` | 未指定，由修饰类设置，例如 `.sf-close--size-1`：`var(--sf-a4)` | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | 未指定，由修饰类设置，例如 `.sf-close.sf-close--size-1 .sf-close-icon`：`url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | — |
| `--sf-close-icon---webkit-mask-repeat` | 未指定，由修饰类设置，例如 `.sf-close .sf-close-icon`：`no-repeat` | — |
| `--sf-close-icon---webkit-mask-size` | 未指定，由修饰类设置，例如 `.sf-close .sf-close-icon`：`contain` | — |
| `--sf-close-icon--background-color` | 未指定，由修饰类设置，例如 `.sf-close .sf-close-icon`：`var(--sf-close-color, var(--sf-on-surface-variant))` | `background-color` |
| `--sf-close-icon--font-size` | 未指定，由修饰类设置，例如 `.sf-close.sf-close--size-1 .sf-close-icon`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-close-icon--height` | 未指定，由修饰类设置，例如 `.sf-close.sf-close--size-1 .sf-close-icon`：`var(--sf-text-size-1)` | `height` |
| `--sf-close-icon--mask-image` | 未指定，由修饰类设置，例如 `.sf-close.sf-close--size-1 .sf-close-icon`：`url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | `mask-image` |
| `--sf-close-icon--mask-repeat` | 未指定，由修饰类设置，例如 `.sf-close .sf-close-icon`：`no-repeat` | `mask-repeat` |
| `--sf-close-icon--mask-size` | 未指定，由修饰类设置，例如 `.sf-close .sf-close-icon`：`contain` | `mask-size` |
| `--sf-close-icon--width` | 未指定，由修饰类设置，例如 `.sf-close.sf-close--size-1 .sf-close-icon`：`var(--sf-text-size-1)` | `width` |
| `--sf-button-close--base` | 未指定，由修饰类设置，例如 `.sf-icon-button.sf-button-close.sf-button-close--plain`：`var(--sf-on-surface)` | `--sf-button-close--ink` |
| `--sf-button-close--ink` | 未指定，由修饰类设置，例如 `.sf-icon-button.sf-button-close`：`var(--sf-on-surface)` | `--sf-close-icon--background-color` |

## 另请参阅

- [图标按钮](/zh-hans/components/actions/icon-buttons/)
- [关闭按钮为智能组件](/zh-hans/smart/actions/close/)
