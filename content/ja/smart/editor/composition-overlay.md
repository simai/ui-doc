---
title: "エディターのオーバーレイ"
description: "描画されたページの上に、枠、ラベル、操作パネル、挿入場所、およびページ編集用の構造ツリーを描画します。"
---

# エディターのオーバーレイ

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

エディターのオーバーレイを使うと、Composition Document から描画したページをその場で編集できます。ポインターを合わせたブロックや選択中のブロックに枠を表示し、ラベル、バッジ、操作パネル、ブロック間の挿入位置を重ねます。構造ツリーはキーボードでも操作できます。オーバーレイはページ自体を書き換えないため、エディターを閉じても公開ページの内容は変わりません。

## サンプル

:::example {id="smart-components/composition-overlay/overview" label="ブロックの選択"}
:::

## マークアップ

オーバーレイをキャンバスの前に配置し、キャンバスに属性 `for` で指定します。

```html
<sf-editor-overlay for="canvas" label="ページ構成"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">会社情報</h3>
  </section>
</div>
```

キャンバスは `SF.Composition.render` が生成した HTML を格納する要素です。各 Document ノードには `data-sf-composition-id` が付きます。`for` 属性にキャンバスの `id` を指定するか、`attach({canvas})` に要素を直接渡してください。SIMAI Framework のローダーは `sf-editor-overlay` があるページで必要に応じてコードを読み込みます。メソッドを呼ぶ前に `customElements.whenDefined('sf-editor-overlay')` の完了を待ちます。

オーバーレイをキャンバスと同じスクロール領域に、キャンバスより先に配置します。これで `Tab` を押すと先にツリーに移動し、枠と操作パネルはコンテンツと一緒にスクロールします。オーバーレイ自体の幅と高さはゼロですが、flex や grid の親に `gap` があると余白が一つ増えます。親には通常のブロック要素が適しています。

`setDocument({document, options: {describe}})` で Document を渡します。`describe(node)` はノードのラベルとバッジを `{label, badges}` の形で返します。例えば、複数のページで共有するヘッダーには `{label: 'ヘッダー', badges: ['共有']}` を返せます。ラベルを省略するとノードの `id` が表示されます。表示できるバッジは最大四つです。

## 行動

### アクション

`setActions({actions})` は選択されたノードの動作を指定し、最大16です。必須は `id` に従って、 `^[a-z][a-z0-9-]{0,63}$` および `label` のテンプレートに従います。

パネルの先頭には選択中のブロックのアイコンと名前を表示します。`describe(node)` が `{label, icon}` を返し、長い名前は末尾を省略します。枠の上にはラベルを置きません。ブロックの設定は「設定」などの操作でアプリケーションのサイドパネルから開きます。続く操作ボタンは、隣り合うものの `priority` が同じなら一つのグループにまとめます。`drag_indicator` ハンドルは独立したグループです。ボタンの間隔は 4、グループ間の区切り線は 1 px です。横一列に表示するアイコン付きの操作は最大五つで、残りの操作とアイコンのない操作は末尾の ⋯「その他」に入ります。アプリケーションで頻用する操作にアイコンを割り当て、先頭に並べてください。

- `icon` はアイコン名です。ボタンはサイズ `1/2` の `sf-icon-button` で、通常は 32 px、スマートフォンでは 44 px です。`label` はアクセシブルな名前に使われ、ツールチップには `label` とショートカットが表示されます。アイコンのない操作は「その他」メニューに表示されます。
- `priority` は横幅が足りないときに「その他」に移す順序です。グループ単位で、値のないものから移し、次に数値の大きいものから移します。`"pin"` を指定した操作とドラッグハンドルは常に表示されます。
- `shortcut` にはツールチップに表示するキーを指定します。例は `⌥↑`、`⌥↓`、`⌘D`、`⌫`、`Enter` です。ツリー、操作パネル、フレームにフォーカスがあるときに押すと、選択中のノードに対して対応するボタンと同じ操作を実行します。`⌘` は Command または Control、`⌫` は Backspace または Delete を表します。
- `disabled` ボタンをその場所に静かに隠し、隣の要素は移動しない。組み合わせは反応しない。
- `tone: 'danger'` ナビゲーションのみを塗りつぶす；
- アイコン `drag_indicator` による操作 — ブロックを引っ張るためのペン（「挿入と移動」を参照）。

タブレットでは（すでに `sm`、32rem）、パネルはスクリーンの下部に配置されたボタン44pxと「+」のボタンで構成されています。「+」ボタンは選択された場所にブロックを追加します。スライダーは存在しません。

ボタンを押すと、`{action, scope: 'entry', ids}` を伴う `sf-editor-overlay-apply` が送出されます。ノードをどう変更するかはアプリケーションが決めます。パネルは `id` を基に既存のボタンを更新します。`setActions` を繰り返し呼んでもフォーカスやツールチップは維持されるため、変更のたびに呼び出せます。

`placement` 属性はパネルの位置を指定します。既定の `top` では、どの画面幅でもブロックの右上に表示し、選択中の内容を隠しません。最初のブロックの上にもパネルを表示するには、スクロール領域の上端にパネルの高さ 40 px と間隔を合わせた余白を設けます。足りないときはパネルがブロックの下に回ります。`side` はブロックの横に表示し、横に収まらなければ上に表示します。ブロックが画面より高い場合、その一部が見えている間はパネルが領域の端に留まります。

段落を選択：パネルのボタンは、その段落を移動・複製・削除します。キーボードからも同様の操作が `⌥↑`, `⌥↓`, `⌘D`, `⌫` で実行できます。移動できない場所では、端のボタンは場所を維持して非表示になります。

:::example {id="smart-components/composition-overlay/actions" label="選択中のブロックの操作パネル" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### ノードの選択

マウスまたはキーボードで選択、または方法 `select({id})` で送信 `sf-editor-overlay-select` から `{ids, id}` へ、ホストコンポジションの場合にはさらに `node_id` と共に； `null` は選択が解除されたことを意味する。 `select({id, options: {emit: false}})` はイベントなしでノードを選択する — たとえば、アプリのサイドパネルから選択された場合。マウスオーバーでは1pxの枠を表示し、選択時には2pxの枠を表示、塗りつぶしも陰影もなし：表示される内容は公開される際の状態と同一。

選択されたノード上で2回クリック、またはノード上でダブルクリック、または `Enter` は、 `sf-editor-overlay-open` が `trigger` に送信され、 `click`、 `dblclick`、または `enter` となる：アプリケーションはノードのプロパティまたは編集を表示します。

選択と選択の解除は、[ページの最初に示された例](#サンプル)で確認できます。

### 挿入と改行

挿入位置は一度に一つ表示します。ポインターがブロックの境界に来ると細い線と 24 px の「＋」ボタンを表示し、ポインターが離れてからも 140 ms はボタンを押せます。ポインター操作を受けるのはボタンだけなので、線の下のブロックもクリックできます。キーボードでは操作パネルの次に、選択中のブロックの直後の挿入位置に移ります。選択すると `{parent, slot, index}` を伴う `sf-editor-overlay-insert` が送出されます（コンポジションのホスト向けに `parent_id` も含まれます）。ライブラリからドラッグした場合は `{item, from, mode}` で項目、元のリスト、モードも渡します。キャンバスにドロップできる [`sf-sortable`](/ja/smart/editor/sortable/) のグループは `accepts` 属性で指定します。`drag_indicator` アイコンの操作をドラッグするとブロックが薄くなり、移動先を一本の線で示します。キャンバスの端では自動スクロールし、`Escape` で中止できます。この操作がなく、キャンバスを `for` で指定しているときは、選択中のノードのラベルをドラッグします。移動時には `sf-editor-overlay-move` が `{ids, id, parent, position, slot}` と共に送出されます。`position` は移動対象を除いた兄弟ノードの中での位置です。コンポジションのホスト向けに `node_id`、`parent_id`、`index` も含まれます。動かさずにクリックしただけでは送出されません。

新しい Document またはノードリストが順序を変更したり、ノードを追加または削除したとき、ブロックおよびフレームは180ms以内に正しい位置に移動します。 `prefers-reduced-motion` の場合、移動は行われません。

`setDropFilter({filter: (place, item) => boolean})` アプリケーションが拒否する場所を隠します。最終確認は Document が担当します。 `setInsertionTarget({target: {parent_id, slot, index}})` アプリケーションがブロックを挿入する場所をホルトにマークします。 `{target: null}` そのマークを削除します。

段落の間の境界にマウスを合わせ、「+」をクリックして段落を挿入する、または段落を選択してハンドを引っ張ることで、ジャーナルは挿入位置と改行を表示します。

:::example {id="smart-components/composition-overlay/insert-move" label="段落の挿入と移動" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### フレーム内のキャンバス

キャンバスが同一オリジンのフレームにある場合は、`for` の代わりに `frame` 属性にフレームの `id` を指定するか、`attachFrame({iframe})` を呼びます。オーバーレイはフレーム内の文書を読み取りません。アプリケーションから `setNodes({nodes, options: {describe}})` に平坦なノードリストを渡し、`describe(node)` から各ノードのラベルとバッジを返します。枠、操作パネル、挿入位置、キーボード操作用のツリーは通常のキャンバスと同様にフレームの上に表示されます。最上位のリストに対する `sf-editor-overlay-insert` では `parent_id` は空で、`slot` は `default` です。

編集可能と指定したノードは、ツリーで `Enter` を押すか `edit({id})` を呼ぶと、その場で文字列を編集できます。`Enter` で保存し、`Escape` で取り消します。保存すると `sf-editor-overlay-change` イベントで `id`、`value`、`previous` が渡ります。イベントをキャンセルすると元の文字列に戻ります。アプリケーションがフレームを再読み込みせず文書を直接変更する場合は、更新後に `setNodes` を呼びます。ノードは新しい位置へ滑らかに移動します。フレーム内でスペースキーを押しても移動は始まりません。移動にはアプリケーションで設定したショートカット（`⌥↑`、`⌥↓`）を使います。

このページにはライブなフレームの例がありません。ドキュメントの例は隔離されたフレーム内で動作し、そのフレーム内のオーバーレイはアクセスできません。フレームの読み取りを除き、他の例と同じように動作します。

### アプリは変更を実行します。

イベントは意図のみを通知します。アプリケーションはDocumentを変更し、期待されるリビジョンで保存して、検証を行い、キャンバスを再描画した後、Documentをオーバーレイに再送します。

ロード後、`SF.CompositionOverlay` は `OVERLAY_EVENTS` — イベント名、`overlayNodes(document)` — ドキュメントノードのドキュメント順、`checkOverlayActions(actions)` — オーバーレイへ渡される前にアクションの検証を提供します。

### ラベル

ツリー、パネル、オーバーレイの表示テキストは、ページの言語（ロシア語または英語）に基づいて取得されます。 `setMessages({messages})` はそれらを自身のものに置き換えます。

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['全体的な'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: '移動', icon: 'drag_indicator'},
  {id: 'move-up', label: '上へ', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: '削除', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## アクセシビリティ

- 構造ツリー（`role="tree"`）— キーボードでキャンバスを操作する方法です。名前は属性 `label` で指定します。たとえば「ページ構造」とします。
- 上・下の矢印は、ドキュメントの順序に従ってノード間を移動します。左へは親ノード、右へは最初の階層付きノードへ。 `Home` および `End` は端点へ。 `Enter` はアクションパネルを表示し、 `Escape` は元の位置に戻すまたは選択を解除します。
- `Space` 選択されたノードの移動を開始します。矢印で移動先を指定します。`Enter` を置きます。`Escape` をキャンセルします。選択および各移動ステップは通知されます。
- 操作パネル全体が一つの `Tab` 停止位置です。`Tab` で戻ると最後に使った操作にフォーカスが移ります。矢印キーでパネル内を移動し、`Home` と `End` で先頭と末尾に移れます。
- 操作の組み合わせ（`shortcut`）は、これらのキーよりも先に検証されます。
- オーバーレイレイヤーは、スライドパネルおよびモーダルウィンドウの下に配置され、テーマのトークンから色を取得し、`prefers-reduced-motion` でアニメーションを無効にします。

## ガイド

### 属性

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `for` | 文字列 | 空です | — | ホルダー層の要素IDです。 |
| `frame` | 文字列 | 空です | — | iframe の同じソースのホルストの id（フレームモード、そのフレームを供給する `setNodes`）。 |
| `accepts` | 文字列 | 空です | — | ホルストにリセットできるグループ `sf-sortable`、スペースで区切る。 |
| `label` | 文字列 | 空です | — | 構造の木の名前；その他の場合 — `runtime.tree` から言語ファイル。 |
| `placement` | 文字列 | `top` | `top`, `side` | アクションパネルの配置： `top` — デフォルトで右端のブロックの上； `side` — 隣接するスペースがある場合はその側、スペースがない場合はブロックの上。 |
| `passive` | はい/いいえ | いいえ | — | アクティブな状態では、ホルスター上で入力を受け付けません。クリック、ダブルクリック、キーボード入力、マウスオーバー、ドラッグ操作はページに達し、アプリケーションが選択したブロック内のエディタに転送されます。選択は保持され、選択されたブロックのフレームは常に表示されます。ツールパネル、挿入ポイント、移動ハンドルは非表示になり、タブ順序のツリーは表示されなくなります。非アクティブになると、レイヤーは再び入力を受け付けます。 |
| `actions` | リスト | `[]` | — | 選択中のノードに対する操作を最大 16 件指定できます。各項目は `{id, label}` を持ち、`icon`、`shortcut`、`disabled`、`tone`、`priority` は任意です。検証規則は `setActions` と同じです。パネルにはアイコン付きの操作を最大五つ表示します。隣り合う操作の優先度が同じならグループにまとめ、`drag_indicator` ハンドルは個別に扱います。残りとアイコンのない操作は ⋯「その他」に入ります。C155 の規則に従い、`priority` には 1 以上の整数か `"pin"` を指定します。幅が足りないときは優先度を省略したものから隠し、次に数値の大きいものから隠します。固定した操作は常に表示されます。 |
| `messages` | オブジェクト | `{}` | — | アプリの固有語は、言語ファイルの上に記述されます。 `setMessages` で記録します。 |
| `insertion-target` | オブジェクト | `{}` | — | アプリがハイライトしている挿入位置 `{parent_id, slot, index}`； `setInsertionTarget` を通じて記録される。 |

#### すべてのコンポーネントで使用されるもの

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレートの名前； `default` — 内蔵。 |
| `root-class` | 文字列 | 空です | — | 描かれた要素のCSSクラス。 |
| `root-style` | 文字列 | 空です | — | 描かれた要素の独自のスタイル、たとえば `max-width: 20rem`。 |

各属性には、同じ名前のキャメルケースの要素プロパティが対応します。 `icon-start` — `iconStart`。属性 `template` のプロパティは `templateName` と呼ばれます。

### メソッド

| メソッド | 返します | 効果 |
|:---|:---|:---|
| `attach(args: object)` | — | ホルスト要素の上に描かれます。ホルストは一切変更されません。 |
| `attachFrame(args: object)` | — | 同じソースの iframe のキャンバス上に上書き描画します。 `set-nodes` |
| `setDocument(args: object)` | — | ページのドキュメントのブロックを読みます。 |
| `setNodes(args: object)` | — | フレームモードでノードの平たいリストを読みます。 |
| `setDropFilter(args: object)` | — | `filter({parent_id, slot, index}, item)` 降下できない場所を隠します。 |
| `setActions(args: object)` | — | 選択されたノードの操作を記録します（動作設定）。 |
| `setMessages(args: object)` | — | アプリの固有語を記録します（messages の設定）。 |
| `setInsertionTarget(args: object)` | — | 挿入ターゲット（insertion-target）のマークされた位置を記録します。 |
| `select(args: object)` | — | ノードを選択します。 `{focus, emit}`。 |
| `edit(args: object)` | はい/いいえ | 編集可能なノード内のシンプルな文字列の編集を開始します。 |
| `refresh()` | — | キャンバスを再び測定する。 |

### イベント

イベントは自身の要素に到達し、上昇します。名前内の動詞は、[共通の辞書](/ja/guide/smart-components/names/)から取得します。基本要素の共通イベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章で説明されています。

| イベント | `detail` | いつになるか |
|:---|:---|:---|
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | ノードが選択されているか、選択が解除されているか； `detail` には `node_id` がある。 |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | 選択されたノードに対して、ツールバーの操作を指定しました。独自の記録操作です。 |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | 挿入場所が選択されたか、またはホルダーに要素がドロップされた：場所 `{parent, slot, index}` およびその要素（ドラッグされた場合）； `detail` には `parent_id` がある。 |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | ノードをマウスまたはキーボードでドラッグ： `{id, parent, position}`； `detail` には `node_id`、 `parent_id` および `index` があります。 |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | シンプルな文字列の編集が承認されました。取り消しの場合、編集前の内容が表示されます。 |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | ユーザーがノードを開くよう求めたとき、選択されたノードに対して2回クリック、またはノード上でダブルクリック、またはEnterキーを押すことで実行されます。操作ごとに1回のみ実行され、パッシブモードでは実行されません。ホットバー内の編集可能なノードは、右クリックでシンプルな文字列の入力画面が開かれます。 |

### コンポーネントについて

| | |
|:---|:---|
| タグ | `<sf-editor-overlay>`、契約 `smart.editor-overlay`、バージョン `1.12.12` |
| 提供バージョン | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。今後のリリースで仕様が変わる場合があります。Studio で動作確認済みです。製品への組み込みは未検証です。 |
| コードの読み込み前 | 読み込み前のプレースホルダーはありません。詳しくは[読み込み前の領域の確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 木の構造で読み込まれます；署名の付加が推奨されますまたは `aria-label`；キーボードから： `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `スペース`, `Esc`. |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-overlay` |
| クラスの定義 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-overlay` |

## 関連項目

- [ドラッグ＆ドロップ](/ja/smart/editor/sortable/) — ライブラリのブロックをキャンバスに追加する方法。
- [インライン編集器](/ja/smart/editor/inline-editor/) — 選択されたノードのテキストの編集。
- [ページエディターの仕組み](/ja/guide/layouts/editor/overview/#編集操作の意図をアプリに伝える仕組み) — エディターを構成する各部分の連携。
