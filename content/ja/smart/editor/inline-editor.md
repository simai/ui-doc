---
title: "インラインエディター"
description: "ページ上ではヘッダーおよび本文のテキストを直接編集可能とし、コンテンツモデルを返す。"
---

# インラインエディター

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

インラインエディターではページ上の見出しと段落（`content.heading` と `content.paragraph`）を直接編集できます。content モデルで扱える太字、斜体、コード、リンク、埋め込みコンポーネント（`badge`、`kbd`、`icon`、`button`）に対応しています。リストはモデルに含まれません。編集結果は content モデルとして返ります。

## サンプル

:::example {id="smart-components/inline-editor/overview" label="配送条件の編集"}
:::

## マークアップ

要素は何も表示しません：ページに `<sf-editor-inline>` を設定するだけで、SIMAI Framework のローダーが必要に応じてエディタのコードを接続します。

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">市内配送料 — <strong>無料</strong>.</p>
```

対象はコードから指定するため、必須属性はありません。`SF.Composition.startInlineEdit(element, options)` または要素の `edit({element, options})` メソッドで編集を開始します。読み込み前に呼ぶと `inline_editor_not_loaded` エラーになるので、先に `customElements.whenDefined('sf-editor-inline')` を待ちます。編集中の要素でもう一度開始すると `inline_edit_active` エラーになります。

## 行動

### 編集パラメータ

- `content` — 現在の content モデル；その存在がないと、エディタは要素内のテキストを読みます；
- `nodeId` — `id` ドキュメントノード、イベントで取得される；
- `label` — エディットフィールドのアクセス可能名、たとえば「段落」
- `marks` — 允許されたフォーマット、集合 `strong`、`em`、`code`、`strike`；
- `links` — `false` はリンクを無効にします。
- `messages` — フォーマットパネルの自分の署名；
- `toolbar` は書式ツールバーを表示するタイミングを指定します。既定の `'selection'` はテキストを選択した間だけ選択範囲の上に表示し、`'session'` は編集を終えるまで対象要素の上に表示します。スマートフォン（`md` 未満）ではどちらの場合も編集が終わるまで画面キーボードの上にアイコンが並びます。
- `enter` は `Enter` の動作を指定します。既定の `'save'` は変更を保存します。ブロックエディター向けの `'new-block'` はカーソルより前を保存し、後ろの内容を `sf-editor-inline-change` イベントの `next` に入れて渡します。アプリケーションはその内容から次のブロックを作れます。いずれも `Shift+Enter` で改行し、フォーカスが外れると保存します。

フォーマットパネル — サイズ `1/2` のアイコンボタンをグループ（フォーマット、その後にリンク）で4つずつ配置。グループ間にはセパレータを設置；収まらない項目は「さらに」に移動。

呼び出しは `{element, commit, cancel, value}`: `commit()` および `cancel()` がコードの編集を終了し、 `value()` は現在のモデルを返します。

この例では見出しに斜体だけを許可し（`marks: ['em']`）、リンクを無効にしています（`links: false`）。`Ctrl+B` を押したりリンクを貼り付けたりしても変化はありません。編集イベントはログに表示されます。

:::example {id="smart-components/inline-editor/options" label="斜体だけを許可する見出し" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### イベント

イベントは編集可能な要素に送られ、 `document` までバブルアップします。

- `sf-editor-inline-input` — `{id, content}` それぞれの変更の後に；
- `sf-editor-inline-change` — `{id, content}` まで `Enter` またはフォーカスの離脱時；`enter: 'new-block'` とき `Enter` に `{id, content, next}`；
- `sf-editor-inline-cancel` — `{id}` まで `Escape`; 元の HTML 要素は変更されません。

修正結果 `commit` を契約リビジョンを通じて保存し、ドキュメントを確認の上、ページを再描画してください。

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: '段落',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

イベントは上記の例のログを表示します。

### ビルトイン コンポーネント

テキスト内の埋め込みコンポーネントはカーソル位置一つ分として扱います。内部は編集できず、書式やリンクも適用されません。矢印キーを一度押すとコンポーネントを飛び越え、`Backspace` または `Delete` で全体を削除できます。範囲選択には含められます。コピーしてインラインエディターへ貼り付けると同じコンポーネントが復元されます。宣言済みの属性を持つ `<kbd>`、`<sf-badge>`、`<sf-icon>`、`<sf-button>` を貼り付けた場合も、対応するコンポーネントになります。エディターが認識できない要素はそのまま保存され、編集中は代わりにプレースホルダーを表示します。使えるコンポーネントと設定は[埋め込みコンポーネント](/ja/guide/layouts/content-and-data/structured-text/#埋め込みコンポーネント)を参照してください。

試しに、埋め込みのキー表示 `Ctrl+S` を `Backspace` 一回で削除してみてください。アイコンをコピーして段落の末尾に貼り付ければ、同じコンポーネントとして復元されます。

:::example {id="smart-components/inline-editor/components" label="段落内のキー表示とバッジ" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### セキュリティ

- 参照は、相対的、アンカー付き、およびプロトコルを含むもの `http`, `https`, `mailto`, `tel` に限られます。その他のアドレスは編集者が拒否します。
- Wordやウェブページからの挿入では、許可されたフォーマットのみが残されます。モデルのcontentまたは`marks`に含まれない項目はすべて削除されます。
- イベントはモデルをもつものであり、HTMLではなく、したがってモデルが検証していないマークアップはドキュメントに反映されません。

## アクセシビリティ

- 編集中の要素は枠のある `role="textbox"` の入力欄になり、`label` がアクセシブルな名前になります。`label` はページの言語で指定してください。
- `Ctrl+B`、`Ctrl+I` および `Ctrl+E`（Macでは`Cmd`）は、太字、斜体、コードを切り替えます。`Ctrl+K`はリンクのアドレスフィールドを開きます。
- `Ctrl+Z` は修正ステップをキャンセルします。`Ctrl+Shift+Z` および `Ctrl+Y` はそれを元に戻します。
- フォーマットツールバーのボタンには `aria-pressed` およびキーバインドのヒントがあります。
- 書式ツールバー全体が一つの `Tab` 停止位置です。`Tab` で戻ると最後に使ったボタンにフォーカスが移ります。`←` と `→` でテキストの方向に沿ってボタン間を移動し、`Home` と `End` で先頭と末尾に移ります。末尾の次は先頭です。ツールバー内で `Escape` を押すと本文に戻ります。リンクのダイアログでは入力欄とボタンを通常どおり操作できます。
- `Enter` で保存します（`enter: 'new-block'` の場合は保存して残りを `next` に渡します）。`Escape` で取り消し、フォーカスが外れると保存します。IME の変換中に入力が中断されることはありません。
- パネルのラベルはページの言語（ロシア語または英語）に基づきます。

## ガイド

### 属性

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレートの名前； `default` — 内蔵。 |
| `root-class` | 文字列 | 空です | — | 描かれた要素のCSSクラス。 |
| `root-style` | 文字列 | 空です | — | 描かれた要素の独自のスタイル、たとえば `max-width: 20rem`。 |

各属性には、同じ名前のキャメルケースの要素プロパティが対応します。 `icon-start` — `iconStart`。属性 `template` のプロパティは `templateName` と呼ばれます。

### メソッド

| メソッド | 返します | 効果 |
|:---|:---|:---|
| `edit(args: object)` | オブジェクト | キャンバスの要素の編集を開始します（`SF.Composition.startInlineEdit`）。パラメーターは `content`、`nodeId`、`label`、`marks`、`links`、`messages`、`toolbar`、`enter` です。`toolbar` の既定値 `selection` はテキスト選択中だけ選択範囲の上に表示し、`session` は編集を終えるまで対象要素の上に表示します。`enter` の既定値 `save` は Enter で保存します。`new-block` は Enter でカーソルより前を保存し、残りを `next` として渡して次のブロックを作れるようにします。スマートフォンでは編集を終えるまで画面キーボードの上にツールバーが並びます。 |

### イベント

イベントは自身の要素に到達し、上昇します。名前内の動詞は、[共通の辞書](/ja/guide/smart-components/names/)から取得します。基本要素の共通イベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章で説明されています。

| イベント | `detail` | いつになるか |
|:---|:---|:---|
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | テキストが編集中に変更されました。編集可能要素に送信されます。 |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | 保存されました（Enterまたはフォーカスの離脱）：保存する内容；修正される要素に送信されます。 `enter: 'new-block'` Enter はカーソルまでのテキストを保存し、 `detail` はそれ以降の `next` — カーソル後のテキスト — を次のホストブロックに渡します。 |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | キャンセル（Escape）：要素は元のHTMLを表示します。編集中の要素に送信されます。 |

### コンポーネントについて

| | |
|:---|:---|
| タグ | `<sf-editor-inline>`、契約 `smart.editor-inline`、バージョン `1.13.2` |
| 提供バージョン | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。今後のリリースで仕様が変わる場合があります。Studio で動作確認済みです。製品への組み込みは未検証です。 |
| コードの読み込み前 | コードの読み込み中は、コンポーネントの場所に「ブロック」というプレビューが表示されます（サーバーは `data-sf-skeleton="block"` を出力します）。詳細は [コードまで](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保) を参照してください。 |
| アクセシビリティ | スクリーンリーダー用のロールは存在しません。コンポーネントは自身で名前を設定します。キーボードから: `Ctrl/Cmd+B`, `Ctrl/Cmd+I`, `Ctrl/Cmd+E`, `Ctrl/Cmd+K`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+Y`, `Enter`, `Shift+Enter`, `Esc`. |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-inline` |
| クラスの定義 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-inline` |

## 関連項目

- [エディターのオーバーレイ](/ja/smart/editor/composition-overlay/) — 編集するテキストを含むノードを選択する方法。
- [ページ上でテキストを編集する](/ja/guide/layouts/editor/inline-text/) — ページエディターで編集を開始し、結果を保存する手順。
