---
title: "单行文本框"
description: "接受一个字符串——名称、电子邮件、密码、电话或地址——带有标签、提示、错误和输入掩码。"
---

# 单行文本框

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

单行文本框可输入姓名、电子邮件、密码、电话、网址或搜索词，支持标签、提示和错误消息。字段值如同普通输入框一样随表单提交。

使用 CSS 类的版本见[文本输入框](/zh-hans/components/forms/inputs/)，适用于无需 JavaScript 的静态标记。

## 示例

填写申请并点击「预约」。空的必填字段和不完整的邮箱将显示错误；更正值并退出该字段——错误将消失。日志以示例形式显示事件和已发送的值。

:::example {id="smart-components/inputs/overview" label="申请" preview=sandbox log_console=true log_open=false}
:::

为字段设置标签和表单字段名称：

```html
<sf-input label="工作邮箱" name="email" input-type="email" required></sf-input>
```

## 适用场景

- **单行值，人自己输入的值**：姓名、邮箱、密码、电话、网站地址、搜索请求。
- **需要完整输入的数值**：总和、重量、尺寸 — 带 `input-type="number"` 的字段，参见 [值类型](#值的类型)。

## 不适用的场景

- **文本多行** — [多行字段](/zh-hans/smart/forms/textarea/)
- **一个小整数，按步递增**：商品数量，客人 — [数量](/zh-hans/smart/forms/quantity/)
- **从已知选项中选择** — [单选按钮](/zh-hans/smart/forms/radio/) 用于多个可见的，[搜索选择](/zh-hans/smart/forms/lookup/) 用于长列表的人或对象。
- **日期或时间** — [日历](/zh-hans/smart/forms/datepicker/).
- **带有国家选择的电话** — [国家代码](/zh-hans/smart/forms/country-code/).

## 常见任务

### 标签与提示

`label`、`hint`、`help`、`placeholder`、`required`、`aria-label` · [属性参考](#属性)

标签为字段和屏幕阅读器命名，字段的提示始终可见。`placeholder` — 空字段格式示例
输入后就会消失，无法代替标签。`required`
会在标签旁显示星号，并阻止提交包含空字段的表单。`help` 在标签后添加“?”标记，可按需打开说明，标签行高度不变。

:::example {id="smart-components/inputs/label" label="标签与搜索" preview=inline}
:::

页面自行显示标签时，或字段位于没有标签的面板中时（如示例中的搜索框），请设置 `aria-label`，为屏幕阅读器实际读取的输入框命名。有可见标签时忽略 `aria-label`。除提示和错误字符串外，也可通过 `hint` 和 `error` 插槽提供自定义标记。

标签行没有可供放置[“?”帮助标记](/zh-hans/smart/feedback/help-mark/)的插槽。如果需要在标签旁补充说明，请使用 CSS 类组合字段，见[文本输入框 → 带标签说明的字段](/zh-hans/components/forms/inputs/#带有标签文字说明的字段)。

### 值的类型

`input-type`、`autocomplete`、`inputmode` · 默认值 `input-type="text"` · [属性参考](#属性)

类型告知浏览器字段中的值是什么：它会检查电子邮件和网站地址，隐藏密码，提供自动填充，并建议合适的屏幕键盘。浏览器也会在表单提交前检查 `minlength`、`maxlength` 和 `pattern`。

:::example {id="smart-components/inputs/types" label="值的类型" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `text` | 姓名、标题或其他单行文本 |
| `email` | 电子邮件地址：浏览器会验证地址，手机会显示带“@”的键盘 |
| `password` | 密码：字符被隐藏 |
| `tel` | 电话：带有数字的键盘；格式设定为 [掩码](#输入掩码) |
| `url` | 网站地址：浏览器将检查它是否完整 |
| `search` | 在页面或列表中搜索 |
| `number` | 需要完整键入的数值（如金额、重量）；`min`、`max` 和 `step` 指定上下限与步长 |

要通过“−”和“+”按钮调整较小的整数，请使用[数量输入框](/zh-hans/smart/forms/quantity/)。

### 字段内的图标与文字

`icon-start`、`text-start`、`text-end`、`hint-icon` · [属性参考](#属性)

起始图标提示输入内容，起始文字可显示不计入值的固定前缀（如“https://”或“+7”）。末尾文字可显示单位或币种，末尾图标可提示还有说明。起始和末尾跟随书写方向，因此相同标记也适用于从右向左的页面。使用 `start` 和 `end` 插槽提供自定义内容。

:::example {id="smart-components/inputs/composition" label="图标和文本" preview=inline}
:::

装饰性图标：它们所承载的含义，请在标签或提示中重复。

### 长度与字符计数

`maxlength`、`counter`、`minlength` · [属性参考](#属性)

设置 `maxlength` 时，达到上限的 80% 后在字段下方消息行末显示计数。超出上限时，计数和边框显示错误色。`counter` 始终显示计数。值的长度小于 `minlength` 时不能提交表单。

:::example {id="smart-components/inputs/counter" label="字符计数器" preview=inline}
:::

### 字段内的操作图标

`clearable`、`input-type`、`shortcut` · [属性参考](#属性)

字段的操作 — 位于框内的图标，位于末端：无底衬，静止时为说明文字颜色，悬停和点击时为文本颜色。点击区域 — 覆盖整个字段高度，焦点框围绕图标本身。

- `clearable` 设置“清除”图标，当字段中有文本时显示：它会清除字段内容，通过 `input` 和 `change` 事件通知，并将焦点返回到字段。搜索字段（`input-type="search"`）在未配置时也自带清除图标——替代了浏览器默认图标。
- 在密码字段 (`input-type="password"`) 中 — 显示“显示密码”开关；点击后眼睛变为叉号，密码可再次隐藏。
- `shortcut` 在字段末尾绘制快捷键组合，例如 ⌘K。这只是一个提示：监听页面组合键。

从文本到边缘，图标排列如下：清除，然后是字段操作（眼睛图标），然后是选择字段的箭头或日历图标。字段外部的按钮——在面板、表格、窗口标题栏中——保持底色。

:::example {id="smart-components/inputs/actions" label="清除、密码和快捷键组合"}
:::

### 输入掩码

`mask`、`mask-pattern`、`mask-options` · [属性参考](#属性)

掩码有助于以所需格式输入值：电话、文档编号、代码。在示例中输入十位数字——括号、空格和连字符将自动出现。

:::example {id="smart-components/inputs/mask" label="带面具的手机" preview=sandbox log_console=true log_open=false}
:::

在模板 `0` — 数字，`a` — 字母，`*` — 任意符号，`{…}` — 常量
部分，例如示例中的 `+{7}`。`\` 用于转义，其他
的字符仅用于显示。字段值存储带格式的号码，例如 `+7 (900) 123-45-67`。`mask-lazy="false"` 始终显示完整模板，`mask-placeholder-char` 设置空位字符，`mask-options` 接受完整的 JSON 字符串配置，例如数字掩码 `{"mask": "Number"}`。模板语法和数字设置见[文本输入框](/zh-hans/components/forms/inputs/#遮罩)。

掩码可辅助输入，但不验证实际值；
仍需由服务器验证。

### 继承的值

`inherited-value`、`inherited-text`、`reset-label` · [属性参考](#属性)

没有自定义值时，可以显示继承值，如网站设置中的名称或父级栏目的值。它以提示色显示在空字段中并标记“继承”，不会随表单提交。输入自己的名称后，点击字段末尾的重置按钮即可恢复继承状态。

:::example {id="smart-components/inputs/inherited" label="发送者的姓名" preview=sandbox log_console=true log_open=false}
:::

在重置之前会收到可取消的事件 `sf-field-reset`；从代码中重置由 `resetToInherited()` 执行。

## 外观

### 外观

`appearance` · 默认值 `bordered` · [属性参考](#属性)

带边框的字段是各类表单和位置的默认选择。填充外观仅用于白色背景上表格或列表上方的搜索和筛选，在灰色区域、灰色面板或彩色背景上难以区分。请在同一表单内保持外观一致，见[表单的背景与分组](/zh-hans/guide/colour/forms/#选择字段样式)。

:::example {id="smart-components/inputs/appearance" label="外观样式" preview=inline}
:::

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

尺寸将字段置于按钮所在的一行：每个尺寸的字段高度与对应尺寸的按钮相同，如示例所示。`1/3` — 侧边栏中的紧凑搜索，`3` — 首页上的大尺寸搜索。

:::example {id="smart-components/inputs/sizes" label="尺寸" preview=inline}
:::

### 圆角

`radius` · 默认值 `default` · [属性参考](#属性)

圆角重复按钮旁的按钮：`rounded` — 用于与圆角按钮相邻的搜索框，`square` — 用于与其它字段连接的字段。

:::example {id="smart-components/inputs/radius" label="圆角" preview=inline}
:::

## 状态

### 禁用

`disabled` · [属性参考](#属性)

禁用的字段不能修改，其值也不会随表单提交。

:::example {id="smart-components/inputs/state-disabled" label="不可用字段"}
:::

### 只读

`readonly` · [属性参考](#属性)

只读值可以选中和复制，并随表单提交。

:::example {id="smart-components/inputs/state-readonly" label="只读"}
:::

### 错误

`invalid`、`error-message` · [属性参考](#属性)

错误提示需要更正值：消息会出现在提示位置并关联到字段。页面会设置并移除该错误。在示例中补充地址并离开字段——错误将消失。

:::example {id="smart-components/inputs/state-error" label="带错误的邮件" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

字段恢复为正常外观——错误边框、消息和 `aria-invalid` 都会消失。

## 通过代码操作

### 值与事件

`value`、`default-value` · [事件参考](#事件)

`<sf-input>` 内含使用所给 `name` 的原生 `<input>`，因此值会进入 `FormData` 并随表单提交。`value` 指定由页面控制的值，重新渲染时会显示该值；`default-value` 仅设置初始值，随后保留用户输入的内容。元素的 `value` 属性可读取或设置当前值。

| 事件 | 触发时机 |
|:---|:---|
| `input` | 每次在输入过程中发生更改时 |
| `change` | 用户离开字段，确认当前值 |
| `sf-field-reset` | 用户点击重置按钮以恢复继承值 |

`input` 和 `change` — 表单字段本身的事件，它们通过 `<sf-input>` 触发；`detail` 不存在，值从 `event.target.value` 读取。事件在 [示例](#示例) 的日志中可见。

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

`focus()` 将焦点移至输入框。`getInputElement()` 返回原生 `<input>`，可用于调用其方法，例如 `checkValidity()`。

## 无障碍

- 在 `label` 中指定可见的标签：它与字段关联并为其提供名称。一个 `placeholder` 名称无法提供。如果标签在页面上显示，请传递 `aria-label`。
- 提示和错误消息通过 `aria-describedby` 与字段关联；当 `invalid` 时，字段获得 `aria-invalid` 和 `aria-errormessage`，而没有它 `aria-invalid` 会被取消。
- 边框的图标是装饰性的：它们所承载的含义，请在标签或提示中重复。
- 字段 — 普通的停靠区 `Tab`，带有文本编辑功能，如同其他字段；在使用键盘操作时，可见焦点得以保持。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段使用控件尺寸档位，高度与同档位的 sf-button 和 sf-button-icon 一致。sf-input 及同系列的搜索选择、数量、日期、验证码、颜色、电话、多行文本、富文本、下拉列表、文件上传和图片字段均支持全部五个档位。 |
| `width` | 字符串 | 空 | 空、`short`、`medium`、`long` | 按预期内容长度设置字段宽度：`short` 对应宽度标尺的 20 个字符单位（`--sf-field--width-short`，适合日期、数字和代码），`medium` 为 28 个单位（姓名、电话），`long` 为 44 个单位（路径、电子邮件、地址）。字段宽度不超过此值和父容器宽度。字符单位会随字号、密度和设备变化：字号为 16 时分别为 160 / 224 / 352 px，紧凑布局和手机上为 140 / 196 / 308 px。默认留空时占满容器宽度。 |
| `radius` | 字符串 | 空 | 空，`default`，`square`，`rounded` | 边框的圆角，像 `radius` 按钮一样：空心和 `default` — 带圆角的控件，`square` — 无圆角，`rounded` — 圆点（搜索字段位于带圆角按钮旁边）。`--sf-input-radius` 更强。 |
| `appearance` | 字符串 | `bordered` | `bordered`, `filled`, `hidden`, `plain` | 字段可以带边框、使用填充背景或隐藏外框。`plain` 没有边框、填充和圆角，文字贴近字段边缘，聚焦时底部显示 `primary` 色线条，适合在筛选面板的值行中替代搜索框。 |
| `label` | 字符串 | 空 | — | 字段上方的可见标签，用正文色，文字比字段值小一档（值为 16 时标签为 14，手机上也为 14；C153 (1)）。它为原生元素提供名称。省略时请设置 `aria-label`。 |
| `required` | 布尔值 | 否 | — | 要求字段有值。标签显示同色的必填星号“*”（C153 (2)，表单统一说明“* 表示必填”），原生元素获得 `required` 约束。 |
| `placeholder` | 字符串 | 空 | — | 字段为空时以弱化颜色显示示例文本，输入第一个字符后消失。不能代替标签。 |
| `input-type` | 字符串 | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | 内部 `input` 接受的类型：`text`、`email`、`password`、`search`、`tel`、`url` 或 `number`（可搭配 `min`、`max`、`step`）。数字字段隐藏浏览器步进箭头并使用等宽数字（C153 (7)）。需要单位或步长的精确数值可使用 sf-input-quantity（`steppers="none"`）。 |
| `autocomplete` | 字符串 | 空 | — | 给浏览器的自动填充提示，与 `autocomplete` 相同（email、tel、current-password、off）。留空时省略该属性。 |
| `inputmode` | 字符串 | 空 | 空、`none`、`text`、`tel`、`url`、`email`、`numeric`、`decimal`、`search` | 指定手机打开的键盘，对应浏览器的 `inputmode`（numeric、decimal、tel、email、url、search）。留空时根据字段类型选择。 |
| `minlength` | 字符串 | 空 | — | 值的最小字符数，如 `minlength` 浏览器；更短的值是错误的。空值 — 无限制。 |
| `maxlength` | 字符串 | 空 | — | 值的最大字符数（C153 (10)、C141 (1)）。达到上限的 80% 时，在消息行末显示字符计数。超过上限则计数和边框显示错误色，字段进入无效状态（`too-long`）并阻止提交。文本不会像原生 `maxlength` 那样截断；带掩码的字段保留原生长度限制。留空时没有上限，也不显示计数。 |
| `counter` | 布尔值 | 否 | — | 搭配 `maxlength` 时始终显示字符计数，无需等到上限的 80%（C153 (10)、C141 (1)）。 |
| `pattern` | 字符串 | 空 | — | 整个值必须匹配的正则表达式，行为与浏览器的 `pattern` 相同。不匹配的值无效。 |
| `min` | 字符串 | 空 | — | 数值字段中的最小数值 (`input-type="number"`）；数值更小——错误。其他类型不适用。 |
| `max` | 字符串 | 空 | — | 数值字段中的最大值 (`input-type="number"`）；数值更大——错误。其他类型不适用。 |
| `step` | 字符串 | 空 | — | 数值字段的步长：默认为 `1`，`any` — 任意数字；不按步长输入 — 错误。其他类型不适用。 |
| `hint` | 字符串 | 空 | — | 字段提示行；出错时在该位置显示错误消息。 |
| `help` | 字符串 | 空 | — | 标签后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。标记与标签同字号，比字段值小一档，距标签末尾 `--sf-space-1/4`，不改变标签行高度。无障碍名称包含主题，如“了解更多：<标签>”。留空时不显示标记。 |
| `default-value` | 字符串 | 空 | — | 字段的初始值以及在表单重置时返回的值，不会被之后管理。空值——取 `value`。 |
| `name` | 字符串 | 空 | — | 随表单提交值时使用的字段名称，与浏览器的 `name` 相同。 |
| `icon-start` | 字符串 | 空 | — | 字段开头的值前的图标（放大镜、信封）。为空表示没有图标。 |
| `text-start` | 字符串 | 空 | — | 字段开头的短文本，位于值之前，—— 一对 `text-end` (C153 (9))：“https://”, “@”, “+7”。提示文字的颜色，位于字段外边距处，不属于值的一部分；它描述内置元素。为空——无文本。 |
| `text-end` | 字符串 | 空 | — | 字段末尾值后的短文本：单位或货币（kg，₽，%）。为空则无文本。 |
| `shortcut` | 字符串 | 空 | — | 在字段末尾以弱化的键帽样式显示快捷键。组合键用 `+` 分隔，例如 `mod+k`（Mac 上为 ⌘K，其他系统为 Ctrl K）、`shift+mod+p`、`/` 或 `escape`。`mod` 在 Apple 设备上表示 Cmd，其他设备上表示 Ctrl。键帽文字比字段值小一档，并将组合写入字段的 `aria-keyshortcuts`。它仅用于提示，字段自身不监听该快捷键。留空则不显示。 |
| `hint-icon` | 字符串 | 空 | — | 末尾字段的提示图标（info，help）。为空表示无图标。 |
| `disabled` | 布尔值 | 否 | — | 字段无法输入或聚焦，也不随表单提交，显示为禁用状态。 |
| `readonly` | 布尔值 | 否 | — | 允许读取、选中和复制值，但禁止修改。该值随表单提交。字段边框改为区域边线。 |
| `clearable` | 布尔值 | 否 | — | 字段有值时在末尾显示名为“清空”的 × 图标（C123）。点击将清空字段、触发 `input` 和 `change` 并将焦点返回输入框。图标不进入 Tab 顺序；键盘用户可按 Escape 清空，字段已空时 Escape 继续传播。搜索框（`input-type` 为 `search`）默认提供这两种操作，替代浏览器自带的清空图标。 |
| `invalid` | 布尔值 | 否 | — | 允许页面标记值无效：显示错误边框，为原生元素设置 `aria-invalid`，并在下方显示 `error-message`。即使未设置该标记，字段也会显示自身校验错误（C153 (3)）。提交失败后，各无效字段显示错误，第一个获得焦点；随后用户修改字段并离开时也会校验。一旦值有效，错误即消失。错误使用组件文案显示，不使用浏览器弹窗。 |
| `error-message` | 字符串 | 空 | — | 值无效时，以错误颜色显示在字段下方并取代提示，辅助技术将其识别为字段的错误消息。 |
| `mask` | 布尔值 | 否 | — | 启用输入掩码：`mask-pattern`（或 `mask-options`）限制输入，固定字符由掩码显示。 |
| `mask-pattern` | 字符串 | 空 | — | 启用 `mask` 时使用的掩码：`0` 表示数字，`a` 表示字母，`*` 表示任意字符，`{...}` 表示包含在值中的固定部分，`[ ]` 表示可选后缀，`\` 转义下一个字符。其他字符仅用于显示。示例：`+{7} (000) 000-00-00`。 |
| `mask-lazy` | 字符串 | 空 | — | 在掩码中：`true`（或为空）仅在输入时显示固定符号，`false`—立即显示整个掩码及占位符符号。 |
| `mask-placeholder-char` | 字符串 | 空 | — | 启用掩码并将 `mask-lazy` 设为 false 时，用于未输入位置的占位符。省略时使用默认掩码字符 `_`。 |
| `mask-options` | 字符串 | 空 | — | 无法用 `mask-pattern` 表示的掩码可使用完整 JSON 配置。其优先级高于 `mask-pattern`。无效的 JSON 会被忽略。 |
| `value` | 字符串 | 空 | — | 当前值。如果页面写入它，页面将控制该字段；属性 `value` 读取已输入的内容。 |
| `aria-label` | 字符串 | 空 | — | 字段的屏幕阅读器名称，如果可见标签不存在。 |
| `inherited-value` | 字符串 | 空 | — | 没有自定义值时显示上级设置、品牌或主题的默认值。它以提示色和“继承”标记显示，表单实际值保持为空。有自定义值后，可使用重置按钮恢复继承状态。设置 inputmode 为 numeric 或 decimal 的数字 sf-input 同样支持该属性。 |
| `inherited-text` | 字符串 | 空 | — | 显示继承值时使用的标签。省略时按页面语言显示，例如“继承”或“inherited”。 |
| `reset-label` | 字符串 | 空 | — | 恢复继承值按钮的无障碍名称。省略时按页面语言显示，例如“恢复继承值”或“Reset to inherited”。 |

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
| `onInput(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `input` 事件，返回元素本身。 |
| `onChange(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `change` 事件，返回元素本身。 |
| `onKeyUp(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `keyup` 事件，返回元素本身。 |
| `onKeyDown(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `keydown` 事件，返回元素本身。 |
| `onFocus(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusin` 事件，返回元素本身。 |
| `onBlur(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusout` 事件，返回元素本身。 |
| `resetToInherited()` | 布尔值 | 与重置按钮一样恢复继承值：先发出可取消的 `sf-field-reset`，再清除本地值并将焦点移回字段。没有可重置的值、字段禁用或只读、或事件被取消时，返回 `false`。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `null` | 用户离开字段时确认当前值，无 `detail`。 |
| `input` | `null` | 值随输入更新，无 `detail`。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 用户点击“恢复继承值”时触发。此事件由支持继承的字段共用，表单可统一监听并根据 `detail.tag` 区分字段。事件在清除值之前触发，`preventDefault()` 可保留原值。否则字段清除本地值，发出常规 `change`，重新显示继承值并获得焦点。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input>`，契约 `smart.input` 版本 `1.17.1` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 通过屏幕阅读器读取为文本字段；需要标签或 `aria-label`；通过键盘：`Tab`；普通文本编辑。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input` |

## 另请参阅

- [多行文本框](/zh-hans/smart/forms/textarea/) — 输入多行文本。
- [日期选择器](/zh-hans/smart/forms/datepicker/) — 选择日期。
- [使用 CSS 类的文本输入框](/zh-hans/components/forms/inputs/) — 以静态标记实现相同的字段。
- 示例方案：[复制](/zh-hans/recipes/notify/copy/)、[表单对话框](/zh-hans/recipes/edit/dialog-form/)、[列表工具栏](/zh-hans/recipes/find/list-toolbar/)、[表单保存与错误处理](/zh-hans/recipes/edit/save-and-errors/)、[记录列表](/zh-hans/recipes/find/resource-list/)、[删除](/zh-hans/recipes/remove/delete/)、[抽屉筛选器](/zh-hans/recipes/find/filter-drawer/)、[设置表单](/zh-hans/recipes/edit/settings-form/)
