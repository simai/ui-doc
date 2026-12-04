---
title: "聊天消息"
description: "显示带格式、来源和反馈的助手回复、用户附带文件的问题，或用户之间的聊天消息。"
---

# 聊天消息

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-message>` 显示单条消息。助手回复可以带有格式、来源、核验标记和反馈按钮，用户的问题可以带有附件。`person` 模板用于显示用户之间的消息。每次用户操作都会触发事件，由宿主应用决定如何处理并与服务器通信。

**此组件属于 `chat` 组件集。** [SIMAI Chat](/zh-hans/sets/chat/)（`simai/ui-chat`，npm 包 `@simai-studio/chat`）按 [Pro 许可证](/zh-hans/sets/licence/)单独发行，发行周期独立于 SIMAI Framework。本页的示例和 API 参考均基于本站加载的组件集版本。徽标标明该版本中此组件的版本号。各组件的版本见[组件集发行信息](/zh-hans/sets/chat/#组件集发行信息)。

## 示例

:::example {id="smart-components/chat-message/overview" label="带格式、来源和反馈按钮的回复"}
:::

## 标记

在标记中添加一个 `<sf-chat-message>` 标签。宿主应用通过元素属性或嵌入的 JSON 配置传入消息、`display` 和 `features`。

- `message` 是消息本身。未提供时，元素为空。即使再次赋值的是同一个对象，组件也会重新渲染。
- `display` 保存宿主应用管理的状态，包括等待、忙碌、反馈、重试、来源列表是否展开以及草稿。在 `person` 模板中，还包括消息是否属于当前用户、消息在分组中的位置、是否正在编辑和是否正在确认删除。
- `features` 指定当前界面提供哪些功能：反馈、修改建议、记忆和任务澄清。
- 组件会在浏览器中再次净化服务器返回的回复标记。它支持段落、列表、引文、代码、表格、三级标题，以及使用 `http`、`https`、`mailto` 或相对于站点根目录的链接。

## 变体

### 用户之间的消息

`person` 模板显示作者、相邻消息的分组、时间、“已编辑”标记、附件以及编辑和删除控件。当前用户自己的消息显示在右侧。

:::example {id="smart-components/chat-message/person" label="其他参与者的消息和自己的消息"}
:::

## 状态

### 正在准备回复

等待回复时，消息会显示当前阶段，例如“正在搜索知识库”或“正在撰写回复”。如果等待已停止、回复延迟或连接中断，用户可以点击“刷新”检查是否已有回复。

:::example {id="smart-components/chat-message/waiting" label="回复进度"}
:::

### 无法提供回复

拒绝回复、会话关闭、出错和用完提问额度时，提示文字由宿主应用提供。只有最近一次失败的回复可以显示“重试”，且只能重试一次。聊天窗口用 `sf-chat-message--last` 标记该消息，单独使用组件时由页面设置这个类。如果服务器在 `limit_resets_at` 中提供了限额重置时间，组件会将其显示在限额提示的下一行。

:::example {id="smart-components/chat-message/failed" label="错误与提问额度"}
:::

## 用法

### 单独显示一条消息

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: '年假为 28 个日历日。'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### 消息流中的消息

聊天窗口通过[消息流](/zh-hans/smart/content/list-feed/)的 `renderMessage` 回调插入消息。消息流本身独立于聊天组件。如果只需显示一条消息，例如预览，请直接添加消息元素。

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### 来源与反馈

回复正文中的 `[n]` 引用标记在有对应来源且位于代码块之外时会变为按钮。点击操作栏中的“来源 · N”可打开来源列表。点击引用标记则会在列表中定位到相应来源。超过 160 个字符的摘录默认折叠为两行。用户可以选择“有帮助”或“没有帮助”。选择后者可在“这条回复有什么问题？”卡片上选择原因并填写说明。组件通过 `rate`、`cancel` 和 `drafted` 事件通知应用。

### 用户间会话的配置

宿主应用通过消息字段和 `display` 开启以下功能。省略这些设置时，消息保留默认行为。

| 字段或设置 | 说明 |
|:---|:---|
| `message.reactions` | `[{emoji, count, mine}]`。两种模板均可在消息下显示表情回应标签。点击标签触发 `react {id, emoji, on}`，由宿主应用更新数量。 |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}`。两种模板均可在正文上方显示引用。点击引用触发 `open {id, kind: quote, target}`。 |
| `message.speaker` | `{kind: assistant\|agent\|bot, name}`。在 `default` 模板中标明发言者。 |
| `message.asked_by` | `{name}`。显示“应……的请求”，其中姓名按原样插入。宿主应用应传入适合该语言语法的形式。 |
| `display.document` | 以整栏宽度显示文档，不使用消息气泡。复制和反馈操作仍然可用。在一对一会话中，可用 `display.showAuthor: false` 隐藏图标和姓名。 |
| `display.canReact`、`canReply` | 显示表情回应和回复按钮。在 `person` 模板中，编辑和删除操作随之移入“⋯”菜单。如果都未启用，则保留原来的两个按钮。 |
| `display.reacting` | 表情回应正在提交，标签会忽略重复点击。 |
| `display.picker` | 六个表情的选择器已展开。打开和关闭都会触发 `toggle {kind: react, open, quiet?}`。 |
| `display.replyLoaded: false`、`replyDeleted` | 如果原消息不在消息流中，只显示提示，不滚动页面。如果原消息已被删除，则显示“消息已删除”。 |
| `display.canStop` | 等待文档回复时，用户可以停止回复。点击后触发 `stop {id}`。 |
| `display.fold_open` | 已展开全文。切换时触发 `toggle {kind: fold, open}`。 |

文档正文按当前栏的行高计算，超过约 14 行时折叠，另留两行余量。表格始终可见，不计入行数，修改建议显示在正文之外。用户头像使用 `sf-avatar`（设有 `inert`，不占用消息流的 Tab 停靠点）。如果图片加载失败，则以根据姓名确定的柔和颜色显示姓名首字母。其他类型的发言者使用带有 `sf-icon` 的 `avatars` 标记，因为 `sf-avatar` 不提供图标设置。姓名旁的文字标签使用 `sf-badge`。在未加载运行时的视图（如小部件或试用页面）中，没有 `ctx.avatar`，因此沿用原有的首字母和图标。

### 外观

组件读取以下公共 CSS 变量，不会自行设置它们：`--sf-chat-message-width`（阅读栏宽度）、`--sf-chat-message-text-color`、`--sf-chat-message-muted-color`、`--sf-chat-message-bubble-color` 和 `--sf-chat-message-border-color`。

## 无障碍

- 每条消息是一个 `article`，无障碍名称为“助手”或“你”。在 `person` 模板中，其他用户的消息以作者姓名命名。等待回复时，元素带有 `aria-busy="true"`。
- 复制、反馈、来源和引用按钮都有无障碍名称。实时区域会在屏幕阅读器空闲时播报复制和反馈的结果。错误和连接中断使用 `role="alert"`。
- 在反馈卡片中，按 Enter 提交，按 Escape 关闭。在 `person` 模板的编辑器中，Enter 保存，Shift+Enter 换行，Escape 取消。打开删除确认框时，焦点落在“取消”上。

## API 参考

本节根据 `chat` 包在 `chat-781e310b0302` 发行版中的组件清单生成，该发行版基于 Framework 发行版 `ui-da57c86bfa12`。本节随发行版更新。如需更正说明，请修改清单。

每个 HTML 属性都对应元素上的一个 camelCase 属性。例如，`search-placeholder` 对应 `searchPlaceholder`。`template` 对应的属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-chat-message>` |
| 用途 | 显示单条聊天消息，包括等待中的回复，或带格式、来源、核验状态、笔记、修改建议、反馈和任务澄清的助手回复。也可显示用户附带文件的问题，或通过 `person` 模板显示用户之间的消息。组件报告用户操作，具体行为由应用决定。 |
| 契约 | `smart.chat-message`，版本 `1.8.2` |
| 分发 | `chat` 包（`SF_BOOT_CONFIG.packages.chat`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。不同发行版之间的 API 可能会发生变化。 |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |

### 属性

- `template` — `string`，默认为 `default`。`default` 显示助手回复或用户问题（API.md 中的 Message）。`person` 显示用户之间的消息。
- `root-class` — `string`，默认为空。要应用到渲染元素上的自定义 CSS 类。
- `root-style` — `string`，默认为空。要应用到渲染元素上的自定义样式，例如 `max-width: 20rem`。
- `message` — `object`。通过元素属性或嵌入的 JSON 传入。纯文本按文本显示，HTML 在渲染前会经过净化。用户间会话从 1.4.0 起支持 reactions 和 reply_to。文档作者信息支持 asked_by。
- `display` — `object`，默认为 `{}`。应用维护的状态（view 0.3）包括 wait、busy、feedback、retried、note、code、sources_open、steps_open、brief 和 brief_draft。person 模板还支持 own、first、last、showName、editing、askDelete、conflict（1.2.0）、divider（1.2.0）、day 和 editLimit（1.3.0）。用户间会话（1.4.0）支持 canReact、canReply、reacting、picker、replyLoaded、replyDeleted、document、showAuthor、canStop、askDelete 和 fold_open。
- `features` — `object`，默认为 `{"feedback":true,"proposals":true,"memory":true,"brief":false}`。控制当前界面是否提供反馈、修改建议、记忆笔记和任务澄清。

### 方法

- `focus(options?: object)` — 返回 `null`。将焦点移到基类元素。
- `focusField(blockId: string, key?: string)` — 返回 `boolean`。显示卡片字段并将焦点移至该字段（`x-blocks`，1.7.0）。使用卡片区块的 `id` 和字段键定位文档中缺少的值。返回值表示此消息中是否有该卡片。
- `settleBlock(blockId: string, result: object)` — 返回 `null`。将应用处理卡片提交的结果传回组件（`x-blocks`，1.6.0）。结果可以是已应用 `{block}`、冲突或拒绝。拒绝时可提供字段错误、closed 原因（移除卡片按钮）或应用的提示消息。窗口调用此方法，卡片显示结果。

### 事件

所有事件都在元素自身触发并冒泡。事件名称中动词的含义见[命名与通用术语](/zh-hans/guide/smart-components/names/)。基类元素的通用事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-chat-message-retry` — `detail` 为 `{ id?: any, key?: string, kind?: string }`。重试失败的回复 `{id}`、未发送成功的用户消息 `{key}`（客户端键），或用户上传失败的附件 `{id, key, kind: file}`。
- `sf-chat-message-check` — `detail` 为 `{ id: any }`。等待已停止、回复延迟或连接中断后，用户点击“刷新”，请求应用检查回复是否已到达（聊天组件专用动词 `check`）。
- `sf-chat-message-rate` — `detail` 为 `{ id: any, value: string, reason?: string|null, note?: string }`。点击“有帮助”或“没有帮助”会传出 `{id, value: up|down}`。在反馈卡片上点击“提交”会传出 `{id, value: down, reason, note}`。按钮立即反映评分，应用将其保存到 `display.feedback`。
- `sf-chat-message-cancel` — `detail` 为 `{ id: any, kind: string }`。在反馈卡片上点击“暂不填写”或按 Escape 会传出 `{id, kind: rate}`，原有的“没有帮助”评分保留。
- `sf-chat-message-drafted` — `detail` 为 `{ id: any, reason: string|null, note: string }`。用户更改了反馈卡片中的选项或说明，传出 `{id, reason, note}`。应用还会将草稿存入 `display.feedback.draft`。
- `sf-chat-message-toggle` — `detail` 为 `{ id: any, kind: string, open: boolean, quiet?: boolean }`。打开或关闭消息中的局部区域：来源 {kind: sources}（存入 display.sources_open），回复步骤 {kind: steps}（display.steps_open，1.1.0），以及 person 模板的编辑器 {kind: edit} 或删除确认框 {kind: delete}（分别存入 display.editing 和 display.askDelete）。用户间会话（1.4.0）还支持表情选择器 {kind: react} 和正文折叠 {kind: fold}。
- `sf-chat-message-open` — `detail` 为 `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`。来源和回复附件通过 {id, kind: preview, source} 请求预览。应用自行提供预览时应取消此事件；否则，点击引用标记将打开来源列表，点击文件将在新标签页中打开文件。点击引用消息传出 {id, kind: quote, target}，请求讨论消息传出 {id, kind: thread}，打开文档传出 {id, kind: document, document}。
- `sf-chat-message-copied` — `detail` 为 `{ id: any, done: boolean }`。复制回复及其来源列表后传出 `{id, done}`。操作栏会在屏幕阅读器空闲时播报结果。
- `sf-chat-message-submit` — `detail` 为 `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`。对任务澄清问题的回答会作为消息发送（API.md v1.2）。回答可以是选项、自定义文字、用“; ”分隔的多项回答（跳过的回答以“—”表示），或卡片上的“是”。此事件也用于保存或取消卡片（1.6.0，`x-blocks`），此时传出 `{id, kind: block, block_id, action, revision, values}`。`values` 只含修改过的字段，数值字段也以字符串传递。窗口通过 `settleBlock` 返回结果。
- `sf-chat-message-save` — `detail` 为 `{ id: any, values: object }`。在 `person` 模板中保存编辑后的消息时，传出 `{id, values: {body}}`（端口 `message.edit`）。如果内容未变或为空，则改为触发 `toggle {kind: edit, open: false}`。
- `sf-chat-message-delete` — `detail` 为 `{ ids: array }`。在 `person` 模板中确认删除时，传出 `{ids: [id]}`（端口 `message.delete`）。
- `sf-chat-message-react` — `detail` 为 `{ id: any, emoji: string, on: boolean }`。点击表情标签或在选择器中选择表情时，传出 {id, emoji, on}。应用维护计数，display.reacting 表示回应正在提交。
- `sf-chat-message-reply` — `detail` 为 `{ id: any }`。点击“回复”时传出 {id}。应用据此设置消息输入框要回复的消息。
- `sf-chat-message-stop` — `detail` 为 `{ id: any }`。如果 display.canStop 允许，用户可停止等待文档回复，传出 {id}。

### 无障碍

- 角色：文章（`article`）。
- 无障碍名称：由组件提供。
- 按键：`Tab`、`Enter`、`Escape`、`Shift+Enter`。
- 焦点：消息是名为“助手”或“你”的 `article`（`person` 模板中为作者姓名或“你”）。等待回复时带有 `aria-busy`。复制、反馈、来源和引用均使用有无障碍名称的原生按钮。点击引用标记会打开来源列表，并将焦点移至对应来源。操作栏的实时区域会在屏幕阅读器空闲时播报复制和反馈结果。错误和连接中断使用 `role=alert`。在反馈卡片中，Enter 提交，Escape 关闭。在任务澄清卡片中，Enter 提交自定义回答。在 `person` 编辑器中，Enter 保存，Shift+Enter 换行，Escape 取消。打开删除确认框时，焦点落在“取消”上。

### 最简标记

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const element = document.querySelector('sf-chat-message');
  element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: '年假为 28 个日历日。'};
</script>
```

### 源码

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-message`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## 另请参阅

- [消息流](/zh-hans/smart/content/list-feed/) — 承载聊天消息的列表。
- [消息输入框](/zh-hans/sets/chat/chat-composer/) — 输入问题并添加附件。
- [确认更改](/zh-hans/smart/actions/confirm-change/) — 回复中的修改建议卡片。
