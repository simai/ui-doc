---
title: "文本迁移、修改与历史"
description: "如何在 Document 与 Markdown、Editor.js 之间相互转换，用纯操作修改它并撤销修改。"
---

# 文本迁移、修改与历史

[Editor.js](https://editorjs.io) 是第三方开源块编辑器，不属于 SIMAI Framework。`fromEditorJs` 和 `toEditorJs` 在其 JSON 格式与 SIMAI 组合之间相互转换。

组合的 Document 可以从 Markdown 或 Editor.js 输出中获取并写回，可以用纯操作修改并撤销修改。这些部分位于 `ui` 分发包中主模块旁（`distr/core/js/composition/`），各自是独立的 ESM 模块；它们不在 `SF.Composition` 中，需要按地址引入：

| 模块 | 内容 |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`、`toMarkdown`：Markdown 与 Document 相互转换 |
| `editorjs.mjs` | `fromEditorJs`、`toEditorJs`：Editor.js 输出与 Document 相互转换 |
| `operations.mjs` | 编辑操作和会话 `createSession` |
| `history.mjs` | 编辑历史 `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## 损失

任何转换都不会静默丢失数据。每个转换都返回 `{value, losses}`：`value` 是结果，`losses` 是另一方无法记录的内容列表。一项损失为 `{code, path, what}`，其中 `path` 是在 Document 中的位置（`$.root.slots.default[2]`）：

| `code` | 何时出现 |
|:---|:---|
| `not_expressible` | 另一方没有存放它的位置：块标识符、样式、在该格式中没有写法的类型 |
| `form_normalized` | 源以其他方式写了相同内容（用 `*` 的列表、多余的空行）；写回时使用统一形式 |
| `docara_alert_title_required` | 没有标题的 `content.alert`：Docara 要求标题，转换不会自行编造 |
| `foreign_hash_mismatch` | `content.foreign` 块的指纹与源不一致；此类块不会被写出 |

## Markdown

`fromMarkdown(text, {id})` 读取 Docara 形式的 Markdown：带 GFM 表格和删除线的 CommonMark，以及 Docara 指令（`:::alert {type=warning}`、`:kbd[K]`）。`toMarkdown(document, {ids})` 将 Document 或单个节点（一个文本字段）输出回去。两个函数都是异步的。

```js
const {value: document, losses} = await fromMarkdown(
  '# 新闻\n\n第一个*段落*带有[链接](https://example.com)。\n\n* 项目\n* 第二项\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# 新闻\n\n第一个*段落*带有[链接](https://example.com)。\n\n- 项目\n- 第二项\n'
```

Markdown 是 Document 的投影，而不是交换格式：其中不记录块标识符（损失 `not_expressible`），`{ids: true}` 只在指令块上写出它们（`{#id}`）。Docara 的名称会转换为 SIMAI Framework 的名称：`content.alert` 的 `type` ↔ `status`，`variant` ↔ `appearance`，`clear` 表示无状态，`danger` ↔ `error`，第一个标题 ↔ `data.title`。

Document 无法精确保存的 Markdown 块会以 `content.foreign` 连同其原始字节一起保存。因此，从 `fromMarkdown` 返回且没有 `form_normalized` 损失的文本，会以相同字节输出回去。

## Editor.js

`fromEditorJs(output, {id})` 接受 Editor.js 输出（`{blocks}`），`toEditorJs(document)` 返回该输出。两个函数都是异步的。

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: '你好，<b>世界</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: '购买', checked: true}]}},
]}, {id: 'post'});
// p1 为 content.paragraph，x1 为 content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// 两个块都按原样返回，id 不变
```

- 标准工具 `paragraph`、`header`、`list`、`quote`、`code`、`delimiter`、`table`、`image`、`warning`、`raw` 会变为内容类型。
- 只有当标准工具能连同标识符一起原样返回某个 Document 节点时，该节点才会写入该标准工具。否则它会写入工具 `sf-<type>`（类型名去掉 `content.`），其数据就是节点本身。这样，Document → Editor.js → Document 的往返会得到相同的结果。
- 任何其他 Editor.js 块都以 `content.foreign` 保存，并以相同的值返回。
- 块文本中可识别 `b`、`strong`、`i`、`em`、`s`、`strike`、`del`、`code`、`a href`、`br` 以及 HTML 实体。其他标签保留其文本，并记入损失。

## 外部块 `content.foreign`

`content.foreign` 保存转换无法解析的内容：`data.source` 表示块的来源（`markdown`、`editorjs`），`data.raw` 是字符串形式的源，`data.hash` 是其指纹（`sha256:…`）。只有当指纹与 `raw` 一致时，块才会被写回；被修改的块不会写出，并作为 `foreign_hash_mismatch` 记入损失。来自其他来源的块以工具 `sf-foreign` 写入 Editor.js。

在编辑器中，外部块是一个孤岛：它只能整体移动、复制和删除，内部没有光标和格式设置。

## 编辑操作

`operations.mjs` 用纯函数修改 Document。编辑器状态为 `{document, selection}`，其中 `selection` 为 `{block, text}`：所选块和光标在文本字段中的位置（`{id, key, offset}`）。操作接受一个状态并返回新状态 `{ok: true, state}`，或返回拒绝 `{ok: false, reason}`；旧状态永远不会改变。

| 操作 | 作用 |
|:---|:---|
| `select(state, id, key, offset)` | 选择块或将光标放入字段 |
| `setText(state, id, key, content)` | 替换字段文本 |
| `insertBreak(state, id, key, offset)` | 在文本中换行 |
| `toggleMark(state, id, key, start, end, mark)` | 开启或关闭文本标记（`strong`、`em`、…） |
| `setLink(state, id, key, start, end, href)` | 设置或移除链接 |
| `splitBlock(state, id, offset)` | 在光标处拆分文本块 |
| `joinBack(state, id)` | 将块合并到前一个块 |
| `setBlockType(state, id, type, {level})` | 将段落改为标题或反之 |
| `insertNode(state, node, place)` | 插入节点 |
| `removeNode(state, id)` | 删除节点 |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | 将节点移到其他位置或相邻位置 |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | 复制、剪切和粘贴节点 |
| `duplicateNode(state, id)` | 在旁边复制节点 |

每个操作的最后一个可选参数是上下文：`registry`（类型注册表，默认为内置类型）、`lockOf(id)` 和 `placeLock(parentId)`（用户不能修改的节点和位置）、`idPrefix`（新标识符的开头）。带说明的拒绝原因见 `REFUSALS`：`place`（该位置不接受此类型或已满）、`required`（该位置剩余数量将少于最小值）、`island`（孤岛只能整体修改）、`would-lose`（块保存的内容多于其文本，请显式删除它）、`edge`、`first`、`empty` 等。

## 会话与历史

`createSession({document, selection, context, history})` 将状态、一份历史和操作联系在一起。`session.apply(name, ...args)` 使用会话上下文执行操作，并在修改前记录一个历史步骤；拒绝不会改变任何内容。`undo()` 和 `redo()` 完整恢复之前的状态，节点和标识符保持不变。

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: '新文本。'}]);
session.apply('removeNode', 'm1');
session.undo();            // 标题恢复了
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'}：已无法再向上移动
```

`history.mjs` 中的历史同时用于文本输入和结构修改：

- 结构或格式的修改为一步；
- 在同一字段中的输入每个系列为一步：字段改变或停顿后（`pause`，默认为 `TYPING_PAUSE`，即 800 毫秒）开始新的一步；`undo` 和 `redo` 会结束当前系列；
- 最多保存 `depth` 步（默认为 `HISTORY_DEPTH`）。

`createHistory({depth, pause})` 返回一个历史对象，具有方法 `record(state, {group})`、`undo(current)`、`redo(current)`、`amend(state)`（将用户的两次修改合为一步）、`endRun()`、`clear()` 以及属性 `canUndo`、`canRedo`。如果编辑器不使用 `createSession`，就需要自己的历史。

## 另请参阅

- [组合与渲染 API](/zh-hans/guide/layouts/reference/api/)：`validate`、`normalize`、`render`。
- [结构化文本](/zh-hans/guide/layouts/content-and-data/structured-text/)：Document 中文本的组织方式。
- [移动与插入块](/zh-hans/guide/layouts/editor/moving-blocks/)：编辑器中的相同操作。
