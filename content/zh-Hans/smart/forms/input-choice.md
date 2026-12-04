---
title: "选项卡片"
description: "在带名称、说明、图标和徽标的卡片中选择一项或多项的表单字段。"
---

# 选项卡片

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

此表单字段允许用户从卡片中选择一项或多项。
每张卡片都有名称和说明，也可以显示价格和期限、
图片或简短的徽标。适合选项较少且每项都需要说明的情况，例如配送方式、支付方式、资费方案、模块或网站模板。所有选项同时可见，在手机上纵向排列。

如果选项很多或无需说明，可使用[单选按钮](/zh-hans/smart/forms/radio/)、[复选框](/zh-hans/smart/forms/checkbox/)或[下拉列表](/zh-hans/smart/navigation/dropdown/)。

## 示例

:::example {id="smart-components/input-choice/overview" label="配送" preview=sandbox}
:::

## 标记

通过 `items` 提供选项。可以设置元素属性，在标签内嵌入 `<script type="application/json" data-sf-settings>` JSON 块，或在 HTML 特性中写入 JSON。

```html
<sf-input-choice layout="list" label="配送" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "快递配送", "caption": "按约定时间送达", "price": "350 ₽", "term": "2–3 天"},
    {"value": "pickup", "label": "取件点", "caption": "全国有 2,000 多个自提点", "price": "150 ₽", "term": "1–2 天", "badge": "优惠"}
  ]}</script>
</sf-input-choice>
```

选项字段：

| 字段 |  | 值 |
|:---|:---|:---|
| `value` | 必须 | 随表单提交的值。缺少值或值重复的选项会被跳过。 |
| `label` |  | 卡片名称，也可以用 `title` 提供。省略时显示该项的值。 |
| `caption` |  | 名称下方的说明。 |
| `price` |  | 价格。在列表行中显示在名称行末的独立列中，在平铺卡片中则显示在底部分隔线下方。 |
| `term` |  | 价格下方的时限或计费周期，例如“2–3 天”或“每月”。 |
| `image` |  | `picture` 布局使用的图片地址。 |
| `icon` |  | 图标位于名称前。 |
| `badge` |  | 名称旁的简短徽标，例如“优惠”或“新品”。 |
| `disabled` |  | 此卡片不可选。 |

`label` 显示在卡片上方，也是选项组的名称；`hint` 显示在卡片下方。

## 变体

### 布局

`layout` · 默认值 `tile` · [属性参考](#属性)

根据需要比较的内容选择布局。点击整张卡片即可选择，名称行中的选中标记是原生单选按钮或复选框。

**列表行**（`list`）适合配送和支付方式。各项置于同一边框内，行间以细线分隔。选择标记位于行首，价格和期限在行末上下排列。`columns` 在此布局中无效。

:::example {id="smart-components/input-choice/layout-list" label="行：支付" preview=sandbox}
:::

**平铺卡片**（`tile`）适合资费方案和模块。选择标记位于右上角。名称、说明和价格左对齐，价格显示在底部分隔线下方。

:::example {id="smart-components/input-choice/layout-tile" label="平铺卡片：资费方案" preview=sandbox}
:::

**图片卡片**（`picture`）适合模板和外观选项。图片铺满卡片宽度，下方显示标签，选择标记位于标签行末。字段窄于 30rem 时（如手机），每张卡片改为图片在行首的横向布局。

:::example {id="smart-components/input-choice/layout-picture" label="图片卡片：网站模板" preview=sandbox}
:::

### 单选与多选

`multiple` · 默认关闭 · [属性参考](#属性)

省略 `multiple` 时仅可选择一项，卡片用作单选按钮；启用 `multiple` 时可选择多项，每张卡片使用复选框。选中后，卡片同时显示实心标记、主色边框和浅色背景，用户可通过形状和颜色辨别状态。

:::example {id="smart-components/input-choice/multiple" label="多选：模块" preview=sandbox}
:::

### 标题旁的图标

`icon` （选项） · [属性参考](#属性)

当选项没有价格或图片时，图标可帮助用户迅速识别网站类型、栏目或登录方式。同一字段中的选项应统一使用或省略图标。

:::example {id="smart-components/input-choice/icons" label="图标：网站类型" preview=sandbox}
:::

### 网格布局

`columns` · 默认值 `auto` · [属性参考](#属性)

`auto` 以宽度不小于 `--sf-choice-min-inline-size`（15rem）的卡片填满可用空间。`1` 到 `4` 的数字指定最大列数。如果卡片宽度不足，组件会减少列数。手机上自动排列为单列。

:::example {id="smart-components/input-choice/columns" label="网格 auto，2 和 1" preview=sandbox}
:::

## 状态

### 错误与禁用状态

`invalid`、`error-message`、`disabled` · [属性参考](#属性)

页面通过 `invalid` 表示字段无效。未选卡片显示错误色边框，卡片下方的 `hint` 由 `error-message` 取代。`disabled` 禁用所有卡片，用户无法选择，字段值也不随表单提交。针对单个选项设置 `disabled` 只会禁用对应的卡片，如上例所示。

:::example {id="smart-components/input-choice/states" label="错误与禁用状态" preview=sandbox}
:::

## 行为

### 表单中的值

`name`、`value`、`required` · [属性参考](#属性)

`value` 是选中项的值；使用 `multiple` 时，各值按选项顺序以逗号分隔，例如 `local,s3`。重置表单会恢复 `value` 特性指定的值。表单以 `name` 为字段名提交选中值，多选时每个值各占一个同名条目。未选择任何选项时不提交该字段；若设置了 `required`，则无法提交表单。

通过代码设置 `value` 时可传入字符串或列表，例如 `field.value = ['local', 's3']`。`selected` 属性以列表形式返回选中的值。

在示例中先不选择类型，尝试提交表单；然后选择一种类型并再次提交。日志会显示提交的数据。

:::example {id="smart-components/input-choice/form" label="两个字段" preview=sandbox log_console=true log_open=false}
:::

### 事件

用户选择选项或取消勾选时，先触发 `input`，再触发 `change`，每次点击各触发一次。`detail` 包含新值 `value`、选中值列表 `values`、被点击的选项 `item` 及其当前选中状态 `checked`。通过代码设置 `value`、重置或恢复表单不会触发事件。

:::example {id="smart-components/input-choice/events" label="事件" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## 无障碍

- 组件内部使用浏览器原生单选按钮和复选框，沿用熟悉的键盘操作方式。
- 单选时，`Tab` 移至选中卡片；若未选任何项，则移至第一张。方向键移动并选中相邻卡片，可从末尾循环至开头。
- 多选时，`Tab` 依次聚焦各卡片，空格键切换选中状态。
- 选项组的名称来自元素的 `label` 或 `aria-label`，其描述来自提示或错误消息。每张卡片使用自身的名称和说明作为无障碍名称和描述。
- 通过键盘操作时，卡片外围显示焦点环。使用鼠标点击时不显示焦点环。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `searchable` | 布尔值 | 否 | — | `appearance="list"` 在选项上方显示搜索框。未提供数据源时，根据名称和说明筛选现有选项，忽略大小写和变音符号。有数据源时会将查询传给数据源。搜索框自身的 `input` 和 `change` 保留在组件内部。启用搜索或数据源时，列表打开前已选中的选项排在最前，打开后选择其他项不会改变顺序。 |
| `option-look` | 字符串 | 空 | `badge`, `dot` | 设置选项颜色的呈现方式。`badge` 将名称显示为同色浅底徽标，与表格单元格一致；`dot` 在名称前显示色点。省略时遵循旧选项键（`scheme` 使用徽标，`swatch` 使用色点），其他情况默认使用徽标。下拉列表、按钮、复选列表、视图和单元格均采用同一规则。 |
| `control-position` | 字符串 | `start` | `start`, `end` | 在 `appearance="list"` 中，`start` 将复选框或单选按钮置于名称前（默认设计），`end` 将其置于行末且行占满列表宽度，适合单字段筛选面板。选择控件在文档顺序中始终位于最前。 |
| `panel` | 布尔值 | 否 | — | 将 `appearance="list"` 用作下拉面板内容（字段筛选）时，搜索框位于面板顶部，与展开的 `sf-dropdown` 一致。搜索行横跨列表，带有上下内边距和细分隔线，高度为 48（手机上为 44）。搜索图标与各行的图片对齐；若行内无图片，则与行末对齐。搜索文字与选项名称对齐。各行遵循面板内边距，图片与名称之间留有行内间距。多选列表中输入搜索词时，首行显示“选择搜索结果 (N)”，可一次选中 N 个已匹配但尚未选中的选项。 |
| `multiple` | 布尔值 | 否 | — | 允许选择多个选项，卡片用作复选框。省略该属性时只能选一项，卡片用作单选按钮。 |
| `appearance` | 字符串 | `cards` | `cards`, `list` | `cards` 以 `tile`、`list` 或 `picture` 布局显示卡片（C28）。`list`（C165 (1)）显示完整的复选框或单选按钮组。标签作为标题（文字档位 `1`，中等字重）并带有自己的“*”和“?”，其下显示提示。每个选项使用与 sf-checkbox 或 sf-radio 相同的 CSS 类控件行：尺寸 `1` 时高 40，带说明时高 60；仅控件和文字可点击。错误消息及图标位于最后一行下方。此模式不显示选项图标、徽标、价格、时限和图片。两种外观使用相同的值、表单行为、键盘操作和事件。 |
| `layout` | 字符串 | `tile` | `tile`, `list`, `picture` | 卡片布局（决策 C28）。tile 将卡片排列成网格，选择控件位于名称行末，名称、说明和价格左对齐，价格位于底部分隔线下方（如资费方案、模块）。list 将各行置于一个边框内，以分隔线划分，行首是选择控件，名称行末分列显示价格和时限（如配送、支付）；columns 无效。picture 在卡片上方铺满图片，下方显示标签，选择控件位于标签名称行末。字段窄于 30rem 时（手机），卡片变为图片在前的横向行。 |
| `flow` | 字符串 | `auto` | `auto`, `row`, `column` | `list` 外观的行布局（C165 (3)），只在该外观生效。卡片使用 `layout`。`auto` 将不超过三个短选项（名称不超过 20 个字符且无说明）排在一行，否则排为一列。`row` 并排显示，间距为 `--sf-space-1`，空间不足时换行，字段窄于 24rem 时改为单列（容器断点 g2，可覆盖手机而保留半宽表单列的横排）。`column` 始终纵向排列。 |
| `columns` | 字符串 | `auto` | `auto`, `1`, `2`, `3`, `4` | tile 和 picture 使用网格。auto 以不窄于 --sf-choice-min-inline-size（15rem）的卡片填满可用宽度，数值指定最大列数。宽度不足时自动减少列数，手机上纵向排列。list 始终为单列。 |
| `label` | 字符串 | 空 | — | 卡片上方的字段标签，也是选项组的名称。未设置时使用元素的 `aria-label`。 |
| `hint` | 字符串 | 空 | — | 卡片下方的文字，用于描述选项组。 |
| `help` | 字符串 | 空 | — | 标签后显示“?”帮助标记（sf-help-mark，样式 C133；C153 (8)、C165 (1)）。标记尺寸为 `1/3`，距标签 `--sf-space-1/4`，与标签同行以保持行高。其名称包含主题（“了解更多：<标签>”，运行时 `lang` 的 `help` 文案）。说明为空时不显示。 |
| `name` | 字符串 | 空 | — | 表单字段名称。提交时携带选中值，使用 `multiple` 时为每个值提交一个同名条目。 |
| `required` | 布尔值 | 否 | — | 未选择任何选项时阻止表单提交（value-missing）。 |
| `disabled` | 布尔值 | 否 | — | 禁止选中或聚焦任何卡片，也不提交字段值。禁用父 `fieldset` 具有相同效果。单个选项上的 `disabled` 仅禁用对应的卡片。 |
| `invalid` | 布尔值 | 否 | — | 页面标记字段无效时，未选中的卡片显示错误色边框，下方显示 `error-message`。 |
| `error-message` | 字符串 | 空 | — | 存在错误时取代常规提示。 |
| `value` | 字符串 | 空 | — | 选中项的值。启用 `multiple` 时，值按选项顺序以逗号分隔；未选择时为空。重置表单会恢复 `value` 特性指定的值。通过代码设置字符串或列表不会触发事件。`selected` 属性以列表形式返回选中值。 |
| `aria-label` | 字符串 | 空 | — | — |
| `items` | 列表 | `[]` | 例如 `[{"value":"courier","label":"快递配送","caption":"按约定时间送达","price":"350 ₽","term":"2–3 天"},{"value":"pickup","label":"自提点","caption":"全国有 2,000 多个自提点","price":"150 ₽","term":"1–2 天","badge":"优惠"}]` | 选项数组 [{value, label, caption?, icon?, badge?, price?, term?, image?, disabled?}]。每个选项对应一张卡片，包含名称（label 或 title；来自 sf-dropdown 的早期键 text 支持至 2027-01-01，使用时会记录在 SF.deprecations 中）、说明（caption）、名称行中的图标、名称旁的简短徽标（sf-badge）、价格和时限（list 在名称行末分列显示；tile 和 picture 在卡片底部分隔线后显示），以及图片（picture 在标签上方铺满宽度）。可通过元素属性、内嵌 JSON 块或 JSON 格式的 HTML 特性提供。缺少 value 或 value 重复的项会被跳过。所有外观都支持三种视觉信息：avatar 接受地址或 {image, text}，在名称前显示图片（行中使用 sf-avatar）；icon 在名称前显示图标；color 接受徽标配色、调色板色调或十六进制颜色，按 option-look 显示。旧键 swatch（色点）和 scheme（徽标）是自带外观的 color 别名，支持至 2027-01-01。 |
| `provider` | 对象 | `null` | — | `appearance="list"` 可通过应用分批获取选项。数据源为异步函数 `(query, {cursor, limit, signal})`，返回 `{items, nextCursor?}`，与 `sf-input-lookup` 的数据源一致。设置函数时请求首批，输入搜索词后（最后一次按键 200 毫秒后）重新请求，滚动到底部时使用 `nextCursor` 获取下一批。列表末尾保留“显示更多”行供键盘操作。抛出错误或 Promise 被拒绝时显示错误行和“重试”。前一次调用通过 `signal` 中止，过期响应将被丢弃。已有选项（`items`）排在最前，因此尚未通过分批加载返回的已选项仍可显示。仅可通过元素属性设置。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公共方法。

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | 用户选择选项或在 `multiple` 模式下取消勾选时触发，先于 `change`，且数据相同。内部字段的事件不会向外传播。 |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | 用户更改值时每次点击触发一次。`detail.value` 是新值，`detail.values` 是选中值列表，`detail.item` 是被点击的选项，`detail.checked` 表示该项当前是否选中。通过代码赋值、重置或恢复表单不会触发事件。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-choice>`，契约 `smart.input-choice` 版本 `1.12.1` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 未提供占位内容。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作选项组，须提供标签或 `aria-label`。单选时，`Tab` 聚焦选中卡片（或第一张），方向键移动并选择相邻卡片，可从末尾循环到开头。多选时，`Tab` 依次聚焦各卡片，空格键切换选中状态。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-choice` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-choice` |

## 另请参阅

- [单选按钮](/zh-hans/smart/forms/radio/) — 从简短且无额外说明的选项中选择一项。
- [复选框](/zh-hans/smart/forms/checkbox/) — 一项“是或否”的设置。
- 示例方案：[卡片选择](/zh-hans/recipes/find/choice-cards/)、[结账](/zh-hans/recipes/edit/checkout/)
