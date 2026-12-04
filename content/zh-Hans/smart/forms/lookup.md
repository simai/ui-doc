---
title: "搜索选择器"
description: "通过网站提供的搜索按名称查找人员或对象，选中的结果显示为可移除的标签。"
---

# 搜索选择器

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.0]{variant=outline scheme=on-surface size=1/2}

搜索选择器按名称查找人员或对象。用户输入名称后，结果列表显示头像、名称和说明，可单选或多选。选中项以标签显示，可逐一移除。搜索由网站处理，适用于任意长度的候选列表。

## 示例

尝试添加小组成员：输入文字，选择一名成员，再移除其标签。最多可选三人。示例下方的日志会显示触发的事件。

:::example {id="smart-components/lookup/overview" label="参与者" preview=sandbox log_console=true log_open=false}
:::

为字段设置标签和表单名称，选项由网站提供：

```html
<sf-input-lookup label="参与者" name="members" multiple></sf-input-lookup>
```

## 适用场景

- **从长列表中选择人员或对象**：成员、负责人、客户、商品等，适合按名称搜索比逐项浏览更快的情况。
- **如果候选列表由网站管理**，可向服务器发送搜索请求。

## 不适用的场景

- **不超过七个已知选项**可以直接展示，无需搜索。使用[单选按钮](/zh-hans/smart/forms/radio/)或[下拉列表](/zh-hans/smart/navigation/dropdown/)。
- **自由文本，而非预设选择** — [文本字段](/zh-hans/smart/forms/inputs/)
- **独立标记** — [复选框](/zh-hans/smart/forms/checkbox/)

## 常见任务

### 标签旁的帮助说明

`help` · [属性参考](#属性)

`help` 在标签后放置“?”标记，用户可按需点击查看说明。标记不会增加标签行的高度，其无障碍名称包含标签文字，例如“了解更多：关注者”。`hint` 始终显示在字段下方。

:::example {id="smart-components/lookup/help" label="标签旁的问号"}
:::

### 单值与多值

`multiple`、`max-items` · [属性参考](#属性)

省略 `multiple` 时，选择即成为字段值，随后列表关闭。字段中显示选中项名称和清空按钮。试着在示例中选择负责人。

:::example {id="smart-components/lookup/single" label="责任人"}
:::

使用 `multiple` 时，选中项按选择顺序显示为标签，选择后列表保持打开，如[示例](#示例)所示。`max-items` 限制可选数量。超出时拒绝本次选择，在列表下方显示“最多 3 项”等提示。

### 由网站执行搜索

`provider`、`min-length`、`max-results`、`exclude` · 默认值 `min-length="2"` · [属性参考](#属性)

网站通过 `provider` 函数响应搜索。本例通过延迟模拟服务器：“安”可匹配多名成员，结果分页时底部显示“显示更多”；“找不到”没有结果；“故障”显示错误和“重试”按钮；“断网”表示搜索不可用。用户不能邀请自己，因此用 `exclude` 从结果中排除安宁。

:::example {id="smart-components/lookup/provider" label="网站搜索" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} 或 {status: 'unavailable'}
};
```

| `provider` 的响应 | 用户看到的内容 |
|:---|:---|
| `{items}` | 找到的条目；空列表 — “未找到任何内容” |
| `{items, nextCursor}` | 行和“显示更多”：下次调用将获得 `cursor` |
| `{status: 'unavailable'}` | 显示中性的“搜索不可用”提示 |
| 错误 | 错误行和“重试”按钮 |

- 输入字符数少于 `min-length` 时，列表提示还需输入多少字符，暂不发出请求。
- 输入停顿满 `debounce`（120 毫秒）后调用 `provider`。通过 `signal` 取消前一次调用，过期响应将被忽略。
- `max-results` 设置每次请求的行数。返回的行数恰好达到上限并不代表还有下一页；请使用 `nextCursor` 表示有后续结果。
- `exclude` 指定从每次响应中排除的值，例如用户本人或已添加的成员。筛选由组件完成。

对于较短的固定列表，可通过 `options` 一次性提供所有选项，由组件本地搜索，无需 `provider`。本页其他示例均采用此方式。`options` 和 `exclude` 可作为元素属性设置，或在子元素 `<script type="application/json" data-sf-settings>` 中以 JSON 提供。`provider` 只能作为元素属性设置。

### 获得焦点时显示最近使用的选项

`suggest` · [属性参考](#属性)

启用 `suggest` 后，空字段获得焦点就会向网站发送空查询并显示响应，例如最近选择或常用选项。未启用时，空字段会提示需输入的字符数。

搜索期间，旧结果留在原位，颜色稍微淡化。等待超过一秒后，列表底部显示“正在搜索…”及进度指示器。名称和说明中匹配查询的部分使用中等字重。

:::example {id="smart-components/lookup/suggest" label="获得焦点时显示最近使用的选项" preview=sandbox log_console=true log_open=false}
:::

### 创建记录

`create` · [属性参考](#属性)

启用 `create` 后，如果搜索结果和已选项均与查询不完全匹配，则列表末尾显示“创建‘…’”。选择该行会触发带有文本的 `sf-input-lookup-create` 事件。应用负责创建记录，然后通过 `detail.respond()` 返回新记录或错误。组件会像普通选项一样选中新记录，错误则显示在列表下方。`create="email"` 仅对电子邮件地址提供“添加地址…”。

在示例中输入「紧急」并选择创建行；「s」——少于两个字母——应用将拒绝。

:::example {id="smart-components/lookup/create" label="创建标签" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
event.detail.respond(api.createTag(event.detail.text)); // {value, label} 或 {error}
});
```

### 手机端

屏幕宽度低于 `lg` 时，列表会以面板形式覆盖在页面上，
搜索框位于顶部，结果在其下方。点击“完成”关闭面板。
打开 [示例](#示例) 在手机宽度上 — 示例框查看按钮。

## 外观

### 外观

`appearance` · 默认值 `bordered` · [属性参考](#属性)

该控件会根据[文本字段](/zh-hans/smart/forms/inputs/#外观)的背景进行调整。

:::example {id="smart-components/lookup/appearance" label="外观样式"}
:::

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

选择与其他表单字段相同的尺寸档位。每档高度与同档位的文本输入框和按钮一致。

:::example {id="smart-components/lookup/sizes" label="尺寸"}
:::

## 状态

### 错误

`required`、`invalid`、`error-message` · [属性参考](#属性)

`required` 阻止在未选择任何项时提交表单，字段下方的错误消息说明需要选择什么。

:::example {id="smart-components/lookup/state-error" label="带错误的字段"}
:::

### 只读

`readonly` · [属性参考](#属性)

显示已选项并随表单提交，但没有搜索或移除按钮。

:::example {id="smart-components/lookup/state-readonly" label="只读"}
:::

### 禁用

`disabled` · [属性参考](#属性)

禁用的字段无法搜索或修改，值也不会随表单提交。

:::example {id="smart-components/lookup/state-disabled" label="不可用字段"}
:::

## 通过代码操作

### 值与事件

`value` · [事件参考](#事件)

- 一个值 — `{value, label}` 或 `null`。
- 多选（`multiple`）时，按选择顺序返回 `{value, label}` 列表，未选择时为空列表。
- 选项可带 `caption`（说明）和 `avatar`（`{src}` 或 `{initials}`）。选中项会保留这些信息，显示标签时无需再次请求。
- 表单只提交值，单选提交一个条目，多选为每个值提交一个条目。显示名称不会提交。

这与[属性卡](/zh-hans/sets/view/properties/)中字段参考项的值相同。

| 事件 | 触发时机 |
|:---|:---|
| `input`，然后 `change` | 值由用户更改：选择、删除标签、`Backspace` 在空搜索字段中 |
| `sf-input-lookup-create` | 人选择了「创建“…”」这一选项；回答 — `detail.respond()` |

`detail` 为 `{value, item, action}`，其中 `action` 取 `added`、`removed` 或 `replaced`。输入搜索词不会触发值变更事件；通过代码赋值、重置表单或由浏览器恢复表单也不会触发。事件显示在[示例](#示例)下方的日志中。

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## 无障碍

- 搜索框的角色为 `combobox`，带有 `aria-expanded`、`aria-controls` 和 `aria-activedescendant`。结果列表为 `listbox`，各行均为带 `aria-selected` 的 `option`。
- 方向键在结果行之间移动，`Home` 和 `End` 跳至首行和末行，`Enter` 选择。第一次按 `Escape` 关闭列表，第二次清空查询。在空搜索框中按 `Backspace` 可移除最后一个标签。
- 字段在 `Tab` 顺序中占一个停靠点。用 `←` 和 `→` 在标签之间移动，用 `Delete` 或 `Backspace` 移除标签。屏幕阅读器会播报名称、位置和操作，例如“安宁，第 1 项，共 3 项，按 Delete 移除”。
- 状态栏 — 搜索，「未找到内容」，错误，限制 — 以礼貌的方式说明 (`role="status"`)
- 边框、高度和文字与同尺寸的[单行文本框](/zh-hans/smart/forms/inputs/)一致。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段尺寸档位与 sf-input 一致（1/3、1/2、1、2、3），同时调整文字、边框及内边距。选中标签与字段文本同行，结果行中的图片小一档。 |
| `width` | 字符串 | 空 | 空、`short`、`medium`、`long` | 按预期内容长度设置字段宽度：`short` 对应宽度标尺的 20 个字符单位（`--sf-field--width-short`，适合日期、数字和代码），`medium` 为 28 个单位（姓名、电话），`long` 为 44 个单位（路径、电子邮件、地址）。字段宽度不超过此值和父容器宽度。字符单位会随字号、密度和设备变化：字号为 16 时分别为 160 / 224 / 352 px，紧凑布局和手机上为 140 / 196 / 308 px。默认留空时占满容器宽度。 |
| `appearance` | 字符串 | `bordered` | `bordered`, `filled` | 字段外观：带边框或填充背景，与 sf-input 的两种外观相同。 |
| `label` | 字符串 | 空 | — | 字段的可见名称；它命名搜索字段和列表。没有它，名称将交给 aria-label 标签。 |
| `placeholder` | 字符串 | 空 | — | 在搜索字段为空时显示。 |
| `hint` | 字符串 | 空 | — | 字段下方的说明行，用于描述搜索框。 |
| `help` | 字符串 | 空 | — | 标签文字后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。标记和标签比输入值小一档，标签行高度保持不变。标记的无障碍名称包含主题，例如“了解更多：<标签>”。说明为空时不显示标记。 |
| `name` | 字符串 | 空 | — | 表单字段名。单选提交一个条目，多选为每个值提交一个同名条目。仅提交值，不提交显示名称。 |
| `multiple` | 布尔值 | 否 | — | 允许多选，选中项按选择顺序显示为标签，选择后保持列表打开。省略时一次只选择一个值，随后关闭列表。 |
| `chips` | 字符串 | `wrap` | `wrap`, `row` | 仅用于多选。`wrap` 让所有标签按需换行，适合表单；`row` 保持单行，溢出项合并为“+N”标签，适合筛选器、表格和卡片（C58）。点击“+N”或聚焦字段可展开所有标签，移出焦点后折叠。 |
| `max-items` | 数值 | `0` | — | 仅在 `multiple` 模式下有效，限制最多可选择的项数。超出时拒绝新增选择并显示提示。0 表示不限制。 |
| `min-length` | 数值 | `2` | — | 调用 provider 所需的最少字符数。不足时，列表仅显示提示。使用 options 进行本地搜索不受此限制。 |
| `suggest` | 布尔值 | 否 | — | 允许应用响应空查询：空字段获得焦点后立即向 provider 传入 ''，显示用户最近使用的项或常用选项。min-length 为 0 时效果相同。两者均未设置时，空字段聚焦后显示 min-length 提示。 |
| `max-results` | 数值 | `20` | — | 传给 provider 的 limit 值，也是单次响应的最大行数。 |
| `debounce` | 数值 | `120` | — | 最后一次按键后等待多少毫秒再调用数据源。 |
| `maxlength` | 数值 | `0` | — | 搜索字段最多可以接受多少个字符；0 — 无限制。 |
| `create` | 字符串 | 空 | — | 值名称暂定。提供创建输入内容的选项。属性不带值或设为 "item" 时，如果已有结果和选中项均与查询不完全匹配，列表末尾显示“创建‘文本’”；"email" 仅为合法邮件地址提供“添加地址”。选择该行触发带有文本的 sf-input-lookup-create 事件。应用通过 detail.respond() 返回新项或错误；新项按普通选项选中，错误在字段内以礼貌模式提示。省略属性或设为 "false" 时不显示创建行。 |
| `required` | 布尔值 | 否 | — | 未选择任何选项时阻止表单提交（value-missing）。 |
| `disabled` | 布尔值 | 否 | — | 禁止搜索、修改和聚焦，值也不会随表单提交。禁用父 fieldset 同样有效。 |
| `readonly` | 布尔值 | 否 | — | 所选的会显示并发送，但不会更改：没有搜索和删除按钮。 |
| `invalid` | 布尔值 | 否 | — | 由页面设置错误样式和 aria-invalid，字段下方显示 error-message。 |
| `error-message` | 字符串 | 空 | — | 存在错误时取代常规提示。 |
| `aria-label` | 字符串 | 空 | — | 没有可见标签时，为搜索框和列表提供无障碍名称。 |
| `options` | 列表 | `[]` | — | 一次提供完整的短列表，格式为 `[{value, label, caption?, avatar?, icon?}]`。组件在本地搜索，不调用 provider。通过元素属性或页面中的 JSON（data-sf-settings）设置。名称和说明中匹配查询的部分使用中等字重。 |
| `exclude` | 列表 | `[]` | — | 从每次响应和 `options` 中排除的值，例如用户本人或已有成员。通过元素属性或页面中的 JSON 设置。 |
| `provider` | 对象 | `null` | — | 搜索函数。异步函数 (query, {cursor, limit, signal}) 返回 {items: [{value, label, caption?, avatar?: {src} \| {initials}, icon?, match?: {label?, caption?: [[start, end]]}}], nextCursor?, notice?} 或 {status: 'unavailable'}。notice 是应用在结果下方显示的补充说明，例如“显示前 20 项，请缩小搜索范围”。抛出异常或 Promise 被拒绝时进入错误状态。使用 signal 中止之前的调用，忽略过期响应。仅能通过元素属性设置。若应用提供 match 区间，组件用中等字重突出显示名称和说明的匹配部分；使用 options 时由组件自行标记匹配内容。 |
| `value` | 对象 | `null` | — | 单选为 {value, label} 或 null。多选为按选择顺序排列的 {value, label} 列表，未选择时为 []。选中项保留名称和头像。通过代码或 JSON 格式的 value 特性赋值不会触发事件；单值会在 options 中查找。 |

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
| `search(query: string)` | 布尔值 | 将查询写入搜索框并立即执行搜索，打开结果列表，如同用户自行输入但无需等待。禁用或只读时返回 false。 |
| `retry()` | 布尔值 | 使用相同的查询和游标重试最后一次 provider 调用，与“重试”按钮一致。没有可重试的请求时返回 false。 |
| `close()` | 布尔值 | 关闭列表并中止正在进行的搜索，保留当前查询。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `input` | `{ value: object, item: object, action: string }` | 选择选项、移除标签或在空搜索框中按 Backspace 时触发。先于 change 触发，detail 相同。搜索框原生 input 事件不会向外传播。 |
| `change` | `{ value: object, item: object, action: string }` | 用户改变值时触发一次，选择和删除各算一次，与 select 一致。detail.value 为新值，detail.item 为添加或移除的项，detail.action 取 added、removed 或 replaced。通过代码赋值、重置或恢复表单均不触发。对于新建项，还会在 action 旁给出 created: true。 |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | 用户选择创建行时触发。detail.text 是去除首尾空格的输入文本，detail.kind 为 item 或 email。应用可立即或稍后调用 detail.respond(answer)，传入响应值或 Promise。返回新项 {value, label, caption?, avatar?, icon?} 时，组件将其选中并触发 input 和 change，action 为 added 或 replaced，created 为 true。也可返回 {error: message}、Error 或错误消息，字段将以礼貌模式显示；无消息时显示“无法创建”。等待响应期间，同一行不会重复创建。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-lookup>`，契约 `smart.input-lookup` 版本 `1.19.0` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作组合框，须提供标签或 `aria-label`。键入文字即可搜索。`↓` 展开列表并向下移动，`↑` 向上移动，`Home` 和 `End` 移至已打开列表的首尾。`Enter` 选择一行，单选时还会关闭列表。`Esc` 关闭列表，再按一次清空查询。在空搜索框中按 `Backspace` 移除最后一个标签。`Tab` 可经过标签的移除按钮并离开字段。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-lookup` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-lookup` |

## 另请参阅

- [下拉列表](/zh-hans/smart/navigation/dropdown/) — 用于无需搜索的简短固定列表。
- [文本字段](/zh-hans/smart/forms/inputs/) — 同尺寸和类型的输入字段。
