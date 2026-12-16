---
title: "テキストの変換、編集と履歴"
description: "Document を Markdown や Editor.js と相互に変換し、純粋な操作で編集し、編集を元に戻す方法。"
---

# テキストの変換、編集と履歴

[Editor.js](https://editorjs.io) はオープンソースのサードパーティ製ブロックエディターで、SIMAI Framework には含まれません。`fromEditorJs` と `toEditorJs` は、その JSON 形式と SIMAI のコンポジションを相互に変換します。

コンポジションの Document は、Markdown や Editor.js の出力から作成して書き戻したり、純粋な操作で編集したり、編集を元に戻したりできます。これらの部品は `ui` の配布物でメインモジュールの隣（`distr/core/js/composition/`）にあり、それぞれ独立した ESM モジュールです。`SF.Composition` には含まれず、アドレスを指定して読み込みます。

| モジュール | 内容 |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`、`toMarkdown` — Markdown から Document へ、およびその逆 |
| `editorjs.mjs` | `fromEditorJs`、`toEditorJs` — Editor.js の出力から Document へ、およびその逆 |
| `operations.mjs` | 編集操作とセッション `createSession` |
| `history.mjs` | 編集履歴 `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## 失われる情報

どの変換も、データを黙って失うことはありません。どれも `{value, losses}` を返します。`value` は結果、`losses` は変換先が記録できないものの一覧です。失われる情報は `{code, path, what}` で、`path` は Document 内の位置（`$.root.slots.default[2]`）です。

| `code` | 発生する場合 |
|:---|:---|
| `not_expressible` | 変換先にそれを記録する場所がない：ブロックの識別子、装飾、その形式に記録方法のない型 |
| `form_normalized` | ソースが同じ内容を別の書き方で記録している（`*` によるリスト、余分な空行）。書き出し時は一つの形式になる |
| `docara_alert_title_required` | 見出しのない `content.alert`：Docara は見出しを必要とするが、変換は見出しを作らない |
| `foreign_hash_mismatch` | `content.foreign` ブロックのフィンガープリントがソースと一致しない。このブロックは書き出されない |

## Markdown

`fromMarkdown(text, {id})` は Docara 形式の Markdown を読み込みます。GFM の表と取り消し線、Docara のディレクティブ（`:::alert {type=warning}`、`:kbd[K]`）を含む CommonMark です。`toMarkdown(document, {ids})` は Document または一つのノード（一つのテキストフィールド）を Markdown に書き戻します。どちらの関数も非同期です。

```js
const {value: document, losses} = await fromMarkdown(
  '# ニュース\n\n[リンク](https://example.com)付きの最初の*段落*。\n\n* 項目\n* 2つ目\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# ニュース\n\n[リンク](https://example.com)付きの最初の*段落*。\n\n- 項目\n- 2つ目\n'
```

Markdown は Document の投影であり、交換形式ではありません。ブロックの識別子は記録されず（失われる情報 `not_expressible`）、`{ids: true}` はディレクティブのブロックにだけ識別子を書き込みます（`{#id}`）。Docara の名前は SIMAI Framework の名前に変換されます。`content.alert` では `type` ↔ `status`、`variant` ↔ `appearance`、`clear` は状態なし、`danger` ↔ `error`、最初の見出し ↔ `data.title` です。

Document が正確に保持できない Markdown のブロックは、元のバイト列ごと `content.foreign` として保存されます。そのため、`form_normalized` の損失なしに `fromMarkdown` から返ったテキストは、同じバイト列で書き戻されます。

## Editor.js

`fromEditorJs(output, {id})` は Editor.js の出力（`{blocks}`）を受け取り、`toEditorJs(document)` はそれを返します。どちらの関数も非同期です。

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'こんにちは、<b>世界</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: '購入する', checked: true}]}},
]}, {id: 'post'});
// p1 は content.paragraph、x1 は content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// 両方のブロックが、受け取ったときのまま同じ id で戻る
```

- 標準ツール（`paragraph`、`header`、`list`、`quote`、`code`、`delimiter`、`table`、`image`、`warning`、`raw`）はコンテンツの型になります。
- Document のノードが標準ツールに書き出されるのは、そのツールがノードを識別子ごと変更なしに返せる場合だけです。そうでなければ、ノードはツール `sf-<type>`（`content.` を除いた型）に書き出され、そのデータはノードそのものです。このため Document → Editor.js → Document の往復で同じものが返ります。
- それ以外の Editor.js のブロックは `content.foreign` として保存され、同じ値で返されます。
- ブロックのテキストでは `b`、`strong`、`i`、`em`、`s`、`strike`、`del`、`code`、`a href`、`br` と HTML エンティティを解釈します。ほかのタグはテキストだけを残し、失われる情報に記録されます。

## 外部ブロック `content.foreign`

`content.foreign` は、変換で解析できないものを保持します。`data.source` はブロックの出所（`markdown`、`editorjs`）、`data.raw` は元のソース文字列、`data.hash` はそのフィンガープリント（`sha256:…`）です。ブロックが書き戻されるのは、フィンガープリントが `raw` と一致している間だけです。変更されたブロックは書き出されず、`foreign_hash_mismatch` として失われる情報に記録されます。別の出所のブロックは、Editor.js にはツール `sf-foreign` として書き出されます。

エディターでは、外部ブロックはアイランドです。全体として移動、コピー、削除され、内部にカーソルや書式設定はありません。

## 編集操作

`operations.mjs` は純粋関数で Document を編集します。エディターの状態は `{document, selection}` で、`selection` は `{block, text}`、つまり選択中のブロックとテキストフィールド内のカーソル位置（`{id, key, offset}`）です。操作は状態を受け取り、新しい状態 `{ok: true, state}` または拒否 `{ok: false, reason}` を返します。元の状態が変更されることはありません。

| 操作 | 内容 |
|:---|:---|
| `select(state, id, key, offset)` | ブロックを選択するか、フィールドにカーソルを置く |
| `setText(state, id, key, content)` | フィールドのテキストを置き換える |
| `insertBreak(state, id, key, offset)` | テキスト内の改行 |
| `toggleMark(state, id, key, start, end, mark)` | テキストのマーク（`strong`、`em`、…）を付けたり外したりする |
| `setLink(state, id, key, start, end, href)` | リンクを設定または解除する |
| `splitBlock(state, id, offset)` | テキストブロックをカーソル位置で分割する |
| `joinBack(state, id)` | ブロックを前のブロックに結合する |
| `setBlockType(state, id, type, {level})` | 段落を見出しに、またはその逆に変更する |
| `insertNode(state, node, place)` | ノードを挿入する |
| `removeNode(state, id)` | ノードを削除する |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | ノードを別の場所または隣の位置に移動する |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | ノードをコピー、切り取り、貼り付けする |
| `duplicateNode(state, id)` | ノードを隣に複製する |

各操作の最後の任意引数はコンテキストです。`registry`（型のレジストリ。既定は組み込みの型）、`lockOf(id)` と `placeLock(parentId)`（利用者が変更できないノードと場所）、`idPrefix`（新しい識別子の先頭部分）を指定します。拒否の理由と説明は `REFUSALS` にあります。`place`（その場所がその型を受け付けないか、埋まっている）、`required`（その場所が最小数を下回る）、`island`（アイランドは全体としてしか変更できない）、`would-lose`（ブロックが自分のテキスト以上のものを保持している。明示的に削除してください）、`edge`、`first`、`empty` などです。

## セッションと履歴

`createSession({document, selection, context, history})` は状態、一つの履歴、操作を結び付けます。`session.apply(name, ...args)` はセッションのコンテキストで操作を実行し、変更の前に履歴のステップを記録します。拒否された場合は何も変わりません。`undo()` と `redo()` は、同じノードと識別子を持つ以前の状態全体を返します。

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: '新しいテキスト。'}]);
session.apply('removeNode', 'm1');
session.undo();            // 見出しが戻った
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'} — これ以上上には移動できない
```

`history.mjs` の履歴は、テキスト入力と構造の変更で共通です。

- 構造や書式の変更は一つのステップです。
- 一つのフィールドでの入力は、一連の入力ごとに一つのステップです。フィールドが変わったとき、または一時停止（`pause`、既定は `TYPING_PAUSE` で 800 ms）の後に新しいステップが始まります。`undo` と `redo` は一連の入力を終了させます。
- 保持されるのは最大 `depth` ステップです（既定は `HISTORY_DEPTH`）。

`createHistory({depth, pause})` は、メソッド `record(state, {group})`、`undo(current)`、`redo(current)`、`amend(state)`（利用者の二つの編集を一つのステップにまとめる）、`endRun()`、`clear()` と、プロパティ `canUndo`、`canRedo` を持つ履歴を返します。独自の履歴が必要なのは、エディターが `createSession` を使わない場合です。

## 関連項目

- [ビルドと描画の API](/ja/guide/layouts/reference/api/) — `validate`、`normalize`、`render`。
- [構造化テキスト](/ja/guide/layouts/content-and-data/structured-text/) — Document 内のテキストの仕組み。
- [ブロックの移動と挿入](/ja/guide/layouts/editor/moving-blocks/) — エディターでの同じ操作。
