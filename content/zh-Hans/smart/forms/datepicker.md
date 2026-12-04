---
title: "日期选择器"
description: "选择日期、带时间的日期、时间或时间段——在字段弹出窗口或直接在页面上。"
---

# 日期选择器

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.1]{variant=outline scheme=on-surface size=1/2}

日历可选择单个日期或时间段，支持按月和年切换，以及带有时间的日期或一天中的单个时间。当在日历中查找日期比打印更方便时，请使用它；如果主要场景是键盘输入，则只需使用 [输入字段](/zh-hans/smart/forms/inputs/)。

使用 CSS 类的版本见[日历](/zh-hans/components/forms/datepicker/): 日历的布局来自此组件 `<sf-input-date>`。

## 示例

:::example {id="smart-components/datepicker/overview" label="效果" preview=sandbox log="change" log_console=true log_open=false}
:::

## 标记

组件默认显示为带标签和日历图标的字段，可点击或使用键盘打开日历：

```html
<sf-input-date label="会面日期" name="meeting" value="2026-09-03"></sf-input-date>
```

`label` 在字段上方显示标签。如果标签由页面本身输出——例如，记录面板在字段旁边打印标签——则不要设置 `label`，而是传递 `aria-label`：名称将进入原生字段，标签不会重复打印。

`value` 以 `YYYY-MM-DD` 格式指定所选日期。选中日期使用主色填充。选定日期后关闭弹窗，设为 `close-on-select="false"` 可保持打开。

### 标签旁的帮助说明

`help` · [属性参考](#属性)

`help` 在标签后放置“?”标记。点击可查看补充说明，标签行高度保持不变。标记名称包含主题，例如“了解更多：送达日期”。`hint` 始终显示在字段下方。

:::example {id="smart-components/datepicker/help" label="标签旁的问号"}
:::

## 变体

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 选择字段尺寸刻度的等级：`1/2`、`1` 或 `2`。

:::example {id="smart-components/datepicker/sizes" label="1/2、1 和 2 三种尺寸"}
:::

### 日期范围

`range`、`start-value`、`end-value` · [属性参考](#属性)

`range` 开启日期区间选择。第一次点击设置起始日期，第二次设置结束日期；若第二个日期更早，组件会交换区间两端。区间显示在同一字段中，例如“01.09.2026 – 07.09.2026”。使用 `start-value` 和 `end-value` 设置初始区间。如需分别显示入住和离店日期，请在页面上使用两个日历。

:::example {id="smart-components/datepicker/range" label="报表周期"}
:::

### 周末

`weekend` · 默认跟随页面语言 · [属性参考](#属性)

周末日历以红色绘制，而屏幕阅读器会在日期名称后添加「休息日」。默认情况下，语言知道哪些是休息日 
页面：周六和周日用于 `ru`，周五和周六用于 `ar-EG`。
产品，其中工作日是工作日，`weekend="none"` 会移除高亮；自定义天数通过从 `0`（周日）到 `6`（周六）的列表设置：`6,0`。

:::example {id="smart-components/datepicker/weekend" label="按页面语言设置休息日，或关闭休息日标记"}
:::

### 特殊日期

`holidays` • 默认为空 • [参考](#属性)

网站通过元素属性或 HTML 特性中的 JSON 提供节假日和调休日列表 `{date, kind, name}`。`holiday` 和 `day-off`（调休日）显示为休息日，`working-day`（原为休息日的工作日）显示为工作日。日期下方有圆点，其无障碍名称包含节日或调休名称。网格下方说明鼠标悬停、键盘聚焦或选中的日期。SIMAI Framework 不内置各国假日日历，数据由网站提供。

:::example {id="smart-components/datepicker/holidays" label="节假日、调休日和工作日"}
:::

### 日期和时间

`mode`、`date`、`min-time` · [属性参考](#属性)

`mode` 选择该字段的值：

- `date`（默认）在日历中选择日期，值为 `YYYY-MM-DD`；
- `datetime` 选择日期和时间：日历下方显示时间行，值为 `YYYY-MM-DDTHH:mm`；
- `time` 仅选择一天中的时间。弹窗显示时间行，值为 `HH:mm`，字段图标为 `schedule`。

`min-time` 和 `max-time`（`HH:mm`）限制每天允许的时间。`minute-step`（1 至 60，默认为 1）指定从整点起算的分钟步长；例如设为 `15` 时，分钟可取 00、15、30 和 45。`range` 仅在 `date` 模式下选择日期区间。

:::example {id="smart-components/datepicker/datetime" label="日期和时间"}
:::

### 预设日期区间

`presets`、`min-date`、`max-date` · [属性参考](#属性)

在区间模式下，`presets` 在日历网格旁显示预设区间。HTML 特性可使用逗号分隔的内置 ID：`today`、`yesterday`、`last-7-days`、`last-30-days`、`this-week`、`this-month`、`last-month`。通过元素的 `presets` 属性可传入自定义数组，格式为 `{id, label, relative}` 或 `{id, label, range: [from, to]}`。相对区间从用户时区的今天起算，每周起始日与网格一致。区间会按 `min-date` 和 `max-date` 截取；若截取后为空，则禁用该项。列表末尾的“自定义区间”清除预设，并将焦点移至网格。

网格旁空间不足时，列表改为在网格上方横向排列。列表在 Tab 顺序中占一个停靠点，方向键可在各项间移动。

:::example {id="smart-components/datepicker/presets" label="预设日期区间"}
:::

### 内嵌日历

`input` · [属性参考](#属性)

`input="false"` 直接在页面上显示日历，没有字段和窗口——例如，在排班的侧边栏中。

:::example {id="smart-components/datepicker/inline" label="内嵌日历"}
:::

### 月份与年份单元格

`context` · [属性参考](#属性)

`context="month"` 或 `context="year"` 立即打开日历以选择月份或年份；代码中 `setContext()` 也是如此。

:::example {id="smart-components/datepicker/context" label="选择月份和年份"}
:::

## 状态

### 错误

`invalid`、`error-message` · [属性参考](#属性)

`invalid` 将字段标记为无效，显示错误边框，并在原生字段上设置 `aria-invalid="true"`。`error-message` 在字段下方显示错误文字，仅在无效时出现。移除 `invalid` 后，错误边框、`aria-invalid` 和消息均被移除。日期的业务规则（例如不得早于合同生效日期）由宿主校验：在 `change` 时可调用 `picker.toggleAttribute('invalid', wrong)` 设置或清除此状态。

:::example {id="smart-components/datepicker/invalid" label="带有错误的日期字段"}
:::

### 已禁用

`disabled` · [属性参考](#属性)

`disabled` 禁用字段和日历。

:::example {id="smart-components/datepicker/state-disabled" label="不可用字段"}
:::

### 只读

`readonly`、`range` · [属性参考](#属性)

`readonly` 显示日期并将其发送到表单，但不允许更改：无法输入，日历无法打开。时间段 (`range`) 无法输入，且没有 `readonly`：需在日历中选择。

:::example {id="smart-components/datepicker/state-readonly" label="只读字段"}
:::

## 行为

### 用键盘输入日期

单日期字段支持键入，按 `format` 解析，也接受 ISO 日期。例如 `14.10.2026` 和 `2026-10-14` 表示相同值。整段文字必须表示一个日期：`YYYY` 为四位年份，`YY` 为两位，日和月各为一或两位；分隔符可为 `.`、`/`、`-`、`,` 或空格。年份范围为 1000 至 9999。两段日期粘连（如 `20.11.202630.10.2026`）、五位年份、日期后有多余内容、月份中不存在的日期，或超出 `min-date`/`max-date` 时，输入框均恢复以前的值。因此未输入完整的日期不会清除已保存日期，也不会被误读为另一日期。清空输入框会清除值并触发 `change`。`Enter` 确认输入，`Space` 输入空格，`ArrowDown` 打开日历。空字段使用页面语言提示日期格式。

在示例 `20.11.2026` 中输入并点击 `Enter`，然后选择日期超出范围——例如，`01.01.2027`：字段将返回原始值。日志显示事件 `change`。

:::example {id="smart-components/datepicker/keyboard" label="键盘输入和边界" preview=sandbox log="change" log_console=true log_open=false}
:::

区间字段的 `start-value` 和 `end-value` 使用相同的解析规则。单个端点不能包含两个日期。

### 输入掩码

`mask` 和属性 `mask-pattern`, `mask-lazy`, `mask-placeholder-char`, `mask-options` 传递给内部字段并在那里起作用
可键入日期，即未设置 `readonly` 的单日期字段。对于只读字段和区间字段，
掩码不影响区间选择。

省略 `mask-pattern` 时根据 `format` 生成掩码：每个字母代表一位数字，如 `DD.MM.YYYY` 对应 `__.__.____`。用户只需输入数字，分隔点由掩码自动插入。`mask-lazy` 在输入过程中逐步显示占位符。

:::example {id="smart-components/datepicker/mask" label="日期掩码" preview=sandbox log="change" log_console=true log_open=false}
:::

### 值、格式与范围

`format` 使用 `DD`、`MM`、`YYYY` 和 `YY` 指定字段中的显示格式。省略时按页面语言选择顺序和分隔符：`ru` 和 `de` 为 `DD.MM.YYYY`，`en-US` 为 `MM/DD/YYYY`，`sv-SE` 为 `YYYY-MM-DD`。`min-date` 和 `max-date` 限定可选范围。范围外的日期不可用，范围外的月份和年份也不能选择。边界必须是固定的 ISO 日期，不支持“今天”等相对值。“从明天起”等限制应由页面计算后写入属性。

`value` 特性与原生字段一样，仅表示初始值。当用户删除日期文字或代码赋值 `value = ''` 时，组件以 `date=""` 记住清空状态，不会从初始特性恢复值，且 `value` 特性本身不变。`date` 是组件当前值，只要存在（即使为空）就优先使用；仅在缺少 `date` 时读取 `value`。

### 时间

时间行包含小时和分钟两个步进字段，分别带“−”和“+”按钮。可在[日期和时间](#日期和时间)示例中尝试。`↑` 和 `↓` 将小时调整一小时，或将分钟按步长调整，如同原生时间输入框可循环（如从 23 到 00）。`Home` 和 `End` 选择可用的最小和最大值；按数字直接输入，输入两位小时后自动聚焦分钟。`←` 和 `→` 切换小时和分钟，`Enter` 关闭并聚焦原字段。“−”和“+”按钮不加入 `Tab` 顺序，键盘可完成同样操作。

在 `datetime` 模式下，日历中选定的日期保留显示的时间或采用该日允许的第一个时间；窗口保持打开状态，焦点转移到时钟。`Enter` 或 `Escape` 关闭窗口。

字段按以下格式输入：在 `datetime` 模式下，使用页面语言的日期格式和 ` HH:mm`（对于 `ru` — `DD.MM.YYYY HH:mm`），在 `time` 模式下为 `HH:mm`，其中 `HH` 为 00–23 小时，`mm` 为分钟。可读性与 ISO 形式 (`2026-11-05T10:30`, `2026-11-05 10:30`, `10:30`) 一致。需要输入值 完整：日期没有时间不会被读作午夜。时间超出范围或不 步骤会返回字段的先前值。
完整值；仅输入日期时不会自动视为零点。超出时间范围或不符合
步长要求的时间会被拒绝，字段恢复原值。

值表示宿主提供的本地钟表时间，不带时区，时区处理由宿主负责。若已保存的值包含秒、小数或时区（如 `2026-11-15T10:30:15+03:00`），组件取其中的日期和分钟；修改后写入精确到分钟的值（如 `2026-11-15T18:05`）。`datetime` 模式下仅含日期时按零点读取。`datetime` 的 `min-date` 和 `max-date` 可包括时间（如 `2026-11-05T09:00`），该时间限制仅在指定日期生效。表单直接提交该值，与原生 `datetime-local` 或 `time` 一致。

### 打开日历时显示的月份

日历默认打开到当前值所在月份。当前值可以是已选择或输入的日期（按 `Enter` 确认，或在文字仍在框中时点击或按 `ArrowDown`），也可以通过 `value` 特性或属性指定。区间字段打开到起始月份。无值时显示当前月，且始终受 `min-date`/`max-date` 限制。关闭日历后不会记住用户手动浏览的月份。没有值时可用 `month`（一月为 `0`，十二月为 `11`）和 `year` 设置显示的月份和年份。

### 事件中的预设日期范围

选择预设区间会设置日期，并显示区间结束所在的月份。`change` 事件的 `detail` 中带有 `preset`：相对区间为 `{id, relative}`，固定区间为 `{id}`，手动在网格中选择时为 `null`。因此宿主可以保存“最近 7 天”规则，而非当天算出的具体日期。要恢复预设，将 ID 写入 `preset` 特性。它优先于 `start-value` 和 `end-value`，在渲染时计算且不触发事件。

### 语言与每周的第一天

月份、星期和导航按钮文字使用最近的带 `lang` 元素的语言。`locale` 可显式指定语言，例如 `ru-RU`。每周的起始日默认来自浏览器 `Intl` 的区域数据：`ru` 为周一，`en-US` 为周日，`ar-EG` 为周六。`week-start` 可独立于语言显式设置，`0` 表示周日，`6` 表示周六（`1` 为周一）。未指定 `format` 时，字段内的日期格式也跟随语言。

:::example {id="smart-components/datepicker/locale" label="俄语、英语与以周日为起始日的日历"}
:::

### 表单中的值

`input-name` 指定表单字段名称，省略时使用 `name`。表单提交 ISO 日期 `YYYY-MM-DD`，区间为 ISO 8601 的 `起始日期/结束日期`，日期时间为 `YYYY-MM-DDTHH:mm`。提交值独立于可见文字，禁用字段不会提交。

```html
<form action="/orders">
  <sf-input-date label="交货日期" name="delivery_date"></sf-input-date>
</form>
```

### 在手机上选择日期范围

在窄于 `lg` 的屏幕上，日期区间通过底部面板选择：各月纵向连续排列，星期行固定，底部显示所选区间和“完成”。选择跨月区间只需点击两次并滚动。在点击“完成”前，选择仅作为草稿；点击关闭、遮罩、按 `Escape` 或向下滑动关闭都会保留原区间。可通过预览框上的按钮，以手机宽度打开[区间](#日期范围)示例。

### 变更事件

选择日期会向弹出元素发送一个事件 `change`. 它的 `event.detail`:

| 字段 | 内容 |
|:---|:---|
| `value` | 日期为 `YYYY-MM-DD`；区间为数组 `[起始日期, 结束日期]` |
| `formattedValue` | 日期或时间段，格式为 `format`，如字段中所示 |
| `range` | 在选择时间段时`true` |
| `preset` | 对于时间段：已选择的快速范围 — `{id, relative}`, `{id}` 或 `null` |
| `format` | 属性值 `format` |
| `startValue`, `endValue` | 区间的两个端点，格式为 `YYYY-MM-DD` |
| `formattedStartValue`, `formattedEndValue` | 区间的两个端点，使用 `format` 指定的格式 |
| `mode` | 字段模式：`date`、`datetime` 或 `time` |
| `time` | 在 `datetime` 和 `time` 模式下：`HH:mm` 格式的时间；未选择时为 `''` |
| `date`, `isoValue` | ISO 格式的值。单日期与 `value` 相同；日期区间为 ISO 8601 的 `起始日期/结束日期`（未选择结束日期时仅提供起始日期） |

在选择时间段时，事件会两次触发：开始后——带有空的 `endValue`，结束之后——带有 `formattedValue`，每个 `change` 都有。

只有组件自身会在元素上触发 `change`，每次
更改只报告一次。内部字段原生的 `change` 和 `input` 事件携带
以 `format` 表示的文本不会随这些事件传播到组件外部，因此 `event.target.value` 保持为 ISO 日期。绑定在父元素（如表单）上的监听器还会收到其他字段的 `change`，请检查 `event.target`。

### 通过代码设置值和控制弹窗

`value` 属性可读取或设置日期或两个区间端点的数组。日历没有清空按钮。用户可清空单日期字段的文字（触发 `change`）；也可通过代码设置 `value = ''`（不触发 `change`）。`formattedValue` 按 `format` 返回所选日期；区间使用 `formattedStartValue` 和 `formattedEndValue`。可随时读取这些值，无需等待事件。`openPanel()`、`closePanel()` 和 `togglePanel()` 可控制弹窗。`openPanel({options: {focusCalendar: true}})` 聚焦活动日期；`closePanel({options: {restoreFocus: true}})` 将焦点返回字段。

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## 无障碍

- 在 `label` 中设置可见标签：它为字段提供可访问的名称。页面上的日历（`input="false"`）提供月份和年份的名称。
- `ArrowDown` 在字段中打开日历并将其焦点转移到当前日期。在只读字段和周期字段中，日历也打开 `Enter` 和 `Space`；在打印日期的字段中，`Enter` 应用文本，而 `Space` 输入空格。
- 没有可见标签时，字段通过 `aria-label` 获取名称。日历网格中只有一个日期进入 `Tab` 顺序。
- 箭头用于在日期间移动，从右向左书写时水平箭头会镜像。`Home` 和 `End` 转到一周的开始和结束，`PageUp` 和 `PageDown` 转到上月和下月。
- `Escape` 首先关闭月份或年份的选择，然后关闭日历窗口，并将焦点返回到字段中。之后的点击操作不会发生：侧边面板、窗口或包含该字段的记录面板保持打开状态，而输入的文本仍保留在字段中。
- 每天 — 一个带有完整日期的按钮，在可访问的名称中；今天已标记 `aria-current="date"`，已选择的 — `aria-pressed`。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `date` | 字符串 | 空 | — | 使用模式对应的 ISO 格式：yyyy-mm-dd（date）、yyyy-mm-ddThh:mm（datetime）或 hh:mm（time）。仅在 date 不存在时读取 value，故 `date=""` 表示已清空。 |
| `start-value` | 字符串 | 空 | — | 仅用于范围：ISO 格式起始日期。 |
| `end-value` | 字符串 | 空 | — | 仅用于范围：ISO 格式的结束日期。 |
| `max-date` | 字符串 | 空 | — | ISO日期中可选择的最晚日期；较晚的日期将被禁用。在datetime模式下，可能包含时间（yyyy-mm-ddThh:mm）——该日最晚的时间。 |
| `min-date` | 字符串 | 空 | — | ISO中可以选取的最早日期；更早的日期被禁用。在datetime模式下，可能包含时间（yyyy-mm-ddThh:mm）——该日的最早时间。 |
| `mode` | 字符串 | `date` | `date`, `datetime`, `time` | 选择什么：日期（日历）、日期和时间（日历和其下方的时间输入框）或仅时间（时间输入框）。值 — yyyy-mm-dd，yyyy-mm-ddThh:mm 或 hh:mm，时间按应用程序显示的方式显示。 |
| `min-time` | 字符串 | 空 | — | datetime 和 time：可以选择的最早时间，hh:mm。 |
| `max-time` | 字符串 | 空 | — | datetime 和 time：可以选择的最晚时间，格式为 hh:mm。 |
| `minute-step` | 整数 | `1` | 1 至 60 | datetime 和 time：以分钟为单位的步长，范围从 1 到 60，从小时的开始计算；输入的时间不按步长处理。 |
| `range` | 布尔值 | 否 | — | 选择开始和结束日期，而不是单个日期；仅在日期模式下。 |
| `month` | 整数 | — | 0 至 11 | 在打开面板时显示的月份，范围为 0-11；默认值为所选日期的月份，否则为当前月份。 |
| `year` | 整数 | — | — | 年份，显示在面板打开时；默认值为所选日期的年份，否则为当前年份。 |
| `context` | 字符串 | 空 | 空，`month`，`year` | 指定打开的网格层级：日期（留空）、月份或年份。 |
| `week-start` | 整数 | — | 0 至 6 | 周第一天：从 0 — 周日 到 6 — 周六（1 — 周一）。没有属性时应遵循页面语言 (`ru` — 周一，`en-US` — 周日，`ar-EG` — 周六）。 |
| `weekend` | 字符串 | 空 | — | 指定按休息日显示的日期（红色，且无障碍名称含“休息日”）。留空时按语言使用 Intl 周数据；无数据时默认周六、周日，ar-EG 为周五、周六。none 表示不标记休息日，适用于周末照常工作的产品。也可传入逗号分隔的星期数字，0 或 7 表示周日，6 表示周六，如 6,7 或 5,6。 |
| `locale` | 字符串 | 空 | — | 月份和日期名称的语言；默认值——页面语言。 |
| `format` | 字符串 | 空 | — | 如何显示和解析输入，例如 DD.MM.YYYY。整段文字必须是一个值，四位年份介于 1000 和 9999 之间，HH 表示小时（00–23），mm 表示分钟。留空时各部分的顺序和分隔符取自语言（ru 和 de 为 DD.MM.YYYY，en-US 为 MM/DD/YYYY，sv-SE 为 YYYY-MM-DD）。datetime 在日期格式后加“ HH:mm”，time 为 HH:mm。值始终保持 ISO 格式。 |
| `close-on-select` | 布尔值 | 是 | — | 在选择日期（或范围结束）后关闭面板。 |
| `input` | 布尔值 | 是 | — | 绘制文本字段；没有它则只绘制面板。 |
| `portal` | 布尔值 | 是 | — | 在文档末尾绘制面板，以确保它不会被任何裁剪的父级元素裁剪。 |
| `appearance` | 字符串 | `bordered` | `bordered`, `filled` | 字段类型 — 与所有字段相同的名字 (`sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-quantity`…): `bordered`，默认情况下，是带有边框的字段；`filled` — 无边框容器，底部有线。值不在列表中读取为 `bordered`。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段大小的级别，如同 sf-input（1/3，1/2，1，2，3）：字段为 sf-input 该大小。 |
| `width` | 字符串 | 空 | 空、`short`、`medium`、`long` | 按预期内容长度设置字段宽度：`short` 对应宽度标尺的 20 个字符单位（`--sf-field--width-short`，适合日期、数字和代码），`medium` 为 28 个单位（姓名、电话），`long` 为 44 个单位（路径、电子邮件、地址）。字段宽度不超过此值和父容器宽度。字符单位会随字号、密度和设备变化：字号为 16 时分别为 160 / 224 / 352 px，紧凑布局和手机上为 140 / 196 / 308 px。默认留空时占满容器宽度。 |
| `input-name` | 字符串 | 空 | — | 提交值时使用的表单字段名称，优先于 name。 |
| `placeholder` | 字符串 | 空 | — | 空字段的提示。空，对于通过键盘输入日期的字段——使用页面语言的日期部分字母格式（ru：DD.MM.YYYY，en-US：MM/DD/YYYY，de：TT.MM.JJJJ）；对于范围和只读字段，没有提示。 |
| `label` | 字符串 | 空 | — | 字段的可见标签。 |
| `disabled` | 布尔值 | 否 | — | 禁用字段和面板。 |
| `required` | 布尔值 | 否 | — | 在表单中将字段标记为必填。 |
| `invalid` | 布尔值 | 否 | — | 带错误的字段：错误颜色边框，屏幕阅读器会播报错误。没有属性的字段是普通字段。 |
| `error-message` | 字符串 | 空 | — | 消息提示字段无效；只要字段有效，就不会显示。 |
| `hint` | 字符串 | 空 | — | 字段提示，类似于 `sf-input`；屏幕阅读器会一并读取该提示。当字段有错误时，显示 `error-message`。 |
| `help` | 字符串 | 空 | — | 标签文字后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。标记和标签比输入值小一档，标签行高度保持不变。标记的无障碍名称包含主题，例如“了解更多：<标签>”。说明为空时不显示标记。 |
| `icon-start` | 字符串 | 空 | — | 字段开头的图标，说明这是日期（语义图标，如同搜索字段中的搜索图标）；该元素的规范名称为 `left-icon`。默认情况下没有：日历（时间模式下的小时）——在清除后指向字段末尾（C197）。 |
| `hint-icon` | 字符串 | 空 | — | 字段末端的标记，行为与 sf-input 一致，在字段无效时持续显示。 |
| `input-root-class` | 字符串 | 空 | — | 字段的自定义 CSS 类。 |
| `mask` | 布尔值 | 否 | — | 限制字段输入的格式掩码。 |
| `mask-pattern` | 字符串 | 空 | — | 输入掩码；如果未指定，则从 format 中导出，每个字母——数字：DD.MM.YYYY 产生 00.00.0000，MM/DD/YYYY (en-US)——00/00/0000。 |
| `mask-lazy` | 布尔值 | 否 | — | 仅在输入时显示掩码占位符符号。 |
| `mask-placeholder-char` | 字符串 | `_` | — | 尚未输入位置的占位字符。 |
| `mask-options` | 字符串 | 空 | — | JSON 中的额外掩码参数通过字段掩码传递。 |
| `name` | 字符串 | 空 | — | 提交值时使用的字段名称。input-name 具有相同作用，两者均设置时优先使用 input-name。 |
| `preset` | 字符串 | 空 | — | 所选快速范围的 ID。如果应用程序设置了该值，它比 start-value 和 end-value 更重要；在渲染时，相对范围以用户时区的今天为基准。此时不会触发事件。 |
| `readonly` | 布尔值 | 否 | — | 显示并提交字段值，但禁止修改：字段中无法键入，日历弹窗不会打开，内嵌日历（input=false）也不接受网格选择。默认情况下，单个日期可通过键盘输入。区间始终从网格中选择，此行为与只读状态无关。 |
| `value` | 字符串或列表 | 空 | — | 使用模式对应的 ISO 格式：yyyy-mm-dd、yyyy-mm-ddThh:mm（datetime）或 hh:mm（time）。区间的元素属性为 `[start, end]`（两个 ISO 日期，尚未选择的结束日期为 ""）。HTML 特性表示初始值；清空后字段保持为空。 |
| `open` | 布尔值 | 否 | — | 面板是否打开。 |
| `aria-label` | 字符串 | 空 | — | 日期或时间字段没有可见标签时使用的无障碍名称。 |
| `presets` | 列表 | `[]` | — | 快速范围，仅在范围模式下；属性通过逗号存储内置的id列表。 |
| `holidays` | 列表 | `[]` | — | 网站的特殊日期（C198）。通过元素属性或 HTML 特性中的 JSON 提供 `{date: 'YYYY-MM-DD', kind, name?}` 列表。`holiday` 和 `day-off`（调休日）使用休息日颜色，`working-day`（如调为工作日的周六）使用工作日颜色。每个特殊日的数字下方有圆点，其名称加入该日期的无障碍名称。网格下方显示悬停、聚焦或选中的日期名称。留空时照常显示一般休息日。Framework 不内置各国假日日历。 |
| `day-marks` | 对象 | `{}` | — | 日期标记。元素属性可为函数 `(isoDate) -> {count?, tone?, label?} \| null`（渲染每个日期时调用）或字典 `{'YYYY-MM-DD': {count?, tone?, label?}}`；HTML 特性接受该字典的 JSON。未指定 `count` 或其值为 1 时在数字下方绘制圆点，至少为 2 时显示小号数字（超过 99 显示“99+”）；使用 `tone` 的颜色（默认 `primary`）。`count` 小于 1 时不显示标记。日期高度保持不变。日期的无障碍名称会追加 `label`，省略时读出按页面语言格式化的数量（如“3 个事件”），没有数量时读作“有事件”。如果函数读取的新数据发生变化，应用应调用 `refresh()`；赋予新字典或修改特性会自动重新渲染。未提供标记时日期不带额外指示。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 绘制元素的模板。 |
| `root-class` | 字符串 | 空 | — | 组件的自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `openPanel(args: object)` | 对象 | 打开弹出窗口；必要时将焦点转移到日历。 |
| `closePanel(args: object)` | 对象 | 关闭弹出窗口；必要时将焦点返回到字段。 |
| `togglePanel()` | 对象 | 打开或关闭弹出列表，不更改已选值。 |
| `choosePreset(args: object)` | 对象 | 选择预设区间，设置两端的日期，显示结束日期所在月份，并触发一次 change。 |
| `chooseCustomRange()` | 对象 | 离开快速范围列表并将焦点转到日期网格。 |
| `refresh()` | 对象 | 重新绘制日期标记，适用于 `day-marks` 函数所读取的数据已更改的情形。返回 `applied`。 |
| `setContext(context: string)` | 对象 | 打开日历上下文：日期、月份或年份。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | 选择日期、时间或区间端点后，在元素上触发该事件。可使用此名称绑定监听器。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-date>`，契约 `smart.input-date` 版本 `1.18.1` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整；已用于产品。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作对话框。须提供标签或 `aria-label`，支持 `Tab`、`Shift+Tab`、`Enter`、空格、`Esc`、`←`、`→`、`↑`、`↓`、`Home`、`End`、`PageUp` 和 `PageDown`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-date` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-date` |

## 另请参阅

- [文本输入框](/zh-hans/smart/forms/inputs/) — 适合以键盘输入日期的场景。
- [使用 CSS 类的日历](/zh-hans/components/forms/datepicker/) — 静态标记中的日历样式。
- 示例方案：[“下单”](/zh-hans/recipes/edit/checkout/), [“报告周期”](/zh-hans/recipes/find/report-period/)
