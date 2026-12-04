---
title: "单选按钮"
description: "从互斥选项组中精确选择一个选项。"
profile: reference
---

# 单选按钮

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

单选按钮在需要立即展示所有选项时，用于从一组中选择恰好一个选项。对于独立参数，请使用[复选框](/zh-hans/components/forms/checkbox/)，对于长列表，请使用下拉列表。

## 示例

:::example {id="components/radio/overview" label="单选按钮组"}
:::

## 标记结构

上方示例展示了最小的结构。各部分嵌套关系如下：`label.sf-radio-button` → `sf-radio-button-box` 与 `<input type="radio">` 和 `sf-radio-button-mark` → `sf-radio-button-container` 并带有附注。

- 外壳为`<label class="sf-radio-button">`，带有尺寸类：它提供了一个无障碍名称和可点击区域。组件脚本根据 `label.sf-radio-button` 查找单选按钮。
- 原生 `<input type="radio">`为源自 `name`, `value`, `checked`, `disabled`，支持焦点和表单提交。组内所有按钮共享相同的 `name`。Input 作为 `sf-radio-button-box` 的直接子元素存在：CSS 仅隐藏该 input。
- `sf-radio-button-mark` 绘制所选按钮的点；它具有装饰性，并获取 `aria-hidden="true"`。
- 文本为在 `sf-radio-button-container`：标签文字 `sf-radio-button-text` 在 `sf-radio-button-top` 内或直接在容器中，说明为`sf-radio-button-description`。
- 类级单选按钮为文本行：行间距由组内设定，定义容器。符合标准的组（40 像素在 `1` 中，60 像素带说明，32 像素在紧凑区域）—— [从选项中选择](/zh-hans/smart/forms/input-choice/) `sf-input-choice` 与 `appearance="list"` 或智能单选按钮。

## 变体

### 尺寸

`sf-radio-button--size-1/2`、`sf-radio-button--size-1`、`sf-radio-button--size-2` · [参考](#类名)

三步——`sf-radio-button--size-1/2`、`sf-radio-button--size-1` 和 `sf-radio-button--size-2`，与表单字段、复选框和切换按钮相同。尺寸会同时改变指示器、标签和说明。使用相同表单的字段和按钮步骤。

:::example {id="components/radio/sizes" label="单选按钮的尺寸"}
:::

### 组成

标签文字是必需的：它为按钮提供一个无障碍名称。说明通过 `sf-radio-button-description` 添加。提示通过 [“?”](/zh-hans/smart/feedback/help-mark/) `sf-help-mark` 在 `sf-radio-button-top` 处置于标签文字旁：这是一个独立的按钮，点击它会弹出提示，但不会改变选择。组件脚本会自动将标签文字和说明与 input 进行关联。

:::example {id="components/radio/composition" label="标签、说明与图标"}
:::

### 指示器位置

指示器的位置决定了 `<label>` 内部部分的顺序。在行首，它采用普通形式；在行尾，它作用于设置行。若要将位置置于行尾，请将 `sf-radio-button-container` 放在首位，并添加 `content-main-between` 包装层。

:::example {id="components/radio/position" label="指示器位置"}
:::

## 状态

所有状态由原生 input 控制；仅在出错时需要外壳类。组件脚本会同步更新外壳上的 `active` 和 `disabled` 类。组件悬停时会自动显示。

### 已选

原生 `checked` 将边框填充为主色并添加点。选择一个按钮会取消同 `name` 中其他按钮的该状态。

:::example {id="components/radio/state-checked" label="未选择和已选择"}
:::

### 禁用

原生 `disabled` 在任意选择状态下会抑制指示器和文本；按钮不会获得焦点，也不会随表单提交。

:::example {id="components/radio/state-disabled" label="不可用的单选按钮"}
:::

### 错误

类 `error` 在外壳上将指示器边框染成错误颜色。错误文本放入说明中：脚本会将其与 input 自动关联。输入获取 `aria-invalid="true"`。

:::example {id="components/radio/state-error" label="带错误的单选按钮"}
:::

### 焦点

按 Tab 键切换时，指示器会获得焦点环（依据 `:focus-visible`）。在示例中，焦点以 `focus-visible` 类的形式显示在 input 元素上，该 CSS 组件会与 `:focus-visible` 一同读取。

:::example {id="components/radio/state-focus" label="获得焦点的单选按钮"}
:::

## 无障碍

- 将该组包裹在 `<fieldset>` 与 `<legend>` 之间：图例将总体问题表述得如同上面示例所示。
- 可见的标签文字位于与 input 相同的 `<label>` 内。
- Tab 键会将焦点转移到选定按钮所在的组内，方向键可在组内切换选择——这是浏览器对单个 `name` 的默认行为。
- 请以文本形式报告错误：单色不足。
- 指示器位于行的逻辑起始位置，并在从右向左书写时进行镜像。在强制颜色模式下，指示器使用系统颜色绘制。

## JavaScript

`SF.Radio.setState(input, state)` 修改了 `checked` 和 `disabled` 原生单选按钮的字段，并重新绘制了其整个组：

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

该函数仅接受 `<input type="radio">`；对于其他元素，它返回 `false`。该函数不会触发事件 `change`。表单的重置操作由脚本自行监控。

组件注册类 `Radio`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。注册完成后，`SF.Loader.ready('Radio', callback)` 会传入该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: '快递员', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

参数：`title`, `description`, `help`（提示图标名称），`size`（`1/2`, `1`, `2`），`name`, `value`, `checked`, `disabled`。从 `type: 'font'` 类收集整个样本组：`count`为瓷片数量，`text`为样本，`value` 和 `description`为值与说明数组，`checked`为选中瓷片编号。`attrs` 被传递到 input，`attrs.class` 类被应用到外壳上。

## 类名

**`sf-radio-button`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-radio-button` |
| 组成部分 | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| 尺寸 | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| 类别 | 类名 |
| :--- | :--- |

**`sf-radio-group`**

| 类别 | 类名 |
| :--- | :--- |

**`sf-radio-text`**

| 类别 | 类名 |
| :--- | :--- |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-radio-button`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-radio-button-background-color` | 环的填充；在焦点处——自有其法。 | `transparent` |
| `--sf-radio-button-border-color` | 无标记环的颜色；有标记的、悬停的、错误的和不可用的——具有各自的属性。 | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | 环的厚度。 | `var(--sf-px)` |
| `--sf-radio-button-color` | 空闲时标签文字颜色；不可访问时——自定义。 | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | 环的宽度和高度。 | `var(--sf-text-height-1)`；取决于尺寸。 |
| `--sf-radio-button-gap` | 圆圈与标签之间的间隔：行内的间隔，--sf-space-1/2 在任意尺寸下（12；在紧凑版和手机端为8）。 | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | 环和标记在选中状态下（环的边框，标记的填充）；在关闭状态下使用各自的样式。 | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | 错误时的单选按钮环形指示。 | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### 组成结构

其他变量——组件的内部布线：修饰符为它们赋值，而其他部分则读取这些值。它们的名称和结构在任一版本中都可能发生变化，因此项目不会定义这些变量。默认值来自模块的基本规则（`.sf-radio-button`，`.sf-radio-wrap`，`.sf-radio-group`，`.sf-radio-text`）；没有这些规则的变量仅由修饰符设定。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-radio-button--background-color` | 未指定，由修饰类设置，例如 `.sf-radio-wrap--type-font:hover`：`transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | 未指定，由修饰类设置，例如 `.sf-radio-button--size-1/2`：`var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`solid` | `border-style` |
| `--sf-radio-button-box--border-width` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | 未指定，由修饰类设置，例如 `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`：`none` | `box-shadow` |
| `--sf-radio-button-box--gap` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-box`：`var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`：`var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`：`var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-container`：`transparent` | `background-color` |
| `--sf-radio-button-description--color` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-description`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-description`：`var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-description`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | 未指定，由修饰类设置，例如 `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`：`var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-mark`：`var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`：`calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`：`calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-text`：`transparent` | `background-color` |
| `--sf-radio-button-text--color` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-text`：`var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | 未指定，由修饰类设置，例如 `.sf-radio-button .sf-radio-button-top`：`transparent` | `background-color` |
| `--sf-radio-button-top--gap` | 未指定，由修饰类设置，例如 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`：`var(--sf-space-1/4)` | `gap` |

## 另请参阅

- [分段开关](/zh-hans/smart/actions/segmented/)为选择线稿样式和其他短版拼接变体。
- [复选框](/zh-hans/components/forms/checkbox/)
- [开关](/zh-hans/components/forms/switch/)
- [单选按钮智能组件](/zh-hans/smart/forms/radio/)
