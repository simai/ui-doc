---
title: "邮件和会话列表"
description: "按日期分组浏览收件箱和会话，查看发件人、主题、未读数和待回复状态。底部可加载更多，首屏用与列表行等高的骨架占位。"
---

# 邮件和会话列表

收件箱和会话按天分组，让用户快速辨认发件人、主题、未读邮件和待回复事项。底部提供“加载更多”，加载期间显示与真实行等高的骨架。

## 示例

这是 SIMAI 邮件示例。点击一行，邮件会在右侧打开，该行的未读数随即消失。点击底部的“加载更多”可查看上周的邮件。点击“⋯”可标为已读、归档或删除。

:::example {id="recipes/mail-chat-list/overview" label="收件箱" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 方案 |
| :--- | :--- |
| 要按时间和发件人浏览邮件、会话或通知 | 使用本配方，把[列表](/zh-hans/smart/content/list/)按日期分组 |
| 查看单个会话内的消息 | 使用[消息流](/zh-hans/smart/content/list-feed/)，旧消息在上，自己的消息靠右 |
| 展示文件和版本，无需显示人物 | 使用带图标并按键分组的[列表](/zh-hans/smart/content/list/) |
| 需要分列展示群发邮件或报表 | 使用表格，并参见“列表底栏”配方 |

## 状态

:::example {id="recipes/mail-chat-list/states" label="列表状态" preview=sandbox}
:::

## 手机布局

以手机宽度打开第一个示例。界面仅保留列表，邮件会在单独的页面打开。行内文字不换行，过长的主题会截断，未读数紧靠行尾。

## 密度

桌面版 Pro 邮件和聊天使用紧凑密度：行高更低、头像和文字更小。手机上使用常规密度。

:::example {id="recipes/mail-chat-list/density" label="常规与紧凑密度" preview=sandbox}
:::

## 界面文案

- 第一行显示发件人的姓名或公司名称。
- 第二行显示主题和邮件开头，例如“十二月供货合同将在午后发出”。
- 最近两天使用“今天”和“昨天”，更早的邮件显示日期。
- 等待回复的事项加上简短的“待处理”标签。
- 空状态显示“收件箱为空”。出错时提示“邮件加载失败。邮件服务器未响应，邮件仍然保留。”

## 组件与配置

| 部分 | 组件 | 设置 |
| :--- | :--- | :--- |
| 列表 | [列表](/zh-hans/smart/content/list/) | 使用 `group-by="day"`、`sticky-headings`、`no-wrap`，用 `selected` 标记已打开的邮件 |
| 头像 | [头像](/zh-hans/smart/content/avatar/) | 行的 `avatar` 字段可设为 `{text: "李"}` 在有底色的头像上显示姓名简称，或使用 `{icon: "smart_toy"}` 表示机器人。公司或订阅邮件使用 `shape: "square"` |
| 发件人和主题 | [列表](/zh-hans/smart/content/list/) | `text` 为发件人，`supporting` 为主题和邮件开头 |
| 未读邮件 | [列表](/zh-hans/smart/content/list/) | `count` 在行尾显示数量；等待回复时用 `badge` 显示“待处理”，置顶项设置 `pinned` |
| 行操作 | [列表](/zh-hans/smart/content/list/) | 在 `actions` 中提供“已读”“归档”“删除”，删除设置 `destructive` |
| 加载更多 | [列表](/zh-hans/smart/content/list/) | 使用 `has-more` 和 `sf-list-load-more` 事件 |
| 首次加载 | [列表](/zh-hans/smart/content/list/) | 使用 `loading` 显示骨架行 |
| 会话 | [消息流](/zh-hans/smart/content/list-feed/) | 已打开会话中的消息 |

## 无障碍

键盘操作顺序如下。

1. 列表是一个 Tab 停靠点，使用上下方向键浏览各行，按 Enter 打开邮件。
2. 按 Shift+F10 或菜单键打开行操作。鼠标和触屏用户可点击“⋯”。
3. 读屏用户可以使用标题导航键跳至“今天”“昨天”等日期标题。
4. 点击“加载更多”后焦点保持原位，读屏软件播报新增记录。

| 元素 | 读屏软件播报的内容 | 来源 |
| :--- | :--- | :--- |
| 列表行 | “李安，十二月供货合同将在午后发出，3 封未读” | `text`, `supporting`, `count` |
| 打开的邮件 | “当前项” | `selected` |
| 追加加载 | “又加载了 4 封邮件” | 列表 |

## 设计要点

:::example {id="recipes/mail-chat-list/do-dont" label="设计要点" preview=sandbox}
:::

- **用加粗的发件人标记未读。** 只有多条未读消息的会话才在行尾显示数量，避免只靠颜色区分。
- **按天显示时间。** 使用“今天”“昨天”等分组标题，避免逐行重复日期。
- **首屏使用骨架行。** 让占位符与真实内容等高，邮件到达时列表不会跳动。

## 可复制给 AI 的示例

```html
<!-- SIMAI Framework「邮件和会话列表」配方，发行版 ui-1ed6b6c9a040。
规则：
1. 邮件和会话列表使用 sf-list group-by="day" sticky-headings no-wrap。显示单个会话的消息时使用 sf-list-feed。
2. 每行的 text 为发件人，supporting 为主题和开头，date 为按天分组的时间。avatar 使用 {text: 姓名简称}，公司或机器人可使用 {icon, shape: "square"}。
3. 未读时加粗发件人，只有多条未读消息的会话才设置 count。待回复使用 badge {text: "待处理", tone: "warning"}，置顶项设置 pinned。
4. actions 提供已读、归档、删除；删除设置 destructive: true。
5. 用 has-more 和 sf-list-load-more 加载更多，用 loading 展示首屏，用 empty-text 描述空状态，出错时使用 sf-empty-state kind="error"。
6. 桌面邮件和聊天使用 data-sf-density="compact"，手机上只显示列表，邮件在单独页面打开。 -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="收件箱" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: '李安', supporting: '十二月供货合同将在午后发出', avatar: {text: '李'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: 'Pro 助手', supporting: '申请 4417 等待回复', avatar: {icon: 'smart_toy'}, badge: {text: '待处理', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: '已读', icon: 'drafts'}, {id: 'archive', text: '归档', icon: 'archive'}, {id: 'delete', text: '删除', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* 加载更早的邮件 */ });
</script>
```

## 应用实例

| 产品 | 使用位置 |
| :--- | :--- |
| SIMAI 邮件 | 收件箱和文件夹 |
| SIMAI Pro 聊天 | 会话列表 |
| simai.io 门户 | 通知 |

## 另请参阅

- [列表](/zh-hans/smart/content/list/)：完整设置
- [消息流](/zh-hans/smart/content/list-feed/)：会话内的消息
- [头像](/zh-hans/smart/content/avatar/)：姓名简称与底色
