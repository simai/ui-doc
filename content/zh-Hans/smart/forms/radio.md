---
title: "单选按钮"
description: "允许从可见的一组选项中选择一项，并随表单提交其值。"
---

# 单选按钮

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

单选按钮适合所有选项同时可见且互斥的情况。相互独立的选项应使用[复选框](/zh-hans/smart/forms/checkbox/)，较长的列表应使用[下拉列表](/zh-hans/smart/navigation/dropdown/)。

要用 CSS 类实现同样的效果，请参阅[单选按钮](/zh-hans/components/forms/radio/)。`<sf-radio>` 根据传入的属性生成标记。

## 示例

:::example {id="smart-components/radio/overview" label="效果" preview=sandbox log="change" log_console=true log_open=false}
:::

## 标记

单选按钮需要一个组内共用的名称，以及该选项自己的值和标签。

```html
<sf-radio name="publish" value="now" label="立即"></sf-radio>
```

`label` 是用户可见的选项名称，点击文字同样可以选中该项。也可在 `label` 和 `description` 同名插槽中使用标记。

## 变体

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 可取三个尺寸档位：`1/2`、`1` 和 `2`。

:::example {id="smart-components/radio/sizes" label="单选按钮的尺寸"}
:::

### 组成

`description`、`help` · [属性参考](#属性)

`description` 是标签下方的说明。`help` 在标签后添加问号按钮，用户可点击查看补充说明。按钮的无障碍名称根据选项标签生成，如“详细信息：…”。

:::example {id="smart-components/radio/composition" label="标签、说明与帮助按钮"}
:::

## 状态

### 已选

`checked`、`name` · [属性参考](#属性)

`checked` 表示已选中。选中一个单选按钮后，具有相同 `name` 的其他选项会取消选中。组内所有按钮的 `checked` 属性都与选择状态同步。

:::example {id="smart-components/radio/state-checked" label="未选择和已选择"}
:::

### 禁用

`disabled` · [属性参考](#属性)

`disabled` 禁用该选项。

:::example {id="smart-components/radio/state-disabled" label="不可用的单选按钮"}
:::

### 错误

`invalid` · [属性参考](#属性)

`invalid` 仅以颜色提示错误，并在内部单选按钮上设置 `aria-invalid`。请在组旁提供错误说明。

:::example {id="smart-components/radio/state-error" label="有错误的选项组"}
:::

## 行为

### 分组与值

同一表单中具有相同 `name` 的单选按钮构成一组。选中其中一项会取消其余各项。`value` 是提交给程序的选项值；选中项未设置 `value` 时，与原生单选按钮一样提交 `on`。同一个问题的选项应使用相同的名称，不同问题应使用不同的名称。

将选项组放入 `<fieldset>`，在 `<legend>` 中填写共同的问题，无需在每个标签中重复。如果有合理的默认答案，可用 `checked` 预先选中一项。

### 表单中的值

`<sf-radio>` 内部是原生 `<input type="radio">`，选中项会包含在 `FormData` 和提交的数据中。重置表单将恢复标记中指定的初始选项。

### 通过代码选择与事件

用户选择选项时，内部单选按钮发出原生 `change` 事件，经过 `<sf-radio>` 向上冒泡。事件不带 `detail`。可在 `<fieldset>` 或表单上监听并读取 `event.target.value`。

`setChecked(true)` 通过代码选中选项，`setDisabled()` 禁用选项。这些操作不会发出 `change`。

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

示例中选择“按计划”会显示日期字段。点击选项组下方的按钮会通过代码选择“草稿”，此时不触发 `change`，因此页面需要自行隐藏日期字段。

:::example {id="smart-components/radio/schedule" label="按选项显示字段" preview=sandbox log="change" log_open=false}
:::

## 无障碍

- 每个单选按钮都需要通过 `label` 提供可见标签。组件不单独提供 `aria-label`。
- 在 `<fieldset>` 内使用 `<legend>` 为整组提供名称。
- 整组只有一个 `Tab` 停靠点：焦点落在已选项上；如果均未选中，则落在第一项。方向键可在选项间移动并选中相应项，`Space` 选中当前焦点所在的选项。
- 错误状态仅以颜色呈现。请用 `aria-describedby` 将错误文本与该组关联。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 单选按钮的尺寸，数值越大，按钮越大。 |
| `label` | 字符串 | 空 | — | — |
| `description` | 字符串 | 空 | — | — |
| `help` | 字符串 | 空 | — | 标签末尾的问号帮助按钮（sf-help-mark）距离最后一个词 --sf-space-1/4。标签换行时按钮保留在最后一行。点击只打开说明，不会切换控件。可在 help 插槽中放入自定义 sf-help-mark。 |
| `position` | 字符串 | `start` | `start`, `end` | 指示器相对于文本的逻辑位置，与 sf-checkbox 相同（C251）。`end` 将其置于文本列之后的行末，并遵循文档的书写方向。 |
| `disabled` | 布尔值 | 否 | — | — |
| `name` | 字符串 | 空 | — | — |
| `value` | 字符串 | `on` | — | 选中时提交的值。省略时与原生单选按钮一样提交 "on"。 |
| `invalid` | 布尔值 | 否 | — | 以错误样式标记字段，并在原生输入框上设置 `aria-invalid`。 |
| `checked` | 布尔值 | 否 | — | — |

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
| `getInputElement()` | 对象或空值 | 返回内部单选按钮；若尚未渲染则返回 `null`。 |
| `setChecked(nextValue?: boolean)` | 对象 | 设置内部 input 的 checked 属性和选中状态，不会发出 change。 |
| `setDisabled(nextValue?: boolean)` | 对象 | 在组件和内部 input 上设置或移除 disabled。 |
| `setState(nextState: object)` | 对象 | 设置 `checked` 和 `disabled`。选中当前项会取消组内其他单选按钮的选中状态。 |
| `onChange(handler: function, options?: object\|boolean)` | 对象 | 监听原生控件的 `change` 事件。 |
| `onFocus(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusin` 事件。 |
| `onBlur(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusout` 事件。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `null` | 选择变化时触发。请监听此事件来处理新的选择。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-radio>`，契约 `smart.radio`，版本 `1.4.6` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 未提供占位内容。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为单选按钮，需要可访问的标签或 `aria-label`。可用 `Tab`、方向键和空格键操作。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/radio` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-radio` |

## 另请参阅

- [复选框](/zh-hans/smart/forms/checkbox/)适合相互独立的选项。
- [下拉列表](/zh-hans/smart/navigation/dropdown/)适合从长列表中选择一项。
- [基于 CSS 类的单选按钮](/zh-hans/components/forms/radio/)使用静态标记实现同一控件。
- 相关配方：[抽屉筛选器](/zh-hans/recipes/find/filter-drawer/)、[设置表单](/zh-hans/recipes/edit/settings-form/)。
