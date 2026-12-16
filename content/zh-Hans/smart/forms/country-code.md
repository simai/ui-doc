---
title: "国际电话区号"
description: "输入电话号码时可选择国家或地区，查看旗帜、国际区号和号码格式。号码随表单提交。"
---

# 国际电话区号

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

国家区号组件是带国家或地区选择按钮的电话输入框。旗帜和区号显示在号码前，输入掩码随所选国家或地区变化。如果无需选择国家或地区，使用带掩码的[输入框](/zh-hans/smart/forms/inputs/)即可。

使用 CSS 类的版本见[国家区号](/zh-hans/components/forms/country-code/)。`<sf-input-country>` 根据属性生成相同的标记。

## 示例

:::example {id="smart-components/country-code/overview" label="效果" preview=sandbox log="change" log_console=true log_open=false}
:::

## 标记

设置字段标签、提交表单时的名称以及初始国家或地区：

```html
<sf-input-country label="电话号码" name="phone" iso2="RU"></sf-input-country>
```

`label` 提供可见标签。省略 `label` 时，输入框上方也不会为标签留出空行。如果页面已在字段旁显示标签，例如在预约面板中，可以传入 `aria-label` 为原生电话输入框提供无障碍名称，避免重复显示。有可见标签时，`aria-label` 不生效。`hint` 设置字段下方的说明，`placeholder` 在字段为空时显示示例号码。`required` 要求用户填写号码。

### 标签旁的帮助说明

`help` · [属性参考](#属性)

`help` 在标签后添加“?”标记，用户可以按需点击查看说明。标记不会增加标签行的高度，其无障碍名称包含标签文字，例如“了解更多：快递联系电话”。`hint` 则始终显示在字段下方。

:::example {id="smart-components/country-code/help" label="标签旁的问号"}
:::

## 变体

### 选择国家

`iso2`、`dial-code`、`fixed-country` · [属性参考](#属性)

使用 `iso2` 以二字母代码或使用 `dial-code` 以国际电话区号设置初始国家或地区。默认情况下，用户可以点击旗帜按钮更改选择，旗帜后的向下箭头表明按钮可以展开列表。`fixed-country` 固定所选国家或地区，隐藏箭头和列表，但仍在号码前显示区号。

:::example {id="components/country-code/smart-modes" label="选择国家"}
:::

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 选择尺寸档位：`1/2`、`1` 或 `2`。不同档位下，标签、字段和提示保持相同的结构。

:::example {id="components/country-code/smart-sizes" label="1/2、1 和 2 三种尺寸"}
:::

### 输入掩码

`use-mask`、`fixed-mask`、`mask-pattern` · [属性参考](#属性)

`use-mask="true"` 启用号码掩码，格式来自所选国家或地区的数据并随选择更新。使用 `fixed-mask` 可关闭按国家或地区设置的掩码，统一采用 `mask-pattern`。掩码用于辅助输入，号码是否真实存在需由应用和服务器验证。

:::example {id="smart-components/country-code/masks" label="输入掩码"}
:::

### 常用国家和地区

`preferred` · [属性参考](#属性)

`preferred` 在列表顶部添加“常用”组。以逗号分隔 ISO 代码，例如 `RU,KZ,BY`。最近选择的最多两个国家或地区排在最前，整组最多六项。省略 `preferred` 时列表按字母顺序排列，页面语言不会自动添加分组。设为 `preferred=""` 时，组内仅显示最近的选择。

:::example {id="smart-components/country-code/preferred" label="“常用”分组" preview=sandbox}
:::

### 国家列表

`iso2`、`label`、`max-items` · [属性参考](#属性)

`countries` 属性接受对象数组。每个对象包含 `iso2`、`code` 或 `dialCode`、`label`，并可提供 `maskPattern`。对于已知的 ISO 代码，组件会通过内置数据补齐省略的字段。`max-items` 限制列表条数。请在元素注册完成后赋值，可先调用 `await customElements.whenDefined('sf-input-country')`。

:::example {id="components/country-code/smart-countries" label="两个国家的列表"}
:::

### 外观

通过 `root-class` 在根元素上应用 SIMAI Framework 工具类，即可调整容器的背景、内边距和圆角，无需编写自定义样式。输入框本身保留系统圆角。

:::example {id="components/country-code/smart-customization" label="外观"}
:::

## 状态

### 列表已展开

`open` · [属性参考](#属性)

`open` 展开国家或地区列表；在代码中可调用 `setState({open: true})` 将其展开。

:::example {id="smart-components/country-code/state-open" label="开放国家清单" preview=sandbox}
:::

### 禁用

`disabled` · [属性参考](#属性)

`disabled` 禁用字段。禁用时无法展开列表。

:::example {id="smart-components/country-code/state-disabled" label="不可用字段"}
:::

## 行为

### 表单中的值

号码存储在普通的 `<input type="tel">` 中，并使用传入的 `name`、`form` 和 `required`。因此号码会进入 `FormData` 并参与原生必填校验；重置表单会恢复初始号码和国家或地区。

:::example {id="components/country-code/smart-form" label="表单中的值"}
:::

### 旗帜与语言

默认使用旗帜表情符号。`flag-base` 指定旗帜图片目录，组件从中读取 `<iso2>.svg`。

国家或地区名称和字段标签默认使用页面语言。可以通过 `locale` 显式指定语言，例如 `locale="zh-Hans"`。显示中文名称时，组件先查找为 `sf-input-country` 注册的 `country-<ISO2>` 译文，再通过浏览器的 `Intl.DisplayNames` 获取名称。如果都没有可用的名称，则使用国家或地区数据中的名称或代码。

### 通过代码设置状态与事件

当号码或国家或地区的选择确定后，内部输入框的原生 `change` 事件会经过 `<sf-input-country>` 冒泡，该事件没有 `detail`。从 `event.target.value` 读取号码。组件的 `state` 包含 `value`、`iso2`、`dialCode`、`open` 和 `disabled`，可用来读取国家或地区及区号。

`setState()` 接受相同的字段：`iso2` 更改国家或地区并保留本地号码部分；`value` 替换号码；`open` 展开列表。通过 `setState()` 更改号码或国家或地区也会触发 `change`。

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'KZ'});
```

:::example {id="components/country-code/smart-state" label="通过代码设置号码和国家或地区" preview=sandbox log="change" log_open=false}
:::

## 无障碍

- 使用 `label` 设置可见标签，组件会将其关联到号码字段。如果标签由页面显示，请传入 `aria-label`。
- 旗帜按钮打开单选列表。使用方向键、`Home`、`End` 或输入名称的开头字母可在列表中移动，此时号码保持不变。按 `Enter` 或 `Space` 确认选择，按 `Escape` 关闭列表并放弃选择。两种情况下焦点都会返回按钮。
- 按 `Tab` 可离开组件，焦点不会困在列表中。禁用的字段无法展开列表。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段尺寸档位与 sf-input 相同（1/3、1/2、1、2、3），同时调整边框、旗帜和号码。 |
| `width` | 字符串 | 空 | 空、`short`、`medium`、`long` | 按预期内容长度设置字段宽度：`short` 对应宽度标尺的 20 个字符单位（`--sf-field--width-short`，适合日期、数字和代码），`medium` 为 28 个单位（姓名、电话），`long` 为 44 个单位（路径、电子邮件、地址）。字段宽度不超过此值和父容器宽度。字符单位会随字号、密度和设备变化：字号为 16 时分别为 160 / 224 / 352 px，紧凑布局和手机上为 140 / 196 / 308 px。默认留空时占满容器宽度。 |
| `label` | 字符串 | 空 | — | — |
| `required` | 布尔值 | 否 | — | 必填字段。仅提供国际区号无法通过校验。 |
| `name` | 字符串 | 空 | — | 表单提交号码时使用的字段名称。 |
| `hint` | 字符串 | 空 | — | — |
| `help` | 字符串 | 空 | — | 标签文字后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。标记和标签比输入值小一档，标签行高度保持不变。标记的无障碍名称包含主题，例如“了解更多：<标签>”。说明为空时不显示标记。 |
| `invalid` | 布尔值 | 否 | — | 出错时，边框和底部线条使用错误颜色，号码输入框获得 aria-invalid。 |
| `error-message` | 字符串 | 空 | — | 字段出错时，错误消息取代下方的提示。 |
| `placeholder` | 字符串 | — | — | — |
| `disabled` | 布尔值 | 否 | — | — |
| `locale` | 字符串 | 空 | — | 国家或地区名称和字段标签使用的语言。默认跟随页面语言。 |
| `use-mask` | 布尔值 | 否 | — | — |
| `fixed-mask` | 布尔值 | 否 | — | 启用 `use-mask` 时，统一使用 `mask-pattern`，取代每个国家或地区各自的掩码。 |
| `hide-code` | 布尔值 | 否 | — | 在号码前隐藏国际区号。 |
| `mask-style` | 字符串 | `native` | — | — |
| `fixed-country` | 布尔值 | 否 | — | 将国家或地区固定为 `iso2` 或 `dial-code` 指定的值。旗帜和区号仅供展示，无法展开列表。 |
| `iso2` | 字符串 | 空 | — | — |
| `dial-code` | 字符串 | 空 | — | — |
| `mask-pattern` | 字符串 | 空 | — | — |
| `flag-base` | 字符串 | 空 | — | — |
| `eager-flags` | 布尔值 | 否 | — | 构建列表时立即加载所有旗帜，不等待对应行进入视口。 |
| `show-mask-placeholder` | 布尔值 | 否 | — | — |
| `mask-placeholder-char` | 字符串 | `_` | — | — |
| `max-items` | 数值 | `0` | — | — |
| `preferred` | 字符串 | 空 | — | 可选。“常用”组在列表顶部显示指定 ISO 代码的国家或地区，例如 RU,KZ,BY。最近选择的最多两项排在最前，整组最多六项。省略该属性时不显示分组，也不会按页面语言预选国家或地区。空值表示仅显示最近的选择。 |
| `value` | 字符串 | 空 | — | — |
| `open` | 布尔值 | 否 | — | — |
| `aria-label` | 字符串 | 空 | — | 没有可见标签时，为电话输入框提供无障碍名称。 |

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
| `setState(nextState?: object)` | 布尔值 | 设置 `disabled`、`open`（或 `active`）、`value`、`iso2` 和 `dialCode`。新的 `value` 会触发 `input` 和 `change`。成功返回 `true`；字段尚未渲染时返回 `false`。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `null` | 当号码或国家或地区选择确定时触发；无 `detail`。应用应监听此事件。 |
| `input` | `null` | — |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-country>`，契约 `smart.input-country` 版本 `1.11.1` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作文本框。建议提供标签或 `aria-label`。支持 `Tab`、`Enter`、空格、`Esc`、`↓`、`↑`、`Home`、`End`，也可输入开头字母查找。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-country` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-country` |

## 另请参阅

- [文本输入框](/zh-hans/smart/forms/inputs/) — 带掩码且无需选择国家或地区的电话号码。
- [使用 CSS 类的国家区号字段](/zh-hans/components/forms/country-code/) — 以静态标记实现相同的字段。
- 示例方案：[结账](/zh-hans/recipes/edit/checkout/)
