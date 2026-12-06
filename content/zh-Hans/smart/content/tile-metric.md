---
title: "指标卡"
description: "在面板中突出显示一个关键指标，包含名称、数值、周期变化、带刻度的限值以及带简短提示的状态。"
---

# 指标卡

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

指标卡片用于突出显示管理面板或概览页上的单个重要数字，例如服务器负载、配额已用空间、相比上周的访客数、队列长度或许可证席位。卡片可包含标签、数值和单位、周期内变化、带刻度的限额，以及带简短提示的状态。

如需展示同一条记录的多个数值，请使用[列表](/zh-hans/smart/content/list/)或表格。

## 示例

:::example {id="smart-components/tile-metric/overview" label="指标卡示例" preview=sandbox}
:::

## 标记

卡片通过特性接收数据。页面用 `value` 传入数值，用 `format` 指定显示格式：

```html
<sf-tile-metric label="磁盘" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

将多张卡片放在带 `sf-tile-metric-grid` 类的容器内。网格各列的最小宽度为 `--sf-tile-metric-min-width`（14rem），手机上显示为一列。

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="访客" value="12480" previous="11020"
    format="integer" period-text="上周"></sf-tile-metric>
  <sf-tile-metric label="磁盘" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

`format` 按页面语言显示数值，支持 `number`、`integer`、`decimal-2`、`percent`（0 到 1 的比值）、`compact`（如“120万”）、`currency-RUB`、`unit-gigabyte`。其他单位可写在 `unit` 中，例如“请求/秒”或“个站点”。要使用自行格式化的值，请设置 `value-text`，并在 `value` 中保留用于计算变化和绘制刻度的数值。

## 变体

### 周期变化

`previous`、`delta`、`delta-format`、`period-text`、`better` · 默认值为 `percent` 和 `up` · [参考](#属性)

`previous` 是上个周期的值。卡片自动计算变化，用箭头和“增长”“下降”“无变化”等文字标记。如果已计算好变化，可通过 `delta` 传入。`delta-format` 决定显示百分比（`percent`）、差值（`absolute`）或两者（`both`）。`period-text` 说明比较的基准周期。

变化的颜色取决于业务含义。`better="up"` 表示增长是好事（如访客数量），`better="down"` 表示增长是不利变化（如负载、错误、队列），`better="none"` 表示两者均非。

:::example {id="smart-components/tile-metric/change" label="周期变化" preview=sandbox}
:::

### 限值

`max`, `limit-text`, `warning-at`, `error-at` · [参考](#属性)

`max` 将值显示为“已用 45 GB，共 100 GB”以及下方的进度条，适用于磁盘、配额或许可证席位。`limit-text` 可替换进度条下方的文字。`warning-at` 和 `error-at` 是相对于 `max` 的百分比阈值，达到后进度条和整张卡片自动进入警告或错误状态。页面定义阈值，卡片负责比较。

:::example {id="smart-components/tile-metric/limit" label="限值" preview=sandbox}
:::

### 状态与提示

`status`, `hint` · 默认值：`neutral` · [参考](#属性)

`status` 表示页面赋予数值的状态，可选 `success`、`info`、`warning`、`error` 或 `neutral`。对应状态图标显示在 `hint` 前。设置阈值时，卡片在 `status` 与已达到的阈值之间采用更严重的状态。

:::example {id="smart-components/tile-metric/status" label="状态与提示" preview=sandbox}
:::

### 尺寸

`size` · 默认值：`1` · [参考](#属性)

`size` 指定尺寸级别：`1/2` 用于紧凑排列，默认 `1` 为普通尺寸，`2` 用于页面主要指标。标签和值下方的说明低一级，数值高两级。

:::example {id="smart-components/tile-metric/sizes" label="1/2、1 和 2 三种尺寸" preview=sandbox}
:::

### 链接或按钮

`href`, `openable` · [参考](#属性)

`href` 将整张卡片变为一个链接。`openable` 将卡片变为一个按钮，激活时发出 `sf-tile-metric-open`。卡片内没有其他链接或按钮。

:::example {id="smart-components/tile-metric/target" label="作为链接的指标卡" preview=sandbox log_console=true log_open=false}
:::

### 图表

插槽 `chart`

`chart` 插槽在数值下方为小型图表预留空间，例如图表包中的 `sf-chart-sparkline`。卡片移动的是原元素本身，因此页面随后仍可向它传入数据。

```html
<sf-tile-metric label="请求数" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

在示例中，图表位置是一条简单的线条 SVG.

:::example {id="smart-components/tile-metric/chart" label="带图表的指标卡" preview=sandbox}
:::

## 状态

`loading` 表示正在加载数值。标签保持可见，数值、变化量和进度条则显示为骨架占位条，使卡片在数据到达时保持稳定。没有 `value` 时显示“—”。

:::example {id="smart-components/tile-metric/states" label="加载中与缺少数值" preview=sandbox}
:::

## 无障碍

- 普通卡片是一个以 `label` 命名的组。未指定时，俄语页面使用俄语的“指标”，其他页面使用“Metric”。
- 卡片链接或按钮只有一个 `Tab` 停靠点。按 `Enter` 打开链接，按 `Enter` 或 `空格` 激活按钮。焦点边框包围整张卡片。
- 变化方向除箭头和颜色外还用文字说明。限额以带数值的进度条读出，例如“已用 45 GB，共 100 GB”。
- 在加载期间，瓷砖通知用户已占用。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `label` | 字符串 | 空 | — | 用两三个词描述数值的含义，例如“磁盘”“交换空间”或“访客”。它也是屏幕阅读器使用的卡片名称。默认名称表示“指标”。 |
| `value` | 数值 | — | — | 数字。没有它，瓷砖会显示「—」。 |
| `value-text` | 字符串 | 空 | — | 页面提供的显示文本，例如“83%”或“120 万”，用于替代格式化的数字。变化量和进度条仍根据 `value` 计算。 |
| `format` | 字符串 | `number` | — | 按页面语言显示值、变化量和限额，使用 `SF.format.number` 的格式词：`number`、`integer`、`decimal-<n>`、`percent`（0 到 1 的比值）、`compact`、`currency-<CODE>` 或 `unit-<单位 Intl>`（如 `unit-gigabyte`、`unit-percent`）。格式和精度用空格分隔。卡片默认将金额显示为整数（如 `currency-RUB` 显示“1,111,111 卢布”）。如需显示戈比，请设置 `decimal-2`（`currency-RUB decimal-2`）。较窄的 `1/2` 卡片可用 `compact`（`currency-RUB compact`）以紧凑格式显示金额，例如“111 万卢布”（C168 (2)）。 |
| `unit` | 字符串 | 空 | — | 当 `format` 未提供所需单位时，在值后添加单位词，如“请求/秒”或“个站点”。单位与值同行，字号较小。 |
| `previous` | 数值 | — | — | 上一时期的值；若无 `delta`，则根据该值进行变更。 |
| `delta` | 数值 | — | — | 如果页面已将其计算过；更重要的是 `previous`。 |
| `delta-format` | 字符串 | `percent` | `percent`, `absolute`, `both` | 变化量的显示方式：`percent` 为相对上期的百分比，`absolute` 为差值，`both` 同时显示两者。缺少上期值时显示差值。 |
| `period-text` | 字符串 | 空 | — | 与更改后的情况相比，例如「与上周相比」。 |
| `better` | 字符串 | `up` | `up`, `down`, `none` | 增长是否有利：`up` 表示有利（访客），`down` 表示不利（负载、错误、队列），`none` 表示中性。变化颜色按其含义决定。 |
| `max` | 数值 | — | — | 上限。卡片显示当前值相对于 `max` 的进度，适用于磁盘、配额或许可证席位。 |
| `limit-text` | 字符串 | 空 | — | 替换刻度下方“已用 45 GB，共 100 GB”的文字。 |
| `warning-at` | 数值 | — | 从 0；到 100 | 相对于 `max` 的警告阈值（百分比）。达到阈值时进度条和卡片进入警告状态。阈值由页面指定，比较由卡片完成。 |
| `error-at` | 数值 | — | 从 0；到 100 | 相对于 `max` 的错误阈值（百分比）。达到阈值时进度条和卡片进入错误状态。 |
| `status` | 字符串 | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | 页面为数值指定的状态：`success`、`info`、`warning`、`error` 或 `neutral`。提示前显示对应状态图标。设置阈值时，组件在所指定的状态和已达到的阈值之间选择更严重的一项。 |
| `hint` | 字符串 | 空 | — | 状态旁的简短文本，例如“服务器内存不足”。未提供且状态不是 neutral 时，显示状态本身的名称，如“警告”或“错误”（status-* 词条）。 |
| `href` | 字符串 | 空 | — | 将所有瓷砖设置为指向该地址的一条链接。 |
| `openable` | 是/否 | 否 | — | 无需 `href` 可将整个信息流简化为一个按钮，该按钮触发 `sf-tile-metric-open`。 |
| `loading` | 是/否 | 否 | — | 数值加载期间，标签保持可见，其他行用脉动的骨架条和区块预留位置：数值、变化徽标（设置了 `previous`、`delta` 或 `period-text`，或者没有 `max`）、计数及其文字（设置了 `max`）、状态行（设置了 `status` 或 `hint`）。此时 `aria-busy` 为 `true`。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 卡片尺寸：`1/2` 适合紧凑排列，`1` 为常规，`2` 用于页面主要指标。标签、数值和内边距均随尺寸而变。 |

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
| `sf-tile-metric-open` | `{ id: string }` | 用户点击设置了 `openable` 的卡片（或按 `Enter` 或 `空格`）。`id` 是元素的 `id`。由页面打开详情。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-tile-metric>`，契约 `smart.tile-metric`，版本 `1.6.4` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为组，需提供标签或 `aria-label`。卡片链接或按钮只有一个 `Tab` 停靠点。按 `Enter` 打开链接；按 `Enter` 或 `空格` 激活按钮。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tile-metric` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tile-metric` |

## 另请参阅

- [进度条](/zh-hans/smart/feedback/progress-bar/) — 在指标卡片外独立使用带阈值的进度条。
- [徽标](/zh-hans/smart/feedback/badges/) — 指标卡片中的变化标记。
- 实用示例：[指标卡片概览](/zh-hans/recipes/notify/dashboard/)、[报告周期](/zh-hans/recipes/find/report-period/)
