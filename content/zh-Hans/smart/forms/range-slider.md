---
title: "范围滑块"
description: "在有上下限的刻度上拖动滑块，选择单个数值或一个区间。"
---

# 范围滑块

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

范围滑块在一条刻度上提供一个或两个滑块，
适合粗略调整价格、音量或距离。若需要输入精确数值，
可在旁边添加[输入框](/zh-hans/smart/forms/inputs/)。

使用 CSS 类的版本见[范围滑块](/zh-hans/components/forms/range-slider/)。`<sf-slider-range>` 根据属性生成该控件。

## 示例

:::example {id="smart-components/range-slider/overview" label="效果" preview=sandbox log="change" log_console=true log_open=false}
:::

## 标记

为滑块设置无障碍名称和数值：

```html
<sf-slider-range aria-label="音量" value="30"></sf-slider-range>
```

`<sf-slider-range>` 上的 `aria-label` 或 `aria-labelledby` 会传递给滑块。`min` 和 `max` 指定上下限，默认为 0 和 100。`value` 为当前值；使用两个滑块时，填写两个用逗号分隔的数值。超出范围的数值会被限制到最近的边界。

## 变体

### 一个值或范围

`value`、`multiple`、`margin` · [属性参考](#属性)

在 `value` 中指定两个数或设置 `multiple` 即可显示两个滑块，分别表示下限和上限。`margin` 指定两者之间的最小距离。`lower-label` 和 `upper-label` 分别设置两个滑块的无障碍名称。

:::example {id="smart-components/range-slider/handles" label="单滑块与双滑块"}
:::

### 名称与值

`label`、`value-display`、`prefix-text`、`suffix` · [属性参考](#属性)

`label` 在滑块上方显示字段名称，同时为滑块命名。`value-display` 控制数值的显示方式：`none`（默认）隐藏可见数值，但屏幕阅读器仍会朗读；`text` 在标签行末显示数字；`tooltip` 在拖动或通过键盘聚焦时，在滑块上方显示提示框。`prefix-text` 和 `suffix` 可添加单位。

:::example {id="smart-components/range-slider/labels" label="名称与值"}
:::

### 起止值输入框

`field` · [属性参考](#属性)

`field` 在轨道行末添加一个输入框。双滑块显示区间，如“5 000 – 20 000 ₽”；单滑块显示一个数值。其高度与同档位的表单字段一致，便于并排排列。输入数值后按 `Enter` 或移出焦点，滑块会移动到相应位置；拖动滑块也会同步更新数值。

:::example {id="smart-components/range-slider/field" label="起止值输入框"}
:::

### 刻度与标签

`ticks`、`scale`、`marks` · [属性参考](#属性)

当总步数不超过 20 时，`ticks` 在轨道上为每一步绘制刻度点。`scale` 在轨道下方标出两端的数值。`marks` 可为指定数值设置标签，例如 `"1:差,3:一般,5:好"`。

:::example {id="smart-components/range-slider/ticks" label="刻度与标签"}
:::

### 轨道填充

`connect` · [属性参考](#属性)

`connect` 设置轨道的填充区段。单滑块默认使用 `lower`，从最小值填充到滑块；`upper` 则从滑块填充到最大值，适合“至少”类设置。双滑块默认填充两者之间的区段；`connect="false"` 关闭填充。

:::example {id="smart-components/range-slider/connect" label="轨道填充"}
:::

### 步长和精度

`step`、`page-step`、`precision` · [属性参考](#属性)

`step` 设置步长；省略时数值连续变化。`page-step` 设置 `PageUp` 和 `PageDown` 每次移动的距离，默认为十个步长。`precision` 指定显示的小数位数；省略时取自 `step`。千位分隔遵循页面语言，例如俄语写作“20 000”。

:::example {id="smart-components/range-slider/step" label="步长和精度"}
:::

## 状态

### 已禁用

`disabled` · [属性参考](#属性)

`disabled` 禁用滑块，也可在代码中调用 `setDisabled()`。

:::example {id="smart-components/range-slider/state-disabled" label="禁用的滑块"}
:::

### 只读

`readonly` · [属性参考](#属性)

`readonly` 显示当前值并禁止修改。只读字段显示等高的浅色边框，滑块和填充区域呈灰色。每个滑块仍可通过 `Tab` 聚焦并读出当前值。

:::example {id="smart-components/range-slider/readonly" label="只读"}
:::

## 行为

### 值与事件

当用户松开滑块、点击轨道或用键盘移动滑块时，组件会触发可冒泡的 `change` 事件。其中 `event.detail` 包含：

| 字段 | 内容 |
|:---|:---|
| `value` | 单滑块为数值，双滑块为包含两个数值的数组 |
| `values` | 所有滑块的值数组 |
| `handleCount` | 铅笔数量：1 或 2 |
| `handle` | 手柄的编号，从零开始 |

通过代码设置值不会触发 `change`。在拖动时，数值会持续变化。`onUpdateValue(handler)` 会在每一步调用处理函数，并将当前值作为第一个参数。

:::example {id="smart-components/range-slider/range" label="价格范围"}
:::

### 脚本中的值与表单值

`value` 属性以字符串形式返回当前值，双滑块的两个值用逗号分隔。赋值或调用 `setValue()` 时可传入字符串、数值或数组。元素的 `value` 特性也会随滑块更新。

设置 `name` 后，值会随表单提交。单滑块提交一个数值，双滑块提交两个同名条目（`price=5000&price=20000`）。禁用时不提交。

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### 键盘控制

方向键移动一步；`PageUp` 和 `PageDown` 按 `page-step` 移动；`Home` 和 `End` 移至当前滑块可达的两端。`keyboard="false"` 禁用键盘操作；如果没有其他输入方式，请保持键盘操作开启。

## 无障碍

- 为滑块命名：`<sf-slider-range>` 上的可见 `label` 或 `aria-label` 会传递给滑块。双滑块还需分别提供 `lower-label` 和 `upper-label`。
- 每个滑块均为独立的 `Tab` 停靠点，角色为 `slider`。屏幕阅读器会朗读包含 `prefix-text` 和 `suffix` 的当前值，以及考虑另一滑块位置后可选的范围。
- 方向键移动一步，`Home` 和 `End` 移至当前滑块可达的两端。`keyboard="false"` 禁用键盘操作；如果没有其他输入方式，请保持键盘操作开启。
- 在从右向左的书写方向下，最小值位于右侧。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `min` | 数值 | `0` | — | — |
| `max` | 数值 | `100` | — | — |
| `start` | 字符串 | 空 | — | — |
| `multiple` | 布尔值 | 否 | — | — |
| `step` | 数值 | — | — | — |
| `page-step` | 数值 | — | — | PageUp、PageDown 和 Shift 加方向键移动的距离。省略时为十个步长，与 sf-input-quantity 相同。 |
| `ticks` | 布尔值 | 否 | — | 总步数不超过 20 时，在每一步绘制一个刻度点。刻度点使用滑块所在表面的背景色。 |
| `scale` | 布尔值 | 否 | — | 在轨道下方标出 min 和 max，按滑块的语言和数字格式显示。 |
| `marks` | 字符串 | 空 | — | 在轨道下方为指定数值添加标签。使用逗号分隔的“值:文字”对，如 "1:差,3:一般,5:好"；省略文字时显示数值本身。设置后取代轨道两端的标签。 |
| `field` | 布尔值 | 否 | — | 区间输入框（C80、C202、C261）。滑块组件自身宽度达到 26rem 时，轨道行末显示一个区间输入框，如“5 000 – 20 000 ₽”（单滑块显示单个数值）。较窄时，轨道下方显示“从…”和“到…”两个输入框，占满可用宽度，每个框均可容纳完整数值；并排放不下时，第二个移至下行（C261）。单位写在标签中，如“价格，₽”。输入框高度按尺寸档位确定。输入数值（可带单位）后按 Enter 或移出焦点即可移动滑块；拖动滑块会更新数值。启用后，标签行末的数值将隐藏。 |
| `margin` | 字符串 | 空 | — | — |
| `connect` | 字符串 | 空 | — | — |
| `keyboard` | 布尔值 | 是 | — | — |
| `label` | 字符串 | 空 | — | 滑块上方的可见标签。在没有 aria-label、aria-labelledby 或 lower-label/upper-label 时也用于给滑块命名。2027-01-01 之前，此处仍可使用 none、text 和 tooltip 表示 value-display。 |
| `hint` | 字符串 | 空 | — | 字段下方的帮助文字，作用与 sf-input 的 `hint` 相同（C153），使用提示色，字号比数值小一档。每个滑块和每个区间输入框均通过 `aria-describedby` 关联该说明。 |
| `help` | 字符串 | 空 | — | 在标签后显示“?”帮助标记（sf-help-mark，样式 C133），与 sf-input 的 `help` 相同（C153 (8)）。标记和标签比数值小一档，标签行高度保持不变。标记不计入滑块名称。 |
| `value-display` | 字符串 | `none` | `none`, `text`, `tooltip` | 数值可隐藏（滑块仍会朗读该值）、在标签行末以文字显示，或在拖动及键盘聚焦时以提示框显示。旧名称 label 支持至 2027-01-01。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 与其他表单字段采用相同的尺寸档位。滑块行高为 32 / 40 / 48，手机上为 28 / 36 / 44；滑块本身为 20 / 24 / 28。 |
| `prefix-text` | 字符串 | 空 | — | — |
| `suffix` | 字符串 | 空 | — | — |
| `lower-label` | 字符串 | 空 | — | — |
| `upper-label` | 字符串 | 空 | — | — |
| `precision` | 整数 | — | 0 至 20 | 显示或朗读数值时使用的小数位数。省略时从 `step` 推导（例如 0.5 为一位），与 sf-input-quantity 一致。实际显示位数不会小于步长精度，以免四舍五入后偏离步长。旧名称 `decimals` 支持至 2027-01-01。 |
| `grouping` | 布尔值 | 是 | — | 按页面语言使用千位分隔符（如俄语的“20 000”）。`grouping="false"` 连续显示数字，适合年份和代码。 |
| `locale` | 字符串 | 空 | — | 设置数值的格式化语言。省略时采用页面语言（`lang`），例如俄语页面以小数逗号朗读带千克单位的数值。 |
| `tooltip-position` | 字符串 | 空 | — | 拖动时数值提示框的位置：top（默认）或 bottom。 |
| `label-position` | 字符串 | 空 | — | — |
| `disabled` | 布尔值 | 否 | — | — |
| `readonly` | 布尔值 | 否 | — | 只读模式。字段显示等高浅色边框，滑块和填充使用中性色。滑块保留焦点、带有 aria-readonly 并朗读当前值；键盘和指针均无法修改。值仍随表单提交。 |
| `name` | 字符串 | 空 | — | 提交表单时使用的字段名称。单滑块提交一个数值，双滑块提交两个同名条目（price=5000&price=20000）。禁用时不提交。 |
| `value` | 字符串 | 空 | — | — |
| `aria-label` | 字符串 | 空 | — | — |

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
| `getSliderRoot()` | 对象或空值 | 返回内部滑块根元素（.sf-range-slider），渲染前返回 null。 |
| `getValue()` | 数字或列表或空 | 返回当前值：单滑块返回数值，双滑块返回包含两个数值的数组。滑块创建前返回 null。 |
| `setValue(nextValue: number\|string\|array)` | 对象 | 在代码中设置值，可传入数值、逗号分隔的字符串或数组。如果没有显式设置 multiple，滑块数量随值确定。组件根据 range、step 和 margin 修正值，并同步至 value 特性。不会触发 change。 |
| `setDisabled(nextValue?: boolean)` | 对象 | 设置或移除 disabled 特性并重新渲染。 |
| `setState(nextState: object)` | 对象 | 应用指定的键：value 通过 setValue 设置，multiple 显式设置滑块数量，disabled 通过 setDisabled 设置。其他键以 kebab-case 名称写入特性；值为 false、null、undefined 或空值时移除该特性，true 则将其设为空特性。 |
| `onUpdateValue(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-range-slider-update 事件处理函数，调用参数为 (value, detail, event)。非函数参数会被忽略。 |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | 对象 | 同 onUpdateValue。 |
| `onChange(handler: function, options?: object)` | — | 监听表示数值已确定的 change 事件，调用 handler(value, detail, event)。返回元素本身。 |
| `onSliderChange(handler: function, options?: object\|boolean)` | 对象 | 与 onChange 相同。订阅的标准事件名称为 change。 |
| `onSet(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-range-slider-set 事件处理函数，调用参数为 (value, detail, event)。非函数参数会被忽略。 |
| `onSliderSet(handler: function, options?: object\|boolean)` | 对象 | 同 onSet。 |
| `onStart(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-range-slider-start 事件处理函数，调用参数为 (value, detail, event)。非函数参数会被忽略。 |
| `onSliderStart(handler: function, options?: object\|boolean)` | 对象 | 同 onStart。 |
| `onEnd(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-range-slider-end 事件处理函数，调用参数为 (value, detail, event)。非函数参数会被忽略。 |
| `onSliderEnd(handler: function, options?: object\|boolean)` | 对象 | 同 onEnd。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | 用户松开滑块、点击轨道或按键确定数值时触发。`detail` 包含 `values`、`value`、`handleCount` 和 `handle`。通过代码设置值时不触发。应用应监听此事件。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-slider-range>`，契约 `smart.slider-range` 版本 `1.8.0` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作滑块，须提供标签或 `aria-label`。支持键盘操作：`Tab`、`←`、`→`、`↑`、`↓`、`PageUp`、`PageDown`、`Home`、`End`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider-range` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider-range` |

## 另请参阅

- [数量输入框](/zh-hans/smart/forms/quantity/) — 用“−”和“+”按钮调整精确数值。
- [文本输入框](/zh-hans/smart/forms/inputs/) — 在刻度旁输入精确数值。
- [使用 CSS 类的范围滑块](/zh-hans/components/forms/range-slider/) — 以静态标记实现相同的滑块。
