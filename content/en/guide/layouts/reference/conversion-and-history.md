---
title: "Text conversion, edits, and history"
description: "How to convert a Document to Markdown and Editor.js and back, edit it with pure operations, and undo edits."
---

# Text conversion, edits, and history

[Editor.js](https://editorjs.io) is a third-party open-source block editor;
it is not part of SIMAI Framework. `fromEditorJs` and `toEditorJs`
convert its JSON format to a SIMAI composition and back.

You can get a composition Document from Markdown or from Editor.js output and
write it back, edit it with pure operations, and undo edits. These parts
ship in the `ui` distribution next to the main module
(`distr/core/js/composition/`), each as its own ESM module; they are not in
`SF.Composition`, so import them by URL:

| Module | Contents |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`, `toMarkdown`: Markdown to Document and back |
| `editorjs.mjs` | `fromEditorJs`, `toEditorJs`: Editor.js output to Document and back |
| `operations.mjs` | editing operations and the `createSession` session |
| `history.mjs` | `createHistory` edit history |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## Losses

No conversion loses data silently. Each returns
`{value, losses}`: `value` is the result, and `losses` lists what the other
side cannot record. A loss is `{code, path, what}`, where `path` is the location in
the Document (`$.root.slots.default[2]`):

| `code` | When |
|:---|:---|
| `not_expressible` | the other side has no place for it: block identifiers, styling, a type with no representation in this format |
| `form_normalized` | the source wrote the same thing in another way (a list with `*`, an extra blank line); writing produces a single form |
| `docara_alert_title_required` | `content.alert` without a title: Docara requires a title, and the conversion does not invent one |
| `foreign_hash_mismatch` | the hash of a `content.foreign` block does not match its source; such a block is not written |

## Markdown

`fromMarkdown(text, {id})` reads Markdown in the Docara form: CommonMark with
GFM tables and strikethrough, plus Docara directives (`:::alert {type=warning}`,
`:kbd[K]`). `toMarkdown(document, {ids})` prints a Document or a single node
(one text field) back. Both functions are asynchronous.

```js
const {value: document, losses} = await fromMarkdown(
  '# News\n\nThe first *paragraph* with a [link](https://example.com).\n\n* item\n* second\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# News\n\nThe first *paragraph* with a [link](https://example.com).\n\n- item\n- second\n'
```

Markdown is a projection of the Document, not an exchange format: block identifiers
are not written in it (a `not_expressible` loss), and `{ids: true}` writes them only for
directive blocks (`{#id}`). Docara names are translated to SIMAI Framework names: for
`content.alert`, `type` ↔ `status`, `variant` ↔ `appearance`, `clear` has no
status, `danger` ↔ `error`, and the first heading ↔ `data.title`.

A Markdown block that the Document cannot store exactly is kept as
`content.foreign` with its own bytes. As a result, text that came back from
`fromMarkdown` without a `form_normalized` loss prints back as the same
bytes.

## Editor.js

`fromEditorJs(output, {id})` accepts Editor.js output (`{blocks}`), and
`toEditorJs(document)` returns it. Both functions are asynchronous.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'Hello, <b>world</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: 'Buy', checked: true}]}},
]}, {id: 'post'});
// p1 is content.paragraph, x1 is content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// both blocks come back as they arrived, with the same ids
```

- Standard tools (`paragraph`, `header`, `list`, `quote`, `code`,
  `delimiter`, `table`, `image`, `warning`, `raw`) become content
  types.
- A Document node goes to a standard tool only if that tool returns it
  unchanged, including its identifier. Otherwise it goes to an
  `sf-<type>` tool (the type without `content.`), whose data is the node itself. This way the
  Document → Editor.js → Document round trip returns the same result.
- Any other Editor.js block is stored as `content.foreign` and returned
  with the same value.
- Block text understands `b`, `strong`, `i`, `em`, `s`, `strike`, `del`,
  `code`, `a href`, `br`, and HTML entities. Any other tag keeps its text and
  is recorded as a loss.

## Foreign block `content.foreign`

`content.foreign` stores what the conversion cannot parse:
`data.source` is where the block came from (`markdown`, `editorjs`), `data.raw` is the source
as a string, and `data.hash` is its hash (`sha256:…`). The block is written back
only while the hash matches `raw`; a changed block is not written and
is recorded as a `foreign_hash_mismatch` loss. A block from another source goes to
Editor.js as the `sf-foreign` tool.

In the editor, a foreign block is an island: it is moved, copied, and deleted
as a whole, with no caret or formatting inside.

## Editing operations

`operations.mjs` edits a Document with pure functions. The editor state is
`{document, selection}`, where `selection` is `{block, text}`: the selected block and
the caret position in a text field (`{id, key, offset}`). An operation takes a
state and returns a new one (`{ok: true, state}`) or a refusal
(`{ok: false, reason}`); the old state never changes.

| Operation | What it does |
|:---|:---|
| `select(state, id, key, offset)` | selects a block or places the caret in a field |
| `setText(state, id, key, content)` | replaces the field text |
| `insertBreak(state, id, key, offset)` | inserts a line break in text |
| `toggleMark(state, id, key, start, end, mark)` | turns a text mark on or off (`strong`, `em`, …) |
| `setLink(state, id, key, start, end, href)` | sets or removes a link |
| `splitBlock(state, id, offset)` | splits a text block at the caret |
| `joinBack(state, id)` | joins a block to the previous one |
| `setBlockType(state, id, type, {level})` | changes a paragraph to a heading and back |
| `insertNode(state, node, place)` | inserts a node |
| `removeNode(state, id)` | removes a node |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | moves a node to another place or to an adjacent one |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | copies, cuts, and pastes nodes |
| `duplicateNode(state, id)` | duplicates a node next to it |

The last optional argument of each operation is the context: `registry`
(the type registry, built-in types by default), `lockOf(id)` and `placeLock(parentId)`
(a node and a place that a person must not change), and `idPrefix` (the start of new
identifiers). Refusal reasons with explanations are in `REFUSALS`: `place` (the place
does not accept the type or is full), `required` (fewer than the minimum would remain in the place),
`island` (an island changes only as a whole), `would-lose` (the block
holds more than its text, so delete it explicitly), `edge`, `first`, `empty`, and
others.

## Session and history

`createSession({document, selection, context, history})` ties together the state,
one history, and the operations. `session.apply(name, ...args)` runs an operation
with the session context and records a history step before the change; a refusal changes
nothing. `undo()` and `redo()` restore the previous state in full, with the same
nodes and identifiers.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: 'New text.'}]);
session.apply('removeNode', 'm1');
session.undo();            // the heading is back
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'}: there is nowhere to move it up
```

The history from `history.mjs` is shared by typing and structure changes:

- a structure or format change is one step;
- typing in one field is one step per run: a new step starts when the
  field changes or after a pause (`pause`, `TYPING_PAUSE` by default, 800 ms);
  `undo` and `redo` end the run;
- at most `depth` steps are kept (`HISTORY_DEPTH` by default).

`createHistory({depth, pause})` returns a history with the methods `record(state,
{group})`, `undo(current)`, `redo(current)`, `amend(state)` (two edits by a
person as one step), `endRun()`, `clear()`, and the properties `canUndo` and
`canRedo`. You need your own history if the editor does not use `createSession`.

## See also

- [Build and render API](/en/guide/layouts/reference/api/): `validate`, `normalize`, `render`.
- [Structured text](/en/guide/layouts/content-and-data/structured-text/): how text is structured in a Document.
- [Moving and inserting blocks](/en/guide/layouts/editor/moving-blocks/): the same operations in the editor.
