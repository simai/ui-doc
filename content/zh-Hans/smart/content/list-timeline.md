---
title: "时间线"
description: "在纵向时间线上按日期展示简短的事件历史，适合近期操作、审计日志和记录历史。"
---

# 时间线

:badge[sf-list-timeline]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

从顶部阅读的简短历史，如服务器最近操作、审计日志、记录历史、通知页或任务历史。事件沿垂直线排列，每项包含状态标记、标题、时间、作者和一行文本。同一天的事件共用日期标题，末尾可显示“显示更多”按钮。

对话、输出日志等以底部最新记录为阅读起点的内容，请使用[信息流](/zh-hans/smart/content/list-feed/)。

## 示例

:::example {id="smart-components/list-timeline/overview" label="操作" preview=sandbox log_console=true log_open=false}
:::

## 标记

按显示顺序通过服务器输出的 JSON 数据块或 `items` 属性传入事件：

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+03:00", "status": "success",
       "title": "网站副本已创建", "actor": "计划器",
       "text": "1,2 GB，存储中 30 天"},
      {"id": "update", "time": "2026-10-27T09:05:00+03:00", "icon": "system_update_alt",
       "title": "面板已更新", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

事件字段：

| 字段 |  | 值 |
| :--- | :--- | :--- |
| `id` | 必须 | 事件名称；已遇到的`id`事件不会显示。 |
| `title` | 必须 | 发生了什么。 |
| `time` |  | 时刻为 ISO 8601 并带有偏移量 (`2026-10-27T11:58:00+03:00`) 或以毫秒计。 无时间的事件将归入前一天。 |
| `status` |  | `success`、`warning`、`error` 或 `info` — 标记颜色；默认为 `neutral`。 |
| `icon` |  | 标记处的图标替代点：`add_circle`, `system_update_alt`. |
| `actor` |  | 是谁做的：名字或 `{name, avatar, hue, system}` — 头像和名字加粗，位于行首。 |
| `state` |  | `done`、`current` 或 `upcoming` 将事件显示为一个步骤，参见[步骤](#阶段)。 |
| `text` |  | 标题下方的一行。 |
| `href` |  | 标题变为链接。 |

顺序由宿主指定，组件不会排序。无论最新在前的历史记录，还是最早在前的日志，分组规则都相同：连续且属于同一天的事件共用一个日期标题。

## 变体

### 按天分组

`group` · 默认值：`day` · [参考](#属性)

`day` 按读者所在时区为每天生成标题：“今天”“昨天”、一周内的星期几，以及更早的日期。`none` 显示单一列表，此时 `label` 为屏幕阅读器提供列表名称。`heading-level` 设置日期标题在页面中的级别，默认是 `3`。日期标题使用列表共用的[分组标题](/zh-hans/smart/content/list/#组标题)，其中也介绍了如何在自定义标记中使用相应的类。

:::example {id="smart-components/list-timeline/group" label="按天分组与单一列表" preview=sandbox}
:::

### 时间

`time-format`, `now` · 默认值：`relative` · [参考](#属性)

`relative` 显示“2 分钟前”这样的相对时间，`exact` 显示“11:58”这样的精确时刻；不按天分组时还会包含日期。悬停提示中始终提供完整日期和时间。

`now` 是计算相对时间和日期的基准时刻。未指定时使用读者的时钟，每分钟更新时间，并在午夜更新日期。本页示例固定了 `now`，使示例日期保持稳定。

:::example {id="smart-components/list-timeline/time-format" label="相对时间与精确时间" preview=sandbox}
:::

### 阶段

事件的 `state` · [事件字段](#标记)

时间线也可展示订单、站点迁移或文档审核等流程的进度。每个事件通过 `state` 指定阶段：`done` 表示已完成，`current` 表示进行中，`upcoming` 表示即将开始。标记形状表示进度，颜色表示状态：

- 已通过阶段 — 填充强调色的实心点；
- 当前 — 通过狭窄缝隙环中的同一点；
- 未来 — 一个空的圆圈，带有颜色减弱的环形。

带图标（`icon`）的步骤也遵循对应的形状规则：实心圆、带外环的圆点，以及内含图标的空心圆。`success`、`warning` 或 `error` 状态改变标记颜色，形状保持不变。例如，带警告的当前步骤使用带外环的黄色圆点。屏幕阅读器通过 `aria-current="step"` 将当前步骤读作流程的当前步骤。

:::example {id="smart-components/list-timeline/steps" label="订单与站点迁移阶段" preview=sandbox}
:::

### 密度

`density` · 默认值：`normal` · [参考](#属性)

`normal` 显示完整的可换行文本，并在事件间留出间距。`compact` 将事件限制在一行，与同尺寸字段等高，过长的文本以省略号显示。

:::example {id="smart-components/list-timeline/density" label="标准与紧凑密度" preview=sandbox}
:::

### 尺寸

`size` · 默认值：`1` · [参考](#属性)

`1/2` 用于侧栏，`1` 为常规，`2` 为大号。标题、时间、文本和标记都随尺寸变化。

:::example {id="smart-components/list-timeline/sizes" label="1/2、1 和 2 三种尺寸" preview=sandbox}
:::

## 状态

### 暂无事件

`empty-text` · 默认值：“暂无事件” · [参考](#属性)

没有事件时，列表显示一条静默的行。

:::example {id="smart-components/list-timeline/empty" label="空时间线" preview=sandbox}
:::

### 加载下一页

`has-more`, `loading` · [参考](#属性)

设置 `has-more` 后，最后一个事件后会显示“显示更多”按钮。`loading` 期间，按钮显示为加载状态，并停止发送新的请求。

:::example {id="smart-components/list-timeline/more" label="“显示更多”按钮" preview=sandbox}
:::

在页面开头示例中，按钮是可用的：后续事件会被追加到末尾，而按钮将消失。

## 行为

### 下一页

点击“显示更多”会发出 `sf-list-timeline-load-more`，详情为 `{direction: 'after', after}`，其中 `after` 是已显示的最后一个事件的 `id`。宿主设置 `loading`，将下一页追加到 `items`，在没有更多页面时移除 `has-more`。

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### 标题中的链接

点击标题链接时先发出 `sf-list-timeline-navigate`，详情为 `{id, href}`。使用路由器的页面可取消事件并自行导航；否则浏览器按 `href` 导航。页首示例中“面板已更新”事件的标题是链接。

## 无障碍

- 日期标题 — 级别为 `heading-level` 的标题；每日事件 — 按标题名称排序的有序列表。
- 状态通过词语表达，标记仅以图像呈现。
- 时间 — 具有精确时刻的元素 `time`。
- 列表不会自行宣布新事件：如果需要朗读新事件，主持人将自行宣布。
- 列表本身不接收焦点。按 `Tab` 依次聚焦链接和“显示更多”按钮。按 `Enter` 打开链接，按 `Enter` 或 `空格` 激活按钮。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `label` | 字符串 | 空 | — | 事件未按天分组且列表上方没有为其命名的标题时，提供屏幕阅读器使用的列表名称。 |
| `group` | 字符串 | `day` | `day`, `none` | `day` 按列表时区中的日历日期分组（使用 `time-zone`，未指定时使用读者时区），显示“今天”“昨天”、一周内的星期几或更早的日期。各天按事件顺序排列。`none` 将所有事件显示在一个列表中。 |
| `time-format` | 字符串 | `auto` | `auto`, `relative`, `exact` | `auto` 与 `sf-time` 一致：按天分组时，日期标题已标明日期，因此事件始终显示时刻（如“14:32”），即使发生在最近一小时内也是如此。不分组时，按完整规则显示（阈值内为“5 分钟前”，也可为“昨天 19:40”或“11 月 5 日”）。`relative` 始终显示相对时间。`exact` 在日期标题下显示时刻，不分组时显示日期和时刻。悬停或获得焦点时，`sf-time` 在提示中显示完整时间，`datetime` 为 ISO. 格式的时间点。 |
| `time-zone` | 字符串 | 空 | — | 事件使用的时区，以 IANA 名称（如 `Europe/Moscow`）表示。适合已知网站或用户时区的产品，类似 `sf-time` 上的 `time-zone`。列表中的每个 `sf-time` 均采用该时区，日期标题、“今天”“昨天”以及更新标题的午夜也按该时区计算。留空或浏览器无法识别名称时使用读者时区。 |
| `now` | 字符串 | 空 | — | 计算相对时间和日期标题的基准时刻，使用 ISO 8601 格式，传给每个 `sf-time`。留空时使用读者的时钟：在显示相对时间期间更新 `sf-time`，列表则在午夜更新日期标题。 |
| `collapse` | 整数 | `5` | 从 0 | 同一天内，同一作者连续产生的同类事件超过此数量时，保留前几项，将余项合并为“还有 N”一行，点击即可原地展开。如果仅剩一项，则直接显示。无作者的事件和步骤不参与合并。展开后，焦点移到第一条展开的事件，屏幕阅读器播报展开状态。设为 0 可关闭折叠。 |
| `sticky-headings` | 是/否 | 否 | — | 日期标题在列表滚动时保持可见，其下方为连续的区域背景。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 尺寸级别。事件描述使用对应级别的行高和字体；详情行、评论说明、标记（`.sf-featured-icon`）和头像低一级。`1/2` 适用于侧栏。 |
| `heading-level` | 整数 | `3` | 2 至 6 | 页面结构中日期标题的层级。 |
| `has-more` | 是/否 | 否 | — | 还有其他事件：在最后一个事件之后是“显示更多”按钮，点击它会触发 `sf-list-timeline-load-more`。 |
| `loading` | 是/否 | 否 | — | 下一页正在加载：按钮显示加载状态，不再进行其他询问。 |
| `empty-text` | 字符串 | — | — | 没有事件时低调显示的一行文字。未设置该特性时，俄语页面使用俄语的“暂无事件”，其他页面使用“No events yet”。 |
| `items` | 列表 | `[]` | — | 按所需顺序提供事件（历史记录可按从新到旧排列，日志可按从旧到新排列），每个事件的格式为 `{id, title, time?, text?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}`。`time` 是带时区偏移的 ISO 8601 日期时间或毫秒数，由 sf-time. 显示。`actor` 是姓名或 `{name, avatar?, hue?, system?}`：组件在 sf-avatar 行中以粗体姓名开始句子；系统参与者只显示姓名。`status`（`success`、`warning`、`error`、`info`；默认为中性）决定标记的颜色。`error`、`warning` 和 `success` 通过颜色区分，`info` 通过文字说明。`icon` 指定标记上的图标（`.sf-featured-icon`）；未指定时使用事件类型的图标（`comment` 对应 `chat_bubble`，`sms` 对应 `phone_iphone`），再回退为圆点。`kind` 为 `comment` 时，详情行下方的文本带边框。`state`（`done`、`current`、`upcoming`）将事件显示为步骤；`current` 对应 `aria-current=step`。`change` 为 `{label, before, after}`（或通过 `changes` 提供列表）时显示 sf-change.。`href` 将标题变为链接。`items` 包含嵌套事件（使用相同字段，整个列表中的 id 必须唯一，最多三级）。嵌套项折叠在一行次要文字下，使用 `summary` 或默认文字“还有 N 个事件”。点击后在原处展开并缩进一级，可用于沿途各站、包裹流转或长日志的中间部分。`slot` 指定具名插槽，在详情行下方放置宿主提供的内容，例如配送员卡片或按钮。数据通过属性传入，或由服务器输出为 JSON 数据块；宿主可向其追加下一页。缺少 id 或标题、或者 id 重复的记录均会被跳过。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | 点击事件的标题链接时发出导航请求。使用路由器的页面可取消事件并自行导航；否则浏览器按 `href` 导航。按住修饰键或点击中键时，浏览器直接在其他位置打开链接，不发送请求事件。 |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | 用户点击了“显示更多”：`direction` 为 `after`，`after` 是最后显示的事件的 `id`。宿主设置 `loading`，将下一页追加到 `items`，所有页面都已加载时移除 `has-more`。 |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | 用户点击了“还有 N”。组件在原处展开折叠的事件，并将焦点移到其中第一项。`detail` 中的 `run` 是首个折叠事件的 id，`ids` 包含已展开的 id，另有 `count`。宿主无需回应；如果稍后才加载这一组事件，可将此事件作为信号。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-list-timeline>`，契约 `smart.list-timeline`，版本 `1.6.0` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为列表。建议提供标签或 `aria-label`。按 `Tab` 依次聚焦标题链接、每个带提示的 `sf-time`、“还有 N”行及“显示更多”按钮。按 `Enter` 打开链接，按 `Enter` 或 `空格` 激活按钮，按 `Escape` 隐藏时间提示。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-timeline` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-timeline` |

## 另请参阅

- [信息流](/zh-hans/smart/content/list-feed/) — 记录从最新位置开始向下展示。
- [列表](/zh-hans/smart/content/list/) — 工作的条目。
- 实用示例：[记录卡片](/zh-hans/recipes/edit/record-card/)、[指标卡片概览](/zh-hans/recipes/notify/dashboard/)、[订单或申请状态](/zh-hans/recipes/progress/order-status/)
