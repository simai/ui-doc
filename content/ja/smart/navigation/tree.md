---
title: "ツリー"
description: "フォルダーやサイト内セクションを階層で表示し、枝の開閉、項目の選択、キーボードによる移動を提供します。"
---

# ツリー

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

フォルダーとファイル、サイトのセクション、カタログのカテゴリーなどの階層を表示します。枝の開閉や項目の選択にはマウスとキーボードを使えます。各項目は[ツリーノード](#ツリーノード)です。短い平坦な一覧には通常のリスト、現在位置を示すパスには[パンくずリスト](/ja/smart/navigation/breadcrumbs/)を使います。

JavaScript を使わない[ツリーの CSS クラス](/ja/components/navigation/tree/)も同じ外観です。

## 使用例

:::example {id="smart-components/tree/overview" label="ツリーの操作" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## マークアップ

ツリーの名前と子項目を指定します。

```html
<sf-tree aria-label="プロジェクトのフォルダー">
  <sf-tree-item label="文書" open>
    <sf-tree-item label="契約書"></sf-tree-item>
    <sf-tree-item label="請求書"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="アーカイブ"></sf-tree-item>
</sf-tree>
```

枝と同じ入れ子の構造で sf-tree-item を配置します。接続時にツリーが子を一度データとして読み取って外し、その後の行は自身で描画します。属性は[ツリーノード](#ツリーノード)を参照してください。

### ツリーノード

sf-tree-item はフォルダー、ファイル、セクションへのリンクなどの 1 項目です。ツリー内では初期データになります。単独で使うと自身で行と、展開時の子ノードを描画します。

label がなければ要素内のテキストが表示名です。value はイベントに含まれるノードのコードです。[ノードの属性](#属性-1)は[データとして渡す項目](#データとして渡す項目)の各フィールドとしても指定できます。

:::example {id="smart-components/tree-item/overview" label="ガイドのセクション" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### フォルダーとファイル

`kind` • 既定値 `folder` • [ノードの属性](#属性-1)

子を持つフォルダーには開閉矢印と状態に応じたフォルダーアイコンが付きます。ファイルは文書アイコンで、展開できません。他の種別と拡張子による判定は[アイコン](#アイコン)を参照してください。

:::example {id="smart-components/tree-item/kind" label="フォルダーとファイル"}
:::

#### ノードのアイコン

`icon`, `open-icon`, `closed-icon` • [ノードの属性](#属性-1)

`icon="false"` はノードのアイコンを隠します。ファイル以外のセクションツリーなどに使えます。open-icon と closed-icon はフォルダー、chevron-open-icon と chevron-closed-icon は矢印を変更します。

:::example {id="smart-components/tree-item/icons" label="独自アイコンとアイコンなし"}
:::

#### 項目名をリンクにする

`href`, `target`, `rel` • [ノードの属性](#属性-1)

href でラベルをリンクにします。target と rel をそのリンクに渡し、Enter で開けます。

:::example {id="smart-components/tree-item/link" label="リンク付きノード"}
:::

#### ノードの状態

`open`, `selected`, `active`, `disabled` • [ノードの属性](#属性-1)

open は枝を展開、selected は選択可能なツリーで選択済みに、active は現在ページとして aria-current="page" を設定します。disabled は開閉、リンク、クリックを無効にします。

:::example {id="smart-components/tree-item/states" label="展開・選択・現在ページ・無効"}
:::

#### ノードをコードで操作

操作は `{outcome: "applied"}` または `{outcome: "refused"}` を返します。葉や子のない項目は leaf、無効な項目は disabled が拒否理由です。

| 操作 | 内容 |
|:---|:---|
| `expand()` | 枝を開きます。 |
| `collapse()` | 枝を閉じます。 |
| `toggleOpen()` | 開閉を切り替えます。 |
| `activate()` | 葉で Enter を押した場合と同じくリンクを開くかイベントを発行します。 |
| `focusItem()` | ノードの行にフォーカスします。 |

sf-tree 内ではツリーの sf-tree-open と sf-tree-toggle を購読します（[イベント](#イベント)参照）。冒頭の例のログでも確認できます。単独のノードは sf-tree-item-open {id, value} と sf-tree-item-toggle {id, open, value} を送ります。

## バリエーション

### アイコン

`icons`, `file-types` • 既定値 `all` • [属性の一覧](#属性)

各行には開閉矢印と種別アイコンを表示します。優先順は個別の icon、kind（folder、file、page、document、image、code、data、table、archive、video、audio、link）、拡張子（例：見積.xlsx は表）、最後にフォルダーまたはファイルです。枝は開閉状態のフォルダーを示し、子のない項目は kind="folder" 以外ならファイルです。

icons="all" は全行、branches はフォルダーのみに表示し、none は矢印のみを残します。file-types="none" なら拡張子から推測しません。

:::example {id="smart-components/tree/icons" label="項目の種類とアイコン"}
:::

### サイズと階層の余白

`size` • 既定値 `1` • [属性の一覧](#属性)

size は 1/2、1、2 の行高・文字・矢印・アイコンを決めます。子の名前が親のアイコンの下に来るよう、1 段の字下げは矢印の列と行内の間隔の合計です。葉も矢印の場所を確保し、同じ階層の名前を揃えます。

:::example {id="smart-components/tree/sizes" label="三つのサイズ"}
:::

### 密度

`data-sf-density` • [表示密度](/ja/guide/size-and-type/density/)

コンパクト密度（画面またはパネルのルートに `data-sf-density="compact"`）では、ツリーの行がボタンや入力欄とともに一段階小さくなります。専用の密度属性はなく、明示した `size` が密度より優先されます。スマートフォンでは密度が効かないため、二つの例は同じ表示になります。

:::example {id="smart-components/tree/density" label="標準密度とコンパクト" preview=inline}
:::

### 静的なツリー

`static` • [属性の一覧](#属性)

static は文書内の構造を全階層が見える入れ子リストで表示します。矢印・Tab 停止点・ホバーはなく、等幅の名前と本文 1 行の高さを使い、字下げはアイコンの幅と余白です。

:::example {id="smart-components/tree/static" label="プロジェクトのフォルダー構造"}
:::

## 動作

### データソースからのデータ

`data-sf-source` • `data-sf-fields`

属性 `data-sf-source` を指定すると、ツリーはサーバー上のデータソースを自分で読み込み、ブランチを開くたびに新たに読み込みます。最初のデータを取得している間は「読み込み中…」の行が表示され、`aria-busy` が付きます。読み込みに失敗すると、「ツリーを読み込めませんでした」と「再試行」（`{id: null}` を持つイベント `sf-tree-retry`）、「アクセス権がありません」、またはサーバーのメッセージが表示されます。レコードのない応答はエラーではなく空のツリーになります。データソースがない場合は、設定 `loading` とメソッド `loadFailed()` で同じ表示ができます。詳しくは[ページのデータ](/ja/guide/smart-components/data/#ページのデータ-data-sf-source)を参照してください。

```html
<sf-tree aria-label="セクション" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### データとして渡す項目

items は配列です。各項目に id、label、value、href、target、rel、kind、open、selected、active、disabled、icon、open-icon、closed-icon、chevron-open-icon、chevron-closed-icon、open-label、close-label、revision と子配列 children を渡せます。openIcon などの camelCase や kind の別名 type も読めます。識別子は id、value、ツリー内の位置の順に決まります。タグの登録後に設定してください。

:::example {id="smart-components/tree/files" label="ファイルのデータツリー"}
:::

### 行のマークアップと大規模なツリー

描画は[通常のツリー](/ja/components/navigation/tree/)と同じクラスの行を平坦に並べます。`.sf-tree-item[role=treeitem][data-value]`、`.sf-tree-item-container`、`.sf-tree-item-name` を使い、aria-level、aria-setsize、aria-posinset で階層を示します。内部に sf-tree-item タグは残りません。アイコンはフォントの記号です。

- 行は id でデータと対応します。items 内で 1 件だけ変わればその行だけを更新し、枝の開閉状態を保ちます。
- 表示対象が 300 件を超えると、最も近いスクロール領域の表示範囲と前後だけを描画します。sf-tree-window の first と last がその範囲です。元の計測では 2,000～10,000 ノードでも初期描画と各操作は 2 フレーム以内で、開閉・選択・矢印移動は少数の行を更新しました。
- ページ側から行を探すときはタグ名ではなく .sf-tree-item[data-value] を使います。

### 選択

selection でクリックの動作を選びます。

| 値 | 動作 |
|:---|:---|
| `none` (既定値) | リンクを開くか sf-tree-open を送ります。 |
| `one` | 1 項目を選択します。 |
| `many` | 各項目の選択を個別に切り替えます。 |

selected は現在のコード、many の selected-ids はレコード順の全選択 ID です。初期選択はノードの selected 属性またはデータの selected: true で指定します。

:::example {id="smart-components/tree/selection" label="選択モード"}
:::

### イベント

| イベント | 発生時点 | event.detail |
|:---|:---|:---|
| `sf-tree-open` | ラベルをクリック、またはリンクなしの葉で Enter | id、value |
| `sf-tree-select` | 選択変更 | ids、id、selected |
| `sf-tree-toggle` | 枝を開閉 | id、open、value |
| `sf-tree-move` | accept-records の項目にレコードをドロップ | ids、parent、before、source |
| `sf-tree-attach` | accept-files の項目にファイルをドロップ | files、parent |
| `sf-tree-window` | 表示範囲を更新 | first、last |

ツリーのイベントの detail にはレコードの識別子などのデータだけが入ります。onToggle(handler) は sf-tree-toggle を購読し、最初の引数に行要素を渡します。

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### 操作

expand({id}) と collapse({id}) は枝を開閉します。focusEntry({id}) は未描画なら対象を描画してからフォーカスします。成功は applied、未知のコード・葉・無効な項目などは refused です。

### ノードにドロップする

ファイルマネージャーなどではノードをドロップ先にできます。ホバー中の行を強調し、何をどこに落としたかを通知します。移動・アップロード自体はアプリが行います。

- accept-records は drag-rows を使う[表](/ja/sets/view/table/)などからレコードを受け取ります。sf-tree-move の ids、parent、before、source に基づきアプリが移動して items を更新します。
- accept-files は端末のファイルを受け入れ、sf-tree-attach で files と parent を通知します。

### 初期描画

items の到着を待つ間は行のスケルトンを表示します。マニフェストの `"presentation": {"skeleton": {"late": ["items"]}}` が遅延データを宣言します。[初期描画と遅延読み込み](/ja/guide/smart-components/first-paint/)を参照してください。

## アクセシビリティ

- 操作できるツリー本体に aria-label または aria-labelledby を指定します。ホストのロールは tree です。
- 全体で一つの Tab 停止点です。上下矢印で表示中の行、Home・End で先頭・末尾へ移動します。右は展開または最初の子へ、左は折りたたみまたは親へ移動します。先頭文字で名前を探せます。
- Enter は枝の展開、葉のリンクまたは sf-tree-open。Space は one・many で項目を選択します。矢印でフォーカスを移しても選択は変わりません。
- 各行は名前を持つ treeitem。無効なら aria-disabled、現在ページなら aria-current を示します。
- 開閉ボタンにはページ言語の操作名を使います。open-label と close-label で個別に指定できます。
- 選択可能な項目は aria-selected、複数選択のツリーは aria-multiselectable を示します。

## リファレンス

### `<sf-tree>`

#### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `selection` | 文字列 | `none` | `none`, `one`, `many`, `check` | none はクリックで開き、one は単一選択、many は複数選択、check はチェックによる選択です。 |
| `icons` | 文字列 | `all` | `all`, `branches`, `none` | すべての行、枝だけ、または非表示から選びます。 |
| `file-types` | 文字列 | `name` | `name`, `none` | 明示した種類がない場合、name は拡張子からファイル種別を表示し、none は推測しません。 |
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | 行高、文字、アイコン、開閉矢印、階層の余白を揃えます。 |
| `static` | 真偽値 | 偽 | — | ドキュメント内の構造を常に展開した入れ子リストで表示します。操作用の tree ロール、矢印、Tab 停止点はありません。 |
| `reorder` | 真偽値 | 偽 | — | 行の前後やフォルダー内へ項目をドラッグして移動を要求できます。 |
| `loading` | 真偽値 | 偽 | — | 最初の読み込み中。空のツリーの代わりに「読み込み中…」の行（sf-empty-state processing inline、語 `loading`）を表示し、`aria-busy` を付けます。`items` と `load-failed` で終了します。sf.data のデータソース（`data-sf-source`）は自動で設定します。 |
| `accept-records` | 真偽値 | 偽 | — | 一覧からドラッグした application/x-sf-records+json のレコードを受け付けます。 |
| `accept-files` | 真偽値 | 偽 | — | 端末からドロップしたファイルを受け付けます。 |
| `selected` | 文字列 | 空 | — | 現在項目の ID。many の場合は最後に操作した項目。 |
| `aria-label` | 文字列 | 空 | — | ツリーの読み上げ名。 |
| `items` | オブジェクトのリスト | `[]` | — | 子を含むレコードの配列。未指定時は子の sf-tree-item を一度読み取ります。 |
| `selected-ids` | リスト | `[]` | — | many で選んだ項目の ID をレコード順に保持します。 |

##### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

#### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `expand(args: object)` | オブジェクト | 有効な枝を展開します。未知の ID や葉は拒否します。 |
| `collapse(args: object)` | オブジェクト | 枝を閉じます。 |
| `focusEntry(args: object)` | オブジェクト | 行を必要に応じて描画し、フォーカスします。 |
| `expandAll()` | オブジェクト | 無効な枝以外をすべて開き、開いた枝ごとに toggle を送ります。 |
| `collapseAll()` | オブジェクト | 開いている枝をすべて閉じます。 |
| `loadFailed(args: object)` | オブジェクト | 最初の読み込みに失敗し、表示するものがない場合。空のツリーの代わりに sf-list と同じエラー（sf-empty-state）を表示します。`error`：データソースが利用できない。「再試行」が `retry {id: null}` を送ります。`no-access`：アクセス権がない。`refused`：ホストのメッセージ（`text`）、押す操作はありません。次の `items` で消えます。sf.data のデータソース（`data-sf-source`）は自動で呼び出します。 |
| `onToggle(handler: function, options?: object\|boolean)` | オブジェクト | sf-tree-toggle を購読し、行要素を最初の引数に渡します。 |

#### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-tree-open` | `{ id: any, value: string }` | 項目を開いたとき。 |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | 選択が変わったとき。ids は全選択、id は操作項目、selected は変更後の状態。 |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | 枝の開閉。 |
| `sf-tree-retry` | `{ id: any, value: string }` | 「再試行」（辞書 §5、`retry`）。遅延読み込みのブランチのエラー行では `{id, value}` で、ブランチは再び「読み込み中…」を表示し、ホストが子を読み込み直して新しい `items` を渡します。ツリー全体のエラー（`load-failed error`）では `{id: null, value: null}` で、ツリーは読み込みの行を表示し、ホストがツリーを読み直します（sf.data のデータソースはどちらも自動で行います）。イベントをキャンセルするとエラー行またはエラーのままになります。 |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | レコードの移動要求。parent が null なら最上位、before が null なら末尾です。 |
| `sf-tree-attach` | `{ files: array, parent: any }` | ノードにファイルをドロップしたとき。 |
| `sf-tree-window` | `{ first: number, last: number }` | 表示対象が 300 行を超えるツリーで描画範囲が変わったとき。 |

#### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-tree>`、契約 `smart.tree`、バージョン `2.7.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="menu"` を出力すると読み込み中の領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ツリーとして読み上げられます。Tab、矢印、Home、End、Enter、スペース、先頭文字で操作します。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `label` | 文字列 | 空 | — | ノードの名前。未指定なら要素内のテキストを使います。 |
| `href` | 文字列 | 空 | — | リンク先の URL。 |
| `target` | 文字列 | 空 | — | リンク先の表示コンテキスト。 |
| `rel` | 文字列 | 空 | — | リンクの rel。 |
| `kind` | 文字列 | 空 | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | 種類を示すアイコン名の分類。指定がなければ拡張子、子の有無などから決めます。 |
| `value` | 文字列 | 空 | — | 行の data-value とイベントに含めるノードの識別子。 |
| `disabled` | 真偽値 | 偽 | — | 展開や選択を含む操作を無効にします。 |
| `has-children` | 真偽値 | 偽 | — | 子を遅延読み込みする枝。まだ子がない時点から開閉矢印を表示できます。 |
| `open-icon` | 文字列 | `folder_open` | — | 開いたフォルダーのアイコン。 |
| `closed-icon` | 文字列 | `folder` | — | 閉じたフォルダーのアイコン。 |
| `icon` | 文字列 | 空 | — | 独自アイコン。false は非表示、空なら種類などから決めます。 |
| `chevron-open-icon` | 文字列 | `keyboard_arrow_down` | — | 開いた枝の矢印。 |
| `chevron-closed-icon` | 文字列 | `chevron_right` | — | 閉じた枝の矢印。 |
| `open-label` | 文字列 | — | — | 閉じた枝を開く操作の名前。 |
| `close-label` | 文字列 | — | — | 開いた枝を閉じる操作の名前。 |
| `item-class` | 文字列 | 空 | — | 行の外枠に付けるクラス。 |
| `container-class` | 文字列 | 空 | — | 行コンテナに付けるクラス。 |
| `name-class` | 文字列 | 空 | — | 行の名前に付けるクラス。 |
| `open` | 真偽値 | 偽 | — | 展開状態。 |
| `selected` | 真偽値 | 偽 | — | 選択状態。 |
| `active` | 真偽値 | 偽 | — | 現在のページを示し、aria-current を付けます。 |
| `items-data` | オブジェクトのリスト | `[]` | — | sf-tree の項目と同じ形式の子データ。未指定なら子要素を一度読み取ります。 |

##### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

#### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `expand()` | オブジェクト | 枝を開きます。 |
| `collapse()` | オブジェクト | 枝を閉じます。 |
| `toggleOpen()` | オブジェクト | 開閉を切り替えます。 |
| `activate()` | オブジェクト | 葉で Enter を押した場合と同じくリンクを開くかイベントを発行します。 |
| `focusItem()` | オブジェクト | ノードの行にフォーカスします。 |
| `setOpen(open?: boolean)` | オブジェクト | 開閉を設定して sf-tree-item-toggle を発行します。 |
| `onToggle(handler: function, options?: object\|boolean)` | オブジェクト | sf-tree-item-toggle を購読し、ハンドラーにイベントを渡します。 |

#### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-tree-item-open` | `{ id: string, value: string }` | 名前をクリック、またはリンクのない葉で Enter を押したとき。 |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | 枝を開閉したとき。 |

#### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-tree-item>`、契約 `smart.tree-item`、バージョン `1.4.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="line"` を出力すると読み込み中の行を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きのツリー項目です。矢印、Home、End、Enter、スペースで操作できます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## 関連項目

- [ツリーの CSS クラス](/ja/components/navigation/tree/) — 静的な階層表示。
- [パンくずリスト](/ja/smart/navigation/breadcrumbs/) — 現在ページまでのパス。
