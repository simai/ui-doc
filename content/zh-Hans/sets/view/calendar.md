---
title: "日历"
description: "用 sf-view-calendar 按月、周、日或列表显示记录。通过鼠标、触摸或键盘移动日程或调整其时长。"
---

# 日历

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

`<sf-view-calendar>` 按记录的日期显示日程。月视图显示六周，周视图和日视图按小时排列，列表则按天分组。可以用鼠标、触屏或键盘把日程移到其他日期或时间，也可以调整结束时间；使用鼠标或触屏时，拖动日程边缘即可调整时长。日历立即显示改动。应用随后保存更改，或拒绝更改并说明原因。

**本组件属于 `view` 组件集，目前为预览版。** [SIMAI View](/zh-hans/sets/view/) 通过 `simai/ui-view` 和 npm 包 `@simai-studio/view` 提供，采用 [Pro 许可证](/zh-hans/sets/licence/)。当前发行版中的组件版本见[组件集发行信息](/zh-hans/sets/view/#组件集发行信息)。

## 示例

下方日历显示本月的订单配送安排。点击配送记录可以打开订单，拖动记录可以更改配送日期。用日历上方的控件切换到周视图或列表。试着把配送移到星期日：应用会提示当天不配送，订单随即回到原来的日期。

:::example {id="smart-components/view-calendar/overview" label="本月配送安排" preview=sandbox}
:::

## 标记

[数据视图](/zh-hans/sets/view/view/)设置 `layout="calendar"` 后会向应用请求可见日期内的记录，并交给日历显示。可以在 `options` 中配置日历，也可以通过应用响应中的 `view_config.layouts.calendar` 提供配置：

```html
<sf-view layout="calendar" aria-label="配送安排">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| 配置项 | 用途 |
|:---|:---|
| `date_field` | 开始日期字段。`date` 表示全天日程，`datetime` 包含具体时间 |
| `end_field` | 与开始字段类型相同的结束字段。调整时长时会更新此字段 |
| `mode`、`modes` | 初始视图及可选视图：`month`、`week`、`day`、`list` |
| `color_field` | 选项字段，日程使用所选选项的颜色 |
| `event_fields` | 在列表行和日程提示中显示的字段，最多三个 |
| `per_day` | 月视图中，每天最多显示几条日程，超出部分显示为“+N” |
| `hours`、`slot` | 周视图和日视图显示的时段，以及移动日程的步长（分钟） |
| `weekends` | 显示（`show`）或隐藏（`hide`）周末 |
| `undated` | 无日期记录的显示方式：`button`、`panel` 或 `none` |

## 请求与响应

`query.change` 请求包含可见日期范围及其上下文：

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Asia/Shanghai', weekStart: 1, locale: 'zh-Hans'}
```

应用返回这段时间内的记录，并在 `rules` 中给出日期字段的规则，如 `past`、`sunday` 至 `saturday`、`weekdays`、`min`、`max` 和 `dates`。每条规则都有自己的原因说明 `reason`。移动或调整日程会发出 `record.set` 意图，其中包含日期字段的 `patch` 和记录版本 `revision`。等待响应时，日程淡显。如果应用返回带 `message` 的 `refused` 响应，日历会将日程移回原位并显示原因。带有 `can: {update: false, reason}` 的记录无法移动。

## 无障碍操作

整个日期网格只有一个 Tab 停靠点。用左右方向键前后移动一天，上下方向键前后移动一周。Home 和 End 跳到本周首尾，PageUp 和 PageDown 切换显示周期，配合 Shift 则切换年份。按 T 回到今天。在日期上按 Enter 进入当天的日程，再按 Enter 打开记录。Shift+F10 打开日程菜单，Ctrl+Shift+方向键将日程移动一天或一个时间步长。屏幕阅读器会播报每次移动。

## 另请参阅

- [数据视图](/zh-hans/sets/view/view/)：`layout="calendar"` 和数据端口。
- [SIMAI Framework 日期选择器](/zh-hans/smart/forms/datepicker/)：在表单字段中选择日期。

## API 参考

本节根据 `view` 组件包发行版 `view-576ff3348e33` 的组件清单生成，对应的 Framework 发行版为 `ui-da57c86bfa12`。参考内容随发行版更新。要修正说明，请修改组件清单。

HTML 属性对应同名的小驼峰式元素属性，例如 `search-placeholder` 对应 `searchPlaceholder`。`template` 对应的元素属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-view-calendar>` |
| 用途 | 按记录的日期字段显示月、周、日或列表视图。移动日程和调整时长都会修改日期字段，由宿主应用确认。`<sf-view layout="calendar">` 根据可见日期范围绘制日历。 |
| 契约 | `smart.view-calendar`，版本 `1.3.3` |
| 分发 | `view` 组件包（`SF_BOOT_CONFIG.packages.view`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性，API 可能随版本变化 |
| [可用状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |
| 代码加载前的占位 | 服务器输出 `data-sf-skeleton="block"`。组件在加载数据时没有独立的骨架屏，见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |

### 属性

- `template` — `string`，默认值和唯一可选值为 `default`，表示使用内置渲染模板。
- `root-class` — `string`，默认为空。添加到渲染元素的 CSS 类名。
- `root-style` — `string`，默认为空。渲染元素的自定义样式，例如 `max-width: 20rem`。
- `size` — `string`，默认为 `1/2`，可选 `1/2` 或 `1`。控制工具栏、日期数字、“+”、“+N”和列表行的尺寸。
- `title-field` — `string`，默认为 `title`。指定提供日程标题的记录字段，回退顺序为 `title`、`name`、`id`。
- `mode` — `string`，默认为空，可选 `month`、`week`、`day` 或 `list`。为空时使用 `layouts.calendar` 中的 `mode`，再回退到 `month`。手机上的周视图显示三天，不提供日视图。
- `date` — `string`，默认为空。指定当前显示周期中的一天，格式为 `yyyy-mm-dd`。为空时使用请求时区中的今天。
- `time-zone` — `string`，默认为空。请求时区（`context.timeZone`），用于显示和写入日期时间。为空时使用浏览器时区。
- `week-start` — `integer`，范围为 0 至 7。指定请求中一周的第一天（`context.weekStart`）。0 或 7 表示星期日，1 至 6 依次表示星期一至星期六。省略时根据页面语言决定，例如俄语页面以星期一为一周的开始。视图不会保存此设置。
- `locale` — `string`，默认为空。月份和星期名称使用的语言（Intl），为空时采用页面语言。
- `now` — `string`，默认为空。需要让页面显示固定时刻时，用 `yyyy-mm-ddThh:mm` 指定“现在”，以确定当天日期和当前时间线的位置。省略时读取系统时钟。
- `selectable` — `boolean`，默认为 `true`。在列表视图的行中显示复选框，按空格键可选中该行。
- `creatable` — `boolean`，默认为 `false`。在日期格中显示“+”按钮（悬停或聚焦时显示，触屏上始终显示）。激活后发出包含日期的 `create` 事件。
- `movable` — `boolean`，默认为 `true`，允许移动日程和调整时长。设为 `false` 时，每次操作都会被拒绝，并提示无权修改。
- `truncated` — `boolean`，默认为 `false`。宿主仅返回当前周期的前 1000 条记录时，提示用户缩小筛选范围以查看其余记录。
- `undated-total` — `integer`，最小值为 0。当前筛选条件下无日期的记录数，用于“无日期 N”计数。省略时取无日期记录列表的长度。
- `undated-open` — `boolean`，默认为 `false`。指定是否展开“无日期”栏。视图通过 `save` 事件保存此状态。
- `current` — `string`，默认为空。当前已打开详情卡片的记录，其日程在日历中突出显示。
- `aria-label` — `string`，默认为空。
- `records` — `array`，默认为 `[]`。当前日期范围（`{range}`）内的记录，最多 1000 条。每条记录含 `id`、版本和日期字段；宿主限制修改时还提供 `can {update, reason}`。
- `undated` — `array`，默认为 `[]`。用于“无日期”栏的记录，对应请求窗口 `{undated}`。
- `fields` — `array`，默认为 `[]`。字段描述（即 `sf-view` 的列），包括日期字段、颜色字段的选项和摘要字段。`date` 表示全天，`datetime` 含具体时间，`timeZone` 指定来源时区。
- `options` — `object`，默认为 `{}`。对应 `simai.view-config/1` 中的 `layouts.calendar`，包括 `date_field`、`end_field`、`all_day_field`、`mode`、`modes`、`color_field`、`event_fields`（最多三个）、`per_day`（3）、`hours`（`["08:00", "20:00"]`）、`slot`（30）、`weekends`（`show|hide`）、`undated`（`button|panel|none`）、`span_days`（默认 31，最多 366，指定宿主向前查找多少天，以包含开始于可见日期之前的日程）和 `rules`（下述移动规则）。
- `rules` — `array`，默认为 `[]`。宿主通过日期字段的 `describe().rules` 或 `simai.view-config/1` 的 `layouts.calendar.rules` 指定移动规则，格式为 `[{code, reason}]`。支持 `past`、`weekdays {days}`（允许日程开始的星期，ISO 编号 1 至 7）、`locked {field, in}`（字段值在指定列表中的记录不可移动）、`ability {ability}`（每条记录通过 `can {update, code, reason}` 提供权限结果），以及 `sunday` 至 `saturday`、`min {date}`、`max {date}`、`dates {dates}`。拖动时，禁止放置的日期淡显并说明原因。若规则未提供原因，或宿主返回 `storage_calendar_update_*` 拒绝码（`past`、`weekday`、`locked`、`denied`、`end_before_start`、`too_long`、`patch_invalid`），日历从语言包读取说明。其他代码由服务器定义。
- `actions` — `array`，默认为 `[]`。宿主为列表中已选记录提供的操作，排在“移动到…”之后。
- `selected` — `array`，默认为 `[]`。列表视图中已选记录的 `id`。

### 方法

- `settleMove(args: object)` 返回 `object`。处理宿主对移动操作的响应：`{answer: applied, record?}` 保留新的位置；`refused` 或 `conflict`（带 `{reason, message}`）将日程移回原位并说明原因。
- `setMode(args: object)` 返回 `boolean`。切换到指定视图（`month`、`week`、`day` 或 `list`）。
- `goTo(args: object)` 返回 `boolean`。显示指定日期（`yyyy-mm-dd`）所在的周期。
- `focusRecord(args: object)` 返回 `boolean`。将焦点移到记录对应的日程。关闭记录详情卡片后，用此方法恢复焦点。

### 事件

所有事件都由元素本身发出并冒泡。事件名中动词的含义见[命名与通用术语](/zh-hans/guide/smart-components/names/)。基类元素的通用事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-view-calendar-move` — `detail`：`{ id: any, patch: object, from: object, revision: string|null, how: string }`。日程已移动或调整时长。操作可通过拖放、触摸、键盘、菜单或“移动到…”发起，也可移入或移出“无日期”栏。`patch` 中的日期字段沿用其原有格式。日程立即出现在新位置，并在宿主调用 `settleMove` 前淡显。取消该事件即拒绝此次移动。
- `sf-view-calendar-open` — `detail`：`{ id: any }`。用户点击了日程或“打开”（通用动词 `open`）。宿主打开记录详情卡片，即列表旁的 `sf-view-properties`。
- `sf-view-calendar-create` — `detail`：`{ date: string, time?: string, field: string }`。用户激活了日期格中的“+”。宿主用该日期及可选时间打开新记录。
- `sf-view-calendar-range` — `detail`：`{ from: string, to: string, mode: string, window: object, context: object }`。切换周期、视图或手机布局时，可见日期随之变化。宿主返回 `window.range [from, to)` 内的记录。
- `sf-view-calendar-select` — `detail`：`{ ids: array }`。所选记录发生变化（通用动词 `select`）。
- `sf-view-calendar-save` — `detail`：`{ mode: string, undated_open: boolean }`。视图模式或“无日期”栏的展开状态发生变化。视图保存用户的选择，其中 `mode` 存入 `layouts.calendar`。
- `sf-view-calendar-apply` — `detail`：`{ action: any, ids: array, scope: string }`。用户在操作栏中为已选记录选择了宿主提供的操作。

### 无障碍支持

- 角色：区域（`region`）。
- 无障碍名称：由组件内部提供。
- 按键：`Tab`、`ArrowLeft`、`ArrowRight`、`ArrowUp`、`ArrowDown`、`Home`、`End`、`PageUp`、`PageDown`、`Enter`、`Space`、`Escape`。
- 焦点：区域名称取自 `aria-label`，默认名称为“日历”。Tab 键先遍历工具栏，再进入只有一个停靠点的日期网格。网格内遵循 W3C 日期网格的键盘导航约定。实时区域在不打断当前播报的情况下读出每次移动及拒绝的原因。移动成功后，焦点保留在日程上。

### 源码

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-calendar`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
