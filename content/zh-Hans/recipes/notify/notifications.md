---
title: "通知列表"
description: "在顶栏铃铛下展示未读数量、按日期分组的通知和“新”标记，并支持全部标为已读或只看未读。"
---

# 通知列表

新订单、商品评价、备份失败等事件即使在用户离开后也会发生，用户回来后需要知道。顶栏铃铛显示未读数，点击后打开按日期分组的通知面板。未读项带“新”标记。打开某一项即标为已读，也可以点击“全部标为已读”一次处理所有通知。

## 示例

打开一行，“新”标记会消失，铃铛上的数量也会减少。选择“未读”可仅显示尚未阅读的通知。点击面板外部关闭，点击铃铛再次打开。

:::example {id="recipes/notifications/overview" label="通知" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## 何时使用

- 事件并非由用户当前的操作触发，即使当时不在场，用户也需要知道。
- 通知要保留供用户稍后阅读。

用户刚刚执行的操作用角落里的[轻提示](/zh-hans/smart/feedback/toast/)反馈，如“已保存”“已删除”。需要解决的问题则放在概览的[待关注列表](/zh-hans/recipes/notify/dashboard/)中。

## 状态

没有通知时，空状态说明哪些事件将出现在这里。没有未读通知时，提供切回全部通知的按钮。铃铛显示未读数。加载时显示占位行。

:::example {id="recipes/notifications/states" label="状态" preview=sandbox}
:::

## 手机端

手机端以全屏面板展示通知，“全部 / 未读”切换控件占满宽度。全屏打开示例并选择手机宽度即可查看。

:::example {id="recipes/notifications/phone" label="手机端" preview=sandbox}
:::

## 密度

管理后台的通知采用紧凑密度。在根元素设置 `data-sf-density="compact"` 可将行、切换控件和按钮缩小一档。

:::example {id="recipes/notifications/density" label="密度" preview=sandbox}
:::

## 构成

| 部分 | 组件 | 实现方式 |
|:---|:---|:---|
| 铃铛 | [图标按钮](/zh-hans/smart/actions/icon-buttons/) | 使用 `icon="notifications"`、`appearance="ghost"` 和 `scheme="on-surface"`。`badge-count` 存放未读数，`badge-label` 用文字说明数量 |
| 面板 | [弹出层](/zh-hans/smart/overlays/popover/) | 铃铛放入 `slot="trigger"`，面板放入 `slot="content"`。设置 `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"` 和 `placement="bottom-end"`。弹出层不会自动移回可视范围，因此将铃铛放在行末，保证手机端面板能完整显示 |
| 面板标题栏 | `h2` 标题和[按钮](/zh-hans/smart/actions/buttons/) | “全部标为已读”使用 `appearance="ghost"`、`scheme="on-surface"`、`size="1/2"`，没有未读项时禁用 |
| 筛选 | [分段选择器](/zh-hans/smart/actions/segmented/) | 使用 `size="1/2"` 和 `full-width`，“未读”项设置 `count` |
| 通知行 | [列表](/zh-hans/smart/content/list/) | 设置 `group-by="day"` 和 `size="1/2"`。`text` 写发生了什么，`supporting` 写相关对象，`date` 写时间。未读项设置 `badge: {text: '新', tone: 'info'}` |
| 滚动区 | 包裹元素 | 使用 `max-h-g4 overflow-auto` 固定标题栏，让通知行滚动 |

## 无障碍

- 铃铛按钮的名称是“通知”，同时播报未读数，例如“3 条未读通知”。
- 面板是有标题的对话框。按 `Escape` 关闭，让焦点回到铃铛。
- 除了标记点，还应用文字标识未读状态，供屏幕阅读器朗读。
- 每一行只占一个 `Tab` 焦点位置，按 `Enter` 打开通知对应的内容。

## 设计要点

:::example {id="recipes/notifications/do-dont" label="设计要点"}
:::

- **只统计未读通知。** 如果铃铛总是显示历来的通知总数，例如“128”，数字会失去意义。全部已读时，计数应为零。
- **每行都要说明事件。** 标题写“新订单 1042”等具体事件，第二行说明相关对象。避免只写“通知”或“系统消息”。
- **用文字标记新通知。** “新”字在黑白显示时仍然可见，屏幕阅读器也能读出。
- **保留通知列表。** 角落里的轻提示会自动消失，用户可能来不及阅读。

## 供 AI 使用的代码

```html
<!-- SIMAI Framework 通知列表场景，版本 ui-1ed6b6c9a040。
实现规则：
1. 铃铛使用 sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="通知"。badge-count 表示未读数，badge-label 用文字说明数量。数量为 0 时隐藏徽标。
2. 面板使用 sf-popover label="通知" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"。铃铛在 slot="trigger"，面板在 slot="content"。因弹出层不会自动移回屏幕，铃铛应位于行末，以便在手机上完整显示面板。
3. 面板标题栏包含 h2 class="flex-1 m-0 text-1 weight-medium" 和 sf-button appearance="ghost" scheme="on-surface" size="1/2"“全部标为已读”按钮，没有未读项时禁用。下方放置带 count 的 sf-segmented size="1/2" full-width，显示“全部 / 未读”。
4. 在 max-h-g4 overflow-auto 包裹元素中放置 sf-list group-by="day" size="1/2"。text 写事件，supporting 写对象，date 使用 ISO 时间。未读项添加 badge {text: '新', tone: 'info'}。
5. 收到 sf-list-open 后打开事件、标为已读并重新计算 badge-count 和 count。
6. 用户自身操作的结果应通过 sf-toast 反馈，无需添加到通知列表。 -->
<sf-popover label="通知" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2 条未读通知" aria-label="通知"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">通知</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="全部标为已读"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="选择要显示的通知" value="all" items='[{"value":"all","label":"全部"},{"value":"unread","label":"未读","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="通知" group-by="day" size="1/2" empty-text="没有未读通知"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: '新订单 1042', supporting: '林安 · 3,490 元', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: '新', tone: 'info'}},
    {id: 'n2', text: '订单 1039 已付款', supporting: '陈明 · 6,750 元', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## 另请参阅

- [指标卡概览](/zh-hans/recipes/notify/dashboard/)展示需要处理的问题
- [删除](/zh-hans/recipes/remove/delete/)展示带“恢复”按钮的通知
