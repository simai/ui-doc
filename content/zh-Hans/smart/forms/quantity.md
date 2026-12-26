---
title: "数量"
description: "可以输入数字或通过「−」和「+」按钮更改数字，在指定范围内按步长进行。"
---

# 数量

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

数量字段适合按步长调整的小数值，如购物车中的商品数量、宾客人数或每页记录数。用户可直接输入，也可用“−”和“+”在允许范围内调整。

使用 CSS 类的版本见[数量输入框](/zh-hans/components/forms/quantity/)，适用于无需 JavaScript 的静态标记。

## 示例

修改购物车中的数量可重新计算行小计和总额。示例中笔的上限是库存量，达到上限后“+”不可用。在下限处，“−”变为删除图标（`removable`）：点击后该行将从购物车移除，消息会提供“恢复”。示例下方的日志显示触发的事件。

:::example {id="smart-components/quantity/overview" label="购物车" preview=sandbox log_console=true log_open=false}
:::

设置标签、表单字段名称和上下限：

```html
<sf-input-quantity label="访客" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## 适用场景

- **一个小整数，按步递增**：商品数量、宾客数量、座位数、每页记录数。
- **具有已知边界的数字**：从 1 到库存余量，从 5 到 100。

## 不适用的场景

- **金额、长度或体重**等需要完整输入的精确数值，通常不需要步进按钮。可使用带 `input-type="number"` 的[单行文本框](/zh-hans/smart/forms/inputs/#值的类型)。
- **更适合在刻度上查看的值**，如音量或价格区间，可使用[范围滑块](/zh-hans/smart/forms/range-slider/)。
- **从几个已知值中选择** — 使用[单选按钮](/zh-hans/smart/forms/radio/)。

## 常见任务

### 标签旁的帮助说明

`help` · [属性参考](#属性)

`help` 在标签后放置“?”标记，用户可按需点击查看说明。标记不会增加标签行的高度，其无障碍名称包含标签文字，例如“了解更多：每包件数”。`hint` 始终显示在字段下方。

:::example {id="smart-components/quantity/help" label="标签旁的问号"}
:::

### 边界和步长

`min`、`max`、`step`、`page-step` · 默认值 `step="1"` · [属性参考](#属性)

上下限限定允许的范围，超出边界的输入会按边界处理。步长决定“−”、“+”和方向键每次改变的数值；`page-step` 设置 `PageUp` 和 `PageDown` 的增减量，默认为十个步长。

:::example {id="smart-components/quantity/bounds" label="步长和年份"}
:::

`grouping="false"` 写出连续的数字，不带千位分隔符——用于年份或代码，如第二个字段所示。

### 小数

`step`、`precision` · [属性参考](#属性)

默认根据步长决定小数位数，例如 `0.25` 对应两位。可使用 `precision` 显式设置。如果小数位数为零，则无法输入小数分隔符。

:::example {id="smart-components/quantity/decimals" label="重量和规模"}
:::

`value` 使用小数点（如 `2.5`），控件按页面语言显示数字，例如俄语使用小数逗号和千位分隔符。无论显示形式如何，提交值始终使用小数点且不带千位分隔符。

### 继承的值

`inherited-value`、`inherited-text`、`reset-label` · [属性参考](#属性)

没有自定义数值时，可显示继承值，例如父级栏目的数值。它以提示色出现在空字段中并标记“继承”，不会被当作表单值提交。输入自己的数值后，点击重置按钮即可恢复继承状态。

:::example {id="smart-components/quantity/inherited" label="页面上的条目数"}
:::

## 外观

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

选择对应档位可使字段与其他字段或按钮并排对齐。每档字段的高度均与同档位的按钮一致。

:::example {id="smart-components/quantity/sizes" label="尺寸"}
:::

页面设置字段宽度：本页示例中，其宽度为数字，而非整个列。

## 状态

### 在边界处

`min`、`max` · [属性参考](#属性)

达到边界后，继续往该方向调整的按钮会禁用。

:::example {id="smart-components/quantity/state-bound" label="达到上下限时"}
:::

### 只读

`readonly` · [属性参考](#属性)

显示当前值并随表单提交，但按钮和键盘均无法修改。

:::example {id="smart-components/quantity/state-readonly" label="只读"}
:::

### 禁用

`disabled` · [属性参考](#属性)

仅显示值，禁止修改，也不随表单提交。

:::example {id="smart-components/quantity/state-disabled" label="不可用字段"}
:::

### 错误

`invalid`、`error-message` · [属性参考](#属性)

有些数值虽然在字段的上下限内，仍不符合应用规则，例如所需数量超过库存。此时可显示错误，错误消息取代说明，字段带有 `aria-invalid`。

:::example {id="smart-components/quantity/state-error" label="比库存多"}
:::

## 通过代码操作

### 值与事件

`value` · [事件参考](#事件)

属性`value`返回数字或`null`。

| 事件 | 触发时机 |
|:---|:---|
| `input` | 数值变化时：输入可解析为不同数值时，以及按钮或按键调整的每一步 |
| `change` | 值已保存：输入后（按 `Enter` 或离开字段时），一次在按住按钮或按下键盘时 |
| `sf-field-reset` | 用户点击重置按钮以恢复继承值 |

`input` 和 `change` 事件的 `detail` 包含 `value`、`text`、`name` 和表示更改来源的 `source`。[示例](#示例)下方的日志显示这些事件。

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

通过代码调用 `setValue()`、`clear()`、`stepUp()` 和 `stepDown()` 可更改数值而不触发事件；`setError()` 用于显示或清除错误。

## 无障碍

- 字段的角色为 `spinbutton`，包含 `aria-valuenow`、`aria-valuemin`、`aria-valuemax`，以及按页面语言格式化的 `aria-valuetext`。`label` 或 `aria-label` 为其命名。购物车示例未使用可见标签，因此每个字段通过 `aria-label` 标明对应商品。
- `↑` 或 `↓` 改变一个步长，`PageUp` 和 `PageDown` 默认改变十个步长，`Home` 和 `End` 跳到边界，`Enter` 确认输入，`Escape` 放弃输入。
- “−”和“+”是原生按钮，无障碍名称分别为“减小数值”和“增大数值”。可通过 `decrement-label` 和 `increment-label` 自定义。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `name` | 字符串 | 空 | — | 表单字段名称。隐藏 input 使用此名称提交带小数点且不含千位分隔符的数值（如 `2567.50`），与显示格式无关。可见输入框本身没有 name。 |
| `label` | 字符串 | 空 | — | 字段上方的标签；指定 spinbutton。槽 `label` 接受布局而不是字符串。 |
| `hint` | 字符串 | 空 | — | 字段说明；插槽 `hint` 接受标记而不是字符串。 |
| `help` | 字符串 | 空 | — | 标签文字后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。标记和标签比输入值小一档，标签行高度保持不变。标记的无障碍名称包含主题，例如“了解更多：<标签>”。说明为空时不显示标记。 |
| `placeholder` | 字符串 | 空 | — | 在空字段中可见。 |
| `min` | 数值 | — | — | 最小值。达到下限时禁用“−”，Home 跳到下限。手动输入比下限更小的值并确认时，会保留输入并显示字段错误。留空表示无下限；无下限或下限为负数时可输入负号。 |
| `max` | 数值 | — | — | 最大值。达到上限时禁用“+”，End 跳到上限。提交大于上限的输入时会将其限制到上限。留空表示无上限。 |
| `step` | 数值 | `1` | — | “−”、“+”、ArrowUp 和 ArrowDown 每次调整的步长。须为正数，否则按 1 处理。未指定 `precision` 时，步长的小数位数决定字段精度。 |
| `page-step` | 数值 | — | — | PageUp 和 PageDown 每次调整的数值。留空时为十个步长。 |
| `precision` | 整数 | — | 0 至 20 | 显示和存储的小数位数。省略时取自 `step`（例如 0.25 为两位）。零位小数时无法输入小数分隔符。 |
| `grouping` | 布尔值 | 是 | — | 根据页面语言规则分隔千位（“2 567”）；`grouping="false"` 连续书写数字——用于年份或代码。 |
| `appearance` | 字符串 | `bordered` | `bordered`, `filled` | 与 sf-input 的 `appearance` 相同（C283）：`bordered`（默认）显示边框；`filled` 使用容器底色和下边线，不显示外框，与 sf-input--filled 和 CSS 类 sf-quantity--filled 一致。 |
| `steppers` | 字符串 | `sides` | `sides`, `none` | 按钮布局（决策 C53）。`sides` 将“−”和“+”置于数值两侧，适合购物车数量、宾客人数或每页记录数等可按步长调整的值。`none` 显示简单数字输入框，适合年份、重量和价格等精确数值，仍支持方向键、PageUp/PageDown 及 Home/End。 |
| `unit` | 字符串 | 空 | — | 数值后方的单位，以弱化文字显示（如“千克”、“%”或“₽”）。屏幕阅读器会随 spinbutton 的值朗读单位，例如“2.5 千克”。 |
| `digits` | 整数 | — | 1 至 20 | 数值区域的字符宽度。留空时按 min、max、当前值和继承值中最长的格式化结果确定（包含小数位），至少为 2；未设 max 时为 6。为同列字段指定相同宽度可保持对齐。 |
| `locale` | 字符串 | 空 | — | 使用何种语言来显示和朗读数字。省略时采用页面语言（`lang`），例如俄语以逗号为小数分隔符。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段大小的级别，如同 sf-input（1/3，1/2，1，2，3）：边框、「−」/「+」按钮和一个大小的数字。 |
| `width` | 字符串 | 空 | 空、`short`、`medium`、`long` | 按预期内容长度设置字段宽度：`short` 对应宽度标尺的 20 个字符单位（`--sf-field--width-short`，适合日期、数字和代码），`medium` 为 28 个单位（姓名、电话），`long` 为 44 个单位（路径、电子邮件、地址）。字段宽度不超过此值和父容器宽度。字符单位会随字号、密度和设备变化：字号为 16 时分别为 160 / 224 / 352 px，紧凑布局和手机上为 140 / 196 / 308 px。默认留空时占满容器宽度。 |
| `required` | 布尔值 | 否 | — | 字段中必须是数字：字段是必填的，因此在该字段为空时表单将不会被提交。 |
| `disabled` | 布尔值 | 否 | — | 可见但未更改：字段和两个按钮均不可访问，隐藏的输入不会被提交。 |
| `readonly` | 布尔值 | 否 | — | 可见但不改变：字段仅用于只读，按钮不可用，按键不会更改值。 |
| `invalid` | 布尔值 | 否 | — | 错误状态：边框和消息使用错误色，字段获得 aria-invalid。 |
| `error-message` | 字符串 | 空 | — | 字段无效时取代说明的错误消息。`error` 插槽可接受自定义标记。 |
| `decrement-label` | 字符串 | — | — | 可用的名称 “−”。如果没有指定——使用页面语言（“减小值”，“Decrease value”）。 |
| `increment-label` | 字符串 | — | — | 可用的名称 “+”。如果没有指定——则使用页面语言（“增大值”，“Increase value”）。 |
| `removable` | 布尔值 | 否 | — | 购物车行的移除模式。达到下限时，“−”会在原按钮内变为同样灰色的删除图标，仍可通过 Tab 聚焦。点击它，或在 0 小于 `min` 时输入“0”并按 Enter，会触发可取消的 `sf-input-quantity-remove`，其 `detail` 包含 `{value, name, source}`（见“事件”）。长按“−”减到下限后停止，必须再次点击才会请求移除。字段不会自行删除，页面负责移除商品行并提供“撤销”操作。此模式需设置下限，默认关闭。 |
| `remove-label` | 字符串 | — | — | 移除模式下删除按钮的无障碍名称（C122）。默认按页面语言显示“移除”（英语为“Remove”），购物车可设为“从购物车中移除”。 |
| `aria-label` | 字符串 | 空 | — | 未在字段内部显示标签时使用的 spinbutton 无障碍名称。页面已在旁边显示标签时（如 Framework 字段渲染器），可据此命名而无需重复显示标签。 |
| `value` | 字符串 | 空 | — | 使用小数点指定的数值（如 `2567.5`）。留空表示没有数值。元素属性返回数值或 null，接受数值、数字字符串或 null。值会舍入到字段指定的小数位数。通过代码赋值不触发事件。 |
| `inherited-value` | 字符串 | 空 | — | 当字段没有自定义数值时显示的上级默认值。以提示色和“继承”标记显示，实际表单值仍为空；有自定义值后，可点击重置按钮恢复继承状态。 |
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
| `clear()` | 对象 | 通过代码清空字段，相当于 setValue(null)。返回元素本身。 |
| `stepUp(args?: object)` | 对象 | 增加值 `count` 步（默认为 1），不会超出边界。不发送事件。返回元素本身。 |
| `stepDown(args?: object)` | 对象 | 减少值 `count` 步（默认为 1），在边界内。不发送事件。返回元素本身。 |
| `setError(args: object)` | 对象 | 显示错误消息并进入错误状态，或传入空消息同时清除两者。设置 error-message 和 invalid。返回元素本身。 |
| `setValue(value: number\|string\|null)` | 对象 | 通过代码设置数值，接受数值、带小数点的数字字符串或表示无值的 null。按字段精度舍入，但不限制到上下限。代码赋值不触发事件。返回元素本身。 |
| `resetToInherited()` | 布尔值 | 像重置按钮一样恢复继承值。先触发可取消的 sf-field-reset，再触发 input 和 change。返回是否已执行重置。 |
| `getInputElement()` | 对象或空值 | 返回 spinbutton 的文本字段或在渲染前为 null。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | 确认数值时触发：通过 Enter 或移出焦点确认输入、点击按钮（一次长按只触发一次）、键盘调整或重置。每次用户更改触发一次。事件是在元素上触发的 CustomEvent，内部输入框的原生 change 不向外传播。仅重新格式化文本而未改变数值时不触发。 |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | 数值变化时触发：输入内容可解析为不同数值时、按钮或按键每移动一步时，以及 change 即将报告一个尚未通知的新值时。detail 与 change 相同。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 用户点击“恢复继承值”时触发。此事件由支持继承的字段共用，表单可统一监听并根据 `detail.tag` 区分字段。事件在清除值之前触发，`preventDefault()` 可保留原值。否则字段清除本地值，发出常规 `change`，重新显示继承值并获得焦点。 |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | C122。移除模式下，点击删除按钮或输入“0”并按 Enter 会请求移除字段对应的行。字段自身不执行删除，页面负责移除。若输入“0”后未取消请求，则撤销这次输入；若取消请求，则按普通越界数值保留“0”并显示错误。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-quantity>`，契约 `smart.input-quantity` 版本 `1.13.2` |
| 发行版本 | Framework 发行版 `ui-87018fb0417e` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能调整。已可在 Studio 中使用，尚未在产品中验证。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作数值输入框。须提供标签或 `aria-label`，支持 `Tab`、`↑`、`↓`、`PageUp`、`PageDown`、`Home`、`End`、`Enter` 和 `Esc`。 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## 另请参阅

- [范围滑块](/zh-hans/smart/forms/range-slider/) — 在刻度上选择的值。
- [文本字段](/zh-hans/smart/forms/inputs/) — 任意数字，无按钮。
- [使用 CSS 类的数量输入框](/zh-hans/components/forms/quantity/) — 以静态标记实现相同的字段。
- 示例方案：[结账](/zh-hans/recipes/edit/checkout/)
