---
title: "会话列表"
description: "按最近更新时间列出会话，按天分组并标记当前会话。支持重命名、归档和分页加载。"
---

# 会话列表

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-threads>` 列出用户与助手或其他人的会话，最近更新的排在最前。列表按最后更新日期分组，标记当前打开的会话，支持直接在行内重命名或归档会话。当列表末尾进入视野时，组件会请求下一页。数据由应用加载并传给组件。

**此组件属于 `chat` 组件集。** [SIMAI Chat](/zh-hans/sets/chat/)（`simai/ui-chat`，npm 包 `@simai-studio/chat`）按 [Pro 许可证](/zh-hans/sets/licence/)单独发行，发行周期独立于 SIMAI Framework。本页的示例和 API 参考均基于本站加载的组件集版本。徽标标明该版本中此组件的版本号。各组件的版本见[组件集发行信息](/zh-hans/sets/chat/#组件集发行信息)。

## 示例

:::example {id="smart-components/thread-list/overview" label="按天分组的会话，第二个会话已打开"}
:::

## 标记

在标记中只需添加组件标签，然后在脚本中调用 `setThreads()` 传入会话。

- 每个会话的结构为 `{id, title, updated_at, archived, caption, unread, avatar}`。`caption` 显示在标题下方，例如联系人姓名或最新消息。`unread` 为未读消息数，`avatar` 的格式为 `{image_url, text}`。
- `selected` 指定当前打开的会话。列表自身不会更改这个值。应用收到 `sf-chat-threads-open` 后打开会话并设置 `selected`。
- 将需要显示在列表下方的内容放入 `footer` 插槽。

## 变体

### 不分组

设置 `group-by="none"` 可将所有会话列在一起，省略“今天”“昨天”和“更早”等分组标题。用户之间的聊天更关注最新消息，适合这种布局。`no-archive` 隐藏归档功能，`no-create` 隐藏“新建会话”按钮，`no-manage` 禁用行操作。

:::example {id="smart-components/thread-list/ungrouped" label="不分组且不提供归档功能的会话列表"}
:::

## 状态

### 加载中

加载第一页时，调用 `setLoading(true)` 可显示列表骨架屏，并将列表标记为忙碌。

:::example {id="smart-components/thread-list/state-loading" label="正在加载第一页"}
:::

### 空列表

没有会话时，列表会给出提示，并提供新建会话的入口。

:::example {id="smart-components/thread-list/state-empty" label="暂无会话"}
:::

## 用法

### 数据与事件

用 `setThreads()`、`appendThreads()`、`upsert()` 和 `removeThread()` 更新列表。用 `setStatus()` 显示一条消息来替代列表，例如在加载失败时显示错误信息。组件通过以下事件通知应用：

- `sf-chat-threads-open` — `{id}`。用户请求打开会话。
- `sf-chat-threads-create` — 用户请求新建会话。
- `sf-chat-threads-rename` — `{id, title}`。用户在行内重命名了会话。
- `sf-chat-threads-archive` 和 `sf-chat-threads-restore` — `{ids, id}`。用户请求归档或恢复会话。
- `sf-chat-threads-apply` — `{action, id}`。用户选择了应用通过 `actions` 属性提供的自定义操作。
- `sf-chat-threads-load-more` — 设置了 `has-more` 且列表末尾进入视野。如果下一页加载失败，调用 `moreFailed()`。
- `sf-chat-threads-toggle` — `{archived}`。进入或退出归档视图。

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### 会话行头像

`avatar` 的 `shape` 可以是 `circle`（默认，表示个人）或 `square`（表示群组或频道）。要用图标代替姓名首字母，例如区分频道、智能体或机器人，可将 `icon` 设置为 Framework 图标名。`image-url` 指定的图片优先于图标。未提供 `avatar` 时会省略头像列，因此仅含 AI 会话的列表左侧不会留白。首字母采用根据会话标题确定的柔和颜色：相同的标题始终对应同一种颜色（`sf-avatar` 的 `hue="auto"`，见[首字母颜色](/zh-hans/smart/content/avatar/#姓名首字母的颜色)）。`activity`（`running`、`waiting`、`done`、`stopped`、`failed`）表示会话中任务的当前状态。它以小号 `sf-badge` 显示在行内，徽标文字也是其无障碍名称。置顶的会话（`pinned: true`）排在顶部的“置顶”组（`pinned`）内，并带有低调的“已置顶”标记（`pinned-text`）。不分组时（`group-by="none"`），置顶会话直接排在其他会话之前。应用通过 `actions` 提供置顶和取消置顶命令，例如 `{id: "pin", text: "置顶"}`。收到 `sf-chat-threads-apply` 后，应用更新 `pinned` 并将记录传回列表。列表只保留与当前视图匹配的会话：设置了 `archived` 时显示已归档会话，否则显示未归档会话。行内重命名时，标题最多保留 120 个字符。

## 无障碍

- 列表是一个导航区域，只有一个 `Tab` 停靠点。用 `↑`、`↓`、`Home` 和 `End` 在会话之间移动，按 `Enter` 或 `Space` 打开会话。
- 当前打开的会话带有 `aria-current="page"`。
- 按 `F2` 开始重命名，按 `Enter` 保存，按 `Escape` 取消。按 `Shift+F10` 或菜单键打开行操作菜单。

## API 参考

本节根据 `chat` 包在 `chat-781e310b0302` 发行版中的组件清单生成，该发行版基于 Framework 发行版 `ui-da57c86bfa12`。本节随发行版更新。如需更正说明，请修改清单。

每个 HTML 属性都对应元素上的一个 camelCase 属性。例如，`search-placeholder` 对应 `searchPlaceholder`。`template` 对应的属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-chat-threads>` |
| 用途 | 按天分组显示用户的会话，最近更新的排在最前，当前打开的会话带有标记。支持行内重命名、归档和通过 Framework 菜单执行行操作。列表只有一个 Tab 停靠点，末尾进入视野时会请求下一页。 |
| 契约 | `smart.chat-threads`，版本 `2.0.5` |
| 分发 | `chat` 包（`SF_BOOT_CONFIG.packages.chat`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。不同发行版之间的 API 可能会发生变化。 |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |
| 脚本加载前的占位内容 | 服务器输出 `data-sf-skeleton="rows"`。组件等待数据时会绘制自己的骨架屏，见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |

### 属性

- `template` — `string`。默认值和唯一可选值均为 `default`，即内置的渲染模板名。
- `root-class` — `string`，默认为空。要应用到渲染元素上的自定义 CSS 类。
- `root-style` — `string`，默认为空。要应用到渲染元素上的自定义样式，例如 `max-width: 20rem`。
- `has-more` — `boolean`，默认为 `false`。表示还有下一页，列表末尾进入视野时会请求加载。
- `archived` — `boolean`，默认为 `false`。显示归档视图，提供返回入口，将“归档”操作替换为“恢复”，并隐藏新建会话命令。
- `no-create` — `boolean`，默认为 `false`。隐藏“新建会话”按钮。
- `no-manage` — `boolean`，默认为 `false`。禁用行操作，包括菜单和 F2 重命名。
- `no-archive` — `boolean`，默认为 `false`。隐藏归档入口和行内的“归档”操作。
- `group-by` — `string`，默认为 `day`。可选值为 `day` 和 `none`。`day` 根据读者所在时区的 `updated-at` 按天分组，标题为“今天”“昨天”、星期几或日期，与 `sf-list` 一致。`none` 将所有会话显示在一个列表中。
- `label` — `string`。导航区域的无障碍名称。留空时使用页面语言中的“会话”或“归档”。
- `loading` — `boolean`，默认为 `false`。加载第一页时显示列表骨架屏。
- `status` — `string`，默认为空。用一条消息替换列表，例如显示错误信息。传入空字符串即可清除。
- `selected` — `string`，默认为空。当前打开的会话。点击时，列表通过 `open {id}` 请求打开会话，再由应用写回该属性。
- `threads` — `array`，成员类型为 `object`，默认值为 `[]`。
- `create-commands` — `array`，成员类型为 `object`，默认值为 `[]`。通过元素属性提供 `[{id, text, icon?}]`，用一组命令替换顶部的“新建会话”按钮。点击命令会触发 `create {kind: id}`。列表为空时，仅保留“新建会话”命令。在归档视图中或设置了 `no-create` 时，这些命令均会隐藏。
- `actions` — `array`，默认值为 `[]`。

### 方法

- `setThreads(args: object|list)` — 返回 `object`。替换整个列表，只保留与当前归档视图匹配的会话。
- `appendThreads(args: object|list)` — 返回 `object`。追加下一页，列表中已有的会话不会重复。
- `upsert(args: object)` — 返回 `object`。插入或更新一个会话，并按日期将它放在正确的位置。
- `removeThread(args: object|string)` — 返回 `object`。从列表中移除一个会话。
- `moreFailed()` — 返回 `object`。标记下一页加载失败。列表末尾再次进入视野时会重新请求。
- `rename(args: object|string)` — 返回 `object`。开始行内重命名，效果与按 F2 相同。
- `openMenu(args: object|string)` — 返回 `object`。打开会话操作菜单，效果与点击行内的“⋯”按钮或按 Shift+F10 相同。
- `setLoading(loading: boolean)` — 返回 `null`。加载第一页时显示骨架屏，并将列表标记为忙碌。
- `setStatus(message: string)` — 返回 `null`。用消息替换列表，例如显示错误信息。传入空值即可清除消息。

### 事件

所有事件都在元素自身触发并冒泡。事件名称中动词的含义见[命名与通用术语](/zh-hans/guide/smart-components/names/)。基类元素的通用事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-chat-threads-create` — `detail` 为 `{ kind?: string }`。用户选择了“新建会话”或某条创建命令（`kind` 为该命令的 `id`）。
- `sf-chat-threads-open` — `detail` 为 `{ id: any }`。用户请求打开会话，应用负责写回 `selected`。
- `sf-chat-threads-rename` — `detail` 为 `{ id: any, title: string }`。用户在行内重命名了会话，新标题立即生效。如果保存失败，应用应调用 `upsert` 恢复原来的标题。
- `sf-chat-threads-archive` — `detail` 为 `{ ids?: array, id: any }`。请求归档 `{ids, id}` 中的会话。保留 id 是为了兼容 1.0 版的监听器。
- `sf-chat-threads-restore` — `detail` 为 `{ ids?: array, id: any }`。请求恢复 `{ids, id}` 中的会话。
- `sf-chat-threads-apply` — `detail` 为 `{ action: string, scope?: any, ids?: array, id: any }`。用户选择了应用为此行提供的操作：`{action, scope: entry, ids, id}`。
- `sf-chat-threads-load-more` — `detail` 为 `{ direction: any }`。设置了 `has-more` 且列表末尾进入视野时触发，传入 `{direction: after}`。
- `sf-chat-threads-toggle` — `detail` 为 `{ archived: boolean }`。进入或退出归档视图。

### 无障碍

- 角色：导航（`navigation`）。
- 无障碍名称：由组件提供。
- 按键：`Tab`、`ArrowUp`、`ArrowDown`、`Home`、`End`、`Enter`、`Space`、`F2`、`Shift+F10`、`ContextMenu`、`Escape`。
- 焦点：整个列表通过动态调整 tabindex 提供一个 Tab 停靠点。焦点优先落在上次访问的行，其次是当前打开的会话行，最后是第一行。当前会话行带有 aria-current=page，使用中等字重，在强制颜色模式下采用系统高亮色。按 F2 开始行内重命名，按 Enter 保存，按 Escape 取消。Escape 不会传递给外层面板。离开输入框也会保存，随后焦点回到该行。按 Shift+F10 或菜单键打开行操作菜单。“⋯”按钮不在 Tab 顺序中。

### 最简标记

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### 源码

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-threads`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
