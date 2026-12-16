---
title: "范围滑块"
description: "选择一个值或两个边界，该刻度具有已知的界限。"
profile: reference
---

# 范围滑块

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

范围滑块通过拖动滑块在刻度上选择一个值或两个边界。适用于在已知上下限的情况下对价格、音量或距离进行大致设置；当需要精确数值时，可添加一个[数量字段](/zh-hans/components/forms/quantity/)或[文本字段](/zh-hans/components/forms/inputs/)。

## 示例

:::example {id="components/range-slider/overview" label="音量滑块" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## 标记结构

上方示例展示了最简标记：一个空的 `<div class="sf-range-slider">`，其属性设置为 `data-*`，并具有无障碍名称。刻度、填充和手柄由组件脚本构建；它通过 `.sf-range-slider` 查找滑块。

- `data-min` 和 `data-max`为量程范围（默认为 0 和 100），`data-start`为初始值，对于双控旋钮，用逗号分隔两个数值。
- `data-step`为步骤；没有它，值会连续变化。
- 无障碍名称为`aria-label` 或 `aria-labelledby` 在块上；脚本会将其传递到手柄上。为两个手柄设置 `data-lower-label` 和 `data-upper-label`。
- 当前值脚本会写入 `data-value` 到区块中。
- 刻度的方向在连接时确定：当从右向左书写时，最小值位于右侧。

## 变体

### 一个值或范围

没有 `data-multiple` 的滑块只有一个把手。`data-multiple="true"` 包含两个数值的 `data-start` 提供两个把手——上下边界；`data-margin` 定义它们之间的最小距离。

:::example {id="components/range-slider/multiple" label="一个和两个把手"}
:::

### 值的标签文字

与其他字段一样，滑块上方需要可见的名称，行末显示当前值，例如“5,000–20,000 元”。字段外层使用 `sf-range-slider-group`，其中的 `sf-range-slider-head` 行包含名称 `sf-range-slider-name` 和数值 `sf-range-slider-output`。[智能滑块](/zh-hans/smart/forms/range-slider/)也使用此结构。通过 `data-labelledby` 将滑块手柄与名称关联，通过 `data-prefix` 和 `data-suffix` 为数值添加单位。

`data-label` 根据手柄指向的值在工作时进行选择：`none`（默认）——无标签，`tooltip`——在拖动手柄或手柄获得键盘焦点时，显示手柄上方的提示标签，`text`——手柄下方的恒定标签，以保持兼容性。标签不会超出刻度范围，且对于两个相邻的手柄，其标签将合并为一个。

:::example {id="components/range-slider/labels" label="值的标签文字"}
:::

### 标签文字位置

`data-tooltip-position` 在手柄上方（`top`，默认）或在其下方（`bottom`）显示提示。

:::example {id="components/range-slider/label-position" label="标签文字位置"}
:::

### 量表填写

一个滑块的刻度从最小值填充到滑块；`data-connect="upper"` 从滑块填充到最大值——用于“不低于”的设置。两个滑块之间填充区间。

:::example {id="components/range-slider/connect" label="量表填写"}
:::

### 步长和精度

`data-step` 设置步长，包括科学计数法表示（`1e-3`）；标签文字位数取自步长。`data-precision` 仅改变显示精度：事件中的值以及辅助技术的值保持完整。数字按页面语言显示，`data-locale` 设置另一种语言，`data-grouping="false"` 删除千位分隔符——用于年份或代码。

:::example {id="components/range-slider/precision" label="步长和精度"}
:::

### 键盘控制

默认情况下，滑块获得焦点，并可通过方向键逐步移动，Home 和 End 键移动到刻度两端，PageUp、PageDown 以及带有 Shift 键的箭头键则以大步移动：十步或值 `data-page-step`。`data-keyboard="false"` 会将滑块移出焦点顺序——但前提是应用程序提供了其他通过键盘输入相同值的方法，例如相邻的输入框。

:::example {id="components/range-slider/keyboard" label="带键盘的手柄和无键盘手柄"}
:::

### 步骤标记

`data-ticks="true"` 每步都在刻度上标记一个点——当步数不超过二十时。这些标记为装饰性，且对辅助技术不可见。

:::example {id="components/range-slider/ticks" label="步骤标记"}
:::

## 状态

不无障碍为块、焦点和拖放设置了属性——该组件本身。鼠标悬停组件会显示该组件。

### 禁用

属性 `disabled` 或类 `disabled` 会作用于区块，使其抑制滑块和滑块手柄；滑块手柄将获得 `aria-disabled="true"` 并脱离焦点。脚本在连接时会检测到不可用状态：若需之后启用或禁用该状态，请通过 `SF.RangeSlider.unbind` 和 `SF.RangeSlider.bind` 重新连接滑块。

:::example {id="components/range-slider/state-disabled" label="不可用的滑块"}
:::

### 只读

属性 `readonly`、类 `readonly` 或 `data-readonly="true"` 在块上保持焦点处的手柄顺序，但值不会通过鼠标或键盘发生改变；手柄获得 `aria-readonly="true"`。

:::example {id="components/range-slider/state-readonly" label="只读"}
:::

### 焦点

按 Tab 键切换时，手柄将获得焦点环（依据 `:focus-visible`）。手柄由脚本构建，因此在示例类 `focus-visible` 中为其添加了少量脚本。

:::example {id="components/range-slider/state-focus" label="聚焦状态的控件"}
:::

## 无障碍

- 每把钥匙为`role="slider"` 与 `aria-valuemin`、`aria-valuemax`、`aria-valuenow` 和 `aria-valuetext`，均带有前缀和后缀。两把钥匙的边界分别考虑相邻钥匙和 `data-margin`。
- 滑块需要一个无障碍名称：`aria-label` 或 `aria-labelledby` 在区块上，而两个滑块柄分别是 `data-lower-label` 和 `data-upper-label`。
- 光标键使值增加一个步长（在从右向左书写时，向左和向右箭头互换位置），Home 和 End 将光标置于边界处。
- 滑块不适合精确输入：请旁边添加一个输入框。
- 在 `prefers-reduced-motion` 中，手柄移动不会出现动画；在强制颜色模式下，刻度和手柄将使用系统颜色绘制。

## JavaScript

滑块通过事件在块上通知移动；所有事件都会触发。`detail` 包含 `value`（一个数字或包含两个数字的数组），`values`（始终是数组），`handle`（手柄编号）和 `component`（块）。

| 事件 | 什么时候 |
| :--- | :--- |
| `sf-range-slider-start` | 开始移动手柄 |
| `sf-range-slider-update` | 值在移动过程中会发生变化 |
| `sf-range-slider-end` | 移动已结束 |
| `sf-range-slider-set`, `sf-range-slider-change` | 值已设置 |
| `change` | 该值由人设置；`setValue` 它不会被创建 |

在示例中，页面在用户松开笔时，根据预算过滤项目。

:::example {id="components/range-slider/change" label="按预算过滤" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

`SF.RangeSlider` 通过代码控制滑块：

| 函数 | 行为 |
| :--- | :--- |
| `SF.RangeSlider.getValue(root)` | 返回值：数字或包含两个数字的数组 |
| `SF.RangeSlider.setValue(root, value)` | 设置值：数字、数组或字符串 `"20,80"` |
| `SF.RangeSlider.bind(root)` | 重新连接滑块，例如在 `unbind` 之后，并将其返回 |
| `SF.RangeSlider.unbind(root)` | 禁用滑块并清除其布局 |

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-range-slider` |
| 组成部分 | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| 尺寸 | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-range-slider`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-range-slider-track-color` | 在未选择部分的路径填充。 | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | 填充选定路段。 | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | 手柄在静止时的圆圈；在关闭时——为自身。 | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | 手柄凹槽的中间位置。未指定——手柄为实心圆；颜色绘制其中间部分。 | `transparent` |
| `--sf-range-slider-value-color` | 文本或提示中值的色彩。 | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-range-slider`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-range-slider--hit` | 未指定，由修饰类设置，例如 `.sf-range-slider .sf-range-slider-touch-area`：`max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | 未指定，由修饰类设置，例如 `.sf-range-slider-group--size-1/2`：`var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | 未指定，由修饰类设置，例如 `.sf-range-slider-group--size-1/2`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | 未指定，由修饰类设置，例如 `.sf-range-slider-group--size-1/2`：`var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | 未指定，由修饰类设置，例如 `.sf-range-slider-group--size-1/2`：`var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | 未指定，由修饰类设置，例如 `.sf-range-slider-group--size-1/2`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | 未指定，由修饰类设置，例如 `.sf-range-slider-group--size-1/2`：`var(--sf-text-size-1/2)` | `font-size` |

## 另请参阅

- [范围滑块为智能组件](/zh-hans/smart/forms/range-slider/)
