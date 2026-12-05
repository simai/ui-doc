---
title: "ドラッグ＆ドロップ"
description: "要素の並べ替え、リスト間の移動、およびライブラリからマウス・タッチ・キーボードでコピーできます。"
---

# ドラッグ＆ドロップ

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

ドラッグ操作では、リスト内の要素を並べ替えたり、同じグループ内の他のリストに移動したり、ライブラリからコピーしたりできます。マウス、ペン、タッチ、キーボードで実行可能です。コンポーネントは、ユーザーがどのような操作をしたいかを通知するだけです。ページやデータの変更はアプリケーションが行います。

## サンプル

:::example {id="smart-components/sortable/overview" label="二つのタスク列"}
:::

## マークアップ

リストには、グループ、宣言用の名前、および `id`: が必要です

```html
<sf-sortable id="todo" group="tasks" label="未完了のタスク">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>要件を整理</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>レイアウトを作成</div>
</sf-sortable>
```

リストの項目には `data-sf-sortable-item="<id>"` を付けます。`id` はイベントで渡ります。項目内に `data-sf-sortable-handle` を付けると、そのハンドルだけがドラッグやタッチの起点になります。`drag_indicator` アイコンの `sf-button-icon` が適しています。ハンドルは押してすぐドラッグできます。動かさずに押すと、標準の「上へ／下へ／先頭へ／末尾へ」メニュー（`sf-menu-context`）が開きます。項目を選ぶとドラッグ時と同じ `sf-sortable-move` が送出され、同じメッセージが読み上げられます。リストの端で選べない操作は無効になりますが、メニュー内の位置は変わりません。選択後は移動した行のハンドルにフォーカスが戻ります。

ハンドルのない要素は全体をドラッグ：マウスで操作すると即座に、指で操作すると0.5秒間の長押しで、指の普通の動きではページがスライドします。リストに追加された後の要素は、その時点でドラッグ可能になります。SIMAI Framework コンポーネントのコードは、ページに `sf-sortable` が表示された時点で必要に応じて読み込まれます。

## バリエーション

### プレビュー場所

既定の `preview="silhouette"` では、ポインターでドラッグした項目がリストから浮き、挿入先にそのサイズの枠が現れて周囲の項目が場所を空けます。`preview="line"` はリストを動かさず、挿入位置だけを細い線で示します。項目が折り返すグリッド（例えば 2 列の入力欄）では、読み順に沿った一つのセルに枠を表示します。キーボード操作と外部のドロップ先では、常に線で示します。

:::example {id="smart-components/sortable/preview" label="挿入位置を枠または線で示す"}
:::

### 方向

`orientation="horizontal"` を指定すると、項目が横一列に並んでいるものとして、ポインターの横位置から挿入位置を求めます。実際のレイアウトはクラスで指定します。

:::example {id="smart-components/sortable/orientation" label="ラベルを横一列に並べる"}
:::

## 行動

### グループとライブラリ

`group` はリストのグループ名で、`^[a-z][a-z0-9-]{0,31}$` に一致する必要があります。同じグループのリスト間で項目を移動できます。それ以外に受け入れるグループは `accepts` に空白区切りで列挙します。

`mode="copy"` のリストはライブラリとして動作します。元の項目はそのまま残り、イベントには `mode: 'copy'` が含まれます。ライブラリへのドロップはできません。コピーをキャンバスに受け入れるには、[エディターのオーバーレイ](/ja/smart/editor/composition-overlay/)の `accepts` 属性を設定します。

### イベント `sf-sortable-move`

ユーザーが要素を離すと、リスト受取者は `sf-sortable-move` と `event.detail` を送信します。

| フィールド | コンテンツ |
|:---|:---|
| `item` | `id` 要素から `data-sf-sortable-item` |
| `from` | `id` の元のリストにおいては、その `id` なしでは `group` |
| `to` | `id` の受取リストで、`id` なしでは `group` |
| `index` | 受取リスト内の最終位置 |
| `mode` | `move` または `copy` |

`index` は移動後の位置です。移動元のリストから項目を削除した後で再計算する必要はありません。変更を拒否するときは何もしなくて構いません。コンポーネント自体は DOM を書き換えません。

`sf-sortable-state` はセッションについて伝えます：`{state, item}`、その中で `state` — `picked` は要素が選ばれたとき、 `dropped` または `cancelled` はセッションが終了したときです。

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // 期待されるリビジョンに従ってモデルに適用します。失敗した場合は変更しません.
});
```

### ホストによるリストの再描画

コンポーネントは意図を通知し、リストはホストを再描画します。広告とフォーカスが正常に動作するようにします。

1. **各リストには独自の `id` があります。** `from` および `to` は `id` リストのものであり、グループ名は `id` のないリストにのみ付与され、その名前を使って必要なリストを特定することはできません。
2. 要素だけを再描画してください。リスト内の子要素は、宣言領域 `aria-live` と、その要素が参照するヒント `aria-describedby` を保持しています。 `data-sf-sortable-item` のみを置き換えます。ホストがリスト全体をクリアした場合（`replaceChildren()`）、コンポーネントは同じ `id` ヒントを持つ2つのノードを返します。
3. キーボードからのフォーカスは自動で戻されます。キーボードから要素を離れた後、コンポーネントは2フレーム後に、受取リスト内の同じ `id` にフォーカスを設定しますが、フォーカスが `body` にあった場合に限り実行されます。ホストが自らフォーカスを設定した場合は、コンポーネントはその操作を変更しません。

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // 変更：何もしないです
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // 宣言領域の場所
});
```

### 挿入ポイント

`inserter-items` 属性または `inserterItems` プロパティで挿入位置を有効にします。項目間、先頭の前、末尾の後に表示される「＋」を押すと、指定した種類を検索できる挿入メニューが開きます。項目は `{value, label, icon, caption, keywords, disabled}` で指定し、`{type: "heading", label}` と `{type: "separator"}` でグループに分けます。選択すると `sf-sortable-insert` で `index`、`item`、`to` が渡るので、アプリケーションで項目を作成してリストを再描画します。`preventDefault()` を呼べば挿入を拒否してメニューを開いたままにできます。`inserter-items` を省略すると挿入位置は表示されません。

キーボード操作では、リスト内で最後に `Tab` で移動するのが挿入位置です。矢印キーで位置を切り替え、`Enter` または `Space` で挿入メニューを開きます。項目にフォーカスがあるときに `+` を押すと、その項目の直後を対象に挿入メニューが開きます。

### 外部の目的

ドラッグ・アンド・ドロップのセッションは、ページ内のすべてのスマートコンポーネントに共有されます。リストでないターゲットは、 `SF.Sortable.registerSortableDropTarget({resolve, drop})`: `resolve(x, y, session)` で接続され、マウスのポジションに応じた位置または `null`、 `drop(session, descriptor)` が意図を送信します。呼び出しは、ターゲットを無効にする関数を返します。このように、エディタのオーバーレイもセッションに接続されます。

### テーブルのカラム：`SF.Sortable.attach`

テーブルのヘッダーのセルは `<sf-sortable>` に囲めず、列はすべての行のセルと共に移動します。このため、 `SF.Sortable.attach(container, options)` は任意のコンテナーに対してマウスドラッグ操作を提供し、その操作を無効にする関数を返します。オブジェクト `SF.Sortable` はスクリプト `sf-sortable` と共に生成されるため、その準備を待ってください: `await SF.whenDefined('sf-sortable')`。

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: 'カラム',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| パラメーター | 用途 |
|:---|:---|
| `items` | ドラッグ可能な要素のセレクター（コンテナ内）；必須 |
| `extent` | 高さいっぱいに配置される境界線（テーブル）です。デフォルトではコンテナーです。 |
| `cellsOf` | 列と共に暗められるセル；デフォルトではその要素自身です |
| `groupOf` | 要素グループ：そのグループ内の要素のみが再配置されるです |
| `canStart` | このクリックでドラッグを開始できますか？ |
| `preview` | `column`（デフォルト）— コลム幅の境界線；`line` — 薄い線 |
| `label` | 広告掲載リストの名前 |
| `onIntent` | `{item, from, index, group}`: `index` — 同じグループ内の要素間での順位（ドラッグ可能な要素を除く） |

ドラッグ中のカラムはすべての行で音量が抑えられ、その将来の位置には点線の境界が表示されます。ドラッグ終了時のクリックがヘッダーに届かないため、クリックから離すまでのソートは実行されません。並べ替えは `onIntent` で実装されます。キーボードによる並べ替えは通常の `<sf-sortable>` で実現され、たとえばテーブルの設定画面内のカラム一覧などに反映されます。

## アクセシビリティ

- リスト `label` に、広告で使われる名前を指定してください。たとえば「作成が必要です」。これがない場合は `aria-label` またはグループ名を使用します。
- 要素はフォーカス可能になり、インストラクション付きの説明を取得します。要素の名前は、その `aria-label` または表示されるテキスト（ `aria-hidden="true"` を含まない）です。したがって、ペンのアイコンは `aria-hidden` とマークしてください。
- 役割を持たない要素は、役割（ボタン、内部にスライダーまたはその他の操作要素がある場合はグループ）を付与され、ページの言語で「移動可能」という役割の説明が付与されます。スライダーについては `aria-haspopup="menu"`: 選択により移動メニューが開きます。
- `Space` または `Enter` は要素を選び、上・下の矢印で位置を変更し、左・右の矢印で隣接するリストまたは外部のターゲットに移動します。`Space` または `Enter` は配置し、`Escape` または `Tab` はキャンセルします。
- 各ステップはページの言語でライブ領域を通じて宣言されます。
- ドラッグ中のスクロール領域の端に達した際、自動スクロールが有効になります。

## ガイド

### 属性

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `group` | 文字列 | 空です | テンプレート `^[a-z][a-z0-9-]{0,31}$` | リストグループ: リスト間で要素を移動可能；移動可能な要素を持つリストでは必須です。 |
| `accepts` | 文字列 | 空です | — | このリストが含むその他のグループの要素は、スペースで区切って指定します。 |
| `mode` | 文字列 | `move` | `move`, `copy` | copy: リスト・ライブラリ；その要素は外部にコピーされ、場所を維持します。 |
| `orientation` | 文字列 | `vertical` | `vertical`, `horizontal` | — |
| `label` | 文字列 | 空です | — | 声で発話されるリストの名前です。 |
| `preview` | 文字列 | `silhouette` | `silhouette`, `line` | silhouette は要素の大きさに合わせた間隔を生成します。line は線を描きます。 |
| `inserter-items` | 文字列 | 空です | — | 挿入ポイントは JSON またはプロパティ `inserterItems`: `[{value, label?, icon?, caption?, keywords?, disabled?}]`、文字列 `{type: "heading", label}` および `{type: "separator"}` を提供します。 `sf-sortable-insert` は選択された値を `detail.item` として保持します。空 — 挿入ポイントは存在しません。 |
| `aria-label` | 文字列 | 空です | — | — |

#### すべてのコンポーネントで使用されるもの

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレートの名前； `default` — 内蔵。 |
| `root-class` | 文字列 | 空です | — | 描かれた要素のCSSクラス。 |
| `root-style` | 文字列 | 空です | — | 描かれた要素の独自のスタイル、たとえば `max-width: 20rem`。 |

各属性には、同じ名前のキャメルケースの要素プロパティが対応します。 `icon-start` — `iconStart`。属性 `template` のプロパティは `templateName` と呼ばれます。

### メソッド

パブリックメソッドは存在しません。

### イベント

イベントは自身の要素に到達し、上昇します。名前内の動詞は、[共通の辞書](/ja/guide/smart-components/names/)から取得します。基本要素の共通イベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章で説明されています。

| イベント | `detail` | いつになるか |
|:---|:---|:---|
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | 場所を移動（またはコピー）してください：アイテム、to、index の名前付き要素に1つずつ手動で移動します。適用されます。 |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | ドラッグのステップ：取得、リリース、またはキャンセル。 |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | パレットに新しい要素を配置してください。キャンセル可能です。 |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | アプリのターゲットリストへの表示前に、その項目が「移動」ボタンやドラッグ、キー操作で移動する前に表示される；キャンセル可能： `preventDefault()` 拒否、 `detail.reason` 非表示のメニュー項目上で理由を説明。 |

### コンポーネントについて

| | |
|:---|:---|
| タグ | `<sf-sortable>`、契約 `smart.sortable`、バージョン `1.7.6` |
| 提供バージョン | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。今後のリリースで仕様が変わる場合があります。Studio で動作確認済みです。製品への組み込みは未検証です。 |
| コードの読み込み前 | 読み込み前のプレースホルダーはありません。詳しくは[読み込み前の領域の確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | スクリーンリーダー用のロールは存在しません；署名または `aria-label` が望ましいです；キーボードから：`スペース`, `Enter`, `↑`, `↓`, `←`, `→`, `Esc`, `Tab`, `+`, `Home`, `End`. |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/sortable` |
| クラスの定義 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-sortable` |

## 関連項目

- [エディターのオーバーレイ](/ja/smart/editor/composition-overlay/) — ライブラリから項目を追加するキャンバス。
- [ブロックとセクションの移動](/ja/guide/layouts/editor/moving-blocks/) — ページエディターが移動を反映する仕組み。
