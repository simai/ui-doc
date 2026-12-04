---
title: "聊天窗口"
description: "通过宿主端口连接完整的聊天窗口，包括会话列表、当前会话、消息输入框、联系人选择器和“我的文件”。"
---

# 聊天窗口

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.14.6]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-window>` 将会话列表、当前会话、消息输入框、联系人选择器和“我的文件”整合到同一个窗口中。加载器会自动加载所需组件：[会话列表](/zh-hans/sets/chat/chat-threads/)、[消息流](/zh-hans/smart/content/list-feed/)、[消息输入框](/zh-hans/sets/chat/chat-composer/)、[联系人选择器](/zh-hans/sets/chat/chat-interlocutor/)和[聊天消息](/zh-hans/sets/chat/chat-message/)。

宿主应用提供数据、响应窗口发出的操作意图，并负责网络请求、权限、计费、记忆和消息投递。窗口仅保存当前页面内的状态，例如各会话的草稿、哪些失败的回复已重试，以及下一步的焦点位置。

**此组件属于 `chat` 组件集。** [SIMAI Chat](/zh-hans/sets/chat/)（`simai/ui-chat`，npm 包 `@simai-studio/chat`）按 [Pro 许可证](/zh-hans/sets/licence/)单独发行，发行周期独立于 SIMAI Framework。本页的示例和 API 参考均基于本站加载的组件集版本。徽标标明该版本中此组件的版本号。各组件的版本见[组件集发行信息](/zh-hans/sets/chat/#组件集发行信息)。

## 示例

:::example {id="smart-components/chat-window/overview" label="会话、列表和消息输入框" preview=sandbox}
:::

## 标记

在 `<sf-chat-window capabilities="…">` 上声明支持的功能。端口和数据由页面提供，详见[端口与操作意图](#端口与操作意图)。

- `capabilities` 以空格分隔，列出宿主支持的端口功能（`assistant`、`people`、`files`、`edit`、`delete`、`feedback`、`proposals`、`conversation-create`、`conversation-manage`、`interlocutors`、`read`）和窗口扩展功能。未声明的功能不会出现在界面中。请求这些功能时，窗口会返回功能不可用的响应。
- 使用 `landmark` 和 `heading-level` 将窗口嵌入其他页面，分别设为 `section` 和 `2`。
- 端口数据也可以作为设置传入，包括 `me`、`conversations`、`conversation`、`messages`、`history`、`feed-state`、`limits`、`interlocutors`、`notice`。使用 `set-data {data}` 可一次设置多项。

## 变体

### 嵌入式窗口

`embedded` 将窗口嵌入页面，窗口绘制自己的边框，高度由容器决定。示例中窗口位于页面标题下方。`landmark="section"` 将其标记为页面中的一个区段，`heading-level="2"` 使窗口标题比页面标题低一级，以便屏幕阅读器正确播报层级。

未设置 `embedded` 时，窗口占满视口高度，适合独立页面。本页示例均采用嵌入模式，使示例框能够适应内容高度。

:::example {id="smart-components/chat-window/embedded" label="嵌入页面的聊天窗口" preview=sandbox}
:::

## 状态

### 未打开会话

尚未打开会话时，窗口在中央显示欢迎语，用户可在输入框中提出第一个问题。如果宿主未提供联系人（`interlocutors`），窗口将以“请选择左侧的会话，或新建会话”代替输入框。

:::example {id="smart-components/chat-window/greeting" label="尚未打开会话时的欢迎界面" preview=sandbox}
:::

## 用法

### 端口与操作意图

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

通过基类动作 `connect-port {port}` 传入端口。端口是一个 `{port, version, capabilities, raise}` 对象，其 `raise` 函数接收操作意图并返回 `{answer, reason, text, data}`。`answer` 的值为 `applied`、`conflict`、`refused`、`unavailable` 之一。窗口会像接收外部数据一样应用成功响应中返回的数据。

每个操作意图会先触发一个可取消的窗口事件 `sf-chat-window-<verb>`，`detail` 为 `{request-id, intent, kind, payload}`。如果页面取消了该事件，窗口将拒绝请求，并跳过端口调用。不使用端口的宿主可以监听这些事件，再通过 `settle {request-id, result}` 返回结果。

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### 窗口扩展功能

宿主在 `capabilities` 中声明扩展功能。`x-archive-view` 提供独立的归档视图，`x-conversations-paging` 支持加载下一页会话，`x-conversations-search` 按标题搜索，`x-conversation-pin` 支持置顶。`x-early-upload` 在选中文件时立即上传，`x-my-files` 用“我的文件”视图替换当前会话，`x-brief` 在回复中澄清任务。`x-conversation-start` 提供“新建私聊”和“新建群聊”，`x-members` 查看群成员，`x-members-manage` 管理群成员，`x-reactions` 为消息添加表情回应，`x-reply` 回复指定消息。

### 布局与页面控件

窗口使用 Framework 核心的 `.sf-workspace` 工作区，按容器宽度调整布局。宽度超过 72rem 时，会话列表、当前会话和来源预览各占一栏。较窄时一次仅显示一个区域。在会话标题栏点击“返回会话列表”可回到列表，来源预览则带着遮罩覆盖在会话上。窗口自带列表上方的搜索框、标题、阅读栏底部的消息输入框，以及显示在会话区域的“我的文件”视图。跳转链接、页面按钮、用量显示和会话过期对话框由页面提供。连接窗口前，将这些控件插入 `parts`。自定义侧栏需使用 `.sf-workspace-rail` 类，并放在 `parts.shell` 的首位。在外壳元素上设置 `data-sf-workspace-list="hidden"` 可隐藏列表。`chat-shell--side-hidden`、`chat-shell--side-open`、`chat-shell--preview`、`chat-shell--preview-sheet` 这四个类已移除。公共 CSS 变量有 `--sf-chat-window-side-width`、`--sf-chat-window-side-color`、`--sf-chat-window-width`、`--sf-chat-window-text-color`、`--sf-chat-window-muted-color`、`--sf-chat-window-border-color`。

### 用户间会话

启用 `people` 可支持用户之间的聊天。以下功能随 `people` 开启，表情回应和回复指定消息还需各自的功能声明。

**发言者身份。** 消息根据作者类型呈现。`author.kind` 支持 `person`（默认）、`assistant`、`agent` 和 `bot`。此字段是端口 1.0 之外的扩展，仅在启用 `people` 时读取。未提供作者类型时，`kind: assistant` 对应 `assistant`。用户的消息显示为气泡，头像使用 `sf-avatar`（先取 `author.avatar_url`，再取 `author.avatar`，最后回退到姓名首字母）。其他作者的消息占满一栏，不使用气泡，字号与用户消息相同。图标、姓名和“AI”“智能体”或“机器人”标签共同标明身份，无需靠颜色区分。“应……的请求”会按原样插入 `asked_by: {name}` 中的姓名，宿主需传入符合该语言语法的形式。文档支持显示回复步骤、来源、文件和等待状态，复制和反馈操作始终可见。评分仅对评分者可见。超过约 14 行的文本可通过“显示更多”展开，表格和修改建议始终可见。会话内搜索只有在展开后才会匹配折叠的正文。在私聊（`conversation.type: private`）中，标题栏已指明发言者，因此消息流省略图标和姓名。文档不可编辑，删除文档需有 `can_delete` 权限。

**输入框是否可用。** AI 正在回复时，输入框仍可使用，不会让用户排队。回复完成时也不会抢占焦点。只有宿主允许（`can_stop`）且启用了 `assistant` 时，消息本身才会显示停止按钮。由于端口没有停止单条消息的操作，窗口发出 `wait.stop {conversation_id}`。发送用户自己的消息期间，输入框进入等待状态，不显示停止按钮。

**标题栏。** 启用 `people` 后，标题栏使用列表行的头像（`avatar`）、标题和副标题（取自列表行或会话的 `subtitle`，如“12 位成员”或“在线”）标识联系人。没有 `interlocutors` 时，空的助手选择器会隐藏。未启用 `people` 时，使用标准标题栏。

#### 表情回应

`message.reactions: [{emoji, count, mine}]` 在消息下方显示回应标签，带有按下状态和无障碍名称，例如“表情回应 👍，3 人，你已回应”。悬停或聚焦时最多显示三个控件：“回复”（需要 `x-reply`）、表情回应，以及在权限允许时包含编辑和删除操作的“⋯”菜单。在触摸屏上，这些控件始终可见，触控区域至少为 44 像素。未启用 `x-reactions` 和 `x-reply` 时，用户消息保留原有的两个按钮。用方向键在六个表情之间移动，按 Escape 关闭选择器并将焦点移回打开它的按钮。

`message.react {conversation_id, message_id, emoji, on}` 会触发 `react` 事件。宿主响应前，标签处于等待状态（`aria-busy`），忽略重复点击并保留原计数。收到带 `data: {message}` 的 `applied` 响应后，窗口按修订版本合并消息。表情回应不一定改变修订版本，因此相同版本也会被接受，较旧的版本则被忽略。如果宿主拒绝，输入框上方会出现不打断操作的状态提示，计数保持不变。无法回应已删除的消息或自己尚未发送成功的消息。

#### 回复指定消息

`message.reply_to: {id, author: {name}, text}` 在气泡或文档顶部显示引用，包含作者姓名、单行摘录和左侧竖线。点击“回复”会在输入框上方显示可关闭的引用栏，并将焦点移至输入框。在输入框中按 Escape 会优先关闭引用栏。点击引用时，如果原消息已在消息流中，窗口会滚动至原消息并短暂高亮。启用 `prefers-reduced-motion` 时，滚动和高亮都不使用动画。如果原消息尚未加载，视口保持原位并提示“消息尚未加载”。如果原消息已删除（`reply_to.is_deleted` 或消息流中的消息已标记删除），则显示“消息已删除”。

**发送。** 端口 1.0 的 `message.send` 拒绝额外字段（`additionalProperties: false`），因此引用回复使用独立的 `message.reply` 意图，仍触发 `submit` 事件，并带有 `kind: reply`。除了通常的字段，还传入 `reply_to_id`，完整载荷为 `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`。没有引用时，仍使用标准 `message.send`。宿主只需在适配器中增加一个对应分支。重试时使用 `message.retry` 并保留相同的 `client_key`。

成功发送后清除引用栏。发送失败时，引用栏和草稿文本一并保留。切换会话会隐藏引用栏。与草稿一样，引用也按会话保存在当前页面中，用户返回时会恢复。

### 新建私聊与群聊

启用 `x-conversation-start` 后，列表标题栏会提供“新建私聊”和“新建群聊”。表单替代当前会话，在手机上占满屏幕。`sf-input-lookup` 组件用于查找用户。窗口通过 `recipients.search {query}` 向宿主发起搜索（事件 `query`，`kind: recipients`），响应为 `data: {items: [{id, name}]}`。用户不能选择自己。

选择联系人后，通过 `conversation.start {kind: 'private', user_id}` 立即发起私聊。对于群聊，点击“创建”会发送 `conversation.start {kind: 'group', title, member_ids, client_key}`。两者均触发 `create`。宿主返回 `applied` 和 `data: {conversation}`，并提供更新后的 `conversations` 列表。窗口关闭表单、打开会话并将焦点移至输入框。`limits.group` 指定群聊限制：默认群名最多 120 个字符，最多 49 人，搜索词至少 2 个字符，每次最多返回 20 条结果。未声明此功能时，使用窗口的标准行为。端口 1.0 的契约保持不变。

### 群成员

启用 `x-members` 后，已打开群聊的标题栏（`conversation.type` 为 `group` 或 `channel`）会显示“成员”按钮。成员视图替代当前会话，并显示标题和返回按钮。按 Escape 会关闭视图并将焦点还给“成员”按钮。打开视图时，通过 `members.list {conversation_id}` 请求成员列表（事件 `open`，`kind: members`），响应为 `data: {participants: [{id, name, role}]}`，最多返回 500 人。角色包括群主、管理员、成员和观察者。如果未启用 `x-members-manage`，此视图为只读。

启用 `x-members-manage` 后可管理群成员。会话带有 `can_manage` 时，标题栏显示“添加”；带有 `can_leave` 时则显示“退出”。只有宿主为成员行设置相应的 `canChangeRole`、`canRemove` 和 `canTransfer` 标志时，该行的“⋯”菜单才显示更改角色、移除和转让群主操作。权限由宿主决定。移除成员、转让群主或退出群聊均需在行内确认，更改角色则立即生效。“添加”打开与新建群聊相同的人员选择器，并提示新成员可以查看完整会话。

`member.add`、`member.remove`、`member.role`、`member.transfer`、`member.leave` 意图均触发 `apply` 事件，并带有 `kind: member`。添加成员、更改角色和转让群主会返回更新后的 `{participants}`。移除成员则返回 `{removed_user_id}`。用户退出后，窗口会关闭成员视图并重新打开会话。转让群主会改变当前用户的角色，因此响应中的 `can_manage` 和 `can_leave` 优先于会话上的标志。

## 无障碍

- 各组件保留各自的键盘操作，例如用方向键浏览会话列表，在输入框中按 Enter 发送。
- 新建会话、更换联系人或收到最后一条待处理的回复后，焦点移至输入框。如果原本有焦点的控件消失，焦点会移到输入框上方的恢复按钮，避免落回页面。
- 打开“我的文件”时，焦点移至该视图的标题。点击返回或按 Escape 会回到输入框。删除文件时会在行内请求确认，并将焦点置于“取消”上。删除后，焦点移至原位置上的下一行。
- 输入框上方的状态行会在屏幕阅读器空闲时播报。指针悬停或焦点位于其中时，状态行保持可见。错误使用 `role="alert"` 并提供“重试”操作。
- 在较窄的容器中，一次只显示一个区域。如果当前焦点所在区域被隐藏，返回列表时 Framework 将焦点移至当前会话行（`aria-current`），进入会话时则移至“返回会话列表”按钮。

## API 参考

本节根据 `chat` 包在 `chat-781e310b0302` 发行版中的组件清单生成，该发行版基于 Framework 发行版 `ui-da57c86bfa12`。本节随发行版更新。如需更正说明，请修改清单。

每个 HTML 属性都对应元素上的一个 camelCase 属性。例如，`search-placeholder` 对应 `searchPlaceholder`。`template` 对应的属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-chat-window>` |
| 用途 | 通过应用端口 `simai.chat-port` 1.0.0 提供完整的聊天窗口。会话列表支持归档、分页、搜索和置顶。打开的会话可显示消息、修改建议、反馈和任务描述。输入框支持附件，可在等待回复时将问题排队。窗口还提供会话内搜索、联系人选择器和“我的文件”。应用负责与服务器通信、提供数据，并通过端口或 `settle` 动作响应每个操作意图。 |
| 契约 | `smart.chat-window`，版本 `1.14.6` |
| 分发 | `chat` 包（`SF_BOOT_CONFIG.packages.chat`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。不同发行版之间的 API 可能会发生变化。 |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |

### 属性

- `template` — `string`，默认为 `default`。指定渲染模板的名称，`default` 为内置模板。
- `root-class` — `string`，默认为空。要应用到渲染元素上的自定义 CSS 类。
- `root-style` — `string`，默认为空。要应用到渲染元素上的自定义样式，例如 `max-width: 20rem`。
- `capabilities` — `string`，默认为空。用空格分隔应用支持的端口功能（`assistant`、`people`、`files`、`edit`、`delete`、`feedback`、`proposals`、`conversation-create`、`conversation-manage`、`interlocutors`、`read`）和窗口扩展（`x-archive-view`、`x-conversations-paging`、`x-conversations-search`、`x-conversation-pin`、`x-early-upload`、`x-my-files`、`x-brief`、`x-conversation-start`、`x-members`、`x-members-manage`、`x-reactions`、`x-reply`、`x-threads`、`x-blocks`）。窗口仅显示已声明的功能。对不支持的功能发起请求时，窗口直接返回不可用，不触发事件。对应的元素属性也接受数组。
- `landmark` — `string`，默认为 `main`。可选值为 `main` 和 `section`。当窗口独占页面时使用 `main`；嵌入已有 `main` 的页面时使用 `section`。
- `heading-level` — `integer`，默认值为 `1`，范围为 1 至 2。设置窗口中的会话标题和欢迎标题的级别。嵌入其他页面时使用 `2`。
- `embedded` — `boolean`，默认为 `false`。将窗口嵌入应用页面，使用容器高度并绘制自己的边框。
- `no-queue` — `boolean`，默认为 `false`。禁用排队。等待回复时，输入框会阻止发送并解释原因。
- `feed-state` — `string`，默认为 `ready`，可选值为 `ready`、`loading`、`revoked`。对应端口数据 `feed_state`。`loading` 重绘消息栏，`revoked` 清空消息流、草稿和未发送的条目。通过元素属性 `feedState` 或端口字段 `feed_state` 设置。
- `me` — `object`。端口数据 `me {id, name}`，标识当前用户。
- `conversations` — `array`，默认为 `[]`。端口数据 `conversations` 的格式为 `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`，最近更新的排在最前。`pinned` 字段由 `x-conversation-pin` 扩展提供。
- `conversation` — `object`。端口数据 `conversation`，表示当前打开的会话，格式为 `{id, title, interlocutor, can_send, archived, revoked}`。未打开会话时为 `null`。
- `messages` — `array`，默认为 `[]`。端口数据 `messages` 包含当前会话的消息，按从早到晚排列。字段包括 `kind person|assistant`、`body`、`html`、`files`、`status`、`stage`、`wait`、`sources`、`verification`、`notices`、`proposal`、`feedback`、`summary`、`limit_resets_at`、`brief`、`local`。
- `history` — `object`，默认为 `{"has_older":false}`。对应端口数据 `history {has_older}`。
- `limits` — `object`，默认为 `{}`。端口 limits 包括 {body_chars, files_per_message, file_bytes, file_types}。启用 x-conversation-start 后，还可设置群聊限制 {title_chars, members_max, search_min, search_max, query_chars?}，默认值依次为 120、49、2、20 和 80。对于用户间会话（1.5.0），模块的 limits.message_chars 优先于 body_chars。若两者均未设置，消息输入框和编辑器统一使用 4000 字符的限制。
- `interlocutors` — `array`，默认为 `[]`。端口数据 `interlocutors` 的格式为 `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`，首项为默认联系人。
- `notice` — `object`。端口数据 `notice {kind: info|error, text, retry}`，用于输入框上方的提示行。若 `retry` 是函数，错误提示中会提供“重试”操作。
- `conversation-list` — `object`，默认为 `{"archived":false,"has_more":false,"loading":false}`。窗口数据（`x-archive-view`、`x-conversations-paging`、`x-conversations-search`）的结构为 `{archived, has_more, loading, query}`，分别指定列表是否显示归档内容、是否有下一页、加载状态和搜索词。
- `composer-files` — `array`，默认为 `[]`。窗口数据（`x-early-upload`），用于输入框的附件标签，采用端口文件格式 `{key, id, name, size, state: uploading|ready|failed, progress, reason}`。
- `my-files` — `object`。窗口数据（`x-my-files`）的格式为 `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`。下载地址 `download_url` 由应用提供。

### 布局文档中的属性

[布局文档](/zh-hans/guide/layouts/building/smart-component/)（`simai.composition.document.v1`）中的 `smart.chat-window` 节点接受以下属性：

- 属性：`template`、`capabilities`、`landmark`、`heading-level`、`embedded`、`no-queue`、`feed-state`。

各属性的值及类型与对应的 HTML 属性一致。字符串值应写成字符串，例如 `"size": "1"`。如果写成数字 `1`，校验将返回 `schema_enum` 或 `schema_type`。布尔值使用 `true` 或 `false`。

### 方法

- `setData(args: object)` — 返回 `object`。按端口字段名或设置名批量写入数据，忽略未知键。保留 0.3 版的方法 `applyData(partial)`。动作 `set-data` 返回操作结果。
- `settle(args: object)` — 返回 `object`。供未使用端口的应用响应操作意图，结果为 `result {answer, reason, text, data, current}`。如果没有与 ID 匹配的待处理请求，返回 `unknown-request`。保留 0.3 版的方法 `answer(request_id, result)`。动作 `settle` 返回操作结果。
- `startConversation()` — 返回 `object`。通过页面自定义按钮启动新会话（端口 `conversation.create`），在应用响应后完成。动作 `start-conversation` 返回操作结果。
- `openConversation(args: object|string)` — 返回 `object`。打开会话（端口 `conversation.open`）。动作 `open-conversation` 返回操作结果。
- `focusComposer()` — 返回 `object`。将焦点移到消息输入框，例如用于页面的跳转链接，或从“我的文件”返回。动作 `focus-composer` 返回操作结果。
- `openFiles()` — 返回 `object`。以“我的文件”替换当前会话（`x-my-files`）。未声明该功能时返回 `capability-not-provided`。动作 `open-files` 返回操作结果。
- `closeFiles(args?: object)` — 返回 `object`。返回会话。将 `focus` 设为 false 会保留当前焦点。动作 `close-files` 返回操作结果。
- `setListFooter(args: object)` — 返回 `object`。在列表下方、“我的文件”之后插入自定义页面内容（Mirai24 在这里显示用量）。传入 `null` 可移除。动作 `set-list-footer` 返回操作结果。
- `openFind(args?: object)` — 返回 `object`。打开会话内搜索并将焦点移至搜索框。传入查询词会立即开始搜索。open-find 动作返回操作结果。
- `closeFind(args?: object)` — 返回 `object`。关闭会话内搜索并将焦点移回触发搜索的控件。close-find 动作返回操作结果。
- `openPreview(args: object)` — 返回 `object`。在会话旁打开来源预览。动作 `open-preview` 返回操作结果。
- `closePreview(args?: object)` — 返回 `object`。关闭来源预览并将焦点移回触发它的控件。动作 `close-preview` 返回操作结果。
- `openStart(args?: object|string)` — 返回 `object`。用新建私聊或群聊的表单替换当前会话（`x-conversation-start`）。类型为 `private`（默认）或 `group`。未声明该功能时返回 `capability-not-provided`。动作 `open-start` 返回操作结果。
- `closeStart(args?: object)` — 返回 `object`。关闭表单。将 `focus` 设为 false 会保留当前焦点，否则焦点移回打开表单的命令。动作 `close-start` 返回操作结果。
- `openMembers()` — 返回 `object`。用群成员视图替换当前会话（`x-members`）。未声明该功能时返回 `capability-not-provided`，已打开的会话不是群聊时返回 `no-members`。动作 `open-members` 返回操作结果。
- `closeMembers(args?: object)` — 返回 `object`。关闭成员视图。将 `focus` 设为 false 会保留当前焦点，否则焦点移回打开该视图的命令。动作 `close-members` 返回操作结果。
- `focus(options?: object)` — 返回 `null`。将焦点移至基类元素。
- `applyData(partial: object)` — 返回 `object`。批量设置端口数据和窗口扩展数据，忽略未知键。每项也可通过同名元素属性访问。此方法自 0.3 版起保留，清单中对应的动作为 `set-data`。
- `answer(request_id: string, result: object)` — 返回 `boolean`。为操作意图提供应用响应：`{answer, reason, text, data, current}`。窗口将成功响应中的数据作为传入数据应用。若 `request_id` 未知，返回 `false`。此方法自 0.3 版起为未使用端口的宿主保留，清单中对应的动作为 `settle`。
- `request(intent: string, payload?: object)` — 返回 `object`。按端口名称发起操作意图。先触发 `sf-chat-window-<verb>`，再调用端口的 `raise` 或等待应用调用 `settle`，收到响应后完成。未声明功能时直接返回 `unavailable`，不触发事件。事件被取消时返回 `refused`，原因为 `prevented`。
- `connectPort(port: object)` — 返回 `object`。基类动作 `connect-port {port}`，等同于 `setHostPort`。传入适配器 `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}`，以便逐一响应操作意图。

### 事件

所有事件都在元素自身触发并冒泡。事件名称中动词的含义见[命名与通用术语](/zh-hans/guide/smart-components/names/)。基类元素的通用事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-chat-window-open` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。用户从列表打开会话（端口 `conversation.open {conversation_id}`，kind 为 `conversation`）、切换归档与当前列表（`x-archive-view`，`conversations.view {archived}`，kind 为 `list`），或请求“我的文件”（`x-my-files`，`files.list`，kind 为 `files`）时触发。窗口在会话旁打开来源预览前也会触发该事件（1.2.0，kind 为 `preview`，intent 为 `preview.open`，载荷为 `{source}`）。预览由窗口在本地处理。取消事件可改为通过引用标记打开来源列表。其他情况还有请求群成员（1.4.0，`x-members`，`members.list {conversation_id}`，kind 为 `members`）、请求讨论某条消息（`x-threads`，`thread.open`，kind 为 `thread`），以及即将在同一面板中打开文档（1.12.0，`x-blocks`，kind 为 `document`，intent 为 `document.open`，载荷为 `{document}`）。
- `sf-chat-window-load-more` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。请求更早的消息（端口 `history.older {conversation_id, before_id}`，kind 为 `history`）或下一页会话（`x-conversations-paging`，`conversations.more {archived}`，kind 为 `conversations`）。
- `sf-chat-window-submit` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。从输入框、建议问题、任务澄清回答或重试的问题发送消息（端口 message.send {conversation_id, body, files, client_key, interlocutor}）。回复指定消息（x-reply）使用 message.reply，kind 为 reply，在上述字段之外还包含 reply_to_id。保存或取消卡片（1.11.0，x-blocks）使用 block.submit，kind 为 block，载荷为 {conversation_id, message_id, block_id, action, revision, values}。
- `sf-chat-window-retry` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。使用相同的 `client_key` 重试消息（端口 `message.retry`，kind 为 `message`），或重试失败的附件（端口 `file.retry {conversation_id, message_id, file_key}`，kind 为 `file`）。
- `sf-chat-window-save` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。按指定修订版本编辑消息（端口 message.edit）。自 1.3.0 起，发生冲突后，用户可点击“用我的版本替换”，基于当前修订版本重新提交。
- `sf-chat-window-delete` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。按指定修订版本删除消息（端口 message.delete，kind 为 message；自 1.3.0 起需行内确认）。删除已保存的文件也使用此事件（x-my-files，files.remove {file_id}，kind 为 file）。
- `sf-chat-window-read` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。报告实际读到的最后一条消息（端口 message.read）。自 1.3.0 起，仅在会话末尾进入视野且读到更新的消息时触发，每两秒最多一次。
- `sf-chat-window-rate` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。对回复评分（端口 `message.rate {message_id, value, reason, note}`）。
- `sf-chat-window-answer` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。响应修改建议。应用原样发送建议中的命令（端口 `proposal.decide {message_id, code, decision: confirm|cancel}`）。
- `sf-chat-window-check` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。检查已停止等待或延迟的回复是否到达（端口 `wait.check {message_id}`）。
- `sf-chat-window-stop` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。停止等待回复（端口 `wait.stop {conversation_id}`）。
- `sf-chat-window-create` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。新建会话（端口 `conversation.create {interlocutor}`），或新建私聊、群聊（1.4.0，`x-conversation-start`，`conversation.start`）。类型为 `private` 时传入 `{kind, user_id}`，类型为 `group` 时传入 `{kind, title, member_ids, client_key}`。
- `sf-chat-window-rename` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。重命名会话（端口 `conversation.rename {conversation_id, title}`）。
- `sf-chat-window-archive` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。归档会话（端口 `conversation.archive {conversation_id, archived: true}`）。
- `sf-chat-window-restore` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。从归档中恢复会话（端口 `conversation.archive {conversation_id, archived: false}`）。
- `sf-chat-window-select` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。选择其他联系人并开始新会话（端口 `interlocutor.choose {interlocutor}`）。
- `sf-chat-window-query` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。在用户暂停输入或按 Enter 时按标题搜索列表（`x-conversations-search`，`conversations.search {query}`），按 Escape 清除搜索。新建会话时的人员搜索也使用此事件（1.4.0，`x-conversation-start`，`recipients.search {query}`，kind 为 `recipients`）。
- `sf-chat-window-pin` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。通过行操作置顶或取消置顶会话（`x-conversation-pin`，`conversation.pin {conversation_id, pinned}`）。聊天组件专用动词的语言键为 `events.pin.label`。
- `sf-chat-window-attach` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。用户选择、拖放或粘贴文件，准备立即上传（`x-early-upload`，`file.attach {files, conversation_id, interlocutor}`）。
- `sf-chat-window-detach` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。用户从输入框移除了一个附件标签（`x-early-upload`，`file.detach {key}`）。
- `sf-chat-window-settled` — `detail` 为 `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`。报告通过端口或 `settle` 收到的应用响应：`{request-id, intent, payload, answer, reason}`。应用响应中的数据生效后、窗口在本地作出反应（如移动焦点）前触发。
- `sf-chat-window-toggle` — `detail` 为 `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`。会话内搜索、来源预览、新建会话表单或群成员视图打开或关闭时触发：`{kind: find|preview|start|members, open, form?}`。应用状态 `data-find-open`、`data-preview-open`、`data-start-open`、`data-members-open` 提供相同的信息。
- `sf-chat-window-react` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。添加表情回应（x-reactions）时，调用 message.react {conversation_id, message_id, emoji, on}。如果响应为 applied 并带有 data {message}，窗口按修订版本合并消息。
- `sf-chat-window-apply` — `detail` 为 `{ requestId: string, intent: string, kind?: string, payload: object }`。管理群成员（`x-members-manage`）时触发，操作包括 `member.add`、`member.remove`、`member.role`、`member.transfer`、`member.leave`，kind 为 `member`。按钮的可用性取决于应用传入的标志（`canRemove`、`canChangeRole`、`canTransfer`，以及 `can_manage`、`can_leave`）。

### 无障碍

- 角色：区域（`region`）。
- 无障碍名称：由组件提供。
- 按键：`Tab`、`Enter`、`Shift+Enter`、`Escape`、`ArrowUp`、`ArrowDown`、`Home`、`End`、`F2`、`Shift+F10`、`Mod+F`。
- 焦点：各组件保留各自的键盘操作（列表中移动焦点，输入框中按 Enter 发送）。新建会话或更换联系人后，焦点移至输入框。会话中最后一条等待中的回复完成后，焦点回到输入框，页面不滚动。如果焦点所在控件消失，例如对应会话已归档，焦点将移至输入框上方的返回控件。临时状态行只在既未悬停也未聚焦时消失，随后焦点回到输入框。在队列中，“编辑”会恢复问题并聚焦输入框；“移除”将焦点移至顶替原位置的卡片，如果没有卡片则移至输入框。打开会话内搜索时，焦点移至搜索框；关闭时，焦点回到打开搜索的控件。

### 最简标记

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window>
<script type="module">
  const element = document.querySelector('sf-chat-window');
  element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [],
                       raise: (intent, payload) => host.answer(intent, payload)});
  element.setData({me, conversations, conversation: null, messages: []});
</script>
```

### 源码

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-window`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## 另请参阅

- [会话列表](/zh-hans/sets/chat/chat-threads/) — 窗口左侧的会话列表。
- [消息流](/zh-hans/smart/content/list-feed/) — 显示会话消息的列表。
- [消息输入框](/zh-hans/sets/chat/chat-composer/) — 输入问题并添加附件。
