---
title: "按钮"
description: "在页面上触发操作：保存、提交表单、确认选择。"
profile: reference
---

# 按钮

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

启动按钮在当前页面执行操作：保存更改、提交表单或确认选择。要跳转到其他页面，请使用链接，对于无确认的纯操作，请使用[带有图标按钮](/zh-hans/components/actions/icon-buttons/)。

## 示例

:::example {id="components/buttons/basic" label="基础按钮"}
:::

## 标记结构

最小标记如上例所示。必须包含两部分：

1. 原生 `<button>`，带有块级类 `sf-button`，类型（`sf-button--default`），结构（`sf-button--primary`）和尺寸（`sf-button--size-1`）。
2. 带可见文字标签的 `<span class="sf-button-text-container">`。

- `type="button"` 防止按钮意外提交表单。对于主要表单按钮，请使用 `type="submit"`，对于重置操作，请使用 `type="reset"`。
- 标签图标 `<i class="sf-icon" aria-hidden="true">` 放置在标签容器前或后。
- 类 `sf-button`为加载器的标记：通过它连接组件的 CSS 和 JavaScript。

### 按钮或其他元素

| 任务 | 元素 |
| :--- | :--- |
| 在当前页面执行操作 | `<button>` 与 `sf-button` |
| 转到其他页面或部分 | 链接 `<a href>`；如果需要按钮外观，请为同一个链接添加 `sf-button` 的类和内部元素（[示例](/zh-hans/guide/components/surfaces-and-accessibility/#组件与作者的无障碍职责)）。 |
| 仅通过图标显示操作 | 具备无障碍名称的[图标按钮](/zh-hans/components/actions/icon-buttons/) |
| 启用和禁用单个参数 | 切换按钮 `aria-pressed` |

不要仅因外观而将链接替换为按钮：正确的元素能保持键盘、浏览器和辅助技术的预期行为。

## 变体

按钮通过独立的轴进行描述：外观、布局、尺寸、图标、密度、半径和段。在每条轴上，按钮取一个值。

### 外观

使用 `sf-button--{类型}` 类指定操作的视觉层级。`default` 表示页面主操作，通常只有一个；`tonal` 用柔和填充表示重要的次要操作；`outline` 配合中性色方案 `on-surface` 表示另一个较重要的操作，如“导出”“筛选”或“返回”；`ghost` 最轻，适合表格行、卡片或正文旁的操作。“取消”始终使用低强调度的 `ghost on-surface`，不使用 `outline`。`outline primary` 仅用于站点首屏上的次要行动按钮。在彩色背景或图片上应使用 `surface`：其填充和边框采用[中性色阶](/zh-hans/guide/colour/palettes/)中的半透明值，因此同一标记可适配两种主题和不同背景。

:::example {id="components/buttons/variants" label="按钮类型"}
:::

### 配色方案

颜色方案通过类 `sf-button--{示意图}` 指定：`primary`为强调操作，`on-surface`为中性操作，`danger`为不可逆或危险操作，例如「删除」；此类操作以红色错误色呈现。仅在 `outline danger` 中显示彩色边框，其余方案使用统一的灰色边框。每种类型均包含方案 `secondary`。

:::example {id="components/buttons/schemes" label="类型与方案组合"}
:::

静置按钮位于字段旁边或面板标题区域，设置两个类：`sf-button--on-surface sf-button--on-surface-variant`。其填充、边框和状态来自 `on-surface`，文本和图标颜色来自 `--sf-on-surface-variant`。对于外观 `default`，背景色保持反色。

辅助色几乎中性，因此与`tonal on-surface`旁边的`tonal secondary`按钮颜色相同，呈现灰色。对于柔和的彩色按钮，请使用`tonal primary`。

### 带有菜单的按钮

分隔按钮——主要操作和带有菜单的箭头，用于执行其他相同操作。包装组件 `<span class="sf-button-split">` 包含 `.sf-button`（操作）和一个大小相同的正方形 `.sf-icon-button`，其内含图标 `expand_more`。箭头需要 `aria-haspopup="menu"`、`aria-expanded` 和标签 `aria-label`。各部分紧密相邻：内部角为直角，其间有 1 px 的线。存在两种样式：主样式 `default primary` 和普通样式 `outline on-surface`。`sf-button-split--full-width` 与按钮一起拉伸整个按钮至一行。在智能组件中表现为 `<sf-button menu split>`。

:::example {id="components/buttons/split" label="分隔按钮"}
:::

### 尺寸

`1/3`、`1/2`、`1`、`2` 和 `3` 的尺寸一致地调整了高度、内边距、文本和图标。尺寸 `1` 是表单和面板的主要尺寸；按钮的尺寸与同一行字段的尺寸一致。

:::example {id="components/buttons/sizes" label="按钮的尺寸"}
:::

### 图标

图标位于标签前、后或两侧；具体顺序由 HTML 决定。其大小应与按钮大小一致。装饰性图标请使用 `aria-hidden="true"`。

:::example {id="components/buttons/icons" label="按钮中的图标"}
:::

### 高度

高度仅改变按钮的高度，文本和图标大小保持类尺寸类设定的值。当按钮需要与不同高度的邻居对齐，或突出显示而无需大文本时使用它。高度类与尺寸类一同设置 `sf-button--size-*`；不设置高度类时，按钮将保持其默认高度。

:::example {id="components/buttons/height" label="按钮的高度"}
:::

| 类名 | 高度在 `sf-button--size-1` | 什么时候开始 |
| :--- | :--- | :--- |
| `sf-button--height-low` | 32 | 致密的表格和面板 |
| 无类 | 40 | 几乎 everywhere |
| `sf-button--height-high` | 48 | 大规模单次操作 |
| `sf-button--height-highest` | 56 | 最大的单个操作 |

每级的高度等于按钮大小的线性刻度 [高度刻度](/zh-hans/guide/size-and-type/size-ladder/)。侧边区域随高度增长而扩展，因此从边缘到图标距离保持不变。在紧凑区域（`data-sf-density="compact"`）中，所有级都向下移动一级。变量 `--sf-button-padding-block` 和 `--sf-button-padding-inline` 的优先级高于高度类。

### 圆角

按钮继承控件的语义半径（`radius-ui`）。`radius-square` 去除圆角，`radius-rounded` 使边框完全为圆形；`radius-default` 保留以保持兼容性，并提供与控件 `--sf-radius--ui` 相同的半径。其他类 `radius-*` 对按钮无效。在“变量”部分中的变量 `--sf-button-radius` 对带有图标按钮 `sf-icon-button` 无效：带有图标的方形按钮由每个按钮的类 `radius-square` 定义。

:::example {id="components/buttons/radius" label="按钮的半径"}
:::

### 分段

`segment-start`、`segment-middle` 和 `segment-end` 将相邻的按钮组合成一个复合元素：内部角变为直角，公共边界仅绘制一次。组需要语义：`role="group"` 和通用无障碍名称。该段可以作为切换按钮：`outline` 在图 `on-surface` 中，搭配 `aria-pressed`，每个独立启用。从多个选项中选择一个——如类型、周期、主题——是 [`sf-segmented`](/zh-hans/smart/actions/segmented/)，而不是带有段的按钮。

:::example {id="components/buttons/segments" label="分段按钮"}
:::

## 状态

悬停和点击按钮会自动显示。其他状态由布局决定；类仅表示状态，但不控制请求：应用程序在操作前设置它们，操作后移除，并通知结果。

### 焦点

按 Tab 键切换时，按钮获得焦点环（`:focus-visible`）；鼠标点击不会显示焦点环。在示例中，焦点通过类 `focus-visible` 表示，该类由 CSS 组件与 `:focus-visible` 一同读取。

:::example {id="components/buttons/state-focus" label="获得焦点时的按钮"}
:::

### 按下

切换按钮通过属性 `aria-pressed="true"` 或 `"false"` 通知状态，其标签不会改变。如果标签本身发生变化（“加入收藏” → “已加入收藏”），则不写 `aria-pressed`，而是设置类 `sf-button--pressed`：该类会绘制相同的按下状态。属性和类仅适用于切换按钮：按钮 `outline` 或 `ghost` 在中性方案 `on-surface`（方案 C211）中属于操作类，而非切换按钮。填充按钮、色调按钮或主要按钮属于操作行为，而非切换按钮。类 `active` 用于表示瞬时点击和当前项，不属于切换按钮。

:::example {id="components/buttons/state-active" label="切换按钮"}
:::

### 禁用

原生 `disabled` 为任何元素提供灰黑色的不可用按钮样式：该按钮不会获得焦点，也不会触发操作。类 `disabled` 仅禁用悬停、点击和焦点效果；不可用状态仅通过变体 `sf-button--surface` 提供。样式属性 `aria-disabled="true"` 不会改变行为，也不会阻止操作。

:::example {id="components/buttons/state-disabled" label="不可用的按钮"}
:::

### 加载中

类 `loading sf-button-state-loading` 与原生 `disabled` 和 `aria-busy="true"` 一起阻止重复启动。加载过程中按钮不可用，因此任何类型的按钮都看起来像是不可用的按钮，并显示大小与图标相同的 [加载指示器](/zh-hans/components/feedback/spinner/)：

- 在带有旋转图标按钮上，图标会替换为初始图标；如果不存在初始图标，则替换为最终图标；
- 在没有图标按钮上，spinner 位于标签之上。标签保持原位并变为透明，因此按钮的宽度不会改变；
- 在带有单个图标按钮上（[带图标的按钮](/zh-hans/components/actions/icon-buttons/)），加载指示器会取代图标的位置。

标签文字保留在标记中，并作为按钮的无障碍名称保留，而 `aria-busy="true"` 会报告运行状态。加载指示器以不可用按钮的标签文字颜色着色；其他颜色由 `--sf-loader--color` 在按钮或其父级上指定。[加载指示器](/zh-hans/components/feedback/spinner/) 的外观为一条弧线；在系统设置中若启用了运动减慢功能，则整个圆环将被着色为 32%。

:::example {id="components/buttons/state-loading" label="加载中的按钮"}
:::

每级尺寸的加载：带有图标按钮，旁边是无图标按钮，该按钮与静止状态下的相同按钮（宽度相同），以及带有单个图标的按钮。

:::example {id="components/buttons/loading-sizes" label="在所有尺寸上加载"}
:::

构造器 `Buttons` 自动绘制下拉选择框。在布局中，将下拉选择框块放置在图标位置，对于没有图标的按钮，则放置在标签前，且带有类 `sf-button-spinner--overlay`：

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">保存</span>
</button>
```

类表中的修饰类 `sf-button--loading` 不代表加载状态。它只移除 `sf-button--default` 与 `sf-button--primary` 或 `sf-button--danger` 组合使用时的填充色，不会绘制加载指示器。加载状态由 `loading sf-button-state-loading` 类控制。

## 无障碍

- 标签文字描述了操作结果：“保存”，而不是“是”。
- 没有可见文本的按钮通过 `aria-label` 获取无障碍名称；其对应的是 [带有图标按钮](/zh-hans/components/actions/icon-buttons/)。
- 对于切换器，请使用 `aria-pressed`，用于跳转请使用链接 `<a>`。
- 不无障碍请使用原生 `disabled`，而不是颜色或类名。
- 加载期间请设置 `aria-busy="true"` 并保存标签文字：加载指示器不应是工作状态的唯一标志。加载指示器下方的标签文字仍保持为按钮的无障碍名称。
- 异步操作完成后，请在按钮旁或通过状态区域显示结果。
- 在高对比模式下，Windows 系统会统一着色所有按钮，因此填充按钮和色调按钮均绘制 1px 的边框，并与轮廓按钮有所区别。边框位于按钮高度范围内。
- 镜像的逻辑缩进和分段边距在从右向左书写时会进行镜像（`dir="rtl"`）。在窄屏上按钮的换行和拉伸会设置容器工具：组件本身不包含屏幕宽度的修饰符。

## JavaScript

组件注册类 `Buttons`，该类从参数中组装按钮。`SF.Loader` 在 `sf-loader-init` 事件上出现在 `window`；`SF.Loader.ready('Buttons', callback)` 若类已注册则立即传递，否则在注册后传递。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: '保存', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| 参数 `param` | 默认值 | 用途 |
| :--- | :--- | :--- |
| `text` | 空的 | 标签文字 |
| `type` | `default` | 视图：`default`, `tonal`, `outline`, `surface`, `ghost` |
| `scheme` | `primary` | 示意图 |
| `size` | `1` | 尺寸 |
| `icon`, `iconPosition` | —, `start` | 图标及其位置：`start` 或 `end` |
| `iconLeft`, `iconRight` | — | 标签文字前后的图标明显 |
| `height` | `default` | 高度：`low`, `default`, `high`, `highest`；设置类 `sf-button--height-{值}` |
| `radius` | — | 添加类 `radius-{值}` |
| `loading` | `false` | 设置 `loading`、`aria-busy="true"` 和 `disabled`，并绘制加载动画 |
| `disabled` | `false` | 设置原生 `disabled` |

`attrs` 会作为属性传给 `<button>`；如果 `attrs` 中没有 `type`，按钮将获得 `type="button"`。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-button` |
| 组成部分 | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| 修饰类 | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| 尺寸 | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-button`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-button-background-color` | 填充在静止状态下；在悬停、点击和不可用时具有独立行为。 | `var(--sf-primary)`；取决于外观和配色方案。 |
| `--sf-button-color` | 默认状态下的标签文字颜色。 | `var(--sf-on-primary)`；取决于外观和配色方案。 |
| `--sf-button-border-color` | 边框在默认状态下的颜色；在边框宽度不为零时可见。 | `transparent`；取决于外观和配色方案。 |
| `--sf-button-border-width` | 所有边的边框宽度（在 outline 类型视图中为var(--sf-px)）。 | `0`；取决于外观。 |
| `--sf-button-radius` | 圆角半径。 | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | 沿行轴内容前后的间距。 | `var(--sf-ui-1--space-x)`；取决于尺寸。 |
| `--sf-button-padding-block` | 内容上方和下方的间距。 | `var(--sf-ui-1--space-y-tightness-default)`；取决于大小、间距 |
| `--sf-button-max-width` | 在 `overflow="truncate"`为按钮的最大宽度，超过该宽度后，标签将被省略为省略号；属性 `max-width` 会覆盖该变量，但上限仍为容器的宽度。 | `100%` |
| `--sf-button-pressed-background-color` | 开关按钮的填充（`pressed`，`aria-pressed="true"`）；悬停、点击及关闭状态绘制在自身颜色之上。 | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | 开关按钮启用状态下的标签文字颜色和图标颜色。 | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-button`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-button--background-color` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--default.sf-button--primary`：`var(--sf-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-button--border-bottom-left-radius` | 未指定，由修饰类设置，例如 `.sf-button.segment-middle`：`var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | 未指定，由修饰类设置，例如 `.sf-button.segment-start`：`var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--outline.sf-button--primary`：`var(--sf-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | 未指定，由修饰类设置，例如 `.sf-button--outline`：`solid` | `border-style` |
| `--sf-button--border-top-left-radius` | 未指定，由修饰类设置，例如 `.sf-button.segment-middle`：`var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | 未指定，由修饰类设置，例如 `.sf-button.segment-start`：`var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | 未指定，由修饰类设置，例如 `.sf-button--outline`：`var(--sf-px)` | `border-width` |
| `--sf-button--focus-ink` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--default.sf-button--primary`：`var(--sf-on-primary)` | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | 未指定，由修饰类设置，例如 `.sf-button:not(:disabled):not(.disabled).focus-visible`：`inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-button--join-ink` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--default.sf-button--primary`：`var(--sf-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-button--on-place-ink` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`：`color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-button--size-1`：`var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-button--size-1`：`var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-button--size-1`：`var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | 未指定，由修饰类设置，例如 `.sf-button--size-1`：`var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | 未指定，由修饰类设置，例如 `.sf-button .sf-button-text-container`：`transparent` | `background-color` |
| `--sf-button-text-container--color` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`：`var(--sf-button-color, var(--sf-on-primary))` | `color` |
| `--sf-button-text-container--font-family` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`：`var(--sf-text--family)` | `font-family` |
| `--sf-button-text-container--font-size` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-button-text-container--font-weight` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`：`var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-button-text-container--line-height` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-button-text-container--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--size-1 .sf-button-text-container`：`var(--sf-ui-1--text-space-x)` | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-button.sf-button--size-1 .sf-button-text-container`：`var(--sf-ui-1--text-space-x)` | `padding-inline-start` |

## 另请参阅

- [图标按钮](/zh-hans/components/actions/icon-buttons/)
- [按钮组](/zh-hans/components/actions/button-group/)
- [按钮为智能组件](/zh-hans/smart/actions/buttons/)
