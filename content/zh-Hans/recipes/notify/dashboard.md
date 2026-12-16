---
title: "指标卡概览"
description: "在管理后台首屏先列出需要关注的问题，再用三到四张指标卡展示关键数字及其变化，最后显示最近事件。"
---

# 指标卡概览

栏目或管理后台的首页要依次回答两个问题：哪里出了问题？目前运行情况如何？先列出需要关注的问题，一切正常时隐藏列表。下方放置三到四张指标卡，每个数字都与上一周期比较，只有越过阈值才使用状态色。页面底部显示最近事件。

## 示例

点击“续期”，对应问题会从列表中消失。点击指标卡或“查看备份”可进入相应报告。本示例将跳转操作记录在日志中。

:::example {id="recipes/dashboard/overview" label="商店概览" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## 何时使用

- 用户每天打开栏目，检查运行情况。
- 需要关注的指标不多，每行最多四个。

如果需要明确告诉用户检查已通过，请在列表上设置 `empty="line"`。没有问题时，它会显示一行低调的“一切正常”。

大量指标的同期比较适合用表格或图表。展示一条记录的详细信息可使用[记录卡片](/zh-hans/recipes/edit/record-card/)。

## 状态

加载时为指标卡保留空间。数值为零时显示 0，避免让空卡片看起来像是损坏了。没有待处理的问题时，“需要关注”区域不占空间。整个概览加载失败时，统一显示一条提示，无需让每张卡片各报一次错。

:::example {id="recipes/dashboard/states" label="状态" preview=sandbox}
:::

## 手机端

手机上一行显示两张卡。待关注列表在上方，事件列表在下方。全屏打开示例并选择手机宽度即可查看效果。

:::example {id="recipes/dashboard/phone" label="手机端" preview=sandbox}
:::

## 密度

管理后台的概览采用紧凑密度。在根元素设置 `data-sf-density="compact"` 可将卡片、数字和事件行一并缩小一档。

:::example {id="recipes/dashboard/density" label="密度" preview=sandbox}
:::

## 构成

| 部分 | 组件 | 实现方式 |
|:---|:---|:---|
| 标题 | [页面标题](/zh-hans/smart/composite/page-header/) | 设置 `heading="概览"`，用面包屑说明当前查看的对象 |
| 问题 | [待关注列表](/zh-hans/smart/feedback/list-attention/) | 直接放在页面中，不加卡片容器。空列表不占空间。每个问题包含 `status`、`title` 和一个 `action` |
| 指标 | [指标卡](/zh-hans/smart/content/tile-metric/) | 放入 `div.sf-tile-metric-grid`。通过 `--sf-tile-metric-min-width` 控制列宽，此处设为 `var(--sf-f6)`，使四张卡两两排列，避免排成三张加一张。用 `previous` 和 `period-text` 提供比较基准，用 `max`、`warning-at` 和 `error-at` 设置阈值，用 `href` 指向报告 |
| 事件 | [时间线](/zh-hans/smart/content/list-timeline/)，放在[卡片](/zh-hans/components/content/card/)中 | `size="1/2"`、`density="compact"`、`group="none"` |

## 无障碍

- 指标卡链接到详情页。其无障碍名称应包含指标、数值及变化，例如“订单，214 笔，比上周减少 9%”。
- 除了颜色和箭头，还要用文字说明变化方向。
- 给“需要关注”列表命名，每行按钮应说明具体操作。
- 键盘焦点依次经过待关注列表、各指标卡和最近事件。

## 设计要点

:::example {id="recipes/dashboard/do-dont" label="设计要点"}
:::

- **让颜色传递信号。** 数值越过 `warning-at` 或 `error-at` 阈值时，卡片会自动变色。如果每个正常数字都标成绿色，用户容易忽略真正重要的颜色变化。
- **数字需要比较基准。** “214 笔订单”无法说明趋势，“214 笔，比上周减少 9%”才有意义。负载、错误数、排队数等越低越好的指标使用 `better="down"`。
- **问题集中列出。** 有两三个问题时，在“需要关注”列表中逐行显示，严重的排在前面。不要在顶部堆叠彩色提示，否则每增加一个问题，整页内容就会向下移动。
- **每行最多四张卡。** 更多指标放在详细报告里。

## 供 AI 使用的代码

```html
<!-- SIMAI Framework 指标卡概览场景，版本 ui-1ed6b6c9a040。
实现规则：
1. 顺序依次为 sf-header-page、sf-list-attention、指标卡和最近事件。
2. 将 sf-list-attention 直接放在页面中。没有问题时不渲染。每个问题包含 status（error、warning、info）、title，以及一个 action：{label, href} 或 {label, event}。
3. 在 div.sf-tile-metric-grid 中最多放四张 sf-tile-metric。设置 --sf-tile-metric-min-width: var(--sf-f6)，使四张卡两两排列。每张卡包含 previous 和 period-text。限额用 max、warning-at、error-at。数值越低越好时设置 better="down"。手动指定 status 时用 hint 说明问题。href 指向报告。
4. 在 section.sf-card 中添加 h2 class="m-0 text-1 weight-medium" 和 sf-list-timeline size="1/2" density="compact" group="none"。
5. 避免在页面顶部堆叠 sf-alert，也不要把所有正常指标都标为绿色。 -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="概览"></sf-header-page>
    <sf-list-attention label="需要关注">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "备份创建失败", "text": "今天 04:00 · 磁盘空间不足", "action": {"label": "查看备份", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="访客" value="12480" previous="11020" format="integer" period-text="较上周" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="订单" value="214" previous="236" format="integer" period-text="较上周" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="营业额" value="1284000" previous="1190000" format="currency-CNY" period-text="较上周" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="磁盘" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="剩余空间不足以存储备份" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">最近事件</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="最近事件">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "新订单 1042", "text": "3,490 元"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## 另请参阅

- [记录卡片](/zh-hans/recipes/edit/record-card/)
- [通知列表](/zh-hans/recipes/notify/notifications/)用于展示发给用户的事件
