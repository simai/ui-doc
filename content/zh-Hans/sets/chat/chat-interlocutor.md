---
title: "联系人选择器"
description: "在按钮上显示当前联系人，用户可以从菜单中选择其他联系人，开始新的对话。"
---

# 联系人选择器

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-interlocutor>` 显示当前联系人，并允许用户选择其他联系人。服务器提供联系人列表，组件负责展示列表并通知应用用户选了谁。每个对话只对应一个联系人，因此用户选择其他联系人时，宿主应用需要新建对话。

**此组件属于 `chat` 组件集。** [SIMAI Chat](/zh-hans/sets/chat/)（`simai/ui-chat`，npm 包 `@simai-studio/chat`）按 [Pro 许可证](/zh-hans/sets/licence/)单独发行，发行周期独立于 SIMAI Framework。本页的示例和 API 参考均基于本站加载的组件集版本。徽标标明该版本中此组件的版本号。各组件的版本见[组件集发行信息](/zh-hans/sets/chat/#组件集发行信息)。

## 示例

:::example {id="smart-components/chat-interlocutor/overview" label="自定义助手和知识库"}
:::

## 标记

在标记中用 `<sf-chat-interlocutor value="…">` 指定当前联系人。宿主应用可以通过 `options` 属性传入列表，服务器也可以将 JSON 配置嵌入元素内，见[选择联系人并开始新对话](#选择联系人并开始新对话)。

- `options` 是联系人列表，格式为 `[{id, title, kind?}]`。`kind: "knowledge"` 表示知识库助手。`title` 只接受纯文本。
- `value` 是当前联系人的 ID，由宿主应用控制。组件自身不会修改它。新对话就绪后，宿主应用再写入新值。

## 变体

### 助手和知识库

菜单优先列出自定义助手。如果两种助手都有，知识库助手会列在单独的标题下。联系人达到八个时，菜单会显示搜索框。

:::example {id="smart-components/chat-interlocutor/knowledge" label="分为两组的菜单"}
:::

## 状态

### 只有一个联系人

只有一个联系人时，按钮只显示其名称，无法打开菜单。此时按钮没有 `aria-haspopup` 和 `aria-expanded` 属性，也不显示箭头。调用 `open` 会被拒绝，原因为 `single`。

:::example {id="smart-components/chat-interlocutor/single" label="只有一个联系人"}
:::

## 用法

### 选择联系人并开始新对话

再次选择当前联系人不会触发事件。宿主应用收到 `sf-chat-interlocutor-select` 后启动新对话，并在就绪后设置 `value`。

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "我的助手"},
                 {"id": "shop", "title": "商店客服", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

如果服务器返回的列表中已经没有当前对话的联系人，组件会显示“助手”作为名称。调用 `setOptions(options)` 与给 `options` 属性赋值的效果相同。调用 `open()` 的效果与点击按钮相同。

### 外观

可用的 CSS 变量有 `--sf-chat-interlocutor-color`、`--sf-chat-interlocutor-icon-color`、`--sf-chat-interlocutor-hover-background-color`、`--sf-chat-interlocutor-radius` 和 `--sf-chat-interlocutor-height`。

## 无障碍

- 有多个联系人时，按钮从一开始就带有 `aria-haspopup="menu"` 和 `aria-expanded`。按钮的无障碍名称为“助手：[名称]”。一段仅供屏幕阅读器读取的说明告知用户，选择其他助手将开始新对话。
- 菜单项为单选项，当前联系人处于选中状态。键盘操作与[上下文菜单](/zh-hans/smart/navigation/context-menu/)一致，支持方向键、Home、End 和字母键。按 Escape 会将焦点移回按钮。

## API 参考

本节根据 `chat` 包在 `chat-781e310b0302` 发行版中的组件清单生成，该发行版基于 Framework 发行版 `ui-da57c86bfa12`。本节随发行版更新。如需更正说明，请修改清单。

每个 HTML 属性都对应元素上的一个 camelCase 属性。例如，`search-placeholder` 对应 `searchPlaceholder`。`template` 对应的属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-chat-interlocutor>` |
| 用途 | 在 SIMAI Framework 上下文菜单中显示服务器提供的联系人，并标记当前联系人。选择其他联系人时，组件通知应用启动新对话。只有一个联系人时，仅显示其名称。 |
| 契约 | `smart.chat-interlocutor`，版本 `1.0.9` |
| 分发 | `chat` 包（`SF_BOOT_CONFIG.packages.chat`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。不同发行版之间的 API 可能会发生变化。 |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |

### 属性

- `template` — `string`。默认值和唯一可选值均为 `default`，即内置的渲染模板名。
- `root-class` — `string`，默认为空。要应用到渲染元素上的自定义 CSS 类。
- `root-style` — `string`，默认为空。要应用到渲染元素上的自定义样式，例如 `max-width: 20rem`。
- `value` — `string`，默认为空。当前联系人的 ID。选择器通过 `select {id}` 请求更换联系人，新对话就绪后由应用写入新值。
- `options` — `array`，成员类型为 `object`，默认值为 `[]`。可通过元素属性或嵌入的 JSON 传入联系人列表（`bootstrap.interlocutors`）。联系人达到八个时，菜单会显示搜索框。

### 方法

- `setOptions(args: object)` — 返回 `object`。设置联系人列表，作用与给 `options` 属性赋值相同（动作名为 `set-options`）。`kind: knowledge` 类型的联系人单独分组。联系人达到八个时显示搜索框。
- `open()` — 返回 `object`。打开菜单，效果与点击按钮相同。联系人少于两个时，拒绝打开并返回原因 `single`。

### 事件

所有事件都在元素自身触发并冒泡。事件名称中动词的含义见[命名与通用术语](/zh-hans/guide/smart-components/names/)。基类元素的通用事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-chat-interlocutor-select` — `detail` 为 `{ id: any }`。用户选择了其他联系人。

### 无障碍

- 角色：按钮（`button`）。
- 无障碍名称：由组件提供。
- 按键：`Tab`、`Enter`、`Space`。
- 焦点：有多个联系人时，在菜单首次打开前，原生按钮就带有 `aria-haspopup=menu` 和 `aria-expanded=false`。按钮的无障碍名称为“助手：[名称]”，并附有一段仅供屏幕阅读器读取的说明，解释更换联系人的结果。菜单使用 SIMAI Framework 的 `sf-menu-context` 组件，支持该组件的键盘操作。各联系人以单选项显示，当前项带有选中标记。只有一个联系人时，按钮不可操作，也不带 `aria-haspopup`、`aria-expanded` 或上述说明。

### 最简标记

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### 源码

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-interlocutor`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## 另请参阅

- [聊天窗口](/zh-hans/sets/chat/chat-window/) — 联系人选择器所在的窗口。
- [会话列表](/zh-hans/sets/chat/chat-threads/) — 用户已有的对话。
- [上下文菜单](/zh-hans/smart/navigation/context-menu/) — 展示联系人列表所用的菜单。
