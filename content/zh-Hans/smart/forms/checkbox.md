---
title: "复选框"
description: "可勾选一个或多个相互独立的选项，勾选的值随表单提交。"
---

# 复选框

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

每个复选框都可以单独勾选或取消勾选。需要从多个选项中选一项时，使用[单选按钮](/zh-hans/smart/forms/radio/)；要让设置立即生效时，使用[开关](/zh-hans/smart/forms/switch/)。

用 CSS 类实现同样的效果，请参阅[复选框](/zh-hans/components/forms/checkbox/)。`<sf-checkbox>` 根据属性生成相应的标记。

## 示例

:::example {id="smart-components/checkbox/overview" label="效果" preview=sandbox log="change" log_console=true log_open=false}
:::

## 标记

为复选框提供选项标签。若用于表单，还要指定字段名称和值。

```html
<sf-checkbox name="terms" value="accepted" label="我接受条款"></sf-checkbox>
```

`label` 是用户可见的选项名称。没有可见标签时，例如表格中的行选择框，请用 `aria-label` 指定无障碍名称。要使用标记而非纯文本，可将内容放入 `label` 和 `description` 同名插槽。

## 变体

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 可取三个尺寸档位：`1/2`、`1` 和 `2`。

:::example {id="smart-components/checkbox/sizes" label="旗帜的尺寸"}
:::

### 组成

`description`、`help` · [属性参考](#属性)

`description` 是标签下方的说明。选项名称、说明和复选框位于同一个 `<label>` 内，点击文字也会切换勾选状态。`help` 在名称后添加问号按钮，点击即可查看补充说明。按钮的无障碍名称根据选项标签生成，如“详细信息：…”。

:::example {id="smart-components/checkbox/composition" label="标签、说明与帮助按钮"}
:::

### 指示器位置

`position` · 默认值 `start` · [属性参考](#属性)

`position="end"` 将复选框放在文字之后的行末，默认值 `start` 将其放在行首。

:::example {id="smart-components/checkbox/position" label="指示器位置"}
:::

## 状态

### 已勾选

`checked`、`indeterminate` · [属性参考](#属性)

`checked` 表示已勾选。元素的 `checked` 和 `indeterminate` 属性会随复选框的状态更新。

:::example {id="smart-components/checkbox/state-checked" label="未标记和已标记"}
:::

### 部分选中

`controls`、`indeterminate` · [属性参考](#属性)

在父复选框的 `controls` 中填写子复选框的 ID，以空格分隔。父复选框自动计算状态：全部勾选时为已勾选，仅部分勾选时为部分选中，全部未勾选时为空。点击可全部勾选，若已全部勾选则全部取消。每个发生变化的子复选框都会发出 `change`，无需额外的页面代码。

对于未设置 `controls` 的复选框，`indeterminate` 仅改变外观，不会改变值，点击后该状态即被清除。

:::example {id="smart-components/checkbox/select-all" label="部分选中"}
:::

### 已禁用

`disabled` · [属性参考](#属性)

无论当前是否勾选，`disabled` 都会禁用该复选框。

:::example {id="smart-components/checkbox/state-disabled" label="不可用的复选框"}
:::

### 错误

`invalid` · [属性参考](#属性)

`invalid` 显示错误状态，并在内部复选框上设置 `aria-invalid`。组件不会自动提供错误文本。可将错误说明放在选项组旁，并用 `aria-describedby` 关联。

:::example {id="smart-components/checkbox/state-error" label="带错误的标志"}
:::

## 行为

### 选项组

将相关的复选框放入 `<fieldset>`：共同的问题写在 `<legend>` 中，每个复选框保留自己的名称。组内复选框使用相同的 `name`（示例中为 `notifications[]`），提交表单时会把选中的值收集成一个列表。勾选选项并点击“保存”：日志会显示随表单发送的列表。

:::example {id="smart-components/checkbox/group" label="表单中的复选框组" preview=sandbox log_console=true log_open=false}
:::

### 表单中的值

`<sf-checkbox>` 内部是原生 `<input type="checkbox">`，会接收 `name` 和 `value`。勾选的值会自动出现在 `FormData` 及提交的数据中。未设置 `value` 时，它与原生复选框一样提交 `on`。重置表单会恢复标记中 `checked` 指定的初始状态。

### 通过代码设置状态与事件

用户切换选项时，内部复选框发出原生 `change` 事件，经过 `<sf-checkbox>` 向上冒泡。事件不带 `detail`。可通过 `event.target.checked` 或 `isChecked()` 读取状态。

`setChecked()`、`setIndeterminate()` 和 `setDisabled()` 通过代码更改状态，不会发出 `change`。用 `SF.createAsync` 创建元素后，先将其插入页面并等待 `whenRendered()`，再调用这些方法。

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: '我接受条款',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

示例通过脚本创建复选框。用户勾选时，页面监听 `change` 并启用“继续”按钮。通过代码取消勾选时不会发出此事件，因此页面需要自行禁用按钮。

:::example {id="smart-components/checkbox/from-code" label="用脚本创建复选框" preview=sandbox log="change" log_open=false}
:::

## 无障碍

- 每个复选框都需要无障碍名称。可使用可见的 `label`，没有可见标签时使用 `aria-label`（例如表格中的行选择框）。名称会传递给内部复选框。
- 每个复选框都是独立的 `Tab` 停靠点。按 `Space` 可勾选或取消勾选，焦点指示显示在复选框上。
- 用 `<legend>` 写出整组的问题。屏幕阅读器会在第一个选项之前朗读它。
- 屏幕阅读器会将混合状态播报为“部分选中”。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 复选框尺寸，数值越大，复选框越大。 |
| `label` | 字符串 | 空 | — | — |
| `description` | 字符串 | 空 | — | — |
| `help` | 字符串 | 空 | — | 在标签末尾放置帮助按钮（sf-help-mark），与最后一个词的间距为 --sf-space-1/4。标签换行或指示器位于末尾时，按钮仍跟随最后一行。点击只会打开说明，不会改变复选框的状态。可在 help 插槽中放入自定义 sf-help-mark。 |
| `position` | 字符串 | `start` | `start`, `end` | 指示器相对于文字的逻辑位置。 |
| `controls` | 字符串 | 空 | — | 父复选框（C165 (2)）通过空格分隔的 ID 关联子复选框，格式与 `aria-controls` 相同。它跟踪子项的变化并据此显示全选、部分选中或未选。点击会勾选所有可修改的项；若这些项均已勾选，则取消勾选。发生变化的每一项都会发出 `change`。禁用项参与状态计算，但不会被修改。内部 `input` 接收 `aria-controls`。留空表示普通复选框。 |
| `disabled` | 布尔值 | 否 | — | — |
| `name` | 字符串 | 空 | — | — |
| `value` | 字符串 | `on` | — | 勾选时提交的值。未指定时，与原生复选框一样提交 "on"。 |
| `invalid` | 布尔值 | 否 | — | 以错误样式标记字段，并在原生输入框上设置 `aria-invalid`。 |
| `error-message` | 字符串 | 空 | — | 字段处于错误状态时，在下方用错误颜色显示原因，与同系列字段（`sf-input`、`sf-input-choice`）保持一致。这段文字是原生控件的无障碍描述。未设置 `invalid` 时不显示。 |
| `checked` | 布尔值 | 否 | — | — |
| `indeterminate` | 布尔值 | 否 | — | 用部分选中的外观表示一组相关选项的混合状态。 |
| `aria-label` | 字符串 | 空 | — | 没有可见标签时使用的无障碍名称。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `getInputElement()` | 对象或空值 | 返回内部复选框；若尚未渲染则返回 `null`。 |
| `isChecked()` | 布尔值 | 返回复选框是否已勾选。 |
| `setChecked(nextValue?: boolean\|string)` | 对象 | 勾选或取消勾选，返回元素本身。 |
| `setIndeterminate(nextValue?: boolean\|string)` | 对象 | 设置或清除部分选中状态，返回元素本身。 |
| `setDisabled(nextValue?: boolean\|string)` | 对象 | 禁用或重新启用复选框，返回元素本身。 |
| `setBooleanStateAttribute(name: string, value: boolean)` | 空 | value 为真时添加值为空的指定属性，否则移除该属性。 |
| `setState(nextState?: object)` | 对象 | 一次设置 `checked`、`indeterminate` 和 `disabled`；其余键写入元素属性。返回元素本身。 |
| `onChange(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `change` 事件，返回元素本身。 |
| `onFocus(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusin` 事件，返回元素本身。 |
| `onBlur(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusout` 事件，返回元素本身。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `null` | 勾选或取消勾选时触发。事件不带 `detail`。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-checkbox>`，契约 `smart.checkbox`，版本 `1.6.2` |
| 发行版本 | Framework 发行版 `ui-87018fb0417e` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 未提供占位内容。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为复选框。需要可见标签或 `aria-label`。按 `Tab` 聚焦，按空格键切换状态。 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## 另请参阅

- [单选按钮](/zh-hans/smart/forms/radio/)用于从多个选项中选择一个。
- [开关](/zh-hans/smart/forms/switch/)用于立即生效的设置。
- [基于 CSS 类的复选框](/zh-hans/components/forms/checkbox/)使用静态标记实现同一控件。
- 相关配方：[表单弹窗](/zh-hans/recipes/edit/dialog-form/)、[结账](/zh-hans/recipes/edit/checkout/)和[抽屉筛选器](/zh-hans/recipes/find/filter-drawer/)。
