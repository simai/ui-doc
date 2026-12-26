---
title: "选择消息类型"
description: "根据事件影响的范围与用户需要采取的行动，在系统通知栏、页内提示、轻提示、通知中心和确认框之间作出选择。"
---

# 选择消息类型

每条消息都应回答“发生了什么，我该做什么”。根据事件的范围选择位置：它影响整个产品、当前页面、刚刚完成的操作、需要回顾的历史，还是需要立即作出的决定？如果把保存失败放在全局通知栏里，用户可能误以为整个产品都出了故障。反之，如果用一闪而过的轻提示报告磁盘已满，用户可能完全错过。

## 示例

选择一种事件，查看对应的显示位置。选择“记录已保存”或模拟网络中断时，窗口角落将出现轻提示。

:::example {id="recipes/which-message/overview" label="发生了什么" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## 何时使用

| 发生了什么 | 位置 | 组件 | 何时消失 |
|:---|:---|:---|:---|
| 整个产品需要用户处理的问题，如磁盘空间不足、许可证到期或网站无响应 | 顶栏上方 | [系统通知栏](/zh-hans/smart/feedback/alert-bar/) | 原因消除后。错误消息只能折叠 |
| 当前页面或栏目的状态，如只读、筛选隐藏记录或部分内容无访问权限 | 页面或栏目开头 | [页内提示](/zh-hans/smart/feedback/alert/) | 随相应状态解除而消失 |
| 操作结果，如已保存、已发送或因断网失败 | 窗口角落，可堆叠 | [`SF.notify`](/zh-hans/guide/functions/actions/notify/) → [轻提示](/zh-hans/smart/feedback/toast/) | 成功时自动消失，错误时需手动关闭 |
| 点击“保存”后发现字段错误 | 表单上方汇总，出错字段旁显示说明 | [页内提示](/zh-hans/smart/feedback/alert/)、[输入框](/zh-hans/smart/forms/inputs/) | 错误修正后 |
| 事件历史，如谁在何时做了什么 | 管理后台菜单 | Larena 通知中心 | 保留记录 |
| 需要选择，如删除、覆盖或不保存就离开 | 按钮附近或对话框中 | [确认组件](/zh-hans/smart/actions/confirm/) | 用户作出选择后 |

以下情况容易混淆：

- 点击按钮后的反馈不应占据全局通知栏。在所有页面顶部显示“已保存”，会使反馈显得过于严重。
- 在字段旁指出错误，并在表单上方汇总。仅当保存请求无法送达服务器（如断网或权限不足）时才用轻提示。
- 删除可恢复的个人内容无需确认，提供“恢复”即可，参见[删除](/zh-hans/recipes/remove/delete/)。
- 文章中的补充说明使用仅带边框、没有按钮的 `info` 提示。

## 构成

各类消息共用以下组成部分：

| 部分 | 通用约定 | 实现方式 |
|:---|:---|:---|
| 状态文字和颜色 | 各组件使用相同的状态词 | `status` 可以是 `neutral`、`info`、`success`、`warning` 或 `error` |
| 主操作采用灰色浅底按钮，次操作使用低强调样式 | 共用一组操作 | `action-text`、`secondary-action-text` |
| 按钮与文字同行，窄屏时移到文字下方 | 共用布局规则 | `actions-layout="auto"` 或 `"under"` |
| 正文中的链接仅用于“了解更多” | 统一位置 | 放在 `supporting-text` 中 |
| 按钮采用一致的高度 | 通知栏中的按钮较矮 | 由组件自动设置 |

## 状态

下方展示不同位置及其对应状态。

:::example {id="recipes/which-message/states" label="状态" preview=sandbox}
:::

## 手机端

手机上，操作按钮移到文字下方，并与文字的起始位置对齐。全屏打开示例，选择手机宽度即可查看。

:::example {id="recipes/which-message/phone" label="手机端" preview=sandbox}
:::

## 密度

管理后台的消息跟随页面密度。在根元素上设置 `data-sf-density="compact"`，即可将文字、间距和按钮缩小一档。

:::example {id="recipes/which-message/density" label="密度" preview=sandbox}
:::

## 界面文案

- **标题**说明发生了什么，例如“记录已保存”或“磁盘已使用 98%”。
- **补充说明**解释影响与下一步，例如“网站即将无法保存文件”。
- **按钮**使用能说明操作的动词，如“重试”“撤销”“释放空间”。避免只写“确定”。
- 标题中不使用感叹号或错误码。支持人员需要错误码时，可将其放在补充说明中。

## 无障碍

- 页面的共享通知区域负责播报轻提示。错误立即播报，其余采用非打断方式。当指针或焦点位于轻提示内时，自动关闭计时器暂停。
- 系统通知栏命名为“重要通知”。页面初次加载时不播报，之后新增的消息才播报。
- 页内提示不抢占焦点，使用 Tab 可以到达它的按钮。
- 保存失败后，将焦点移到表单上方的错误摘要。“转到第一处错误”将焦点移入第一个无效字段。
- 确认框初始聚焦安全选项。Esc 取消，直接按 Enter 不应执行删除。

## 设计要点

- **一条消息只放一个位置。** “已保存”使用轻提示即可，无需同时再显示页内提示。
- **在出错字段旁说明问题。** 轻提示“表单填写有误”可能在用户找到错误字段前就已消失。
- **通知栏只用于说明全局状态。** 具体操作的反馈应出现在相应位置。

## 供 AI 使用的代码

```html
<!-- SIMAI Framework 消息类型选择场景，版本 ui-1ed6b6c9a040。
实现规则：
1. 全局状态需要采取行动时，在顶栏上方使用 sf-alert-bar，原因消除后再隐藏。
2. 页面或栏目状态在页面开头使用 sf-alert，状态解除后隐藏。
3. 操作结果使用 SF.notify({status, title, text, action})。成功时自动消失，错误时设置 duration: 0。
4. 字段错误使用 sf-alert status="error" 在表单上方汇总，显示“未保存：有 N 处错误”和“转到第一处错误”，各字段设置 invalid 和 error-message。只有请求未能送达服务器（断网或权限不足）时才使用 SF.notify。
5. 事件历史存入产品通知中心，不要堆叠轻提示代替历史记录。
6. 需要用户决定时使用 sf-confirm，危险操作设置 status="danger" destructive，并将焦点放在“取消”。可恢复的个人内容直接删除并提供“恢复”。
7. 标题说明事件，按钮用动词说明操作。标题中不使用感叹号和错误码。 -->
<sf-alert status="warning" heading="“商品目录”栏目为只读"
  supporting-text="商品正在转移到新仓库，预计 15:00 恢复编辑。"></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="删除“促销”栏目吗？"
  consequence="其中的 24 条记录也将删除，无法恢复。" accept-text="删除栏目" decline-text="取消"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: '记录已保存'});
      else showSummary(await answer.json()); // 在表单上方汇总错误，并在各字段旁显示说明
    } catch {
      SF.notify({status: 'error', title: '未保存：网络连接中断', text: '更改仍保留在表单中。', duration: 0,
        action: {label: '重试', onSelect: () => save(record)}});
    }
  }
</script>
```

## 应用场景

适用于 Larena 管理后台、SIMAI Pro 服务器控制台、邮件、门户和客户网站。

## 另请参阅

- [系统通知栏](/zh-hans/recipes/notify/system-bar/)
- [保存与表单错误](/zh-hans/recipes/edit/save-and-errors/)
- [删除](/zh-hans/recipes/remove/delete/)
- [`SF.notify` 通知](/zh-hans/guide/functions/actions/notify/)
