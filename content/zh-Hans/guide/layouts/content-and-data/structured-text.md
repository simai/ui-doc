---
title: "结构化文本"
description: "标题和段落的文字以文本片段和链接组成的小型树保存。"
---

# 结构化文本

标题和段落使用以下节点构成的小型树保存，无需存储 HTML 字符串：

- 文本片段 `{"type": "text", "value": "…"}`，可选标记 `marks` 支持 `strong`、`em`、`code` 和 `strike`。
- 段落内换行 `{"type": "break"}`，支持相同的可选 `marks`。
- 链接 `{"type": "link", "href": "…", "children": [...]}`，其中只允许文本片段和换行。
- 内嵌组件 `{"type": "component", "name": "…", "props": {…}}`，详见下文。

下面的段落包含一个以粗体显示的链接：

```json
{"id": "lead", "type": "content.paragraph", "data": {"content": [
  {"type": "text", "value": "打开"},
  {"type": "link", "href": "/catalog/",
   "children": [{"type": "text", "value": "目录", "marks": ["strong"]}]}
]}}
```

内置渲染器输出以下 HTML：

```html
<p data-sf-composition-id="lead">打开<a href="/catalog/"><strong>目录</strong></a></p>
```

- 标记渲染为 `<strong>`、`<em>`、`<code>` 和 `<s>`，换行渲染为 `<br>`。多个标记依次嵌套，第一个位于最内层。因此 `"marks": ["strong", "code"]` 生成 `<code><strong>…</strong></code>`。
- 链接渲染为 `<a href="…">`，不附加类或其他属性。
- 未设置参数的标题和段落使用默认排版和页面 CSS，不附加外观类。只有 `align`、`hidden` 参数以及段落的 `lead`、`muted` 修饰项会添加工具类，见[内置类型](/zh-hans/guide/layouts/introduction/levels/#内置类型)。

框架在输出时转义文字，因此编辑器无需接受任意 HTML。

链接地址规则：

- 允许 `http`、`https`、`mailto`、`tel`、根路径和相对路径（`/`、`./`、`../`），以及 `#` 锚点。
- 其余地址均以 `unsafe_url` 拒绝。

不接受可执行协议、文件协议、`//host` 形式的地址或包含反斜杠的地址。

结构化文本适用于由用户、CMS 或 AI 编辑的标题和段落。HTML 只是渲染结果，不用作源数据。

## 内嵌组件

从核心 1.10 起，文本可包含内嵌组件 `{"type": "component", "name": "…", "props": {…}}`。名称限于 `badge`、`kbd`、`icon` 和 `button`，`props` 只接受该组件已声明的设置：

- `badge` — `text`, `icon`, `appearance`, `scheme`, `status`, `size`, `compact`;
- `kbd`：`text`（必填）。
- `icon`：`icon`（必填）、`label`、`size`、`filled`。
- `button` — `text`, `icon`, `appearance`, `scheme`, `size`.

```json
{"type": "text", "value": "按"},
{"type": "component", "name": "kbd", "props": {"text": "Enter"}}
```

组件渲染为相应元素（`<sf-badge>`、`<kbd>`、`<sf-icon>`、`<sf-button>`）。设置值像普通文本一样转义，不能作为标记或处理函数执行。文档校验会拒绝带标记的组件、链接内的组件、列表之外的名称，以及未声明或类型不符的设置。

就地编辑时，组件占一个光标位置：不能在其内部编辑，方向键跳过整个组件，Backspace 和 Delete 将其整体删除。无法识别的记录（例如来自更新版本的来源）在编辑过程中保持原样，保存时由文档校验报告问题。

## 长文档

结构化文本模型包括文本片段、链接和内嵌组件。包含列表、表格和提示的长文档可在[内容块](/zh-hans/guide/layouts/content-and-data/content-types/)的基础上，通过[页面编辑器](/zh-hans/sets/editor/editor/)编排。
