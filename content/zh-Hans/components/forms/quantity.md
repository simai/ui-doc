---
title: "数量"
description: "可直接输入数字，或通过按钮以指定步长进行修改。"
profile: reference
---

# 数量

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

数量字段可通过键盘输入数字，或通过“减”和“加”按钮以指定步长进行修改。适用于商品数量、座位、参与者等有限数值；对于任意文本，请使用[文本字段](/zh-hans/components/forms/inputs/)。简单的数字字段不含按钮，字段内带有单位，其样式为类 `sf-quantity--steppers-none`（行 `sf-quantity-row`，单位 `sf-quantity-unit` 出现在数字后）；此类字段可由[智能数量字段](/zh-hans/smart/forms/quantity/)（`steppers="none"`）实现。同处还提供购物车行模式 `removable`：在下边界处“−”被替换为购物车，页面提供“返回”选项。

## 示例

:::example {id="components/quantity/overview" label="数量字段" preview=sandbox log="change" log_console=true log_open=false}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系如下：`label.sf-quantity` → 包含标签文字 `sf-quantity-label` 和 `sf-quantity-wrap`，其中包含缩小按钮、原生 `<input>` 以及放大按钮。

- 外壳为`<label class="sf-quantity">` 与尺寸类及工具 `flex flex-col`。组件脚本根据 `.sf-quantity` 查找字段。
- 标签文字为`sf-quantity-text` 内部位于 `sf-quantity-label`；星号 `sf-quantity-required` 标注了必填字段。脚本通过 `aria-labelledby` 将标签文字与字段关联。
- 两个按钮 `sf-quantity-count`为第一个减小，第二个增大。这是静音中性按钮，带有无底板的图标：`sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant`，带有 `type="button"` 和自身的 `aria-label`。底板仅在鼠标悬停时出现。按钮的尺寸由 `sf-quantity` 定义：它们比布局中指定的尺寸等级低一个层级。
- `<input type="text">` 或 `inputmode="numeric"` 或 `"decimal"` 存储值和 `name`；`min`、`max` 和 `step` 设置范围和步长。选择类型 `text` 是因为该字段以页面语言的格式显示数字。

## 变体

### 尺寸

`sf-quantity--size-1/3`、`sf-quantity--size-1/2`、`sf-quantity--size-1`、`sf-quantity--size-2`、`sf-quantity--size-3` · [参考](#类名)

五级，如同文本框：在电脑端为 28、32、40、48 和 56 px。字段高度与相同级的文本框一致；尺寸会同时调整标签、字段和按钮的大小。

:::example {id="components/quantity/sizes" label="数量字段的大小"}
:::

### 宽度

`sf-field--width-short`、`sf-field--width-medium`、`sf-field--width-long` · [参考](#类名)

字段的宽度由其对应的内容决定：`short`为20 个字符（日期、数字、代码），`medium`为28 个字符（姓名、电话），`long`为44 个字符（路径、邮箱、地址）。字段的类设置在字段根节点上（`.sf-quantity`）：字段宽度不超过该级台阶的宽度，也不超过其容器的宽度。字符数量根据文本大小、密度和手机设备进行调整：文本为 16、140、196 和 308 px 时，分别对应 160、224 和 352 px 的宽度，在紧凑密度和手机设备上。没有类时，字段将占据容器的全部宽度。智能组件 `sf-input-quantity` 通过设置 `width="short | medium | long"` 写入相同的类，因此宽度与第一帧保持一致。

:::example {id="components/quantity/width" label="数量字段宽度"}
:::

### 外观

`sf-quantity--filled` · [参考](#类名)

默认情况下，该字段由一条细线分隔。`sf-quantity--filled` 通过无边框的表面进行分隔，底部有一条线——如同 `sf-input--filled`：适用于密集型形式和面板。在指针下，当字段中进行打印时，填充会变暗一步，打印过程中获得普通边框，错误区域和不可访问区域则拥有各自的填充。在单个形式中，只保留一种样式。

:::example {id="components/quantity/variants" label="带边框和填充的字段"}
:::

### 边界和步长

`min`、`max` 和 `step` 在 input 中设置按钮的范围和步长。当值到达边界时，按钮将变为不可用。手动输入的值在失去焦点时将被限制在范围内，但不会四舍五入到步长。空字段将保持为空。小数位数默认值来自 `step`。

:::example {id="components/quantity/bounds" label="整步和半步"}
:::

### 数字格式

该字段显示按页面语言格式化的数字。`data-locale` 指定另一种本地化格式 `Intl.NumberFormat`，`data-precision` 表示小数点后位数，`data-grouping="false"` 禁用千位分组。

:::example {id="components/quantity/formatting" label="俄语和英语格式"}
:::

### 输入模式

默认情况下，该字段会从输入中移除无法构成数字的所有内容。`data-input-mode="strict"` 不允许打印或插入不合法的字符。`data-allow-negative="true"` 允许输入负号，`data-allow-decimal="true"` 允许小数部分；若没有小数部分，则当精度大于零时，允许存在小数部分。`data-mask="true"` 启用框架数值格式化：它将值限制在 `min` 和 `max` 之间，并保持所需位数，但不进行位数分组。

:::example {id="components/quantity/input-modes" label="严格输入和数字掩码"}
:::

## 状态

状态设置原生 input 属性；仅在错误时需要外壳类。按钮的无障碍由脚本根据 input 状态和值设置。组件的悬停效果由组件自身展示。

### 在边界处

当值等于 `min` 时，减小按钮不可用；当值等于 `max` 时，增大按钮不可用。

:::example {id="components/quantity/state-boundary" label="在边界处"}
:::

### 只读

原生 `readonly` 保持焦点和可复制状态的值，两按钮均变为不可用。

:::example {id="components/quantity/state-readonly" label="只读字段"}
:::

### 禁用

原生 `disabled` 会静音整个区域并关闭两个按钮；该值不会随表单发送。

:::example {id="components/quantity/state-disabled" label="不可用字段"}
:::

### 错误

`error` 将字段切换为错误外观，保留相应的状态颜色。将错误文字放在字段下方的 `sf-quantity-hint-text-wrap` 行中，使用 `data-field-message="error"`。该行将使用错误色，脚本会自动为 input 标记 `aria-invalid="true"`，并将消息与字段关联（`aria-describedby` 和 `aria-errormessage`）。没有错误时，同一行可用于显示常驻说明。

:::example {id="components/quantity/state-error" label="带错误的字段"}
:::

### 焦点

字段框或按钮获得聚焦环——通过按 Tab 键切换或通过鼠标点击时均相同。使用 Tab 键切换到示例字段或点击该字段。

:::example {id="components/quantity/state-focus" label="处于焦点的字段"}
:::

## 无障碍

- 可见的标签文字指定了字段，而每个按钮都会获得自己的 `aria-label`，它说明了该按钮的作用：「减少座位数量」。
- 按钮和字段按焦点顺序排列；值可通过键盘输入或按空格键或 Enter 键进行更改。
- 在边界处不可用的按钮，屏幕阅读器会宣布为不可用；范围的边界请在标签或提示中说明。
- 请以文本形式报告错误：单色不足。值的服务器端验证仍由应用程序负责。
- 在强制颜色模式下，焦点环将使用系统颜色绘制。

## JavaScript

点击按钮会将值更改为步长，并在 input 上触发冒泡事件 `change`；通过键盘输入会生成普通 `input` 和 `change`。在表单内，重置操作会将 input 恢复为初始值；若重置操作被处理器取消，则值不会发生更改。

:::example {id="components/quantity/reset" label="重置表单"}
:::

在示例中，页面在事件 `change` 触发时重新计算订单总额。

:::example {id="components/quantity/total" label="按数量合计" preview=sandbox log="change" log_open=false}
:::

组件注册类 `Quantity`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。注册完成后，`SF.Loader.ready('Quantity', callback)` 会传入该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: '座位数', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: '减少座位数量', incrementLabel: '增加座位数量'},
  });
  document.querySelector('#order').append(field.render());
}));
```

参数：`label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` 或 `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon`, `incrementIcon`。无参数时该字段非必填且无标签：请设置 `label`，而 `required` 则在需要时设置。按钮名称为页面语言中的「减小值」和「增大值」；`decrementLabel` 和 `incrementLabel` 说明了具体变更内容。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-quantity` |
| 组成部分 | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| 修饰类 | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| 尺寸 | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-quantity`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-quantity-background-color` | 在空闲时填充字段；错误属于自身。 | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | 字段框在空闲状态；在聚焦、点击、错误及不可用字段时状态不同。 | `var(--sf-outline)` |
| `--sf-quantity-border-width` | 所有边的字段边框厚度。 | `var(--sf-px)` |
| `--sf-quantity-radius` | 边框的圆角。 | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | 字段中数字的颜色；在不可用字段中具有该属性。 | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | “−” 符号左侧和“+”符号右侧的字段内边距：默认等于顶部和底部按钮的间距，因此它们位于所有边界的相同距离处。 | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`；取决于尺寸。 |
| `--sf-quantity-padding-block` | 内容上方和下方的字段内部边距。 | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`；取决于尺寸。 |
| `--sf-quantity-gap` | 按钮与数字之间的间隔。类组件的值；在 sf-input-quantity 中为 0，按钮紧贴数字。 | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | 按钮「−」和「+」的角边圆角。 | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | 错误时的输入框边框。 | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-quantity`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-quantity--inset` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`：`max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`：`min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1`：`calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--filled`：`var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`：`calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-hint-text-wrap`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap input`：`transparent` | `background-color` |
| `--sf-quantity-input--color` | 未指定，由修饰类设置，例如 `.sf-quantity input`：`var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 input`：`var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 input`：`var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-label`：`transparent` | `background-color` |
| `--sf-quantity-label--gap` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-label`：`var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`：`var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | 未指定，由修饰类设置，例如 `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | 未指定，由修饰类设置，例如 `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-required`：`var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-required`：`var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-required`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-text`：`var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap`：`var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap`：`var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap`：`var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap`：`var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap`：`var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap`：`var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap`：`var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | 未指定，由修饰类设置，例如 `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`：`none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | 未指定，由修饰类设置，例如 `.sf-quantity .sf-quantity-wrap`：`var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`：`var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | 未指定，由修饰类设置，例如 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`：`var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## 另请参阅

- [文本输入框](/zh-hans/components/forms/inputs/)
- [图标按钮](/zh-hans/components/actions/icon-buttons/)
