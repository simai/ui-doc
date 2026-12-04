---
title: "多行文本框"
description: "接受评论、描述或其他文本的多行输入。"
profile: reference
---

# 多行文本框

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

多行字段接受评论、说明或其他自由文本，并支持换行。对于单行短文本，请使用 [输入字段](/zh-hans/components/forms/inputs/)。

## 示例

:::example {id="components/textarea/overview" label="带有提示的评论字段"}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系如下：`label.sf-textarea` → 标签文字 `sf-textarea-label`，原生组件 `<textarea>` 和提示 `sf-textarea-hint-text-wrap`。

- 外壳为`<label class="sf-textarea">` 与尺寸类和类型类（`sf-textarea--bordered` 或 `sf-textarea--filled`）以及工具 `flex flex-col`。组件脚本根据 `label.sf-textarea` 查找字段。
- 标签文字为`sf-textarea-text` 内部位于 `sf-textarea-label`。脚本通过 `aria-labelledby` 将其与字段关联，通过 `aria-describedby` 将其与提示关联，并在字段不存在时向字段提供 `id`。
- 原生 `<textarea>` 存储值，`name`，`rows`，`maxlength`，`minlength`，`placeholder`，`autocomplete`，`inputmode`，`spellcheck` 和 `wrap`；浏览器会检查并发送它，无需额外代码。可见行数由 `rows` 设置。
- 提示可选。占位符不会替代标签：输入时它会消失。

## 变体

### 外观

`sf-textarea--bordered`、`sf-textarea--filled` · [参考](#类名)

`sf-textarea--bordered` 用细边线分隔字段——用于页面背景上的形式。`sf-textarea--filled` 用色调表面分隔——用于卡片内部的密集形式。当焦点位于带填充的字段内时，该字段将获得表面背景，如同带有边界的字段。各视图的行为和状态一致；每种形式中仅保留一个视图。

:::example {id="components/textarea/variants" label="带边框和填充的字段"}
:::

### 无边框

`sf-textarea--flush` · [参考](#类名)

`sf-textarea--flush` 用于复合控件内部，例如消息输入栏。整个控件统一绘制边框、背景、阴影和焦点环。内部文本框自身没有边框、背景、阴影、圆角、水平内边距、缩放手柄或焦点环，在悬停和按下时同样如此。其上下内边距等于有边框字段的内边距与边框宽度之和，使文字与同尺寸的输入框、按钮对齐，单行高度也与它们一致。通过 `data-auto-grow`、`data-min-rows`、`data-max-rows` 随文字调整高度的用法与其他外观相同。

焦点会显示一个复合块：通过 `:has(:focus-visible)` 为其设置轮廓，如示例所示——焦点字段本身不会绘制。字段需要一个无障碍名称：可见的标签或 `aria-label`。文本周围的间距由块控制；`--sf-textarea-padding-block` 和 `--sf-textarea-padding-inline` 仍然会改变字段本身的缩进。

:::example {id="components/textarea/flush" label="无边框"}
:::

### 尺寸

`sf-textarea--size-1/3`、`sf-textarea--size-1/2`、`sf-textarea--size-1`、`sf-textarea--size-2`、`sf-textarea--size-3` · [参考](#类名)

五级——`sf-textarea--size-1/3`、`sf-textarea--size-1/2`、`sf-textarea--size-1`、`sf-textarea--size-2` 和 `sf-textarea--size-3`，与输入框和按钮一致：单行输入框的高度等于同级输入框的高度（在电脑上为 28、32、40、48 和 56 px）。该尺寸会同时影响标签、文本、提示信息和边距。请使用相同表单的输入框和按钮的层级。

在触控手机上，字段文本大小不得小于 16 px，以防止 iOS Safari 在获取焦点时放大页面；行高和字段高度保持与字体大小的阶梯关系。该规则适用于框架中的所有字段及其页面上的 `input`、`textarea` 和 `select`。

:::example {id="components/textarea/sizes" label="多行字段的尺寸"}
:::

### 宽度

`sf-field--width-short`、`sf-field--width-medium`、`sf-field--width-long` · [参考](#类名)

字段的宽度由其对应的内容决定：`short`为20 个字符（日期、数字、代码），`medium`为28 个字符（姓名、电话），`long`为44 个字符（路径、邮箱、地址）。字段的类设置在字段根节点上（`.sf-textarea`）：字段宽度不超过该级台阶的宽度，也不超过其容器的宽度。字符数量根据文本大小、密度和手机设备进行调整：文本为 16、140、196 和 308 px 时，分别对应 160、224 和 352 px 的宽度，在紧凑密度和手机设备上。没有类时，字段将占据容器的全部宽度。智能组件 `sf-input-textarea` 通过设置 `width="short | medium | long"` 写入相同的类，因此宽度与第一帧保持一致。

:::example {id="components/textarea/width" label="多行字段宽度"}
:::

### 组成

标签文字是必填的。标签文字中的星号 `sf-textarea-required` 表示必填字段，并对辅助技术隐藏：必填性通过将属性 `required` 绑定到 `<textarea>` 来传递。如果标签文字中存在星号，脚本将自动设置 `required`。字段旁的固定提示为 `sf-textarea-hint-text-wrap`。

:::example {id="components/textarea/composition" label="组成"}
:::

### 大小调整

`sf-textarea--resize` · [参考](#类名)

默认情况下，该字段没有手柄：在表单中，字段会随文本增长而自动扩展（参见「根据文本高度」）。`sf-textarea--resize` 为字段添加手柄，使其可按高度拉伸——仅适用于固定高度的字段，且仅在用户请求时。在触控屏幕上，永远不会有手柄：手指无法触及几像素的角落。

:::example {id="components/textarea/resize" label="大小变化模式"}
:::

### 按文本高度

`sf-textarea--auto-grow` · [参考](#类名)

在 `<textarea>` 上设置 `data-auto-grow`（或在根元素上添加 `sf-textarea--auto-grow` 类），可使字段高度根据内容自动调整。`data-min-rows`（默认为 1）和 `data-max-rows`（省略时没有上限）限制行数。达到上限后可在字段内滚动；删除文字后字段会缩小。第一行的总高度与同尺寸单行输入框相同，之后每增加一行就增加一个对应的正文行高。此模式下不支持手动调整高度，使用 `Enter` 换行。在脚本中通过 `autoGrow`、`minRows` 和 `maxRows` 配置相同的行为。

:::example {id="components/textarea/auto-grow" label="按文本高度"}
:::

### 字符计数器

`sf-textarea--over` · [参考](#类名)

计数器位于字段下方一行的行末。`sf-textarea-message` 组成该行，包含说明 `sf-textarea-hint-text-wrap` 和采用等宽数字的计数器 `sf-textarea-count`。可见计数器对屏幕阅读器隐藏。在外层容器后紧跟带 `aria-live="polite"` 的隐藏 `sf-textarea-count-said`，以播报字符数。文字超出上限时，为容器同时设置 `sf-textarea--over` 和 `error`：前者使计数器使用错误色，后者显示错误边框。智能输入框会在输入量达到上限的 80% 时自动显示计数器，超出上限时设置这两个类。

:::example {id="components/textarea/counter" label="字符计数器"}
:::

### 代码

`sf-textarea--code` · [参考](#类名)

`sf-textarea--code` 使用等宽字体编写文本，不进行换行：长字符串会在字段内水平滚动。类不关闭拼写检查——请添加 `<textarea>` 属性 `spellcheck="false"`。

:::example {id="components/textarea/code" label="代码字段"}
:::

### 遮罩

掩码仅适用于罕见的多行格式。`data-mask="true"` 和 `data-mask-pattern` 在 `<textarea>` 中包含它：`0` 在模板中——数字，其他字符，包括换行符 `&#10;`，掩码会自动插入。对于自由文本，无需掩码。

:::example {id="components/textarea/mask" label="两行掩码字段"}
:::

## 状态

状态定义原生属性 `<textarea>`；外壳类仅在错误时需要。组件悬停时自动显示。

### 禁用

原生 `disabled` 会淡化字段和文本；字段不会获得焦点，也不会随表单提交。

:::example {id="components/textarea/state-disabled" label="两种类型字段均不可用"}
:::

### 只读

原生 `readonly` 保持焦点字段状态，并可选中和复制文本；其值会随表单一同提交。两种模式下该字段均无底纹，边框颜色更浅（`--sf-outline-variant`），鼠标悬停不会改变外观。

:::example {id="components/textarea/state-readonly" label="只读"}
:::

### 错误

类 `error` 在外壳和 `<textarea>` 上会将边界和提示框染成错误颜色。错误文本放置在带有 `data-field-message="error"` 的提示中：脚本将标记字段 `aria-invalid="true"` 并通过 `aria-errormessage` 发出通知。

:::example {id="components/textarea/state-error" label="同时存在错误的两种情况字段"}
:::

### 焦点

点击鼠标或按 Tab 键时焦点效果一致：输入框的边框会变为焦点色，且边框厚度为 2 px 向内，外部无环形边框。带有填充背景的输入框在获得焦点时，其背景会显示为表面背景，与带有边框的输入框一致。请点击示例输入框或使用 Tab 键切换至该输入框。

:::example {id="components/textarea/state-focus" label="处于焦点的字段"}
:::

## 无障碍

- 可见标签文字是必需的：脚本会将其与字段关联。如果未提供标签文字，请设置 `aria-label`为`<textarea>`。
- 脚本通过 `aria-describedby` 与字段关联；错误提示应表述为说明如何修正该值。
- 长度限制应在提示中显示，而不仅通过 `maxlength`：浏览器会静默截断输入。
- 请以文本形式报告错误：单色不足。在强制颜色模式下，焦点环将使用系统颜色绘制。
- Enter键换行，而不是提交表单。

## JavaScript

`SF.Textarea.setState(target, state)` 修改字段状态：`target`为外壳或其内部的任意元素。字段状态：`value`, `disabled`, `error`（或 `invalid`）和 `errorMessage`。脚本将错误信息写入提示，并在无提示时创建提示；空字符串将清除提示，而之前的提示文本将在应用中恢复。在更改 `value` 后，字段将收到事件 `input`。

在示例中，页面在提交时会检查评论长度，并在文本达到足够长度时移除错误。

:::example {id="components/textarea/set-state" label="错误代码" preview=sandbox}
:::

该函数在内部没有 `<textarea>` 时返回 `false`。

组件注册类 `Textarea`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。注册完成后，`SF.Loader.ready('Textarea', callback)` 会传入该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: '备注', name: 'comment', required: false, placeholder: '', hint: '直到 500 符号', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

参数：`label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` 或 `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (或 `invalid`) 与 `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap`, `mask` 一起搭配使用，搭配 `maskPattern` 或 `maskOptions`。若无参数，该字段非必填；若无标签文字且无字段内提示：请设置 `label`，而 `required` 和 `placeholder` 则在需要时设置。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-textarea` |
| 组成部分 | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| 修饰类 | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| 尺寸 | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-textarea`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-textarea-background-color` | 空闲时填充字段；聚焦、阅读、错误及不可用状态时，单独处理。 | `var(--sf-transparent)`；取决于外观。 |
| `--sf-textarea-border-color` | 字段区域在默认状态下的边框。 | `var(--sf-outline)`；取决于外观。 |
| `--sf-textarea-color` | 输入文本的颜色；对于不可访问的元素，使用属性指定的颜色。 | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | 边框的圆角。 | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | 文本前后在字段内的边距。 | `calc(var(--sf-space-1) - var(--sf-px))`；取决于尺寸。 |
| `--sf-textarea-padding-block` | 字段内文本顶部和底部的内边距。 | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`；取决于尺寸。 |
| `--sf-textarea-invalid-border-color` | 错误时的字段框（带边框的视图）。 | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-textarea`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | 未指定，由修饰类设置，例如 `.sf-textarea textarea`：`max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--filled`：`var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--auto-grow textarea[rows]`：`calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | 未指定，由修饰类设置，例如 `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`：`var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-hint-text-wrap`：`transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`：`var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-label`：`transparent` | `background-color` |
| `--sf-textarea-label--gap` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-label`：`var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | 未指定，由修饰类设置，例如 `.sf-textarea textarea::-webkit-input-placeholder`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | 未指定，由修饰类设置，例如 `.sf-textarea textarea::-webkit-input-placeholder`：`var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-required`：`var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-required`：`var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-required`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-text`：`var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-textarea .sf-textarea-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--bordered textarea`：`var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | 未指定，由修饰类设置，例如 `.sf-textarea textarea`：`var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--bordered textarea`：`var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-textarea textarea`：`var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-textarea textarea`：`var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-textarea textarea`：`var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-textarea textarea`：`var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | 未指定，由修饰类设置，例如 `.sf-textarea textarea:not(:disabled):not(.disabled):focus`：`none` | `box-shadow` |
| `--sf-textarea-textarea--color` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--bordered textarea`：`var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`：`var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | 未指定，由修饰类设置，例如 `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`：`var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`：`var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 textarea`：`var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 textarea`：`var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 textarea`：`var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | 未指定，由修饰类设置，例如 `.sf-textarea.sf-textarea--size-1 textarea`：`var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## 另请参阅

- [输入框](/zh-hans/components/forms/inputs/)
- [多行文本框智能组件](/zh-hans/smart/forms/textarea/)
