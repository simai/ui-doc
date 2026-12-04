---
title: "消息输入框"
description: "输入问题并添加附件，按 Enter 发送。字符计数器显示消息长度，附件标签显示上传进度和错误信息。"
---

# 消息输入框

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-composer>` 供用户输入问题并添加附件。输入框随内容增高，最多显示八行。按 Enter 发送消息，按 Shift+Enter 换行。组件校验用户选择的文件并通知宿主应用。宿主应用负责上传文件，再通过 `files` 属性传回附件标签。文件能否被接受，最终由服务器决定。

**此组件属于 `chat` 组件集。** [SIMAI Chat](/zh-hans/sets/chat/)（`simai/ui-chat`，npm 包 `@simai-studio/chat`）按 [Pro 许可证](/zh-hans/sets/licence/)单独发行，发行周期独立于 SIMAI Framework。本页的示例和 API 参考均基于本站加载的组件集版本。徽标标明该版本中此组件的版本号。各组件的版本见[组件集发行信息](/zh-hans/sets/chat/#组件集发行信息)。

## 示例

:::example {id="smart-components/chat-composer/overview" label="支持添加附件的空输入框"}
:::

## 标记

在组件标签上用 `maxlength`、`attachments`、`accept`、`max-files` 和 `max-bytes` 配置输入限制。宿主应用通过元素属性传入文本和附件标签。

- `placeholder` 指定输入框为空时显示的提示文字。`maxlength` 指定字符数上限。
- `attachments` 允许添加附件。`accept` 指定允许的文件扩展名，以逗号分隔。`max-files` 限制文件数量，`max-bytes` 限制单个文件的大小。
- `value` 保存输入框中的文本。HTML 属性设置初始文本。通过元素的同名属性可以读取当前文本，也可以像用户输入一样更新文本。
- `files` 保存附件标签，格式为 `[{id, localId, name, bytes, progress, error}]`。上传期间，`progress` 的取值范围为 0 到 1。`error` 说明服务器拒绝文件的原因。

## 变体

### 文件附件

用户可以点击按钮、拖放或粘贴文件。组件按 `accept` 检查扩展名，按 `max-bytes` 检查大小，并将已有附件计入 `max-files` 限额。未通过校验的原因会列在输入框下方，通过校验的文件则随 `attach` 事件传出。每个附件标签显示文件名、大小和上传进度，并提供“移除文件”按钮。如果服务器拒绝文件，原因会出现在标签的第二行。

:::example {id="smart-components/chat-composer/files" label="已就绪、上传中和被拒绝的文件"}
:::

## 状态

### 等待回复

等待回复时，设置 `busy` 会将“发送”按钮变为“停止等待”。默认情况下，即使输入框中有文字，按 Enter 也不会发送，下方的提示会解释原因。点击“停止等待”后，焦点回到输入框。

:::example {id="smart-components/chat-composer/busy" label="正在等待回复"}
:::

### 禁用输入

设置 `disabled` 会禁用输入，例如在等待用户同意时。输入框为空、附件正在上传或文本超过 `maxlength` 时，“发送”按钮也不可用。

:::example {id="smart-components/chat-composer/disabled" label="已禁用的消息输入框"}
:::

## 用法

### 配置

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### 发送并清空

文件上传由宿主应用负责。成功接收消息后，宿主应用调用 `clear()` 清空输入框。调用 `setFiles(files)` 与给 `files` 属性赋值的效果相同。

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: '合同.pdf', bytes: 48213}];
```

在下面的示例中，宿主应用稍作延迟以模拟发送过程，随后在输入框上方显示消息，并调用 `clear()`。示例还会模拟附件上传，并将结果作为附件标签传回。

:::example {id="smart-components/chat-composer/send" label="发送并清空" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### 字符计数

文本长度超过 `maxlength` 的 80% 时，输入框下方会显示字符计数。超过上限后，边框和计数器变为红色，发送功能被禁用。

### 外观

可用的 CSS 变量有 `--sf-chat-composer-background-color`、`--sf-chat-composer-border-color`、`--sf-chat-composer-hint-color` 和 `--sf-chat-composer-height`。附件标签使用 `sf-chat-attachment…` 系列的类名。

## 无障碍

- 根元素为 `form`。输入框的无障碍名称为“消息”，字符计数作为其说明。实时区域只在字符数跨过阈值时播报，避免逐字播报。
- 文件校验错误和附件标签中的服务器错误都使用 `role="alert"`。输入框下方的提示通过实时区域在屏幕阅读器空闲时播报。
- 仅当用户使用键盘时，输入框容器才显示焦点环。触摸屏上的按钮尺寸为 44 像素，同时隐藏 Enter 键提示。
- 使用输入法组合文字时，按 Enter 确认输入不会发送消息。

## API 参考

本节根据 `chat` 包在 `chat-781e310b0302` 发行版中的组件清单生成，该发行版基于 Framework 发行版 `ui-da57c86bfa12`。本节随发行版更新。如需更正说明，请修改清单。

每个 HTML 属性都对应元素上的一个 camelCase 属性。例如，`search-placeholder` 对应 `searchPlaceholder`。`template` 对应的属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-chat-composer>` |
| 用途 | 输入问题并添加附件。按 Enter 发送，按 Shift+Enter 换行；输入法组合文字时不会意外发送。等待回复时，“发送”按钮变为“停止等待”。组件将所选文件传给应用，由应用负责上传并通过 `files` 传回附件标签。 |
| 契约 | `smart.chat-composer`，版本 `1.3.1` |
| 分发 | `chat` 包（`SF_BOOT_CONFIG.packages.chat`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。不同发行版之间的 API 可能会发生变化。 |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |

### 属性

- `template` — `string`。默认值和唯一可选值均为 `default`，即内置的渲染模板名。
- `root-class` — `string`，默认为空。要应用到渲染元素上的自定义 CSS 类。
- `root-style` — `string`，默认为空。要应用到渲染元素上的自定义样式，例如 `max-width: 20rem`。
- `placeholder` — `string`。留空时显示默认提示“请输入问题”。
- `maxlength` — `integer`，默认值为 `4000`，最小值为 1。对应 `bootstrap.limits.message_chars`。
- `max-files` — `integer`，默认值为 `5`，最小值为 1。
- `max-bytes` — `integer`，默认值为 `0`，最小值为 0。设为零时不检查文件大小。
- `accept` — `string`，默认为空。接受的扩展名，以逗号分隔，例如 `.pdf,.docx`。
- `attachments` — `boolean`，默认为 `false`。启用附件功能。
- `busy` — `boolean`，默认为 `false`。等待回复时将“发送”改为“停止等待”。
- `queue` — `boolean`，默认为 `false`。允许在等待回复期间提交纯文本消息。应用将其排队，等当前回复结束后再发送。含附件的消息仍需等待。
- `disabled` — `boolean`，默认为 `false`。禁用输入，例如在等待用户同意时使用。
- `no-stop` — `boolean`，默认为 `false`。如果应用已在其他位置提供停止按钮，可用此属性隐藏输入框在等待期间显示的停止按钮。
- `value` — `string`，默认为空。草稿文本。HTML 属性设置初始文本，元素属性可读取当前内容。给元素属性赋值与用户输入的效果相同，输入框会随文本增高。
- `files` — `array`，成员类型为 `object`，默认值为 `[]`。按应用提供的数据展示附件标签。可通过元素属性、`set-files` 动作或嵌入的 JSON 传入。

### 方法

- `setFiles(args: object)` — 返回 `object`。设置附件标签，与给 `files` 赋值相同（动作名为 `set-files`）。
- `clear()` — 返回 `object`。清空输入框并移除警告（动作为 `clear`）。
- `focus(options?: object)` — 返回 `null`。将焦点移至输入框。基类元素会将焦点转交给它。

### 事件

所有事件都在元素自身触发并冒泡。事件名称中动词的含义见[命名与通用术语](/zh-hans/guide/smart-components/names/)。基类元素的通用事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `sf-chat-composer-submit` — `detail` 为 `{ text: string, attachmentIds: array }`。请求发送消息，传出已去除首尾空白的文本和就绪附件的 ID。等待回复期间，仅在启用队列时才能提交纯文本消息。取消该事件会保留通知。
- `sf-chat-composer-stop` — 不携带数据。用户点击了“停止等待”。
- `sf-chat-composer-attach` — `detail` 为 `{ files: array, rejected: array }`。用户通过按钮、拖放或粘贴添加了文件。未通过类型、大小或数量校验的文件会附带拒绝原因。
- `sf-chat-composer-detach` — `detail` 为 `{ id: any, name?: string }`。用户点击了附件标签上的“移除文件”。
- `sf-chat-composer-retry` — `detail` 为 `{ id: any, name?: string }`。用户在上传失败的附件标签上点击了“重试”。宿主应用负责重新上传该文件。事件的 `id` 优先取标签的 `id`，没有时取其 `localId`。

### 无障碍

- 角色：表单（`form`）。
- 无障碍名称：由组件提供。
- 按键：`Enter`、`Shift+Enter`、`Tab`。
- 焦点：输入框有无障碍名称，字符计数作为其说明，在长度超过上限的 80% 后显示。跨过阈值时，状态行会在屏幕阅读器空闲时播报。文件被拒绝时会触发 role=alert 通知。等待回复时按 Enter，提示会说明无法发送的原因；如果已启用队列，则说明消息将在当前回复结束后发送。点击“停止等待”会将焦点移回输入框。

### 最简标记

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### 源码

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-composer`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## 另请参阅

- [聊天消息](/zh-hans/sets/chat/chat-message/) — 消息流中的单条消息。
- [聊天窗口](/zh-hans/sets/chat/chat-window/) — 通过宿主端口连接应用的完整聊天窗口。
- [消息流](/zh-hans/smart/content/list-feed/) — 容纳聊天消息的消息流组件。
