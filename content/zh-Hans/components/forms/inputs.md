---
title: "文本输入框"
description: "接受短的单行值：名称、邮箱、密码、搜索查询。"
profile: reference
---

# 文本输入框

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

文本字段接受单行短值：姓名、邮箱地址、密码或搜索查询。对于支持换行的文本，请使用[多行字段](/zh-hans/components/forms/textarea/)，对于带步长的数值，请使用[数量字段](/zh-hans/components/forms/quantity/)。

## 示例

:::example {id="components/inputs/overview" label="带提示的邮箱字段"}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系如下：`label.sf-input` → 标签文字 `sf-input-label`，边框 `sf-input-field`，原生的 `<input>` 和提示 `sf-input-hint-text-wrap`。标签文字中的「？」字段设置方式不同——参见 [带有标签文字说明的字段](#带有标签文字说明的字段)。

- 外壳为`<label class="sf-input">` 与尺寸类、类型类（`sf-input--bordered` 或 `sf-input--filled`）以及工具 `flex flex-col`。组件脚本根据 `label.sf-input` 查找字段。
- 标签文字为`sf-input-text` 内部位于 `sf-input-label`。脚本通过 `aria-labelledby` 将其与字段关联，通过 `aria-describedby` 关联提示，并在字段不存在时向字段提供 `id`。
- `sf-input-field` 绘制边框，并保持与 input 共处同一行的所有内容：开头显示图标，中间为文本 `sf-input-right`，末尾为提示图标。
- 原生 `<input>` 存储值，`name`，类型，`required`，`readonly`，`disabled`，`autocomplete`，`inputmode`，`minlength`，`maxlength` 和 `pattern`；浏览器会验证并发送它，无需单独代码。
- 占位符显示了格式示例，但不替代标签文字。

## 变体

### 外观

`sf-input--bordered`、`sf-input--filled` · [参考](#类名)

`sf-input--bordered` 用细边线分隔字段——用于页面背景上的形式。`sf-input--filled` 用色调表面分隔——用于密集形式和面板。当焦点位于带填充的字段内时，该字段将获得表面背景，如同带有边界的字段。各视图的行为和状态相同；每种形式中仅保留一个视图。

:::example {id="components/inputs/variants" label="带边框和填充的字段"}
:::

### 尺寸

`sf-input--size-1/3`、`sf-input--size-1/2`、`sf-input--size-1`、`sf-input--size-2`、`sf-input--size-3` · [参考](#类名)

五级——`sf-input--size-1/3`、`sf-input--size-1/2`、`sf-input--size-1`、`sf-input--size-2` 和 `sf-input--size-3`：在电脑端分别为 28、32、40、48 和 56 px，与相同级别的按钮一致。输入框的高度与同一级别的按钮相同；尺寸会同时调整标签、文本、图标和提示内容。

在触控手机上，字段文本大小不得小于 16 px，以防止 iOS Safari 在获取焦点时放大页面；行高和字段高度保持与字体大小的阶梯关系。该规则适用于框架中的所有字段及其页面上的 `input`、`textarea` 和 `select`。

:::example {id="components/inputs/sizes" label="文本框的尺寸"}
:::

### 宽度

`sf-field--width-short`、`sf-field--width-medium`、`sf-field--width-long` · [参考](#类名)

字段的宽度由其对应的内容决定：`short`为20 个字符（日期、数字、代码），`medium`为28 个字符（姓名、电话），`long`为44 个字符（路径、邮箱、地址）。字段的类设置在字段根节点上（`.sf-input`）：字段宽度不超过该级台阶的宽度，也不超过其容器的宽度。字符数量根据文本大小、密度和手机设备进行调整：文本为 16、140、196 和 308 px 时，分别对应 160、224 和 352 px 的宽度，在紧凑密度和手机设备上。没有类时，字段将占据容器的全部宽度。智能组件 `sf-input` 通过设置 `width="short | medium | long"` 写入相同的类，因此宽度与第一帧保持一致。

:::example {id="components/inputs/width" label="值域的宽度"}
:::

### 值的类型

类型设置原生属性 `type`: `text`, `email`, `password`, `search`, `tel` 或 `url`。与 `autocomplete` 和 `inputmode` 一起，它决定了手机上的键盘和自动填充提示；字段的外观不会因类型而改变。

:::example {id="components/inputs/types" label="邮箱、密码、搜索和电话输入框"}
:::

### 组成

标签文字是必填的。星号 `sf-input-required` 表示必填字段，并对辅助技术隐藏：必填性通过 `required` 传递给 input，而星号则由脚本自动设置。在 input 前添加的图标 `sf-icon` 说明了该字段的用途。国家代码（如“+7”、“https://”）前的文本放入 `sf-input-start`，其后的文本（如单位或货币）放入 `sf-input-text` 内部的 `sf-input-right`：两者均以说明文字的颜色绘制，而非值的颜色。字段末尾的组合键位是 `sf-input-shortcut`。框尾的 `sf-icon sf-icon-hint` 是提示图标，其容器为 `sf-input-hint`。字段下方的持续说明是 `sf-input-hint-text-wrap`。

边框的圆角由 `sf-input--radius-rounded`（完全圆角边，图标保持原间距）和 `sf-input--radius-square`（直角）设置。

:::example {id="components/inputs/composition" label="组成"}
:::

### 字符计数器

计数器位于字段下方行的末尾：该行由 `sf-input-message` 收集，其中包含说明 `sf-input-hint-text-wrap` 和计数器 `sf-input-count`，数字宽度一致。对播报员可见的计数器对播报员隐藏（`aria-hidden="true"`）；对播报员而言，数字位数写入不可见的 `sf-input-count-said` 中，紧接在外壳之后写入 `aria-live="polite"`。智能字段会自动更新它，其在布局中由您的脚本完成。当文本长度超过限制时，请将外壳设置为 `sf-input--over` 并附加 `error`：第一个将计数器用错误颜色着色，第二个为错误添加边框。智能字段会自动设置这两个类。

:::example {id="components/inputs/counter" label="字符计数器"}
:::

### 遮罩

`data-mask="true"` 在 `label.sf-input` 或其 input 上启用掩码，模板设定为 `data-mask-pattern`，完整配置则位于 `data-mask-options`（`{"mask": "+{7}(000)000-00-00"}`）。input 的设置优先于外壳设置，而 `data-mask-options` 优先于 `data-mask-pattern`。

该模板的读法是：

- `0`为数字，`a`为字母，`*`为任意符号；
- `{…}`为不变部分，它构成值的含义：`+{7}` 表示 `+7`，且去掩码后的值以 `7` 开头；
- `\` 屏蔽下一个符号；任何其他符号均为常量部分，仅用于显示，不参与值计算；
- `[` 和 `]` 被采纳且不被考虑：只要掩码是懒惰的，任何位置都是可选的。

`data-mask-lazy="false"` 直接显示整个模板，而 `data-mask-placeholder-char` 定义空位符号（`_`）。数字掩码为 `{"mask": "Number"}`，配置参数为 `scale`（小数位数，默认为 2），`radix`（默认值为 `,`），`thousandsSeparator`，`signed`，`min`，`max`，`padFractionalZeros` 和 `normalizeZeros`：输入时数字会分组，离开字段时将限制在范围内并用零填充。

面具不能替代合适的`type`，原生和服务器端的验证。

:::example {id="components/inputs/mask" label="带面具的手机"}
:::

### 带有标签文字说明的字段

点击时的说明为在标签旁显示 [「?」](/zh-hans/smart/feedback/help-mark/)。在 `<label>` 中，该符号将成为控件元素，点击标签将显示说明而非跳转到字段。因此，该字段的外壳为 `<div class="sf-input">`，标签为 `<label for>`（带有类 `sf-input-text`），而符号则位于 `sf-input-label` 处。

脚本会自动仅查找 `label.sf-input`，因此在 `sf-loader-ready` 之后调用 `SF.Input.setState(外壳, {})` 来绑定 `div` 包装层：它将把 `aria-labelledby` 和 `aria-describedby` 传递给字段，并在相同时间显示错误。请直接传递整个包装层：元素在 `div` 内部的函数不会提升到包装层。该字段不会获得掩码。

:::example {id="components/inputs/help-mark" label="标签旁带问号的字段"}
:::

### 操作按钮区域

字段后面的“复制”“刷新”和“删除”等按钮与字段位于同一行，并使用相同的尺寸级别。例如 `sf-input--size-1` 字段搭配 1 级按钮。`flex flex-wrap items-cross-end gap-1` 行可以换行，带 `grow basis-60` 的字段从行宽的一部分开始并可随空间扩展。按钮放在同一个 `flex gap-1` 组内，因此空间不足时会一起移到字段下方。使用 `items-cross-end` 可将按钮与字段的底边对齐，而非与标签对齐。

:::example {id="components/inputs/with-actions" label="带操作按钮的 API 密钥"}
:::

## 状态

状态设置原生 input 属性；外壳类仅在出错时需要。组件的悬停和点击行为由其自身处理。

### 禁用

原生 `disabled` 会淡化边框、文本和标签；字段不会获得焦点，也不会随表单提交。

:::example {id="components/inputs/state-disabled" label="两种类型字段均不可用"}
:::

### 只读

原生 `readonly` 保持焦点区域的原始状态，并允许选中和复制值；该值会随表单一同提交。两种模式下该字段均无底边，边框更浅（`--sf-outline-variant`）：字段看起来并非输入区域。鼠标悬停或点击均不会产生变化。

:::example {id="components/inputs/state-readonly" label="只读"}
:::

### 错误

类 `error` 在外壳和 input 上会将边框和提示文字设置为错误颜色。错误文本请放入带有 `data-field-message="error"` 的提示中：脚本将标记字段 `aria-invalid="true"` 并通过 `aria-errormessage` 发送消息。

:::example {id="components/inputs/state-error" label="同时存在错误的两种情况字段"}
:::

### 焦点

点击鼠标或按 Tab 键时，焦点效果一致：输入框边框变为焦点色，宽度为 2 px，向内扩展，外部无环形边框，因此可滚动容器不会裁剪该边框，相邻元素也不会偏移。带填充背景的输入框在获得焦点时，背景会显示为表面背景，与带边框的输入框一致。请点击示例输入框或使用 Tab 键切换至该输入框。

:::example {id="components/inputs/state-focus" label="处于焦点的字段"}
:::

## 无障碍

- 可见标签是必需的：脚本会将其与字段关联。在紧凑面板中，若无可见标签，请设置 `aria-label` 至 input。
- 框内的图标为装饰性，获取 `aria-hidden="true"`；其含义通过标签文字和提示传达。
- 请以文字形式报告错误，说明如何修正该值：仅一个颜色是不够的。
- 不要将 `<label>` 按钮置于其中，该按钮的点击操作不应使焦点转移到输入框中。
- 在强制颜色模式下，焦点环将使用系统颜色绘制。图标位于开头，文字位于结尾，其顺序遵循布局顺序；在从右向左书写时，两者位置将互换。

## JavaScript

`SF.Input.setState(target, state)` 修改字段状态：`target`为外壳 `label.sf-input` 或其内部任何元素，而外壳的 `div` 则指外壳本身。字段状态：`value`，`disabled`，`error`（或 `invalid`）和 `errorMessage`。`value` 还会修改与 `readonly` 相关的字段：人无法控制它，但代码可以。脚本将在提示中写入错误信息，并在无提示时创建提示；空字符串将清除提示，而之前提示的文本则在应用中恢复。在 `value` 修改后，字段将触发冒泡事件 `input`。

在示例中，页面会验证地址并将在字段提示中显示错误，而第二按钮会通过代码更改值。

:::example {id="components/inputs/set-state" label="字段状态来自代码" preview=sandbox log="input" log_open=false}
:::

该函数在内部没有 input 时返回 `false`。

组件注册类 `Inputs`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。注册完成后，`SF.Loader.ready('Inputs', callback)` 会传入该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: '工作邮箱', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

参数：`label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` 或 `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (或 `invalid`) 与 `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon`, `mask` 一起配合 `maskPattern` 或 `maskOptions`。默认类会将该字段设为必填，并设置标签文字 `Label` 和占位符 `placeholder`：请明确指定 `label`, `required` 和 `placeholder`。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-input` |
| 组成部分 | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| 修饰类 | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| 尺寸 | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-input`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-input-background-color` | 输入字段在正常状态下填充；在聚焦、错误和不可访问状态下有各自的处理。 | `var(--sf-transparent)`；取决于外观。 |
| `--sf-input-border-color` | 字段区域在默认状态下的边框。 | `var(--sf-outline)`；取决于外观。 |
| `--sf-input-color` | 输入文本的颜色。 | `inherit` |
| `--sf-input-radius` | 边框的圆角。 | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | 沿行轴内容前后字段的内边距。 | `calc(var(--sf-space-1) - var(--sf-px))`；取决于尺寸。 |
| `--sf-input-padding-block` | 内容上方和下方的字段内部边距。 | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`；取决于尺寸。 |
| `--sf-input-invalid-border-color` | 错误时的字段框（带边框的视图）。 | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-input`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--filled`：`var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | 未指定，由修饰类设置，例如 `.sf-input.error.sf-input--bordered .sf-input-field`：`var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-field`：`var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | 未指定，由修饰类设置，例如 `.sf-input.error.sf-input--bordered .sf-input-field`：`var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-field`：`var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-field`：`var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-field`：`var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-field`：`var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | 未指定，由修饰类设置，例如 `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`：`none` | `box-shadow` |
| `--sf-input-field--line-color` | 未指定，由修饰类设置，例如 `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`：`var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field`：`var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field`：`var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field`：`var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field`：`var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-hint`：`transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-hint-text-wrap`：`transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--bordered .sf-input-hint-text-wrap`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`：`var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-field input`：`transparent` | `background-color` |
| `--sf-input-input--color` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--bordered input`：`var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 input`：`var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 input`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 input`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field input`：`var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field input`：`var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-label`：`transparent` | `background-color` |
| `--sf-input-label--gap` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-label`：`var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-label`：`var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-left`：`transparent` | `background-color` |
| `--sf-input-placeholder--color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-field input::-webkit-input-placeholder`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-field input::-webkit-input-placeholder`：`var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-required`：`var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-required`：`var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-required`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-required`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-required`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-right`：`transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-right`：`var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-right`：`var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-text`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-input .sf-input-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | 未指定，由修饰类设置，例如 `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`：`var(--sf-text-height-1/3)` | `line-height` |

## 另请参阅

- [多行文本框](/zh-hans/components/forms/textarea/)
- [数量](/zh-hans/components/forms/quantity/)
- [文本输入框为智能组件](/zh-hans/smart/forms/inputs/)
