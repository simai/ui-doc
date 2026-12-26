---
title: "系统通知栏"
description: "在顶栏上方显示需要采取行动的全局状态，如许可证即将到期、磁盘空间不足、网站无响应或计划维护。优先显示最严重的一条，其余放在“另外 N 条”中。"
---

# 系统通知栏

有些情况无论用户在哪个页面都需要知道，例如许可证即将到期、磁盘即将用尽、客户网站无响应或夜间计划维护。将系统通知栏放在顶栏上方，显示最严重的问题，并提供一个按钮让用户前往处理。其余消息收在“另外 N 条”列表中。只要问题仍在，通知栏就应保持可见。

## 示例

选择服务器返回的状态。通知栏会显示最严重的一条消息，并使用相应的状态色。点击“另外 3 条”查看其他消息，点击“已读”隐藏对应警告。

:::example {id="recipes/system-bar/overview" label="服务器控制台" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 何时使用

| 发生了什么 | 显示位置 |
|:---|:---|
| 整个产品或服务器需要处理的问题，如许可证即将到期、磁盘空间不足或网站无响应 | 顶栏上方的系统通知栏 |
| 当前页面或栏目的状态，如栏目只读、筛选条件隐藏了记录 | 页面开头的[页内提示](/zh-hans/smart/feedback/alert/) |
| 用户刚执行的操作结果，如已保存或发送失败 | [轻提示](/zh-hans/smart/feedback/toast/) |
| 当天发生了什么、由谁操作 | 管理后台菜单中的通知中心 |

问题持续多久，通知栏就显示多久。例如，磁盘仍然已满时应保留通知栏。Cookie 同意请求不使用这个组件。其他显示位置见[选择消息类型](/zh-hans/recipes/notify/which-message/)。

## 变体

### 计划维护

提前用信息级别的消息预告维护。点击“已读”后隐藏 24 小时，但最迟会在维护开始前一小时重新出现，此后不能再隐藏。点击“已读”，再调整示例中的时间即可观察。

:::example {id="recipes/system-bar/variants" label="计划维护" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## 状态

各状态都使用同一个通知栏，只更换消息列表。服务器尚未返回列表时不渲染通知栏。它位于顶栏上方，正文不因等待列表而移动。

- **一切正常。** 列表为空时，不显示通知栏，也不预留空间。无需另发“一切正常”的消息。
- **首屏。** 服务端可以直接将列表输出到页面中，使通知栏立即可见。若列表稍后到达，则在显示时向屏幕阅读器播报。
- **无法获取状态。** 此时不显示通知栏。状态请求失败并不意味着产品本身发生故障，在页面日志中记录即可。

:::example {id="recipes/system-bar/states" label="状态" preview=sandbox}
:::

## 手机端

手机上将按钮放到文字下方，与文字起始位置对齐。最后一个按钮下方的留白与图标上方相同。全屏打开示例并选择手机宽度即可查看。

:::example {id="recipes/system-bar/phone" label="手机端" preview=sandbox}
:::

## 密度

管理后台的通知栏跟随页面密度。在根元素设置 `data-sf-density="compact"`，使文字、内边距和按钮与其他元素一起缩小一档。

:::example {id="recipes/system-bar/density" label="密度" preview=sandbox}
:::

## 界面文案

| 情况 | 推荐写法 | 避免使用 |
|:---|:---|:---|
| 许可证 | “SIMAI Pro 许可证将于 11 月 30 日到期。到期后将不再收到更新。” · “续期” | “注意！许可证！” |
| 磁盘 | “磁盘已使用 98%，网站即将无法保存文件和数据库。” · “释放空间” | “磁盘错误” |
| 网站 | “shop.example 已有 12 分钟未响应。” · “打开网站” | “网站不可用（错误码 502）” |
| 维护 | “莫斯科时间 11 月 16 日 02:00 至 03:00 计划维护，控制台将暂停使用。” | “系统维护！！！” |
| 确认已读 | “已读” | “标记为已经看到” |

正文说明发生了什么以及可能的后果，按钮说明下一步操作。避免使用感叹号和错误码。

## 构成

| 部分 | 组件 | 实现方式 |
|:---|:---|:---|
| 顶栏上方的全宽实色通知栏 | [系统通知栏](/zh-hans/smart/feedback/alert-bar/) | 管理后台用 `size="1/2"`，网站用 `size="1"`。`label` 指定区域名称 |
| 首先显示最严重的消息 | [系统通知栏](/zh-hans/smart/feedback/alert-bar/) | 根据 `items[].level` 按 `error`、`warning`、`info` 排序。同一级别按 `time` 由新到旧排列 |
| 操作和“已读”按钮 | [系统通知栏](/zh-hans/smart/feedback/alert-bar/) | 使用 `action: {label, href}` 和 `acknowledge: {label: '已读'}`。按钮高度较小 |
| “另外 N 条” | [系统通知栏](/zh-hans/smart/feedback/alert-bar/) | 消息超过一条时自动显示 |
| 错误无法隐藏 | [系统通知栏](/zh-hans/smart/feedback/alert-bar/) | `level: 'error'` 的消息只有“折叠”，没有“已读”按钮和关闭图标 |
| 将维护通知隐藏一天 | 页面 | 收到 `sf-alert-bar-acknowledge` 后记录隐藏截止时间。隐藏时间最长 24 小时，且不超过维护开始前一小时 |
| 示例中的切换控件 | [分段选择器](/zh-hans/smart/actions/segmented/) | 仅用于切换演示状态 |

## 无障碍

- 通过 `label` 将通知栏命名为“重要通知”。页面初次加载时无需朗读其内容。
- 后续新增的错误立即播报，其他消息以非打断方式播报。通知栏不抢占焦点。
- 焦点依次经过操作按钮、“已读”、“另外 N 条”和“折叠”。Enter 或空格激活按钮。Esc 关闭“另外 N 条”列表，并将焦点返回该按钮。
- 用“错误”“警告”等文字表达严重程度，让不依赖颜色的用户也能获取信息。

## 设计要点

- **整个产品只用一个通知栏。** 有多条消息时，先显示最严重的一条，其余放在“另外 N 条”中，避免堆叠通知栏。
- **操作反馈用轻提示。** “已保存”“发送失败”是用户操作的结果。系统通知栏留给影响整个产品的状态。
- **错误应持续可见。** 磁盘仍满时保留通知栏，用户只能将它折叠。

## 供 AI 使用的代码

```html
<!-- SIMAI Framework 系统通知栏场景，版本 ui-1ed6b6c9a040。
实现规则：
1. sf-alert-bar 只用于需要采取行动的全局状态，原因未消除前持续显示。页面状态用 sf-alert，操作反馈用 sf-toast。
2. 在顶栏上方放一个通知栏，后台设为 size="1/2"，网站设为 size="1"，并设置 label="重要通知"。
3. items 的每项为 {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: '已读'}}。先显示最严重的问题，其余在“另外 N 条”中。
4. 错误消息不提供 acknowledge，只能折叠。
5. 计划维护：收到 sf-alert-bar-acknowledge 后，隐藏至“现在加 24 小时”与“维护开始前 1 小时”两者中较早的时刻。从维护开始前 1 小时起显示通知并移除 acknowledge。
6. 正文描述事件和后果，按钮用动词说明操作。避免使用感叹号和错误码。 -->
<sf-alert-bar id="system-bar" size="1/2" label="重要通知"></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: '莫斯科时间 11 月 16 日 02:00 至 03:00 计划维护，控制台将暂停使用。'};
  bar.items = [
    {id: 'disk', level: 'error', text: '磁盘已使用 98%，网站即将无法保存文件和数据库。', source: '服务器', action: {label: '释放空间', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: 'SIMAI Pro 许可证将于 11 月 30 日到期。', action: {label: '续期', href: '/licence'}, acknowledge: {label: '已读'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: '已读'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## 应用场景

- SIMAI Pro 服务器控制台：许可证、磁盘、网站无响应。
- Larena 管理后台：许可证、试用期、计划维护。
- 客户网站：维护和服务中断，使用 `size="1"`。

## 注意事项

“另外 N 条”列表在通知栏下方展开，位于文档流中，会把下方内容向下推。如果事件很多且用户需要稍后阅读，请使用覆盖在页面上方的通知中心面板。

## 另请参阅

- [系统通知栏组件](/zh-hans/smart/feedback/alert-bar/)
- [选择消息类型](/zh-hans/recipes/notify/which-message/)
- [页内提示](/zh-hans/smart/feedback/alert/)、[轻提示](/zh-hans/smart/feedback/toast/)
