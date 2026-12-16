---
title: "复选框"
description: "包含独立参数或从列表中选择多个值。"
profile: reference
---

# 复选框

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

开关用于启用独立参数或从列表中选择多个值。对于互斥选项中的单选，使用 [单选按钮](/zh-hans/components/forms/radio/)；对于即时启用设置，则使用 [切换开关](/zh-hans/components/forms/switch/)。

## 示例

:::example {id="components/checkbox/overview" label="带有标签的开关"}
:::

## 标记结构

上方示例展示了最小的结构。各部分嵌套关系如下：`label.sf-checkbox` → `sf-checkbox-box` 与 `<input type="checkbox">` 和 `sf-icon` → `sf-checkbox-container` 并带有附注。

- 外壳为`<label class="sf-checkbox">`：它提供了一个直观的名称和可点击区域。组件脚本会根据 `label.sf-checkbox` 查找复选框。
- 原生 `<input type="checkbox">`为源自 `name`、`value`、`checked`、`disabled`，支持焦点和表单提交。它直接继承自 `sf-checkbox-box`：CSS 仅隐藏此类 input，其他位置仍保留为浏览器可见的复选框。
- `sf-icon` 输入之后绘制标记：脚本向其中写入 `check` 用于已标记状态，`remove` 用于混合状态。没有它，指示器为空。
- 文本为在 `sf-checkbox-container`：标签文字 `sf-checkbox-label` 在 `sf-checkbox-top` 内或直接在容器中，说明为`sf-checkbox-description`。

## 变体

### 尺寸

`sf-checkbox--size-1/2`、`sf-checkbox--size-1`、`sf-checkbox--size-2` · [参考](#类名)

三步为`sf-checkbox--size-1/2`、`sf-checkbox--size-1` 和 `sf-checkbox--size-2`，与表单字段、单选按钮和切换按钮相同。尺寸会同时改变指示器、标签和说明。采用与同一表单中的字段和按钮相同的步长；在列表中，复选框采用列表的尺寸。

:::example {id="components/checkbox/sizes" label="旗帜的尺寸"}
:::

### 组成

标签文字是必需的：它为字段提供一个无障碍名称。说明部分添加了 `sf-checkbox-description`。提示通过 [“?”](/zh-hans/smart/feedback/help-mark/) `sf-help-mark` 在 `sf-checkbox-top` 处置于标签文字旁：这是一个独立的按钮，点击它会弹出提示，但不会打上标记。标签文字中的简单图标 `sf-icon` 无法触发提示。组件脚本会自动将标签文字和说明与 input（`aria-labelledby` 和 `aria-describedby`）关联；`id` 您所设置的，它将予以保存。

:::example {id="components/checkbox/composition" label="标签、说明与图标"}
:::

### 指示器位置

指示器的位置定义了 `<label>` 内部两部分的顺序。在行首，指示器采用常规形式；在行尾，则为设置行，其中这种组合在整个界面中保持一致。

:::example {id="components/checkbox/position" label="指示器位置"}
:::

## 状态

所有状态由原生 input 控制；外壳上仅在出错时需要类。组件的悬停和点击行为由其自身处理。

### 已标记

原生 `checked` 将指示器填充为主色并设置标记。

:::example {id="components/checkbox/state-checked" label="未标记和已标记" preview=sandbox}
:::

### 混合的

混合状态表示选择了子选项的一部分：指示器显示一条线而非标记。不存在具有此类行为的 HTML 属性，它也不会生成第三个发送值。该状态由属性 `input.indeterminate = true` 或属性 `data-indeterminate` 设置，组件脚本在加载时会将其一次传递到属性中；之后通过 JavaScript 修改状态。

:::example {id="components/checkbox/state-indeterminate" label="混合的"}
:::

### 禁用

原生 `disabled` 会抑制标签在任何状态（包括混合状态）下的指示器和文本；复选框不会获得焦点，也不会随表单提交。

:::example {id="components/checkbox/state-disabled" label="不可用的复选框"}
:::

### 错误

类 `error` 在外壳上将指示器边框染成错误颜色。错误文本放入说明中：脚本会将其与 input 自动关联。输入获取 `aria-invalid="true"`。

:::example {id="components/checkbox/state-error" label="带错误的标志"}
:::

### 焦点

按 Tab 键切换时，指示器会获得焦点环（依据 `:focus-visible`）。在示例中，焦点以 `focus-visible` 类的形式显示在 input 元素上，该 CSS 组件会与 `:focus-visible` 一同读取。

:::example {id="components/checkbox/state-focus" label="聚焦状态的开关"}
:::

## 无障碍

- 可见的标签文字位于与 input 相同的 `<label>` 内。
- 将复选框组包裹在 `<fieldset>` 与 `<legend>` 中：图例会说明总体问题，并指出可以多选。每组复选框会发送自身的值。
- 请以文本形式报告错误：单色不足。
- 未经充分理由，请勿预先勾选选项。
- 切换按钮通过空格键触发；可见焦点会绘制组件。
- 指示器位于行首的逻辑起始位置，并在从右向左书写时镜像显示。

:::example {id="components/checkbox/group" label="复选框组"}
:::

类标志为文本行：组内行间距定义容器。符合标准的组（在 `1` 规格下为 40，带说明为 60，紧凑区域为 32）——[从选项中选择](/zh-hans/smart/forms/input-choice/) `sf-input-choice` 与 `appearance="list"` 或智能开关。

## JavaScript

`SF.Checkbox.setState(input, state)` 修改原生开关状态并重新绘制指示器：

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

该函数仅接受 `<input type="checkbox">` 和字段 `checked`、`indeterminate`、`disabled`；对于其他元素，它返回 `false`。该函数不会触发 `change` 事件：值变更后，应用会自动发送相应事件并更新其数据模型。

组件注册类 `Checkbox`，该类从参数中收集标志。`SF.Loader` 在 `sf-loader-init` 事件于 `window` 时出现；`SF.Loader.ready('Checkbox', callback)` 在类注册时传递该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: '获取更新', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

参数：`title`, `description`, `help`（提示图标名称），`size`（`1/2`, `1`, `2`），`name`, `value`, `checked`, `disabled`, `indeterminate`。`attrs` 被传递给 input，来自 `attrs.class` 的类被应用到外壳上。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-checkbox` |
| 组成部分 | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| 尺寸 | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-checkbox`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-checkbox-background-color` | 无标记的正方形填充；有标记的、错误的和不可用的——各自独立。 | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | 方形边框无标记；有标记时，鼠标悬停、错误和不可用状态——各自独立。 | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | 正方形四边的边框厚度。 | `var(--sf-px)` |
| `--sf-checkbox-radius` | 正方形的角圆角。 | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | 正方形的宽度和高度。 | `var(--sf-text-height-1)`；取决于尺寸。 |
| `--sf-checkbox-gap` | 正方形与标签之间的间距：行内间距，--sf-space-1/2 在任意尺寸下（12；在紧凑模式和手机上为 8）。 | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | 方形被选中、处于未确定状态或被点击时的填充和边框；错误或关闭状态有各自的样式。 | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | 错误时的方框边框。 | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-checkbox`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | 未指定，由修饰类设置，例如 `.sf-checkbox--size-1/2`：`var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-box`：`var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-box`：`var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-box`：`var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-box`：`var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-box`：`var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-box`：`var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-box`：`var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | 未指定，由修饰类设置，例如 `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`：`none` | `box-shadow` |
| `--sf-checkbox-box--height` | 未指定，由修饰类设置，例如 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`：`var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | 未指定，由修饰类设置，例如 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`：`var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-container`：`transparent` | `background-color` |
| `--sf-checkbox-description--color` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-description`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-description`：`var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | 未指定，由修饰类设置，例如 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`：`var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-description`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | 未指定，由修饰类设置，例如 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`：`var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-label`：`transparent` | `background-color` |
| `--sf-checkbox-label--color` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-label`：`var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-label`：`var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | 未指定，由修饰类设置，例如 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-label`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | 未指定，由修饰类设置，例如 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-top`：`transparent` | `background-color` |
| `--sf-checkbox-top--gap` | 未指定，由修饰类设置，例如 `.sf-checkbox .sf-checkbox-top`：`var(--sf-space-1/4)` | `gap` |

## 另请参阅

- [单选按钮](/zh-hans/components/forms/radio/)
- [开关](/zh-hans/components/forms/switch/)
- [开关为智能组件](/zh-hans/smart/forms/checkbox/)
