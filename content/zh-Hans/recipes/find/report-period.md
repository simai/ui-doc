---
title: "报表日期范围"
description: "报表通过一个日期范围字段选择快捷时段或起止日期。预订则分别使用入住和退房两个字段。"
---

# 报表日期范围

用户可以选择“7 天”“上月”或自定义日期来查看报表。用一个带快捷选项的字段表示日期范围。若起止日期分别对应不同的决定，例如酒店入住和退房，则使用两个字段。

## 示例

下面是 Larena 商城后台的订单报表。打开“日期范围”，选择快捷选项或在日历中选择两个日期，报表指标会重新计算。可以选择“按日”“按周”或“按月”作为报表粒度。

:::example {id="recipes/report-period/overview" label="订单报表" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 方案 |
| :--- | :--- |
| 报表、日志或列表的日期筛选 | 使用本配方：一个日期范围字段和快捷选项 |
| 预订时客人分别决定入住和退房日期 | 使用两个日期字段，退房日期须晚于入住日期，在字段下方显示“3 晚”等住宿时长 |
| 单个日期 | 使用[日期选择器](/zh-hans/smart/forms/datepicker/)，不设置 `range` |
| 只选月份或年份 | 设置 `context="month"` 或 `context="year"` |

报表提供“今天”“昨天”“7 天”“30 天”“本月”“上月”，默认选择 7 天。省略“本周”，因为星期一时这个范围内几乎还没有数据。

## 变体

### 入住和退房

选择入住日期后，可选退房日期最早为次日，字段下方会显示住宿晚数。

:::example {id="recipes/report-period/variants" label="客房预订" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## 状态

:::example {id="recipes/report-period/states" label="日期范围状态" preview=sandbox}
:::

## 手机布局

以手机宽度打开第一个示例并点击字段。日期范围选择器从底部抽屉展开，星期标题固定，各月份纵向排列。底部显示已选日期范围和“完成”按钮。

## 密度

后台报表使用紧凑密度，预订网站使用常规密度。

:::example {id="recipes/report-period/density" label="常规与紧凑密度" preview=sandbox}
:::

## 界面文案

- 报表字段名为“日期范围”，预订字段分别为“入住”和“退房”。
- 快捷选项使用“7 天”“30 天”等简短文字。
- 错误提示说明限制和可行操作，例如“最多可选一年，需要查看两年数据时请打开‘汇总’”。
- 没有数据时提示下一步，例如“请延长日期范围或选择‘上月’”。
- 在预订字段下方显示晚数，例如“3 晚”。

## 组件与配置

| 部分 | 组件 | 设置 |
| :--- | :--- | :--- |
| 日期范围 | [日期选择器](/zh-hans/smart/forms/datepicker/) | 使用 `range`、`start-value`、`end-value`；按当前语言格式输入，周末以红色标记 |
| 节假日与调休 | [日期选择](/zh-hans/smart/forms/datepicker/) | `holidays` 为网站的特殊日期 `{date, kind, name?}`：`holiday` 和 `day-off` 使用休息日颜色，`working-day` 使用工作日颜色，每个日期数字下方有圆点，名称显示在网格下方；Framework 不提供各国日历 |
| 快捷选项 | [日期选择器](/zh-hans/smart/forms/datepicker/) | `presets` 属性接受 `{id, label, relative}` 记录，标签采用“7 天”“30 天”等简短文字。默认设置 `preset="last-7-days"` |
| 报表粒度 | [分段控件](/zh-hans/smart/actions/segmented/) | 提供“按日”“按周”“按月”，高度与日期字段相同 |
| 限制 | [日期选择器](/zh-hans/smart/forms/datepicker/) | 将 `max-date` 设为今天。范围过长时设置 `invalid` 和 `error-message` |
| 报表指标 | [指标卡片](/zh-hans/smart/content/tile-metric/) | 设置 `label` 和 `value`，使用 `aria-live` 播报 |
| 入住和退房 | [日期选择器](/zh-hans/smart/forms/datepicker/) | 使用两个字段，选择入住日期后设置退房字段的 `min-date` |

## 无障碍

键盘操作顺序如下。

1. 按 Tab 进入字段后，按当前语言的格式用键盘输入日期，例如“2026/11/08 – 2026/11/14”。按 Alt+↓ 或点击日历按钮打开窗口。
2. 窗口内先是快捷选项，之后是日期网格。方向键逐日移动，PageUp 和 PageDown 切换月份，按一次 Enter 选起始日期，再按一次选结束日期。Escape 关闭窗口并将焦点移回字段。
3. 报表更新时自动播报新数值，错误提示作为字段的说明读出。

| 元素 | 读屏软件播报的内容 | 来源 |
| :--- | :--- | :--- |
| 字段 | “日期范围，2026 年 11 月 8 日至 14 日” | `label` 和字段值 |
| 日历中的日期 | “11 月 15 日，星期六，周末” | 日期选择器 |
| 重新计算 | “订单：217” | `aria-live="polite"` 区域 |
| 住宿晚数 | “3 晚” | 带 `role="status"` 的文本 |

## 设计要点

:::example {id="recipes/report-period/do-dont" label="设计要点" preview=sandbox}
:::

- **一个字段选择报表范围。** 仅在需要分别选择日期时使用两个字段，例如入住和退房。
- **报表截止到今天。** 将 `max-date` 设为今天，避免用户选中没有数据的未来日期。
- **只读字段不打开日历。** 当日期范围固定时，仅显示其值。

## 可复制给 AI 的示例

```html
<!-- SIMAI Framework「报表日期范围」配方，发行版 ui-1ed6b6c9a040。
规则：
1. 报表使用一个 sf-input-date range，设置 label="日期范围"，键盘输入格式由 locale 决定。
2. 用 presets 提供今天、昨天、7 天、30 天、本月和上月，数据格式为 {id, label, relative}。默认设置 preset="last-7-days"，省略“本周”。
3. max-date 设为今天。日期范围超过一年时设置 invalid 和 error-message，说明可在哪查看更长范围。
4. 日期字段旁使用 sf-segmented 切换“按日／按周／按月”。
5. 报表数字位于 aria-live="polite" 区域，计算时用同尺寸骨架占位，暂无结果时显示 sf-empty-state kind="nothing-found"。
6. 预订使用两个 sf-input-date 字段“入住”和“退房”。选择入住日期后，将退房字段的 min-date 设为次日，并在下方显示住宿晚数。
7. 后台使用 data-sf-density="compact"。 -->
<div data-sf-density="compact">
  <sf-input-date range label="日期范围" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="zh-CN"></sf-input-date>
  <sf-segmented aria-label="报表粒度" value="day" items="day::按日|week::按周|month::按月"></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="订单" value="217"></sf-tile-metric>
    <sf-tile-metric label="营收" value="950460" unit="卢布"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: '今天', relative: 'today'}, {id: 'yesterday', label: '昨天', relative: 'yesterday'},
    {id: 'last-7-days', label: '7 天', relative: 'last-7-days'}, {id: 'last-30-days', label: '30 天', relative: 'last-30-days'},
    {id: 'this-month', label: '本月', relative: 'this-month'}, {id: 'last-month', label: '上月', relative: 'last-month'}];
</script>
```

## 应用实例

| 产品 | 使用位置 |
| :--- | :--- |
| Larena 后台 | 订单报表、操作日志和列表日期筛选 |
| 使用 Larena 或 Bitrix 的酒店网站 | 预订时选择入住和退房日期 |
| SIMAI Pro | 查看指定期间的日志和导出数据 |

## 注意事项

日历默认将星期六和星期日标记为周末。可通过 `weekend` 自定义。

## 另请参阅

- [日期选择器](/zh-hans/smart/forms/datepicker/)：字段和日历的全部设置
- [分段控件](/zh-hans/smart/actions/segmented/)：报表粒度
- [概览](/zh-hans/recipes/notify/dashboard/)：展示报表指标的界面
