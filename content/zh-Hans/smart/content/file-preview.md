---
title: "文件预览"
description: "以单行展示选中或附加文件的名称、大小、预览，以及下载和移除按钮。"
---

# 文件预览

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

文件预览显示一个已选择或已附加的文件，包括图标或缩略图、文件名、大小，以及下载和删除两个按钮。选择和上传文件请使用[文件上传](/zh-hans/smart/forms/file-upload/)。

纯类名版本见[文件预览](/zh-hans/components/content/file-preview/)。此元素基于该组件的类实现，这些类也可用于不使用 JavaScript 的静态标记。

## 示例

:::example {id="smart-components/file-preview/overview" label="文件列表" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## 标记

每行需要一个文件名和文件大小：

```html
<sf-file-preview file-name="季度报告.pdf" file-size="1,2 MB"></sf-file-preview>
```

`file-name` 是显示的文件名，`file-size` 是已格式化的大小（如“1.2 MB”），组件不会自行计算。通过 `href` 指定文件下载地址。左侧显示 `icon` 指定的图标（默认 `description`）或缩略图。

## 变体

### 缩略图

`kind`, `mime-type`, `image-url` · [参考](#属性)

`kind` 决定应位于左侧：

- `auto`：如果 `mime-type` 以 `image/` 开头，或地址（依次检查 `image-url`、`href`、文件名）以图片扩展名结尾，则显示缩略图，否则显示图标；
- `image`：始终使用 `image-url` 显示缩略图，未提供时使用 `href`；
- `icon` — 始终是徽标。

如果地址没有扩展名，例如 `data:` URL 或存储服务地址，请显式指定 `kind="image"`。

:::example {id="smart-components/file-preview/thumbnail" label="缩略图"}
:::

### 表面样式

`surface` · [参考](#属性)

`surface` 为行添加背景，适用于在列表外单独显示的文件。

:::example {id="smart-components/file-preview/surface" label="表面样式"}
:::

### 操作

`download-action`, `remove-action`, `actions` · [参考](#属性)

`download-action="false"` 或 `remove-action="false"` 可隐藏对应按钮，`actions="false"` 隐藏两个按钮。

:::example {id="smart-components/file-preview/actions" label="操作"}
:::

### 紧凑模式

`compact` · [参考](#属性)

`compact` 仅保留行首与列表行等高的小方块，其中显示图像或文件扩展名，适用于表格单元格中的文件。

:::example {id="smart-components/file-preview/compact" label="紧凑模式"}
:::

## 状态

### 禁用

`disabled` · [参考](#属性)

`disabled` 关闭按钮。

:::example {id="smart-components/file-preview/state-disabled" label="不可用的文件"}
:::

## 行为

### 下载和移除

点击按钮会发出可冒泡、可取消的事件：`sf-file-preview-download` 或 `sf-file-preview-detach`。`event.detail` 包含以下内容：

| 字段 | 内容 |
| :--- | :--- |
| `action` | `download` 或 `remove` |
| `value` | 文件数据：`fileName`、`fileSize`、`icon`、`href`、`type`、`mimeType`、`imageUrl`、`target`。 |

下载事件未被取消且已设置 `href` 时，组件会自行访问该地址。启用 `download`（默认）时，浏览器以 `file-name` 指定的名称保存文件；设置 `download="false"` 时，在 `target` 指定的窗口中打开（默认 `_blank`）。删除事件仅表达意图，应用在确认删除后才移除该行。

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

示例中的“服务器”在半秒后确认删除，此时该行才会消失。页面会拦截下载事件并显示文件名。

:::example {id="smart-components/file-preview/remove" label="服务器响应后移除" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### 文件数据

`getValue()` 返回的数据与 `event.detail.value` 相同。

## 无障碍

- 行中有按钮时，整行是一个以文件名命名的组（`role="group"`）；可用 `aria-label` 替换该名称。
- 在俄语页面上，按钮使用“下载文件”和“删除文件”的俄语标签，其他页面默认使用“Download file”和“Remove file”。多个文件会使用相同的按钮名；请像示例一样，通过 `download-label` 和 `remove-label` 提供包含文件名的本地化标签。
- 图标和缩略图均为装饰性内容，文件名称由可见文本提供。
- 删除文件行后，请将焦点移至相邻文件或文件选择控件，因为被移除的按钮无法继续保有焦点。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `file-name` | 字符串 | `File` | — | 文件名用作行标题、无障碍名称以及下载时的文件名。 |
| `file-size` | 字符串 | 空 | — | 文件大小可以是字节数（如 2457600）。核心格式化器按页面语言和单位显示大小（如 2.3 MB），朗读时使用单位全称（如“2.3 兆字节”）。应用已格式化的文本（如 12 KB）按原样显示。 |
| `file-date` | 字符串 | 空 | — | 页面可提供文件日期（ISO 8601、2026-11-12 或时间戳）。日期按页面语言显示在类型和大小之后（如“11 月 12 日”），非当年日期还会显示年份（C149 (7)）。留空时不显示日期。 |
| `icon` | 字符串 | `description` | — | 没有图片时在边框内显示的图标（Material Symbols 名称）。未指定时根据 mime-type 选择文件类型图标，其次检查文件扩展名（PDF、表格、演示文稿、压缩包等各有图标），最后使用 description。 |
| `href` | 字符串 | 空 | — | 文件地址。文件名将成为链接，在当前标签页下载文件；关闭 download 时则在 target 中打开。下载操作也使用此地址。留空时文件名为普通文本，下载操作无效。 |
| `kind` | 字符串 | `auto` | `auto`, `icon`, `image` | 指定预览内容：图标、图像本身，或根据文件类型自动选择。 |
| `mime-type` | 字符串 | 空 | — | 文件的 MIME 类型，供 kind="auto" 区分图片和其他文件。 |
| `image-url` | 字符串 | 空 | — | 可为任何文件指定预览图（C149 (4)），例如服务器生成的照片缩略图、PDF 首页或视频帧；组件本身不会渲染 PDF。非图片文件在预览图一角显示类型图标，视频还会显示播放标记和时长。留空时图片文件使用自身的 `href`。 |
| `duration` | 字符串 | 空 | — | 视频时长。秒数（如 84）显示为 1:24，位于图片角部播放标记旁边；传入文本则按原样显示（C149 (4)）。 |
| `surface` | 是/否 | 否 | — | 将行显示为独立的带底色区块，边框周围采用尺寸级别 3 的控件高度（桌面 56，手机 52）。 |
| `appearance` | 字符串 | `row` | `row`, `chip`, `tile` | 外观（C149 (1)）。规范已将 `view` 用于其他目的，因此使用 `appearance`，与 sf-confirm 的 `inline \| card \| window` 一致。`row` 用于记录和列表：48 像素的预览区，文件名最多两行，其下方为“类型 · 大小 · 日期”，行末为操作。`chip` 用于消息附件：高 48，最大宽度 `--sf-f8`（288），预览区为 32，单行文件名，下方显示类型和大小，操作只保留“×”。`tile` 用于媒体库：顶部是 4:3 图片，下面是单行文件名、详情和按钮。`compact` 仍用于表格单元格中的紧凑预览。 |
| `download` | 是/否 | 是 | — | true（默认）表示下载操作在当前标签页中以 file-name 指定的名称保存文件。false 表示改为在 target 中打开，未设置 target 时在当前标签页打开。 |
| `target` | 字符串 | 空 | — | 关闭 download 时打开文件的目标，也是文件名链接的目标。留空（默认）时在当前标签页打开。_blank 会打开新标签页，并在操作旁显示新标签页图标。 |
| `actions` | 是/否 | 是 | — | 显示行末操作按钮；是否提供下载和删除分别由 download-action 和 remove-action 决定。 |
| `download-action` | 是/否 | 是 | — | 显示“下载”操作在操作列表中。 |
| `remove-action` | 是/否 | 是 | — | 显示移除操作，向页面发出解除文件关联的请求（`detach` 事件）。“×”按钮“移除<文件名>”立即从草稿或表单字段移除文件，页面在通知中提供“撤销”（C25）。设置 `stored` 后，垃圾桶按钮“删除<文件名>”会先请求确认（C149 (8)）。 |
| `stored` | 是/否 | 否 | — | 表示已保存的文件（媒体库）。垃圾桶按钮“删除<文件名>”先在行内询问“删除‘<文件名>’？”（sf-confirm，危险操作）。只有确认后才请求页面删除文件（`detach` 事件的 `action` 为 `delete`）。未启用时使用“×”按钮“移除<文件名>”，立即执行（C149 (8)、C25）。 |
| `disabled` | 是/否 | 否 | — | 禁用该行。操作不响应，整行显示为禁用状态。 |
| `state` | 字符串 | `ready` | `ready`, `uploading`, `error` | 文件状态遵循上传组件的行状态（C81）。`ready` 时，文件名是链接，下方显示大小，可下载或移除。`uploading` 时，文件名为纯文本，下方显示进度条，末端为百分比（`value`；无值时显示不定进度），并设置 `aria-busy`。此时保留移除操作，由宿主取消上传，隐藏下载。`error` 时，文件名为纯文本，下方用错误色显示“上传失败”和 `error-text`。行末保留移除与“重试”（事件 `retry`），重试按钮与其他按钮等大。行宽小于容器档位 g2 时只显示图标，无障碍名称为“重试<文件名>”，提示为“重试”（C260）。 |
| `value` | 数值 | — | 从 0；到 100 | 上传期间已发送的百分比（限制在 0–100），以带百分比的进度条显示。未提供时显示不定进度条。 |
| `error-text` | 字符串 | 空 | — | 上传失败的原因，显示在错误行（state 为 error）的“加载失败：”之后。 |
| `download-label` | 字符串 | — | — | 留空时按页面语言生成含文件名的标签，例如“下载报告.pdf”。 |
| `remove-label` | 字符串 | — | — | 留空时按页面语言生成含文件名的标签，例如“移除报告.pdf”；已保存的文件使用“删除报告.pdf”（C51、C149 (8)）。 |
| `compact` | 是/否 | 否 | — | 仅显示与列表行等高的行首图块，内含图像或文件扩展名，适用于表格单元格中的文件。 |
| `aria-label` | 字符串 | 空 | — | 留空时使用页面语言的默认文本（英文为“File”）。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 行为 |
| :--- | :--- | :--- |
| `getValue()` | 对象 | 返回当前文件的标识符及其显示值。 |
| `setOpen()` | 对象 | 无论设置为何值，操作都保持可见。 |
| `toggleOpen()` | 对象 | 无论设置为何值，操作都保持可见。 |
| `onDownload()` | 对象 | 注册下载事件的处理程序。 |
| `onRemove()` | 对象 | 注册删除事件的处理程序。 |

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | 用户在加载失败的行中点击“重试”后，应用重新发送文件并设置 state。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-file-preview>`，契约 `smart.file-preview`，版本 `1.6.1` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为组；须提供标签或 `aria-label`。可用按键为 `Tab`、`Enter`、`空格`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-preview` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-preview` |

## 另请参阅

- [文件预览](/zh-hans/components/content/file-preview/) — 通过 CSS 类构建同样的行。
- [文件上传](/zh-hans/smart/forms/file-upload/) — 选择和上传文件。
