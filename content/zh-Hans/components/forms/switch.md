---
title: "开关"
description: "立即启用或禁用设置，而不提交表单。"
profile: reference
---

# 开关

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

切换开关在点击后立即启用或禁用设置。如果值在确认表单后随表单一同消失，请使用 [复选框](/zh-hans/components/forms/checkbox/)。

## 示例

:::example {id="components/switch/overview" label="带标签的开关"}
:::

## 标记结构

上方示例展示了最小的结构。各部分嵌套关系如下：`label.sf-switch` → `sf-switch-toggler` 包含 `<input type="checkbox">` 和 `sf-switch-inner` → `sf-switch-container-wrap` 并带有附注和说明。

- 外壳为`<label class="sf-switch">`，带有尺寸类：它提供了一个无障碍名称和可点击区域。组件脚本根据 `label.sf-switch` 查找切换按钮。
- 原生 `<input type="checkbox" role="switch">` 内部位于 `sf-switch-toggler`为作为 `name`、`value`、`checked`、`disabled`、焦点和表单提交的来源。CSS 使其透明，并将其拉伸至整个路径。
- `sf-switch-inner`为跑者。它具有装饰性，并获得 `aria-hidden="true"`。
- 文本为在 `sf-switch-container-wrap`：标签文字 `sf-switch-text` 位于 `sf-switch-container` 和 `sf-switch-top`，说明为`sf-switch-description`。
- 类切换器为文本行：列表设置中的行间距定义容器。标准行间距为 `1` 大小时为 40，带说明时为 60，紧凑区域为 32为绘制 [智能切换器](/zh-hans/smart/forms/switch/) `sf-switch`，列式排列且无间隔。

:::example {id="components/switch/settings-list" label="设置列表"}
:::

## 变体

### 尺寸

`sf-switch--size-1/2`、`sf-switch--size-1`、`sf-switch--size-2` · [参考](#类名)

三步——`sf-switch--size-1/2`、`sf-switch--size-1` 和 `sf-switch--size-2`，与表单字段、复选框和单选按钮相同。路径的高度等于其标签行高度。采用与表单字段和按钮相同的步高。

:::example {id="components/switch/sizes" label="切换器尺寸"}
:::

### 小路长度

`sf-switch--short` · [参考](#类名)

普通路径的长度是其高度的两倍。`sf-switch--short` 将其缩短至高度的1.5倍——适用于密集的设置列表。

:::example {id="components/switch/track" label="普通且短的路径"}
:::

### 工具栏中的图标

`sf-switch-icon--off`、`sf-switch-icon--on` · [参考](#类名)

图标放置在 `sf-switch-inner`，无需修饰符。一个 `sf-icon` 在两种位置均可见。两个带有类 `sf-switch-icon--off` 和 `sf-switch-icon--on` 的图标，当切换器开启时互相替换。装饰性图标：其设置由标签命名。

:::example {id="components/switch/icons" label="工具栏中的图标"}
:::

### 组成

标签文字是必需的：它为切换器提供一个无障碍名称。说明部分添加了 `sf-switch-description`。提示通过 [“?”](/zh-hans/smart/feedback/help-mark/) `sf-help-mark` 在 `sf-switch-top` 处置于标签文字旁：这是一个独立的按钮，点击它会弹出提示，但不会切换设置。组件脚本会自动将标签文字和说明与 input 进行关联。外壳上的属性 `data-sf-switch-on-text` 和 `data-sf-switch-off-text` 定义了两个说明文本：脚本在每次切换时会插入合适的文本。两个属性必须同时使用。

:::example {id="components/switch/composition" label="组成"}
:::

### 位置

切换器的位置决定了 `<label>` 内部部分的顺序。在行首，它采用普通形式；在行尾，它作用于设置行。若要将位置置于行尾，请将 `sf-switch-container-wrap` 放在最前，并添加外壳 `content-main-between`。

:::example {id="components/switch/position" label="位置"}
:::

## 状态

状态由原生 input 控制。组件脚本会同步更新外壳上的 `active` 和 `disabled` 类：根据 `active` 轨道会滑动并切换图标。组件的悬停和点击状态会自行显示。

### 已启用

原生 `checked` 用主色调填充路径，并将滑块移至逻辑末端。

:::example {id="components/switch/state-checked" label="关闭和开启"}
:::

### 禁用

原生 `disabled` 会淡化轨道、滚轮和文本在任何位置；切换按钮不会获得焦点，也不会从表单中移出。

:::example {id="components/switch/state-disabled" label="不可用的切换按钮"}
:::

### 焦点

按 Tab 键切换时，轨道将获得焦点环（依据 `:focus-visible`）。示例中，焦点以类 `focus-visible` 表示，该类由 CSS 组件与 `:focus-visible` 一同读取。

:::example {id="components/switch/state-focus" label="获得焦点的切换器"}
:::

## 无障碍

- `role="switch"` 在 input 中通知这是一个开关：屏幕语音会播报“已开启”或“已关闭”。
- 标签文字表示设置而非操作：“通知”而非“启用通知”。它位于与 input 相同的 `<label>` 内。
- 切换开关会立即生效。如果需要确认或通过表单提交更改，请勾选该选项。
- 通过空格键切换；可见的焦点会绘制组件。在强制颜色模式下，轨道和滑块将使用系统颜色绘制。
- 跑道和图标对辅助技术是隐藏的：状态传递 input。
- 在 `prefers-reduced-motion` 中，轨道无动画地移动。当从右向左书写时，其方向相反。

## JavaScript

`SF.Switch.setState(input, state)` 修改原生开关的状态并重新绘制外壳：

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

该函数仅接受 `<input type="checkbox">` 和字段 `checked`、`disabled`；对于其他元素，它返回 `false`。该函数不会触发事件 `change`。表单的重置操作由脚本自行监控。

组件注册类 `Switch`，该类通过参数聚合切换器。`SF.Loader` 在 `sf-loader-init` 事件于 `window` 上出现；`SF.Loader.ready('Switch', callback)` 在类注册时传递该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: '自动保存', on: '已启用', off: '已关闭', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

参数：`title`（或`label`），`description`，`help`（提示图标名称），`size`（`1/2`，`1`，`2`），`name`，`value`，`checked`，`disabled`，`on` 和 `off`（两个状态的说明文本，需一并设置）。`attrs` 被传递到 input，`attrs.class` 的类被应用到容器上。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-switch` |
| 组成部分 | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| 修饰类 | `sf-switch--short` |
| 尺寸 | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-switch`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-switch-background-color` | 路径填充在关闭状态下；开启、点击及不可用状态时为独立设置。 | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | 空闲时路径边框；聚焦和不可访问时为独立的。 | `var(--sf-outline)` |
| `--sf-switch-border-width` | 路径边框的厚度；滑块的测量从外部边缘开始，因此其位置保持不变。 | `var(--sf-px)` |
| `--sf-switch-radius` | 路径角圆角。 | `var(--sf-radius-circle)` |
| `--sf-switch-color` | 标签文字颜色；对于不可用的情况——属性。 | `var(--sf-on-surface)` |
| `--sf-switch-gap` | 路标与标签之间的间距：行内间距，--sf-space-1/2 在任意尺寸下（12；在紧凑模式和手机端为 8）。 | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-switch`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | 未指定，由修饰类设置，例如 `.sf-switch--size-1/2`：`var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | 未指定，由修饰类设置，例如 `.sf-switch.sf-switch--size-1/2`：`var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-container`：`transparent` | `background-color` |
| `--sf-switch-container--color` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-container`：`var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | 未指定，由修饰类设置，例如 `.sf-switch.sf-switch--size-1/2 .sf-switch-container`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-container`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-container`：`var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | 未指定，由修饰类设置，例如 `.sf-switch.sf-switch--size-1/2 .sf-switch-container`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-container-wrap`：`transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-container-wrap`：`var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-description`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-description`：`var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | 未指定，由修饰类设置，例如 `.sf-switch.sf-switch--size-1/2 .sf-switch-description`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-description`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | 未指定，由修饰类设置，例如 `.sf-switch.sf-switch--size-1/2 .sf-switch-description`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-inner`：`var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-inner`：`var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | 未指定，由修饰类设置，例如 `[dir=rtl] .sf-switch .sf-switch-inner`：`-1` | `transform` |
| `--sf-switch-inner--height` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-inner`：`calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-inner`：`0px` | `transform` |
| `--sf-switch-inner--width` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-inner`：`calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`solid` | `border-style` |
| `--sf-switch-toggler--border-width` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | 未指定，由修饰类设置，例如 `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`：`none` | `box-shadow` |
| `--sf-switch-toggler--height` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-toggler`：`calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | 未指定，由修饰类设置，例如 `.sf-switch .sf-switch-top`：`transparent` | `background-color` |
| `--sf-switch-top--gap` | 未指定，由修饰类设置，例如 `.sf-switch.sf-switch--size-1/2 .sf-switch-top`：`var(--sf-space-1/4)` | `gap` |

## 另请参阅

- [复选框](/zh-hans/components/forms/checkbox/)
- [切换器为智能组件](/zh-hans/smart/forms/switch/)
