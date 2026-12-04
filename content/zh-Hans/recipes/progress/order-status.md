---
title: "订单与申请状态"
description: "按时间列出订单或申请的各个阶段，在上方说明延迟或取消原因，在下方展示变更历史。"
---

# 订单与申请状态

顾客查看订单或员工查看申请时，需要知道当前阶段、前几个阶段完成的时间、下一阶段的预计日期，以及延迟或取消的原因。在阶段列表下方展示谁做了哪些更改。阶段仅用于说明进度，不提供点击操作。

## 示例

切换模拟的服务端响应。订单延迟或取消时，顶部提醒会说明原因。如果订单已取消，将中止所在的阶段标为错误，并用虚线显示不会再执行的后续阶段。

:::example {id="recipes/order-status/overview" label="订单 48215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 订单有三到六个固定阶段，用户正在等待下一阶段 | 使用本方案 |
| 需要明确已完成阶段的日期和下一阶段的预计日期 | 使用本方案，在各阶段下方显示日期 |
| 用户需要亲自逐步操作 | 使用[结账流程](/zh-hans/recipes/edit/checkout/)或分步向导 |
| 服务端任务上报执行进度 | 参阅[任务进度](/zh-hans/smart/feedback/progress-run/) |
| 有事件但没有固定阶段 | 单独使用[事件时间线](/zh-hans/smart/content/list-timeline/) |

## 变体

### 已取消的订单

已完成的阶段保留完成标记。订单中止的阶段标记为错误，在说明中写明原因。无法再到达的后续阶段用虚线显示。在阶段上方的提醒中解释取消原因和后续安排。

:::example {id="recipes/order-status/variants" label="已取消的订单" preview=sandbox}
:::

### 紧凑卡片中的申请

当进度只是申请卡片中的一部分时，用较小的圆点标记阶段。

:::example {id="recipes/order-status/variants-2" label="休假申请" preview=sandbox}
:::

### 订单列表中的状态

订单列表使用色调型[徽标](/zh-hans/components/feedback/badges/)显示状态。八个阶段按含义对应四种状态色：等待用户操作时使用警告色，正常推进时使用信息色，送达时使用成功色，取消时使用错误色。用阶段名称说明状态，颜色用于辅助识别。商品分类使用调色板中的独立固定色，通过 `--sf-badge-background-color` 设置，见[使用调色板颜色的徽标](/zh-hans/components/feedback/badges/#调色板中的颜色)。分类颜色与状态颜色分开使用。

| 阶段 | 颜色 |
|:---|:---|
| 待付款、退货 | `warning` |
| 已付款、备货中、已交接配送、运输中 | `info` |
| 已送达 | `success` |
| 已取消 | `error` |

:::example {id="recipes/order-status/list-badges" label="订单列表"}
:::

## 状态

:::example {id="recipes/order-status/states" label="状态" preview=sandbox}
:::

## 手机布局

手机上先显示阶段，再显示历史记录。阶段仍像桌面端一样纵向排列。全屏打开示例并选择手机视口即可查看。

:::example {id="recipes/order-status/phone" label="手机" preview=sandbox}
:::

## 密度

后台订单卡片使用紧凑密度。在页面根元素设置 `data-sf-density="compact"`，让阶段和其他组件一起缩小。

:::example {id="recipes/order-status/density" label="密度" preview=sandbox}
:::

## 界面文案

| 位置 | 推荐文案 | 避免使用 |
|:---|:---|:---|
| 阶段 | “已交给快递公司” | “SHIPPED”或“状态 3” |
| 已完成阶段的日期 | “11 月 12 日 15:40” | “2026-11-12 15:40:07” |
| 预计日期 | “预计 11 月 15 日” | “ETA 11/15” |
| 延迟 | “配送延迟至 11 月 17 日，快递公司的仓库已满。” | “可能延迟” |
| 取消 | “订单已于 11 月 12 日取消” · “款项将在 3 天内退回原卡。” | “订单已作废” |

## 组成部分

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 阶段纵向排列，各阶段下方显示日期 | [步骤导航](/zh-hans/smart/navigation/steps/) | `layout="column"`、`items[].text`；预计日期以“预计”开头 |
| 已完成、当前、待执行、错误和已跳过 | [步骤导航](/zh-hans/smart/navigation/steps/) | `current`、`items[].state`：`error`、`skipped` |
| 只读阶段 | [步骤导航](/zh-hans/smart/navigation/steps/) | 省略 `navigation` |
| 紧凑卡片中的圆点标记 | [步骤导航](/zh-hans/smart/navigation/steps/) | `marker="dot"`、`size="1/2"` |
| 历史记录包含操作者、时间、变更前后的值，可折叠连续操作 | [事件时间线](/zh-hans/smart/content/list-timeline/) | `items[].actor`、`change`、`collapse` |
| 在阶段上方说明延迟或取消 | [提醒](/zh-hans/smart/feedback/alert/) | `status="warning"` 或 `"error"`，在 `supporting-text` 中说明原因 |
| 列表中的订单状态与分类颜色 | [徽标](/zh-hans/components/feedback/badges/) | 使用 `sf-badge--tonal` 和对应状态类。分类颜色使用 `--sf-badge-background-color: var(--sf-<hue>-50--alfa-24)` |

## 无障碍

- 阶段为名为“订单状态”的有序列表，标记当前步骤，并为每一阶段提供“已完成”“当前”“待执行”“错误”或“已跳过”等文字。
- 只读阶段不能点击，不应出现在 Tab 焦点顺序中。
- 为历史列表设置无障碍名称，时间按完整日期读出。
- 延迟或取消提醒放在阶段之前，让读屏软件先读出它，不要抢占焦点。

## 设计要点

- **明确说明取消原因。** 在阶段上方用提醒说明原因和款项去向，并将中止阶段标为错误。
- **取消后的阶段用虚线。** 空心的待执行标记会让人误以为该阶段仍会进行。
- **阶段保持只读。** 将订单操作放在卡片上的独立按钮中。

## 供 AI 使用的示例代码

```html
<!-- SIMAI Framework 方案“订单与申请状态”，版本 ui-1ed6b6c9a040。
规则：
1. 阶段用 sf-steps layout="column"，省略 navigation。items[].text 显示已完成阶段的日期或“预计<日期>”。
2. current 为当前阶段索引；所有阶段完成后，current 等于阶段数。
3. 延迟时设置 items[current].state = 'error'，在各阶段上方用 sf-alert status="warning" 显示新日期和原因。
4. 取消时将中止阶段标为 state: 'error'，在 text 中说明原因；后续阶段标为 state: 'skipped'，以虚线显示。上方用 sf-alert status="error" 显示“订单已于<日期>取消”、原因和退款安排。无需新建状态。
5. 紧凑卡片使用 marker="dot" size="1/2"。
6. 历史记录用 sf-list-timeline：actor、time、title、text 或 change {label, before, after}；用 collapse 折叠连续记录。
7. 订单列表使用 sf-badge sf-badge--tonal 加上对应状态类：等待用户操作用 warning，正常推进用 info，已送达用 success，已取消用 error。分类使用调色板色阶：--sf-badge-background-color: var(--sf-<hue>-50--alfa-24)；--sf-badge-color: var(--sf-on-surface)。避免硬编码颜色。 -->
<sf-alert status="error" heading="订单已于 11 月 12 日取消"
  supporting-text="“陶制茶壶”已缺货。款项将在 3 天内退回原卡。"></sf-alert>
<sf-steps layout="column" aria-label="订单状态" current="1" items='[
  {"label":"已接单","text":"11 月 12 日 10:14"},
  {"label":"仓库已备货","text":"已取消：缺货","state":"error"},
  {"label":"已交给快递公司","state":"skipped"},
  {"label":"已签收","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="订单历史" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## 使用场景

- Larena 商店中面向顾客和管理员的订单卡片。
- 门户中的休假、通行证和采购申请。

## 另请参阅

- [结账流程](/zh-hans/recipes/edit/checkout/)
- [步骤导航](/zh-hans/smart/navigation/steps/)和[事件时间线](/zh-hans/smart/content/list-timeline/)
- [如何选择消息类型](/zh-hans/recipes/notify/which-message/)
