---
title: "验证码"
description: "输入来自短信、身份验证器或电子邮件的一次性验证码。支持分格显示、整段粘贴和自动填充。"
---

# 验证码

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

验证码输入框用于输入短信、身份验证器或电子邮件提供的一次性验证码。每个字符单独显示在一个格子里，表单提交时只有一个值。用户可以手动输入或粘贴收到的验证码。用户自行设置的 PIN 码或密码应使用带 `input-type="password"` 的[文本输入框](/zh-hans/smart/forms/inputs/)。

使用 CSS 类的版本见[验证码](/zh-hans/components/forms/verification/)。`<sf-input-code>` 根据属性生成相同的标记。

## 示例

:::example {id="smart-components/code-input/overview" label="短信中的六位数字" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## 标记

最简写法只需在标签上设置 `label` 和 `name`：

```html
<sf-input-code label="短信验证码" name="code"></sf-input-code>
```

- 表单值来自一个原生 input，它使用指定的 `name` 和 `autocomplete="one-time-code"`，因此浏览器自动填充和 WebOTP 都能一次填入完整验证码。
- 没有可见标签时，`aria-label` 为输入框及其所在的组提供名称。
- `hint` 提示验证码的长度和来源。

## 变体

### 外观

`appearance` · 默认值 `bordered` · [属性参考](#属性)

`appearance="bordered"`（默认）用边框分隔各格；`appearance="filled"` 为格子添加底色，获取焦点时再显示边框。

:::example {id="smart-components/code-input/appearance" label="边框类型和填充类型"}
:::

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 设置表单字段的尺寸档位：`1/2`、`1` 或 `2`。

:::example {id="smart-components/code-input/sizes" label="1/2、1 和 2 三种尺寸"}
:::

### 符号

`mode` · 默认值 `numeric` · [属性参考](#属性)

`mode="numeric"`（默认）仅接受数字，并调出数字键盘。`mode="alphanumeric"` 接受拉丁字母和数字。输入或粘贴的其他字符会被丢弃。

:::example {id="smart-components/code-input/mode" label="纯数字与字母数字组合"}
:::

### 自定义字符集与分组

`charset`、`uppercase`、`groups` · [属性参考](#属性)

设置 `charset` 可取代 `mode`，只接受指定字符，例如排除易混淆的 0、O、1 和 I。`uppercase` 将输入或粘贴的字母转换成大写，例如粘贴 `ab12cd` 会得到 `AB12CD`。`groups` 将格子分成 3 + 3 或 4 + 4 等组。分隔符仅用于显示，不会进入字段值、剪贴板或屏幕阅读器的播报内容。

:::example {id="smart-components/code-input/charset" label="分组与自定义字符集"}
:::

### 长度

`length` · 默认值 `6` · [属性参考](#属性)

`length` 设置验证码长度，可取 1 到 12，每个字符占一格。

如果一行格子超出列宽，格子会缩小，但每格至少为 28 px。例如在手机上，8 个格子可以完整放入 328 px 宽的列。

:::example {id="smart-components/code-input/length" label="4 位、6 位和 8 位验证码"}
:::

### 遮蔽验证码

`mask` · [属性参考](#属性)

`mask` 用圆点代替字符。输入框会变成密码字段，屏幕阅读器不会朗读验证码。

:::example {id="smart-components/code-input/mask" label="以圆点显示验证码"}
:::

## 状态

### 错误

`invalid`、`error-message` · [属性参考](#属性)

应用拒绝验证码时，设置 `invalid` 和 `error-message`。格子和提示文字将使用错误颜色，输入框获得 `aria-invalid`。应用也负责清除错误状态。

:::example {id="smart-components/code-input/state-error" label="验证码被拒绝"}
:::

### 禁用

`disabled` · [属性参考](#属性)

`disabled` 禁止输入，并将该值排除在表单提交之外。

:::example {id="smart-components/code-input/state-disabled" label="不可用字段"}
:::

### 只读

`readonly` · [属性参考](#属性)

`readonly` 允许查看验证码，同时禁止修改。

:::example {id="smart-components/code-input/state-readonly" label="只读字段"}
:::

## 行为

### 输入与粘贴

格子共用一个实际的输入框，只用于呈现输入状态。光标和焦点边框只出现在当前格。键入字符会前进一格，按 `Backspace` 会退回并删除字符。粘贴会一次填入各格，超长或不符合字符集的部分会被丢弃。验证码可以像普通文本一样选中和复制。浏览器自动填充和手机短信验证码也可一次填满各格。

试着在下面的示例中粘贴 `246 810`。空格将被忽略，六个数字会依次填入格子。

### 验证码校验与事件

所有格子填满后，组件会触发携带 `value` 的 `sf-input-code-completed`，每个完整验证码触发一次。组件不会自动提交表单；
验证码由应用校验。原生 `input` 和 `change` 事件
从内部输入框冒泡，没有 `detail`。

本例接受的验证码为 `246810`。输入其他验证码时，应用会拒绝并显示错误；再次输入即可清除错误。示例下方的日志显示触发的事件。

:::example {id="smart-components/code-input/verify" label="校验验证码" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', '验证码不正确');
});
```

## 无障碍

- `label`（或 `aria-label`）为输入框及其所在的组提供名称。
- 光标移至另一格时，屏幕阅读器会以礼貌模式播报位置，例如“共 6 位数字，当前第 3 位”。字母数字模式下会读作“字符”。
- `←` 和 `→` 在格子间移动，`Home` 和 `End` 跳到首格和末格，`Backspace` 和 `Delete` 删除字符。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `length` | 数值 | `6` | — | 验证码长度为 1 到 12，每个字符占一格。 |
| `default-value` | 字符串 | 空 | — | 重置表单时恢复的验证码。如果没有设置 value，也作为初始值。 |
| `name` | 字符串 | 空 | — | 表单提交该值时使用的字段名称。 |
| `mode` | 字符串 | `numeric` | `numeric`, `alphanumeric` | numeric 接受数字并调出数字键盘；alphanumeric 接受拉丁字母和数字。设置 charset 后以 charset 为准。输入或粘贴的其他字符均被丢弃。内部输入框不设置 pattern；验证码不完整时，组件自身进入 too-short 状态，并使用页面语言提示。 |
| `charset` | 字符串 | 空 | — | 自定义允许的字符，每个字符列出一次，例如 23456789BCDFGHJKMNPQRTVWXY（排除了 0、O、1、I）。设置后取代 mode。若全部为数字，会使用数字键盘，屏幕阅读器也会将每格读作一位数字。 |
| `uppercase` | 布尔值 | 否 | — | 输入或粘贴的字母在校验字符集之前转换为大写。粘贴 ab12cd 会得到 AB12CD，键盘也默认提供大写字母（autocapitalize characters）。与仅含大写字母的字符集搭配时，用户也可输入小写字母。 |
| `groups` | 数值 | `0` | — | 每组的格数。取 3 时可显示为 3 + 3，取 4 时可显示为 4 + 4。可取 2 到 6，且必须小于验证码长度。默认值 0 表示不分组。分隔符仅用于显示，不计入值，不参与复制粘贴，屏幕阅读器也不会朗读。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段尺寸档位，与 sf-input 相同（1/3、1/2、1、2、3），同时调整格子和文字。 |
| `appearance` | 字符串 | `bordered` | `bordered`, `filled` | bordered 使用边框分隔格子；filled 使用底色，并在验证码获得焦点时显示边框。 |
| `label` | 字符串 | 空 | — | 可见标签，同时为组和输入框提供名称。 |
| `hint` | 字符串 | 空 | — | 格子下方的提示文字，说明字符数和验证码来源。 |
| `help` | 字符串 | 空 | — | 标签文字后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)），与 sf-input 的 `help` 相同。标记和标签比输入值小一档，标签行高度保持不变。标记的无障碍名称包含主题，例如“了解更多：<标签>”。说明为空或没有标签时不显示。 |
| `required` | 布尔值 | 否 | — | 表单要求输入完整的验证码。 |
| `disabled` | 布尔值 | 否 | — | — |
| `readonly` | 布尔值 | 否 | — | — |
| `invalid` | 布尔值 | 否 | — | 验证码被拒绝时，格子和说明使用错误颜色，字段获得 aria-invalid。由应用设置和清除此状态。 |
| `error-message` | 字符串 | 空 | — | 出错时替代常规说明，并作为字段的 aria-errormessage。 |
| `mask` | 布尔值 | 否 | — | 用圆点显示每个字符。输入框变为密码字段，屏幕阅读器不会朗读验证码。 |
| `value` | 字符串 | 空 | — | 验证码。通过属性设置时使用受控模式，属性会随用户输入更新。值会根据输入模式和长度进行规范化。 |
| `aria-label` | 字符串 | 空 | — | 没有可见标签时，为组和输入框提供名称。 |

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
| `getInputElement()` | 对象或空值 | 返回标签内的输入元素。尚未渲染时返回 `null`。 |
| `focus(options?: object)` | 空 | 将焦点设置到字段中。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `input` | `null` | 输入、粘贴或自动填充导致验证码发生变化时触发，值已过滤并截断至指定长度。无 `detail`。 |
| `change` | `null` | 用户移出焦点时，如果当前验证码与获得焦点时不同，内部 input 会触发一次此事件。无 detail。 |
| `sf-input-code-completed` | `{ value: string }` | 用户编辑后每格都已有字符时触发。每个完整验证码只触发一次，顺序在对应的 input 事件之后。组件不会自行提交表单。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-code>`，契约 `smart.input-code` 版本 `1.9.5` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能调整。已可在 Studio 中使用，尚未在产品中验证。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作一组；须提供标签或 `aria-label`。支持键盘操作：`Tab`、`Backspace`、`Delete`、`←`、`→`、`Home`、`End`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-code` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-code` |

## 另请参阅

- [文本输入框](/zh-hans/smart/forms/inputs/) — 用于用户自行设置的密码和 PIN 码。
- [使用 CSS 类的验证码输入框](/zh-hans/components/forms/verification/) — 使用静态标记实现相同的字段。
