---
title: "图标按钮"
description: "触发一个紧凑操作，仅显示图标。"
profile: reference
---

# 图标按钮

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

带有图标按钮执行无明确标签的操作：编辑、删除、打开设置。当图标为通用且空间有限时使用该按钮；若无法通过图标明确识别操作，则需使用带有文本的[按钮](/zh-hans/components/actions/buttons/)。

## 示例

:::example {id="components/icon-buttons/overview" label="带有图标按钮"}
:::

## 标记结构

上方示例展示了最简标记：原生的 `<button type="button">`，带有块级类 `sf-icon-button`、内容类（`sf-icon-button--icon`）、类型类（`sf-icon-button--default`）、方案类（`sf-icon-button--primary`）和尺寸类（`sf-icon-button--size-1`），内部包含图标 `<i class="sf-icon" aria-hidden="true">`。

- `aria-label` 为必填项：这是按钮的唯一无障碍名称。
- 主题和方案的颜色仅与内容类 `sf-icon-button--icon` 或 `sf-icon-button--close` 一起使用。
- 图标大小应与按钮大小一致：图标无需单独的大小类。

## 变体

按钮由独立的轴进行描述：视图、布局、内容、尺寸、半径和段。在每条轴上，按钮取一个值。

### 外观

`sf-icon-button--default`、`sf-icon-button--tonal`、`sf-icon-button--outline`、`sf-icon-button--ghost` · [参考](#类名)

外观定义了操作的权重，类似于[按钮](/zh-hans/components/actions/buttons/)：`default`为主要操作，`tonal`为重要但非主要，`outline`为次要，`ghost`为最简单的，无需底板：仅在悬停时出现填充。

:::example {id="components/icon-buttons/variants" label="带有图标按钮的类型"}
:::

### 无背景

`sf-icon-button--plain` · [参考](#类名)

无背景按钮——用于位于其他元素内的图标：密码眼睛图标和字段清除、标题旁的提示、代码块中的复制。无论何种状态，均无底板，仅图标颜色变化：静止时为黯淡状态（`--sf-on-surface-variant`），悬停时为普通状态（`--sf-on-surface`），点击或开关开启时为主色状态（`--sf-primary`，图标填充）。聚焦环和点击区域与同尺寸的图标按钮一致。视图始终为中性，方案类样式不生效：危险或彩色操作仍保持为 `ghost` 或 `outline`。在面板及工具面板中，应使用带底板的视图。在智能组件中为 `appearance="plain"`。

:::example {id="components/icon-buttons/plain" label="无背景的按钮"}
:::

### 开关

`sf-icon-button--toggle` · [参考](#类名)

静音的“开-关”控制按钮，位于控制行中：切换视图、面板、精选状态。状态显示底色，而非图标：两种状态下图标均保持轮廓状。关闭状态——无填充与边框，图标为`--sf-on-surface-icon`，鼠标悬停时出现表面容器的台阶效果。开启状态（`aria-pressed="true"` 或 `sf-icon-button--pressed`）——柔和填充`--sf-primary-container`和细边框`--sf-primary`，边框为1px，位于按钮内部，尺寸不变。两个特征替代单一颜色：开启状态即使无颜色区分也能清晰识别。视图始终为中性，方案类和状态类样式均不生效。在智能组件中，该功能为`appearance="toggle"`，参见[sf-button-icon](/zh-hans/smart/actions/icon-buttons/)。

:::example {id="components/icon-buttons/toggle" label="开关"}
:::

### 配色方案

`sf-icon-button--primary`、`sf-icon-button--on-surface`、`sf-icon-button--on-surface-variant`、`sf-icon-button--danger` · [参考](#类名)

方案定义了颜色：`primary`为强调性操作，`on-surface`为中性操作，`on-surface-variant`为同样为中性操作但更安静，`danger`为危险操作，会删除或不可逆，例如「删除」。危险操作按钮仅启动时：需在 [模态窗口](/zh-hans/smart/overlays/modal/) 中请求确认，并在响应后执行操作。在操作期间，按钮应添加类 `loading`，而非 `disabled`（参见 [不可用](#禁用)）：这样可使窗口将焦点返回到按钮上。

:::example {id="components/icon-buttons/schemes" label="类型与方案组合"}
:::

`on-surface-variant` 提供与 `on-surface` 相同的填充和边界，并以 `--sf-on-surface-variant` 颜色显示图标；鼠标悬停时会变暗至 `on-surface`。该类与 `sf-icon-button--on-surface` 一同设置。在视图 `default` 中，图标保持与 `on-surface` 一致的样式：在深色填充背景下，整体更显柔和。

| 位置 | 视图和结构 |
| :--- | :--- |
| 编辑面板，工具面板 | `ghost` + `on-surface` |
| 表格行，窗口标题栏 | `ghost` + `on-surface-variant` |
| 字段中标题区域的代码块内的图标 | `plain` |
| 列表标题处的「添加」 | `default` + `primary` |
| 删除记录 | `ghost` 或 `outline` + `danger`，然后确认 |

### 内容

`sf-icon-button--icon`、`sf-icon-button--close` · [参考](#类名)

`sf-icon-button--icon`为带图标按钮，图标来自字体 `sf-icon`。 `sf-icon-button--close`为带[关闭标志](/zh-hans/components/actions/close/)的按钮 `sf-close`：类使用方案颜色对关闭标志进行着色。

:::example {id="components/icon-buttons/content" label="关闭图标和关闭标志"}
:::

### 尺寸

`1/3`、`1/2`、`1`、`2` 和 `3` 的尺寸一致地调整了按钮区域和图标。按钮的尺寸与同一行中字段和按钮的尺寸一致。

:::example {id="components/icon-buttons/sizes" label="带有图标按钮的尺寸"}
:::

### 圆角

按钮继承控件的语义半径（`radius-ui`）。`radius-square` 去除圆角，`radius-rounded` 使按钮呈圆形。按钮的通用半径，如 `--sf-button-radius` 所示，而带有图标按钮则没有：半径由每个按钮的类来指定。

:::example {id="components/icon-buttons/radius" label="带有图标按钮的半径"}
:::

### 分段

`segment-start`、`segment-middle` 和 `segment-end` 将相邻的按钮组合成一个复合元素：内部角变为直角，公共边界仅绘制一次。例如，独立的切换按钮（如粗体、斜体和下划线）是各自独立控制的：每个按钮可单独启用。组需要语义：`role="group"` 及通用无障碍名称。通常由 [按钮组](/zh-hans/components/actions/button-group/) 来管理分段，无需手动编写。在多个选项中选择其一（如对齐、列表视图）——不属于分段，而是 [分段切换器](/zh-hans/smart/actions/segmented/)。

:::example {id="components/icon-buttons/segments" label="分段"}
:::

## 状态

悬停和点击按钮会自动显示。

### 按下

类 `active` 与 `aria-pressed="true"` 一起会保持切换按钮的按下状态。只有在中立方案中的切换按钮才会处于按下状态：`outline` 或 `ghost` 配合 `on-surface`（或 `on-surface-variant`）以及无背景的按钮。按下状态具有柔和的主填充和填充的图标（`sf-icon--filled`），这种状态不仅通过颜色可见。被置于 `aria-pressed` 下的填充、柔和、危险和基础按钮不会发生变化，而框架会在控制台中输出提示，说明这不是一个切换按钮。切换时的无障碍名称不会改变：状态由 `aria-pressed` 传达。

:::example {id="components/icon-buttons/state-active" label="按下"}
:::

### 禁用

原生 `disabled` 会抑制任何类型的按钮：它不会获得焦点，也不会触发操作。类 `disabled` 仅禁用悬停、点击和焦点效果。在操作期间，为按钮添加类 `loading`、`aria-busy="true"` 和 `aria-disabled="true"`，并将结果以文本形式反馈。`loading` 会在图标位置显示加载指示器，并阻止指针穿透，但焦点仍保留在按钮上，且 `Enter` 仍会触发点击，因此在存在 `aria-busy` 时，处理器将跳过点击事件。原生 `disabled` 在此处不适用：它会从按钮上移除焦点，焦点转移至 `body`，而确认窗口关闭后，也会将焦点彻底丢失。

:::example {id="components/icon-buttons/state-disabled" label="不可用的带有图标按钮"}
:::

### 焦点

按 Tab 键切换时，按钮获得焦点环（`:focus-visible`）；鼠标点击不会显示焦点环。在示例中，焦点通过类 `focus-visible` 表示，CSS 会像 `:focus-visible` 一样读取该类。

:::example {id="components/icon-buttons/state-focus" label="获得焦点时带有图标按钮"}
:::

### 加载中

`loading sf-icon-button-state-loading` 类显示了 [加载指示器](/zh-hans/components/feedback/spinner/)，其大小与图标完全一致，每级步长均相同，且不会跳过指示器。构造器会自行绘制加载指示器；在布局中请用加载指示器块替代图标。来自 `aria-label` 的无障碍名称保持不变，`aria-busy="true"` 会报告运行状态。原生的 `disabled` 加载指示器会以不可用按钮的颜色着色；其他颜色由 `--sf-loader--color` 指定。[加载指示器](/zh-hans/components/feedback/spinner/) 的外观为一段弧线；当运动减小时，其替代为整个圆环以 32% 的区域着色。

:::example {id="components/icon-buttons/state-loading" label="加载中"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="更新">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

在普通按钮旁边为所有尺寸加载——在按钮部分[加载](/zh-hans/components/actions/buttons/#加载中)。

## 无障碍

- `aria-label` 指定了操作及对象：“删除行”，而非“回收站”。
- 装饰图标：`aria-hidden="true"`。
- 提示 `title` 不替代 `aria-label`：它无法通过键盘或触控屏幕看到。
- 对于切换按钮，请使用 `aria-pressed`；仅通过颜色传递状态。
- 不可用性请设置为原生 `disabled`。
- 镜像书写时，逻辑缩进和段落边距会向左对齐。

## JavaScript

标记 `sf-icon-button` 在无脚本情况下运行。组件注册类 `IconButtons`，该类从参数中收集按钮：`icon`，`size`，`type`（类型：`default`，`tonal`，`outline`，`ghost`，`plain`），`scheme`，`height`（`low`，`high`，`highest`），`radius`，`disabled`，`loading`（图标位置的加载指示器，`aria-busy` 和 `disabled`）；`attrs` 被移动到按钮上。组件不发送事件。`SF.Loader` 在 `sf-loader-init` 事件上出现于 `window`；`SF.Loader.ready('IconButtons', callback)` 在注册时传递类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': '编辑行'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-icon-button` |
| 组成部分 | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| 修饰类 | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| 尺寸 | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-icon-button`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-icon-button-background-color` | 空闲状态下的填充；在悬停、点击、获取焦点及不可用状态下的填充——各不相同。 | `var(--sf-primary)`；取决于外观和配色方案。 |
| `--sf-icon-button-color` | 空闲时十字标志和十字架的颜色；不可用时为自身颜色。 | `var(--sf-on-primary)`；取决于外观和配色方案。 |
| `--sf-icon-button-border-color` | 边框在默认状态下的颜色；在边框宽度不为零时可见。 | `transparent`；取决于外观。 |
| `--sf-icon-button-border-width` | 四周边框的宽度（`outline` 和 `surface` 外观使用 `var(--sf-px)`）。 | `0`；取决于外观。 |
| `--sf-icon-button-radius` | 圆角半径。 | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | 图标前后的间距。 | `var(--sf-ui-1--space-y-tightness-default)`；取决于大小、间距 |
| `--sf-icon-button-padding-block` | 图标顶部和底部的间距。 | `var(--sf-ui-1--space-y-tightness-default)`；取决于大小、间距 |
| `--sf-icon-button-pressed-background-color` | 开关按钮的填充（`pressed`，`aria-pressed="true"`）；悬停、点击及关闭状态绘制在自身颜色之上。 | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | 已开启开关按钮图标颜色。 | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-icon-button`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-icon-button--anchor-radius` | 未指定，由修饰类设置，例如 `.sf-icon-button.radius-default`：`var(--sf-radius--ui)` | — |
| `--sf-icon-button--background-color` | 未指定，由修饰类设置，例如 `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`：`var(--sf-icon-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | 未指定，由修饰类设置，例如 `.sf-icon-button.segment-middle`：`var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | 未指定，由修饰类设置，例如 `.sf-icon-button.segment-start`：`var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | 未指定，由修饰类设置，例如 `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`：`var(--sf-icon-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | 未指定，由修饰类设置，例如 `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`：`solid` | `border-style` |
| `--sf-icon-button--border-top-left-radius` | 未指定，由修饰类设置，例如 `.sf-icon-button.segment-middle`：`var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | 未指定，由修饰类设置，例如 `.sf-icon-button.segment-start`：`var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | 未指定，由修饰类设置，例如 `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`：`var(--sf-icon-button-border-width, var(--sf-px))` | `border-width` |
| `--sf-icon-button--box-shadow` | 未指定，由修饰类设置，例如 `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`：`inset 0 0 0 var(--sf-px) var(--sf-primary)` | `box-shadow` |
| `--sf-icon-button--focus-ink` | 未指定，由修饰类设置，例如 `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`：`var(--sf-on-primary)` | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | 未指定，由修饰类设置，例如 `.sf-icon-button:not(:disabled):not(.disabled).focus-visible`：`inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-icon-button--join-ink` | 未指定，由修饰类设置，例如 `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`：`var(--sf-icon-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | 未指定，由修饰类设置，例如 `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`：`color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-icon-button--size-1`：`var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-icon-button--size-1`：`var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-icon-button--size-1`：`var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-start` |
| `--sf-icon-button--padding-top` | 未指定，由修饰类设置，例如 `.sf-icon-button--size-1`：`var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## 另请参阅

- [按钮](/zh-hans/components/actions/buttons/)
- [关闭按钮](/zh-hans/components/actions/close/)
- [按钮组](/zh-hans/components/actions/button-group/)
- [图标按钮智能组件](/zh-hans/smart/actions/icon-buttons/)
