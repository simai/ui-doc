---
title: "正在上传文件"
description: "提供选择或拖放文件并显示其列表、传输进度和传输错误。"
---

# 正在上传文件

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

加载文件可选择系统窗口中的文件或拖放文件，并显示所选文件的列表，包含进度和传输状态。应用程序本身负责发送和验证文件。

使用 CSS 类的版本见[文件上传](/zh-hans/components/forms/file-upload/): `<sf-file-upload>` 从属性中收集其标记。

## 示例

:::example {id="smart-components/file-upload/overview" label="效果" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## 标记

为上传区域设置描述其操作的无障碍名称：

```html
<sf-file-upload aria-label="选择文档"></sf-file-upload>
```

邀请文本不提供名称，因此始终 `aria-label` 设置。缺少文本属性时，组件会以页面语言编写邀请文本。

## 变体

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 选择尺寸刻度等级：`1/2`、`1` 或 `2`。区域和文件行会一起变化。

:::example {id="components/file-upload/smart-sizes" label="1/2、1 和 2 三种尺寸"}
:::

### 区域组成

`link-text`、`text`、`supporting-text` · [属性参考](#属性)

`link-text` 是区域内的链接文字（“选择文件”）；`text` 是同一行中**链接之后**的文字（“或将其拖放到此处”）。它不会替代 `link-text`。若在 `text` 中重复整个提示，就会与链接文字并排显示。`supporting-text` 是提示下方的说明；省略时组件显示 `formats`，若也未设置 `formats`，则从 `accept` 生成格式列表。两者均未设置时，组件无法判断可用格式，因此省略该行。`icon` 更改区域图标，默认使用中性的 `upload_file`。

:::example {id="smart-components/file-upload/composition" label="区域组成"}
:::

### 一个或多个文件

`accept`、`multiple` · [属性参考](#属性)

系统文件选择器按 `accept` 筛选文件类型。拖入文件时也使用此规则，并通过 `sf-file-upload-rejected` 事件报告未接受的文件。应用和服务器仍需验证文件大小和内容。启用 `multiple` 后，新选的文件会追加到列表，重复项会被跳过。单选模式下，新接受的文件会替换之前的文件。

:::example {id="components/file-upload/smart-selection" label="PDF 和 Word"}
:::

### 限制

`max-files`、`max-size`、`max-total-size`、`required` · [属性参考](#属性)

`max-files` 限制文件总数，`max-size` 限制单个文件大小，`max-total-size` 限制所有文件大小之和。大小以字节为单位，`0` 表示不限制。不满足条件的文件不会添加，原因显示在字段下方。`required` 在未选择文件时阻止提交，并提示“请添加文件”；设置 `multiple` 时提示“请至少添加一个文件”。请在字段说明中注明限制，方便用户选择。

:::example {id="smart-components/file-upload/limits" label="最多 3 个文件，每个不超过 5 MB" log="sf-file-upload-rejected" log_open=false}
:::

### 外观

`root-class` 添加了工具区 SIMAI Framework — 表面，边距，圆角 — 没有自己样式。

:::example {id="components/file-upload/smart-customization" label="外观"}
:::

## 状态

应用通过 `setItems()` 为列表中的每个文件设置条目的 `state`。

### 上传

`state: 'process'` 显示进度条，通过 0 到 100 的 `progress` 指定进度。

:::example {id="smart-components/file-upload/state-process" label="文件在传输中"}
:::

### 已上传

`state: 'done'` 显示完成标记。

:::example {id="smart-components/file-upload/state-done" label="已传递的文件"}
:::

### 错误

`state: 'error'` 显示单独一行错误颜色的错误原因 — “未加载：…” 来自 `errorMessage` — 以及带有文件名的「重试」按钮。

:::example {id="smart-components/file-upload/state-error" label="带有传输错误的文件"}
:::

### 禁用

`disabled` · [属性参考](#属性)

`disabled` 关闭选择和拖动，从顺序中移除区域 `Tab` 并禁用行中的按钮；列表保持不变。

:::example {id="components/file-upload/smart-disabled" label="不可访问区域"}
:::

## 行为

### 上传与文件状态

用户选择文件后触发 `sf-file-upload-attach`。`event.detail.files` 是文件条目数组；`event.detail.source` 为 `input`（系统选择器）或 `drop`（拖放）。每个条目的 `file` 为已选的 `File` 对象，`name` 和 `fileSize` 用于显示名称和大小，`progress` 为 0 至 100，`state` 表示状态，可进入 `process`、`done` 或 `error`。`getItems()` 返回当前列表。仅通过系统选择器选取文件时才会冒泡原生 `change`。监听 `sf-file-upload-attach` 可覆盖两种来源。

应用通过 `setItems()` 更新传输进度。出现错误时设置 `state: 'error'`，并将原因写入 `errorMessage`。文件进入 `done` 时触发 `sf-file-upload-completed`，进入 `error` 时触发 `sf-file-upload-failed`，所有文件均为 `done` 时触发 `sf-file-upload-finished`。事件通过对比新旧列表得出，因此应向 `setItems()` 传入新对象，避免就地修改原对象。

:::example {id="components/file-upload/smart-states" label="三个文件在传输中"}
:::

### 列表项

列表条目是普通对象。`getItems()` 返回这些对象，`setItems()` 接受它们。各条目事件使用 `event.detail.item` 提供当前条目，并给出其 `index` 及完整的 `items`。用户选择文件时，组件自动构建这些条目并在每项中保留对应的 `File` 对象。

| 键 | 值 |
|:---|:---|
| `id` | 条目在多次 `setItems()` 调用之间使用的稳定标识，用于识别状态变化并触发 `sf-file-upload-failed`、`sf-file-upload-completed` 和 `sf-file-upload-finished`。选中文件使用 `<文件名>-<大小>-<lastModified>`。没有 `id` 时根据文件对象或名称与位置识别。 |
| `name`（或 `fileName`） | 行中显示的文件名。两个键均省略时显示 `File`。 |
| `fileSize`（或 `sizeText`） | 当条目没有 `File` 或以字节为单位的 `size` 时，可提供已格式化的大小（如“348 KB”）。若有 `File` 或 `size`，文件行会按页面语言和单位自行格式化字节数。 |
| `progress` | 从 0 到 100：小数会被保留，超出边界值会被压向边界。`null` — 比例尚不知晓，条形没有数字。100 不会将元素转换为 `done`。 |
| `state`（或 `status`） | `ready` 表示已选择但尚未发送，不显示进度条；`process` 显示进度条；`done` 显示完成标记；`error` 显示原因和重试按钮。通过选择器或拖入添加的文件从 `ready` 开始，由应用或 `uploader` 切换至 `process`。 |
| `errorMessage`（或 `error`） | 文件处于 `error` 状态的原因。以错误色在独立行显示“上传失败：…”。 |
| `retryText` | 基于 CSS 类的文件行中，重试按钮的标签。Smart 组件行会显示“重试”并附加文件名。 |
| `icon` | 基于 CSS 类的文件行图标。Smart 组件行由 `sf-file-preview` 根据文件类型选择图标。 |
| `imageUrl` | 文件的行图片：缩略图、视频帧、PDF页面。所选照片可单独显示，也可不显示。 |
| `stored` | `true` 表示文件已保存。移除将删除该文件，因此点击带文件名的“删除”按钮时会先要求确认。 |
| `href` | 已上传文件（`done`）的地址。文件名将成为链接，可从文件行下载。 |
| `file` | 同一个对象 `File` 用于应用程序传递。组件不会读取它。 |

明确设置 `state` 和 `progress`，在每个传递到 `setItems()` 的元素中。服务器端的传递、进度和验证仍由
由应用负责。在上传过程中，通过 `setItems()` 更新 `progress` 和 `state`，以反映实际
上传。

### 移除与重试

文件行的按钮可移除文件或重试失败的传输。组件触发 `sf-file-upload-detach` 和 `sf-file-upload-retry`，事件包含 `detail.item`、`detail.index` 和 `detail.items`。重试会将文件切换为 `process`，重新开始计算进度。实际请求由应用负责取消或重试。通过代码调用 `removeItem({index})` 和 `clear()` 可从列表移除文件，不触发事件。

### 在元素注册前监听事件

加载器完成自定义元素注册后，才能使用 `onFileAdd()` 等 `on…()` 方法。在尚未注册的 `<sf-file-upload>` 上调用会产生 `… is not a function` 错误。以下两种方式均可使用：

```js
// 1. 事件：它不需要方法，并从元素触发。
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. 等待注册，然后调用方法。
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

每添加一个文件触发一次 `sf-file-upload-attached`，整个选择操作只触发一次 `sf-file-upload-attach`。各方法分别对应 `sf-file-upload-attached`、`sf-file-upload-failed`、`sf-file-upload-completed`、`sf-file-upload-detach`、`sf-file-upload-retry` 和 `sf-file-upload-finished`。

### 发送文件

设置 `name` 后，组件会以该名称向表单的 `FormData` 中逐项添加文件。本地文件对应 `File` 对象，已保存的文件对应标识符。禁用或未命名的字段不提交任何条目。如需在选中文件后立即上传，请提供 `uploader` 函数。以下示例假设服务器返回的 JSON 包含 `id` 字段。

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('服务器未接受此文件');
  const {id} = await response.json();
  return {value: id};
};
```

### 在浏览器中本地导入

文件保存在 IndexedDB 中，而组件显示每项 
发生：选择、检查、保存和出错后的重新尝试。

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → 元素

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
upload.setItems([...items.values()]); // 更新进度条
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('文件超过 5 MB');
await put(item.id, item.file); // 写入 IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

原因来自 `errorMessage` 位于文件名称行下，而“重新发送”按钮会命名文件：人阅读了失败原因，并点击“重新发送”，以再次发送同一文件。

示例所在的文档框架中没有 IndexedDB，因此 `put()` 将文件保存在内存中，其余行为与上述代码相同。打开“存储空间已满”，选择文件，然后关闭开关并点击“重试”。

:::example {id="smart-components/file-upload/browser-import" label="无服务器导入" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## 无障碍

- 上传区域是一个按钮，在 `Tab` 顺序中占一个停靠点。按 `Enter` 或 `Space` 打开系统文件选择器。请设置描述操作的 `aria-label`，例如“选择文档”；提示文字本身不能提供无障碍名称。
- 删除和重复行中的按钮——是具有自身可访问名称的普通按钮；对于不可访问的组件，它们被禁用。
- 也可用键盘打开系统文件选择器并选取文件。
- 通过文本通知传输完成，例如在 `aria-live` 区域——行内图标更改不会被通知。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `name` | 字符串 | 空 | — | 表单中的名称，用于发送文件：根据文件选择——选择的文件的保存 id（值）（value）被发送。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段档位与 sf-input 相同（`1/3`、`1/2`、`1`、`2`、`3`）。区域文字使用当前档位，内边距和间距按间距标尺设置，标签、帮助标记和拒绝文件提示小一档。文件行沿用文件组件的三个尺寸档位（字段 `1/3` 对应 `1/2`，字段 `3` 对应 `2`）。 |
| `label` | 字符串 | 空 | — | 区域上方的可见标签。与其他字段一样（C153 (1)），使用正文色，文字比区域内文字小一档。页面未指定 `aria-label` 时以该标签命名区域。设置 `required` 时显示与标签同色的“*”。留空时不显示标签行。 |
| `help` | 字符串 | 空 | — | 标签后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)）。与标签一样，比区域正文小一档，标签行高度保持不变。无障碍名称包含主题，例如“了解更多：<标签>”。没有标签或说明时不显示。 |
| `icon` | 字符串 | `upload_file` | — | — |
| `link-text` | 字符串 | — | — | 留空时使用页面语言的默认文字（英语为“Click to upload”）。 |
| `text` | 字符串 | — | — | — |
| `formats` | 字符串 | 空 | — | 格式字符串生效。如果未指定，则从 `accept` 输出；为空，如果既未指定格式也未指定其他：组件不声明它不知道的格式。 |
| `supporting-text` | 字符串 | 空 | — | 辅助行；默认值来自 formats。 |
| `accept` | 字符串 | 空 | — | — |
| `multiple` | 布尔值 | 否 | — | — |
| `max-size` | 数值 | `0` | — | 最大的文件大小，单位为字节；0 — 无限制。文件过大将不会被添加，详情请参见（原因 size）区域。 |
| `min-size` | 数值 | `0` | — | 以字节为单位的最小文件大小；0 — 无限制（原因 min-size）。空文件永远不会被添加（原因 empty）。 |
| `max-files` | 数值 | `0` | — | 最多能容纳多少个文件的区域；0 — 无限制（原因 count）。单个文件的区域只容纳一个文件，并替换它。 |
| `max-total-size` | 数值 | `0` | — | 列表中所有文件的总大小（以字节为单位）；0 — 无限制（原因 total）。 |
| `disabled` | 布尔值 | 否 | — | — |
| `required` | 布尔值 | 否 | — | 没有文件表单不会被提交：value-missing “添加文件”（当为 multiple 时——“至少添加一个文件”），浏览器会在该区域显示。 |
| `invalid` | 布尔值 | 否 | — | 显示的错误状态：拖动区域以错误颜色的虚线边框。 |
| `error-message` | 字符串 | 空 | — | 字段处于错误状态时，在下方用错误颜色显示原因，与同系列字段（`sf-input`、`sf-input-choice`）保持一致。这段文字是原生控件的无障碍描述。未设置 `invalid` 时不显示。 |
| `aria-label` | 字符串 | 空 | — | — |
| `items` | 列表 | `[]` | — | 文件及其上传状态。选择或拖入文件时，每个文件进入 ready（已选择但未发送）。应用或上传函数将其切换到 process，使用 0–100 的 progress 报告进度，最终进入 done 或 error。每个 process 条目对应一个传输。 |
| `uploader` | 对象 | `null` | — | 页面提供的上传函数，仅作为元素属性设置。异步函数 (file, {signal, onProgress, item}) 返回已保存的值（{value, href} 或 id）。设置后，组件上传每个 ready 文件或待重试文件，并维护状态行：process 使用 onProgress(done, total) 的进度，done 包含已保存值，error 显示抛出的错误消息及原因。“删除”通过 signal 中止传输。没有该函数时，应用通过 items 管理各行并响应 retry。 |
| `value` | 列表 | `[]` | — | 表单接收的文件，格式与 sf-input-image 相同。随表单提交的新选文件为 {label, mime, size, file}，已保存文件为 {value, label, mime, size, href}。提供初始值后，已保存文件显示为完成行。HTML 特性接受 JSON 列表或逗号分隔的地址。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `removeItem(args: object)` | 对象 | 从列表中移除指定索引的条目。索引越界时不执行操作。返回元素本身。 |
| `clear()` | 对象 | 清空列表并返回元素本身。 |
| `getItems()` | 列表：对象 | 以条目对象表示的文件列表。 |
| `setItems(items: array)` | 对象 | 用这些项目（name, fileSize, state, progress, errorMessage）替换列表。返回元素本身。 |
| `setState(state: object)` | 对象 | 同时应用多个输入参数（size, icon, linkText, text, formats, supportingText, accept, multiple, disabled, items）。返回元素本身。 |
| `onFileAdd(handler: function, options?: object)` | 对象 | 订阅 sf-file-upload-attached；事件处理器接收到事件。返回元素本身。 |
| `onFileError(handler: function, options?: object)` | 对象 | 订阅 sf-file-upload-failed；事件处理器接收事件。返回元素本身。 |
| `onFileComplete(handler: function, options?: object)` | 对象 | 订阅 sf-file-upload-completed；事件处理器接收到事件。返回元素本身。 |
| `onFileRemove(handler: function, options?: object)` | 对象 | 订阅 sf-file-upload-detach；事件处理器接收到事件。返回元素本身。 |
| `onFileRetry(handler: function, options?: object)` | 对象 | 订阅 sf-file-upload-retry；事件处理器接收事件。返回元素本身。 |
| `onComplete(handler: function, options?: object)` | 对象 | 订阅 sf-file-upload-finished；事件处理器接收到事件。返回元素本身。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ files: array, source: "input" \| "drop" }` | 文件已选择 — 通过选择窗口或拖放（此时在 `detail` 中有 `files` 和 `source: 'drop'`）；表单会识别这两种情况。 |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | 已选择文件用于上传。 |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | 文件已加入列表。 |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | 文件已从列表中移除。 |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | 报告被拒绝的文件及各自的原因和提示，包括类型不在 accept 中（选择或拖放时均检查）、向单文件区域添加第二个文件，以及重复添加列表中已有的文件。相同提示也显示在区域下方。旧事件名 sf-file-upload:reject 在 2026-12-01 之前仍携带相同的 detail。 |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | 上传失败的文件再次发送时触发。文件行恢复传输状态，在收到进度之前，progress 为 null，显示不带百分比的进度条。设置了上传函数时会自动重传，否则由页面响应事件。旧事件名 sf-file-upload:retry 在 2026-12-01 之前仍携带相同的 detail。 |
| `sf-file-upload-begun` | `{ id: any, item: object }` | 记录已进入 process — 已选择、拖动或重新发送：开始其加载流。 |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | 应用更新了 process 状态条目的进度：`{id, done, total}`，其中 total 为 100。 |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | 文件已上传。 |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | 文件未上传。 |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | 处于 process 状态的条目被用户或应用移除，表示传输已结束但未完成。 |
| `sf-file-upload-finished` | `{ items: array }` | 所有文件已处理。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-file-upload>`，契约 `smart.file-upload` 版本 `1.6.5` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作按钮。建议提供标签或 `aria-label`，支持 `Tab`、`Enter` 和空格键。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-upload` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-upload` |

## 另请参阅

- [图片字段](/zh-hans/smart/forms/image-field/) — 一张带缩略图的图片。
- [使用 CSS 类的文件上传](/zh-hans/components/forms/file-upload/) — 以静态标记实现相同的上传区域。
- 示例方案：[带进度的文件上传](/zh-hans/recipes/progress/file-upload-progress/)
