---
title: "テーブル"
description: "サーバーのコレクションをテーブルで表示します。検索、フィルター、行選択、操作、列設定、ページ切り替えに対応します。"
---

# テーブル

:badge[sf-view]{variant=outline scheme=on-surface size=1/2} :badge[1.41.1]{variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{variant=outline scheme=on-surface size=1/2} :badge[1.40.1]{variant=outline scheme=on-surface size=1/2}

商品、注文、利用者など、データベースのレコードをテーブルで表示します。検索とフィルターは上部、選択と操作は各行、ページ切り替えは下部に配置し、列は利用者が設定できます。管理画面で多数のレコードを項目ごとに比較する場合に適しています。データ、権限、実際の処理はアプリが管理します。`<sf-view-table>` は受け取ったデータを表示し、利用者の要求をイベントで通知します。`<sf-view>` はテーブルを包み、ホストポート経由でアプリと接続します。どちらも `view` セットに含まれます。

**`view` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI View](/ja/sets/view/)（リポジトリ `simai/ui-view`、npm `@simai-studio/view`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。セットのリリースに含まれるコンポーネントのバージョンは [データビュー](/ja/sets/view/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/table/overview" label="プロジェクト一覧"}
:::

## 用途

### セットの組み込み

`<sf-view-table>` と `<sf-view>` は `view` セットが提供します。Pro ライセンス（PolyForm Small Business 1.0.0 または PolyForm Noncommercial 1.0.0）が適用され、SIMAI の商用ライセンスもお申し込みいただけます。Core の script タグに次の一行を指定します。

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

セットには [`<sf-view-properties>`](/ja/sets/view/properties/)、ボード、カード、カレンダーも含まれます。詳細は [セットの組み込み](/ja/sets/connect/) を参照してください。旧 `pro` パッケージのリリースを固定済みの場合は、[Pro](/ja/pro/) の手順でそのコピーを読み込みます。

### 名前と設定キー

`aria-label` はテーブル領域の読み上げ名です。アクセシブルな名前は必須です。`table-settings-key` は利用者の列設定を保存するキーです。未指定の場合は要素の `id`、`id` もなければページ内のインスタンス番号を使います。同じテーブルを複数ページで使用する場合はキーを明示してください。

### 列と行

データは属性ではなくメソッドで渡します。`setColumns(columns)` でアプリが許可する列、`setRows(rows)` で現在のレコードを指定します。`setTableData(patch)` は複数の項目をまとめて更新し、`addRows(rows)` は「さらに表示」で次のページを追加します。列には安定した `key`、行には安定した `id` が必要です。

`sortable: true` のある列は見出しを選ぶと並べ替えを要求します。テーブル自身は行を並べ替えず、`{key, direction}`（`asc`、`desc`、`null` のいずれか）を含む `sf-view-table-sort-change` を送ります。アプリが並べ替え済みのデータを読み込み、`setSort(key, direction)` で現在の並び順を表示します。

### データの状態

`data-state` または `setDataState(state)` で、データの状態（`loading`、`populated`、`empty`、`error`）を指定します。既定の `auto` では行の有無で通常表示と空の状態を切り替えます。表示済みの行を再読み込みする際は、位置を保ったまま薄く表示します。`error` では再試行ボタンを表示し、押されると `sf-view-table-refresh` を送信します。各状態の文言には `loading-text`、`empty-text`、`error-text`、`retry-text` を指定でき、省略時はページ言語の既定値を使います。`loading-text` は画面に表示せず、スケルトンの表示中にスクリーンリーダーで読み上げます。

### シェルの構成要素

論理的属性には、以下のような表現の部分が含まれ、排除されます。 `toolbar` ツールパネル、 `selectable` 行列と大規模行動の選択 `settings` コラムの設定、 `actions` 行の動作と「作成」ボタン、 `row-actions` 行の動作コラムのみ(「作成」ボタンが残ります) `pagin`; `pagination-total`, `pagination-page-size` で、 `page-sizes` 記録の総数、ページサイズ、サイズの選択を設定します。 `sf-pagination-change`, `sf-pagination-size-change` で、 `sf-pagination-load-more` から来る [ページネーション](/ja/smart/navigation/pagination/). `vertical-scroll="page"` 表の代わりにページを振り回す。 `context-menu-columns` ( 1 から 4) 列に設定メニューを分割します。

`<sf-view>` 自身の表示要素を選ぶ属性は `chrome` です。`toolbar`、`pagination`、`select`、`settings` を指定でき、省略時はすべて有効です。`toolbar` はビュー標準の検索欄です。`content` スロットに独自のツールバーを備えた `<sf-view-table>` を置くと、標準の検索欄は表示されません。`chrome` に `toolbar` がなければ、ビューはテーブルに `layout="table"` を指定します。狭い画面のリスト表示には、テーブル自身に指定した `layout="auto"` が引き続き使われます。

ビュー領域の名前には `<sf-view>` 自身の `aria-label` を使い、省略時は「データビュー」と表示します。「合計」を含むページナビゲーションは、アプリから最初の応答を受け取った後で表示します。読み込み前、エラー時、アクセス拒否時には表示しません。

### 検索とフィルター

検索では入力がいったん止まると、`event.detail.search` に検索文字列を含む `sf-view-table-search-change` を送信します。`setFilterFields(fields)` で利用可能なフィールドと演算子を指定します。フィルターを適用すると `sf-view-table-filter-change` が発生し、`event.detail` にテンプレート（`templateKey`、`templateLabel`）、値 `values`、ラベル `tags` が入ります。`getFilterPayload()` でいつでも同じオブジェクトを取得できます。

`multi-select` と `single-select` の候補はセルと同じ色付きラベルで表示できます。`templateParams: {badge: true}` を使用し、`option.color` に Framework の配色名または 16 進カラー、`option.icon` にアイコンを指定します。

ファイルタイプフィルターは、画像、ドキュメント、アーカイブなど、様々なファイルタイプを表示します。また、カラーフィルターは、サンプルを含むカラーパレットを表示します。両方とも、選択された値を「`in`」という演算子とともに送信しますが、それぞれのファイルタイプに含まれるものは、アプリケーションが決定します。パレットがない色の検索は、テキストとして行われます。テキストフィルターは「含む…」と表示されます。

柱の細胞と特性のタイプによってフィルターの要素は、章に記載されている一般的なセットを描く [特性の種類によるフィールド](/ja/guide/smart-components/field-renderers/).

### 操作と新規作成

行列または選択された行列を上回る行動 `sf-view-table-apply` と `{action, scope, ids, revisions}`: `scope` — `entry` ひとつのラインと、 `selection` 選ばれた者たちのために、 `revisions` 記録の改訂は、その識別に基づいて行列の組み込まれた行動 - `view` (目が、 `edit` (カルダ)と `delete` プレゼンテーションはテーブルのカタログから取り出され、「削除」メニューのラインはエラーの色で塗られていますが、ホストがそのアクションをカタログに指定していない場合でも。 `setBulkActions(actions)` 何事も選ばない限り、大規模な行動を起こす。 `getSelectedRecordIds()` 選択したアイデンティティを返します。

「作成」ボタンは、`sf-view-table-create` を、`{item: null}` に送信します。`setCreateItems([{id, name}])` は、それにメニューを追加し、メニューの選択は、`{item: id}` として伝達されます。`setToolbarActions(items)` は、ツールバーのメニューに独自の操作を追加します。選択は、`sf-view-table-toolbar-action` をキャンセルして、`{action, href}` から送信され、`preventDefault()` がない場合、コンポーネントは`href` の同じサイトに移動します。

で `<sf-view>` 「作成」ボタンが表示される可能性 `create-record` 個別の権利を人によって作成するポートは譲渡されません:ホストは発表します `create-record` 人間のためのアダプターで、そのために作る `view.create_record` 無権利回答 `refused`.

### テーブルとリスト

`layout` レコードの描き方を選択する: `table` 表(表)を表す。 `list` コンパクトリスト、 `auto` テーブルのコンテナが限界になるまで `list-below`コンテナの幅ではなく窓を解決します:開いたパネル付近のテーブルもリストになります。 `<sf-view>` ツールパネルでテーブルを設定 `auto`パネルなしのリストはテーブルであり、 `layout`アプリが書いたのは、 `<sf-view-table>` ひとりで、保存。

コンパクトリストでは、各記録はブロック:選択のフラッグ(`selectable`の場合)、タイトル、その下にはサインとラインメニューのいくつかのフィールド。タイトルは `role: 'title'`の列であり、それなしではデータの最初の列です。フィールドは `priority`の列によって選択されます:より少ない値は重要です、 `priority`なしの列はその順序で残りの後に進みます。 `list-fields`はフィールドの数を指定します(標準的に3)。

:::example {id="smart-components/table/list" label="優先度の高い二つのフィールドを表示するコンパクトな一覧"}
:::

リストのツールバーは1行分のスペースを占めます。検索欄と、隣にフィルターのアイコンボタン、ソートボタン（ソート可能な列がある場合）、および作成ボタンがあります。フィルターのボタンは、現在設定されている条件の数を表示します。条件自体は、横にスクロールされるラベルの行に表示されます。各条件は個別に解除できます。フィルターは、画面全体をカバーするページで開かれます。

### ツリー

可能なアダプター `tree` 木をかぶって、そして、 `<sf-view>` レベルで記録を表示します リクエストへの回答は `tree: {mode: 'tree', parent: null}` レコードは1つのレベルで、それぞれのレコードが記録されます。 `has_children`オープンは意図を高める。 `tree.expand` と `id` 子どものアダプターが、子どものアダプターに `tree.parent`同等にこれ `id`長いレベルはページで来ます: `tree.has_next` で、 `tree.cursor` レベルの終わりに「さらに表示」ラインを追加し、同じレベルの次のページを要求します。 `flat` 普通のリスト、そして `flattened` 検索結果または木のフィルター:すべてのレコードが運ばれます。 `path`根から道、そしてコンパクトリストは、タイトルの下でそれを表示します。

木はタイトルの列(`role: 'title'`)またはデータの最初の列から成長します. ラインは、その列がレベルで偏差を得る、ボタン開く場合、ノードが子供を持っている場合、およびアイコン: `icon`と `icon_expanded`の記録、それらなしに - ノードのためのフォルダーとカードのための文書. フィールド `icon`と `icon_expanded`は、バージョンのポートに含まれています 1.9.0。

移転は可能性を含む。 `tree-move`行動 `move` から `actions` レコードは場所の選択を開きます:プレゼンテーションはアダプターの意図を要求します `node.targets`親が許可されている場合、それらを示す(アダプターが許可する場合、根)と送信 `node.move` 新しいと `parent`・ポジション `index`もしアダプターが順序を変更することを許可するなら、レコードの修正。 `create` ノード内で記録を生成する: `view.create_record` 出るC `parent`両方のアクションは、それらをリストする記録にのみ表示されます。 `actions`.

`<sf-view-table>` 木はただ描く: `__tree` の行は `<sf-view>` を書く. ノードボタンを押すと `sf-view-table-expand` を送信します `{id, expanded}`, 行「さらに見る」 - `sf-view-table-load-more` を `{direction, parent, cursor}`; 両方に表示が応じます. 木の意図は、それは上昇する、イベント `sf-data-view-tree` を `{intent, payload}` に 来る. 彼らの方法によって `expandNode(id)`、 `collapseNode(id)`、 `loadMoreNodes(parent, cursor)`、 `openMoveDialog(record)` は、コードから同じことを表示します。

### 列の幅と順序

幅。列の幅を、見出しの間の線に引き伸ばします。その線に、非表示の操作バーが表示され、カーソルが `col-resize` に変わります。また、行をドラッグ中に、列の端が表示されます。この操作バーは、「列の幅を変更」という名前のボタンです。キーボードから `Tab` でアクセスし、`ArrowLeft` と `ArrowRight` のキーで幅を変更できます。境界は `minWidth` と `maxWidth` で設定されます。

列を移動させる際、その見出しをドラッグします。列を移動させながら、すべての行で列がぼやけ、列が配置される場所には、テーブル全体の高さ分の点線枠が表示されます。固定された列は、他の固定された列の中でのみ移動し、他の列は通常の列の中で移動します。マウスによるクリックではなく、テーブルの設定内の列リストでキーボード操作によって順番を変更します。アクション列はシステム固有であり、伸縮や移動はできません。

ドラッグ＆ドロップによるヘッダーの移動は、`SF.Sortable.attach` (参照: [テーブルのカラム](/ja/smart/editor/sortable/#テーブルのカラム-sf-sortable-attach)) で実装されています。スクリプト `sf-sortable` は、最初のドラッグ＆ドロップ時に、ヘッダー自体を読み込みます。幅や順番の変更は、`sf-view-table-save` および `kind: 'columns'` で説明されているように、アプリケーションにイベントとして通知されます。

### 行とファイルのドラッグ

- `drag-rows` — テーブルから行を抽出するには、行を個別に、または選択された行全体をコピーして、別の場所に配置できます。ドラッグ＆ドロップを開始すると、`sf-view-table-rows-drag`と`{ids, source}`が通知されます。例えば、[木](/ja/smart/navigation/tree/)と`accept-records`でこれを実行できます—これにより、データはフォルダに整理されます。
- `row-reorder` - ラインはリスト内でそれらを押すことによって再設定することができます. 押すとき、ラインが立ち上がる場所が表示されます; 放出後、 `sf-view-table-move`から `{ids, before, order}`:移動した識別子、ラインが立ち上がった(`null` - 最後に)と全新しい順序が表示されます. 順序が変わらない場合は、イベントはありません. 順序はアプリケーションを保持します; `<sf-view>` - ホストポート([行の並べ替えとセル内での保存](#行の並べ替えとセル内での保存))を通じて。
- `accept-files` に `<sf-view>` - プレゼンテーションは、コンピュータからファイルを移動することができます:それらが上にいる間、ダウンロードゾーンが見える、リリース後、 `sf-data-view-files-drop` から `{files}` が来ます。

### セル内のチェックボックス

属性 `inline-edit` で、論理細胞 - コラムのセル `type: 'boolean'` - は、記録がその列のフィールドをそのリスト `editable` に呼び出す場合、フラッグになります。

```js
table.setColumns([
  {key: 'title', label: 'タイトル'},
  {key: 'published', label: '公開されました', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: '四半期報告', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: '下書き', published: false, editable: []}
]);
```

フラッグの押しは `sf-view-table-cell-set`から `{id, key, value, revision}`を送信します; アプリケーションが回答するまで、フラッグは削除されます. 表その意味は保存されません: ラインはアプリケーションが回答したものを再描きます. `<sf-view>`では、セル内の記録はホストポート([行の並べ替えとセル内での保存](#行の並べ替えとセル内での保存))を通過します。

操作ボタンは、デフォルトでは、カーソルがある行、フォーカスがある行、または現在選択されている行に表示されます (`row-actions-visible="hover"`)。 `always` は、すべての行にこれらのボタンを表示します。

### 空の状態

答えが来て、行がないとき、表は内側を示す。 [空き状態](/ja/smart/feedback/empty-state/) 自分の理由(理由)は、自分自身が決めている(理由)`refused`) エラー「繰り返す」、「何も見つかりません」ボタンで、何が含まれているかを削除する - 検索、フィルターまたは両方 - または「作成しない」の「作成」で、作成が許可されている場合。 `empty-text` で、 `error-text` タイトルは「ノーレコード」とエラーの状態になります。 `empty` エラーを含む、何らかの理由でブロックを置き換え、「繰り返す」と組み込まれた単語が表示されません。

最初の否定時に、テーブルは文書からスロット要素を削除し、検索結果を表示します。 `id` その後、戻ってくる。 `null` さらに、その後 `customElements.whenDefined('sf-view')`したがって、ブロックへのリンクは、スクリプトのトップレベルで終了します。 `body`パッケージコードが届く前に、イベントによってブロックを変更します。 `sf-data-view-state`表は、属性の原因を記録する。 `emptyContext` イベントを送る前に:

| `detail.state` | 何が、 `table.emptyContext` |
|:---|:---|
| `empty` | `{kind, reset}`: `kind` - `no-access`、 `nothing-found`または `no-data`; `reset` u `nothing-found` - `search`、 `filters`または `both` |
| `error` | `{caused}`: `true` 検索またはフィルターによってエラーが発生した場合 |

スロットブロック内の `id` `retry`, `create` および `reset-query` の操作は、自動的に行われます。 繰り返しリクエストを送信したり、作成意図（ツールバーのボタンのように、`create-record` の可能性を確認しながら）を送信したり、`reset` が指定したものをクリアしたりします。 ページコードからの2回目のリクエストは不要です。

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="解決策">
  <sf-view-table slot="content" aria-label="解決策">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // コードが届くまで
  const words = {
    'no-data': ['解決策はまだない。', [{id: 'create', text: '作成する'}]],
    'nothing-found': ['解決策が見つかりません。', [{id: 'reset-query', text: '検索をクリアする', appearance: 'outline'}]],
    'no-access': ['解決策へのアクセスがない', []],
    error: ['解決策を下げることができなかった。', [{id: 'retry', text: '繰り返してください。', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

`<sf-view>` を使わずに表を単独で配置した場合は、「レコードがありません」とエラーの二つの状態だけを表示します。詳しくは[空の状態](/ja/guide/smart-components/data/#空の状態)を参照してください。

### 一覧ページでのスクロール

`vertical-scroll` `<sf-view-table>`は、上と下を回ることを選択します: `self` - テーブルはそのフレームの内部、 `page` - ページ自体. データのデフォルトは、アプリケーションが別の選択しない場合、そのテーブルを置く `page`. その後、テーブルは、その行の高さに成長し、リストのページに1 - ページ自体を回る. 地平線でテーブルは、その内部を回る: テーブルのラインは、ウィンドウの下端に固定された方向を置き換える。

### 個人用ビュー

`<sf-view>` に `preferences-key`（通常はコレクション名）を指定すると、テーブルの列配置、並べ替え、ページサイズがキー `sf-table/<preferences-key>` の [個人的な見た目](/ja/guide/smart-components/view-preferences/) に保存される。これらは初回リクエスト前に適用されるため、最初のリクエストから利用者の並べ替えとページサイズが反映され、データ列も最初から保存済みの配置で表示される。応答前のスケルトンにはデータ列は表示されない。キーを省略すると設定は保存されない。テーブルのマニフェスト（`persistence.view_preference`）で宣言する値は `columnSettings`、`widths`、`view`、`sort`、`pageSize` の5項目で、初回描画用にサーバーがすべてをページに埋め込める。各項目は以下の `<sf-view-table>` と [個性の意味は、意味の領域](/ja/guide/smart-components/view-preferences/#値のフィールド) を参照。

### 列のテンプレートと設定

列幅、順序、表示、固定はビューの設定である。変更すると `sf-view-table-save` が発生し、`kind: 'columns'`、`reason`、`tableSettingsKey` と設定一式 `columnSettings` が渡される。単独のテーブルではアプリケーションがこれを受け取り、次回読み込み時に `setTableSettings(settings)` で適用する。`<sf-view>` 内では常に個人設定として扱い、`settings.save_personal` に `base_revision` を付けて送信する。リビジョンには `data.column_settings.layers.personal` のものを使い、ホストがまだ個人設定を返していなければ `data.column_settings.target` を使う。どちらにもなければビュー自身が `unavailable` を返し、ホストに要求を送らない。クエリの応答にはリビジョンを含む個人設定か、リビジョン付きの `target` を含めること。

`conflict` の応答には `answer` とともに現在のリビジョン `current_revision` と更新後の列 `columns` を含める。ビューは `message` を通知し、次の書き込み用のリビジョンを更新する。ホストが `data.column_settings` を返せばその列設定を使い、それ以外では `current_revision` と `columns` を使う。いずれもなければ一覧を再取得して現在のリビジョンを読み直す。このため同じ端末で次に列を変更したときには新しいリビジョンが使われる。

`saveColumnSettings(columnSettings, {shared, base_revision})` コードから記録する: `shared: true` 一般的な意図 `settings.save_shared` (可能性 `shared-column-settings`テーブルの層を選択することは、人には提供されていないので、一般的な層は、この呼びかけによってページコードのみを記録します。 `base_revision` 改めて、その表紙を置き換える。 `resetColumnSettings()` テーブルの設定で「捨てる」と同じことをします:空のスケジュールを記録します。 `{}` 主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の名誉を、主人公の [個人的な見た目 表の解体](/ja/guide/smart-components/view-preferences/#表のレイアウト-ユーザー設定とポートの設定)保存されたプレゼンテーションは、 `setTemplates(templates)`イベントの「変更」が表示される。 `sf-view-table-template-save`, `sf-view-table-template-select` (`{key}`)と `sf-view-table-template-delete` (`{key}`ひとつは、サンプルです。 `sf-view-table-template-save` フォームまたはテンプレートのマッサージから1つのテンプレートを持ち、テンプレートのタブで「アプリケーション」がいくつか変更された場合(順序、固定、既定の選択) `<sf-view>` 各サンプルを保存する `key` 別々の意図 `view.save`.

保存された全体的な表示はページコードを記録します: ページに送信されます。 `<sf-view>` イベント `sf-data-view-saved-view-intent` と `{key, label, revision, roles}` (`revision` で、 `roles` 主催者(主催者)が主催者(主催者)を送る。 `view.save_shared` 現在のリクエスト、コラム、設定で、可能な `shared-saved-views` ポートバージョン 1.1.0 またはそれ以降; ポート 1.0.0 では、プレゼンテーション自体が適合する `unavailable`同じことをする。 `saveView({key, label, level: 'shared'})`.

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: '遅延'},
}));
```

### ホストポート

`<sf-view-table>` はメソッドでデータを受け取り、イベントで操作要求を通知する。`setHostPort()` メソッドは持たない。アプリケーションアダプターの接続先は `<sf-view>`。`setHostPort(host)` に渡すオブジェクトには `version`、`capabilities` と、`{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}` を返すメソッド `raise(intent, payload, {signal})` が必要である。`<sf-view>` は `simai.dataview-port` ポートの 1.16.0 を使用し、1.0.0 から 1.16.0 までのアダプターを受け付ける。`<sf-view-table>` マニフェストのポートバージョンは 1.0.0。アダプターを渡さなかった場合、`<sf-view>` はイベント `sf-host-port-request` を一度だけ送ってアダプターを要求する。

ホストが発表する可能性 `capabilities`主催者が発表した内容を表示する(`create-record`個別設定(`personal-column-settings`ゲートのゲストは、ゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲートのゲ`inline-edit`改正(`row-reorder`ポート 1.11.0 の可能性は、それらを発表したホストのみが受け取ります。ポート 1.12.0 は、新しい意図や可能性を追加しません:それは、より正確に答えを説明します - `sequence`紛争が原因で、原因が原因で、 `column_settings` 主人公が発表した `personal-column-settings` あるいは `shared-column-settings`ホストが送ってこない場合 `column_settings`ポート 1.16.0 は、保存済みビューのレベルと人間の個人的な状態を追加します:保存済みビューはそれぞれそのレベルを呼びます。 `system` (製品の種類) `shared` (すべての人のために)または `personal` (自分の) 種類のメニューは、それらをレベルに分類し、システムの見た目はポートを通して記録されません - 人間の変化は、新しい見た目で保存されます。 `personal-preferences`最初の答えは、 `query.change` 送る `data.preferences` (ページの行数、表示ゾーンが開かれているかどうか、最後のオープン表示とレビュー) `preferences.save` 変更されたものだけを送信します; この機能なしでゲストのプレゼンテーションは、ブラウザの状態を保存します. すべての追加は必須ではありません. テーブル自体では、同じ部分が含まれ、属性を無効にします。 `creatable`, `settings-menu` で、 `filter-templates`.

アドバイザーの答えはコンバーットであり、データはそのフィールドにあります `data`;ポートはコンバーット(`answer`)とそれぞれの意図に対する回答データを記述します (`answer_data`)。アドバイザーはサーバーに意図を送信し、そのコンバーットを返す:サーバー自身が決定し、答える `applied`、 `conflict`または `refused`. HTTPのエラーは、アダプターは `unavailable`に変換し、アプリケーションがサポートしていない意図は、サーバーは、理由 `capability-not-provided`で答える `unavailable`で拒否します。

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

通信、セッション管理、CSRF 対策はアプリケーションが担当する。ポートが規定するのは操作要求、その `payload`、応答の形式である。

- `answer` の値は `applied`、`conflict`、`refused`、`unavailable` のいずれか。`message` には利用者向けの説明を入れる。一覧の取得要求 `query.change` が拒否されたか利用不能で、応答に空でない `message` がある場合、ビューはその内容を「権限なし」またはエラー状態の見出しに使い、ステータス領域でも読み上げる。メッセージはプレーンテキストとして表示する。`unavailable` に説明があれば、たとえば「一覧を準備中です」のように画面上で理由がわかるため、別のエラー通知は出さない。`message` がなければ、ビューの既定の文言と通知を表示する。

  `refused` が「権限なし」を意味するのは、`reason` を省略した場合、`forbidden`、`access_denied`、`scope_denied` の場合、またはホスト固有の名前が `_access_denied` か `_scope_denied` で終わる場合だけである。この場合は行、ツールバー、選択機能、作成ボタンを隠す。それ以外の理由はクエリのエラーとして扱う。たとえば長すぎる検索語や無効なフィルターによる `query_invalid` では、ホストの `message`（省略時は「要求に失敗しました」）を表示する。ツールバー、入力済みの検索語、フィルターは残るので、その場で修正できる。追加の通知は出さない。
- `reason` は、拒否または利用不能の理由をプログラムから識別するための文字列。ホストは独自の値も指定できる。`message` がある場合はその内容を優先し、省略時はポートが定める理由に応じて、ビューがページの言語で次の文言を表示する。

  | `reason` | ビューのメッセージ |
  |:---|:---|
  | `capability-not-provided` | ホストはこの操作をサポートしていません。 |
  | `confirm_required` | 先に操作を確認してください。 |
  | `not-confirmed` | 操作をキャンセルしました。 |
  | `port-not-connected` | データソースが接続されていません。 |
  | `no-base-revision` | ビューが現在のリビジョンを取得できないため設定を保存できません。ビューを更新してください。 |
  | `record_invalid` | レコードが見つかりません。 |
  | `forbidden` | この操作に必要な権限がありません。 |
  | `stale-revision` | データが変更されました。ビューを更新してからもう一度操作してください。 |

  それ以外の理由では、応答の種類に応じたメッセージを表示する。たとえば `refused` なら「操作が拒否されました」と表示する。
- `query.change` と `query.count` の応答では、要求の通し番号を `sequence` に返す。ビューは古い要求への応答を破棄する。この動作は `query-answer-names-its-sequence` で検証する。
- 競合時には、更新の基準とすべきリビジョンを `current_revision` として `answer` と同じ階層に返す。`data` には入れない。列設定の競合では、レイヤーの現在の列を `columns` に返す。一括操作の競合では、古いレコードごとに `{id, current_revision}` を `conflicts` に含める。`current_revision` がない場合、ビューは一覧を再取得する。
- ポートの `data` は `columns`、`records`、`total`、`has_next`、`echo`、`column_settings` などを含む。列設定は個人設定か共有設定を提供するホストにのみ必須。ビューは `data` がない `query.change` の応答をエラーとして扱う。クエリへの応答には毎回 `records` と `echo` が必要で、最初の応答から `columns` を保持し、次に指定されるまで再利用する。`count-on-request` のないホストは `total` を返す。この機能があれば件数を数えずに `has_next` を返せる。レコード変更への応答では更新した行だけを `data.records` に含めてもよい。`data` を省略するとビューは一覧を再取得する。
- `confirm_required` による拒否には、`digest` と `summary` を含む `data.confirm` が必要。ビューは利用者に確認し、確認結果を付けて同じ操作要求を再送する。

アダプターを `setHostPort()` に渡すと、最初の `query.change` が `reason: 'host-connected'` で自動送信される。`payload` は `{sequence, query, reason}` で、ビューが送る `query` には常に次の5項目がある。検証ケースは必要な項目（たとえば `page` と `per_page`）だけを送るため、省略分にはホストが表の既定値を補う。

| `query` のフィールド | 内容 |
|:---|:---|
| `search` | 検索文字列。既定値は空文字列 |
| `filters` | フィルターの値を格納するオブジェクト。既定値は `{}` |
| `sort` | 並べ替え条件の配列 `[{key, direction}]`。並べ替えを指定しない場合は空配列 |
| `page` | ページ番号（1 から開始） |
| `per_page` | 1 ページあたりの件数。既定値は 25 |

ページサイズの候補はページネーションの `page-sizes` で指定する。既定の候補は 10、20、30、40 で、ビューが現在の件数（たとえば 25）も追加する。候補を変えるには `<sf-pagination slot="pagination" page-sizes="25,50,100">` のようにスロットに設定する。ビュー内部の `<sf-view-table>` に `page-sizes` を指定しても反映されない。

検索、絞り込み、並べ替えを行うと `page` は 1 に戻る。`reason` は要求のきっかけを示す。`search`、`filter`、`sort`、`page-change`、`page-size-change`、`show-more`、`retry`、`after-write`（更新後の再取得）がある。

行に対する操作と、ホストに送る要求の対応は次のとおり。

| 利用者の操作 | ホストへの要求 |
|:---|:---|
| 1 件のレコードの `view` 操作 | `record.open` |
| 1 件のレコードに対するその他の操作 | `record.mutate`。`revisions` には、文字列のレコード ID をキーにしたリビジョンを渡す（例：`{"1": "r1"}`） |
| 選択した記録に対する操作— 選択メニューから、または複数を選択した場合 | `bulk.apply_selected` |
| 作成ボタン | `view.create_record` |
| セル内のチェックボックス（`inline-edit`） | `record.set` |
| フラットな一覧で行をドラッグして移動（`row-reorder`） | `record.reorder` |

行操作（`sf-view-table-apply`）がそのレコードの `actions` に含まれていなければ、ビューが `action-not-allowed` を返し、ホストには送らない。一括操作（選択パネルの `sf-pagination-apply`）は選択が 1 件でも `bulk.apply_selected` を使用する。この操作には `bulk_delete` など、個々のレコードの `actions` にはない ID も使用でき、権限はホストが確認する。ビューは選択した行が現在の応答に含まれることを確認し、そのリビジョンを付ける。応答にない行はその場で拒否する。標準のラベルがあるのは `view`、`edit`、`delete` のみ。独自操作のラベルとアイコンはクエリの応答の `data.row_actions: [{id, label, icon}]` に含める。登録のない操作には「操作」というラベルが付き、コンソールにその ID を含む警告が表示される。`record.open` と `view.create_record` 後の画面遷移はアプリケーションが担当する。

ポートはフィルターフィールドの定義を送らない。テーブルに「フィルター」ボタンが表示されるのは、ページがフィールドを渡した場合、保存したテンプレートがある場合、または既に絞り込みが適用されている場合である。フィールドを定義するには、ページから `<sf-view-table>` をビューの `content` スロットに配置し、そのテーブルの `setFilterFields(fields)` を呼ぶ（[検索とフィルター](#検索とフィルター)）。設定した条件はビューが `query.filters` に入れてホストに送る。

再び挑戦 `setHostPort()` 改装器を変更してリストを再度要求します。 `raise` エラーが発生したか、または要求が中断されたか `signal`表示がエラーを示す; 古いリクエストへの回答が削除されます。 `refused` で `query.change` 「アクセスできない」を意味する:前の回答とページの行が削除され、それらと共にツールパネル(検索、フィルター、「作成」)とラインの選択とテキストが隠されます。 `message` 通知が届き、「アクセスできない」ブロックに表示されません。 `applied` パネルを返し、著者が指定したものを選択します。 `unavailable` 誤りを示すと、そして `message` 答えは読まない! 答えは読まない! `sequence` しかも、彼が `refused` あるいは `unavailable`答えは、現在の要請に対する答えと見なされていません。

ポートカードの記録(`<sf-view-properties>`)はそのフォーマット:記録は、 `data`なしで、答えの本に到着します。

ポートは、コンポーネントから別々に結合を説明します:

| ポートの一部 | 何が彼女の中にあるのか。 |
|:---|:---|
| データ | 音響機器、修正されたデータ、許可された操作と記録用のフィールド（`editable`）、総数、リクエストのエコー、およびレイヤーごとの音響設定 |
| エホ 要望 | 人が選択した内容、アプリが適用した内容、拒否された内容、検索、並び替え、ウィンドウ、そして表示変更時に失われたもの |
| 意図 | 記録へのアクセス、セル内のフィールドの記録、記録の並べ替え、選択とフィルタによるバッチ処理、個人用および全ユーザーの設定保存、テンプレートの作成 |
| 機会 | 保存された設定、共通のスピーカー設定、フィルタによるパッケージ、録音に関する操作、作成、個別のスピーカー設定、セルへの録音、行の並び替え—このアプリケーションは、提供する機能について宣言します。 |
| 設定 | 層 `package`、`shared`、`personal`；常にレイヤーの復元に対して記録され、リセットは、`{}`という空のレイアウトの記録に対して |
| コロンビア語辞書 | 視認性、秩序、幅、最小幅、スペースが限られた場合の優先順位、固定 |

データとともに権利が与えられます。各記録には、アプリケーションがその特定のために許可する行動のリストと、アプリケーションが提示する情報が含まれています。現在のバージョンは [港 1.12 0](/ai/ports/simai.dataview-port/1.12.0/port.json) と [チェックセット](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json) です。以前のバージョンは、近くで公開されています。アプリケーションは、すべての検証が完了したときに、ポート版のバージョンをサポートすることを宣言します。連携ルールは、[ゲストポートの標準](/ja/guide/standards/map/#ホストポート-simai-composite-host-port) に記載されています。

### ページ側のコードで扱うクエリとイベント

`changeQuery(patch, reason)` 合併 `patch` リストを求めていると、現在の質問です。 `patch` フィールド `query`: `search`, `filters`, `sort`, `page`, `per_page`. `reason` ホストは、 `payload.reason`沈黙のあと、 `query-change`理由だけ `page-change`, `page-size-change` で、 `show-more` 保存 `page`何でも原因1つになる。 `search` で、 `filter` 要望を人の行動として記録する:その回答のエラーはすぐに発表されます. パネル上の検索フィールドは、誰がそれを要求したかを示す要望の検索ラインを表示します: 次に `changeQuery({search: '契約書'})` 「契約」が含まれています。 `refresh(reason)` 現在の要請を繰り返す。

| イベント | `detail` |
|:---|:---|
| `sf-data-view-state` | `{state, message, instance_id}`: `state` — `loading`、 `populated`、 `empty` または `error`; `message` — ホストへのロード、エラー、または通知に関するテキスト |
| `sf-data-view-answer` | ホストからの任意のメッセージへの応答： `{intent, answer, reason, message, data, sequence, effects, instance_id}` — 応答に含まれていないフィールドが存在する |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`プレゼンテーションはそれに答える。 `resetColumnSettings()` |

### アプリと接続する例

例は、ホストポートを通じてアプリケーションに `<sf-view>` を接続します. アプリケーションは、ここで、複数のラウンドのJavaScriptとメッセージのマシンと回答の遅延を含みます; ページ `raise()` に同じ意図をサーバーに送信し、同じコンバータでその回答を返します. テーブルの上のスイッチは、アプリケーションの回答を変更します: データ、アクセス拒否またはサーバーの故障. 表示が拒否されると、ライン、ページの行、ツールパネルを削除し、「アクセスできない」ブロックを表示し、 テキスト `message` は通知を表示します。

:::example {id="smart-components/table/application" label="アプリケーションと連携したデータビュー"}
:::

例えば、アダプターは何をしますか?

- 最新バージョン `1.12.0` と、`row-actions` および `personal-column-settings` の機能が発表されます。発表されていない機能がある場合、アプリケーションの開始前にその機能は利用できません。また、その機能に関連するインターフェースは表示されません。
- サポートされていない機能に関する `unavailable` (理由: `capability-not-provided`) については、`sequence` と呼ばれる。これには、要求への応答（拒否やエラーを含む）も含まれる。
- `query.change`は `applied`と `data`に合致する:列、ページの記録、 `total`、エホの要望、行動のカタログ `row_actions`、個人の層を持つ列の設定;
- 記録の値をコラムの鍵の下に直接置く: `{id, revision, actions, name, owner, status, updated_at}`;
- `record.mutate` の場合、変更された記録のみを返します。この機能は、指定された行を正確に複製します。
- `settings.save_personal`は、個人層の審査と `base_revision`を結び、分離時に `conflict`を回答します。
- 細胞の日付は、同じ物体の `formatFieldValue(field, value)`(参照 [特性の種類によるフィールド](/ja/guide/smart-components/field-renderers/))の方法で書かれますが、その場合、細胞には `2026-10-01T09:00:00Z`の元値が残ります。

レコードとエッハ:

| 畑 | 何がその中にあるのか。 |
|:---|:---|
| `id`, `revision` | 記録の識別とその審査; 審査は行われる `revisions` 意図 `record.mutate` |
| `actions` | アプリケーションがこの記録に許可する行動 |
| `<コラムの鍵>` | セルの意味; タイプは `property_type` 列を指定します |
| `echo.search`, `echo.sort`, `echo.page`, `echo.per_page` | アプリケーションは要求から |
| `echo.filters_chosen`, `echo.filters`, `echo.filters_rejected` | 選択したフィルター、適用されたフィルター、偏ったフィールド |

### 行の並べ替えとセル内での保存

ポート 1.11.0 は、最も新しいバージョンであり、単に以下の機能を追加するものです。1.10.0 を宣言したホストは引き続き動作し、このバージョンはそれらの機能を提供しません。1.11.0 を宣言したホストは、`capabilities` で宣言した場合のみ、これらの機能を受け取ります。

セルに記録する(`inline-edit`※リストに記載されている名称は、 `editable` この人が場所で変更する権利のあるフィールドの鍵; リストなしではそのようなフィールドはありません。 `inline-edit`論理的フィールドは、 `editable` 圧力が意図を高める `record.set`:

| 畑 | 何がその中にあるのか。 |
|:---|:---|
| `record_id` | 記録、行、または全数の識別 |
| `key` | フィールドの鍵 |
| `value` | 新しい意味、ただ `true`または `false` |
| `revision` | 最後に見たレコードのレビュー |
| `confirm` | ホストが要求した場合の確認 |

ホストは保存された値を再確認し、バージョンとの比較を行います。 `applied` にある記述は、現在の形式でこの行のみを複製することで、`data.records` に記録される可能性があります。しかし、この記述がない場合、リストは再度問い合わせられます。他の記録を変更する（例えば、フィールドを必須にする）記述の場合、ホストはまず、`confirm_required` と `data.confirm` の理由で拒否し、ユーザーに確認を求め、`confirm` で意図を再確認します。`applied` (`conflict`、`refused`、`unavailable`) 以外のすべての回答は、記録が保持する値をセルに保持します。

行の並び替え (`row-reorder`)。平坦なリストのみの場合：ツリー表示では、並び替えは`node.move`で行われます。この機能は、テーブルに`row-reorder`を適用し、すぐに新しい並び順を表示し、`record.reorder`を向上させます。

| 畑 | 何がその中にあるのか。 |
|:---|:---|
| `record_ids` | ドラッグ＆ドロップで移動した記録を、移動順序通りに、1つ以上、重複なしで表示する。 |
| `before` | 記録が書かれているか、 `null` 最後に |
| `revision` | 最初の移動記録の改訂 |
| `confirm` | ホストが要求した場合の確認 |

`applied`の回答は、 `data.records`に移動した記録を持ち込むことができますが、リストは再度要求されます。 例えば、現在の修正の `conflict`の回答には、提出は以前の順序を返します。

1.12.0 ポート検証セット – 44件; そのうち3件は、回答のセルでの記録、承認付きの記録、および古い記録に対する入れ替えを検証します。 `query-answer-names-its-sequence` – これは、リクエストへの回答が、`sequence`と呼ぶことを示します。

### サーバーでの検証

これらの識別子、操作、ソート、フィルタ、および制限は、それらを送信したコンポーネントがそれを信頼しているからといって、単に信頼されるわけではありません。サーバー上で、これらの要素は繰り返し確認されます。

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## アクセシビリティ

- 表(名称)`role="region"`■ 質問 `aria-label`コレクションを呼ぶ「W」 `<sf-view>` 義務名です。
- すべての操作はアイコンのみで行い、すべてのメニューには分かりやすい名前が設定されています。メニュー、フィルター、設定ウィンドウは、`Escape` で閉じられ、元のボタンに戻ります。
- キーボードから列の幅を変更するには、`ArrowLeft` と `ArrowRight` のボタンを使用します。操作中は、ボタンにフォーカスが当たったまま行います。
- 木 - 役割の表 `treegrid`ラインは、レベル、隣人の間の位置、そしてそれらが開いているかどうかを報告します。 `ArrowRight` 線に閉じたノードが開いている。 `ArrowLeft` ボタンボタンは「開く」または「開く」という動作を呼びます。
- コンパクトなリストとは、テーブル名のリストであり、そのパネルのボタンアイコンには、アクセス可能な名前が設定されており、フィルターボタンには、現在適用されている条件の数を示す。
- データ更新は、焦点を変更しません。 負荷の状態はステータスとして表示され、エラーは緊急のメッセージとして扱われます。
- 狭い画面の場合、カラムの表示と優先順位を調整し、テキストのサイズ変更やインタラクションの調整は行わないでください。

## API リファレンス

パッケージのコンポーネントマニファストから収集されたセクション `view` 放出 `view-576ff3348e33` フレームワークの発行について `ui-da57c86bfa12` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

### `<sf-view>`

| | |
|:---|:---|
| タグ | `<sf-view>` |
| 名称 | データ管理における要素による表示: ツールバー、個別のデータポートの周囲にあるコンテンツとページネーション。 |
| 契約 | `smart.view`、バージョン `1.41.1` |
| 供給 | パッケージ `view`(`SF_BOOT_CONFIG.packages.view`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |
| コードの到着前 | サーバーは `data-sf-skeleton="rows"`を書くが、データを待つ間、その骨格を描く([コードの箱](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)) |

#### 属性

- `template` - `string`、前提に `default`. ネイジングのサンプルの名前; `default` - 内蔵。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `chrome` — `string`沈黙の為に `toolbar pagination select settings`どの部分のデザインがこのリストを描くか、穴を通して。 `toolbar` で、 `pagination` 元素の部分を `select` で、 `settings` 表の2つの役立つ列は、これらが同じ種類の詳細であるためここに記載されています: フラッグの列はグループ行動のラインを供給し、 六角の列は列の設定を導き、 内蔵リストにはそれ以外のものはありません。 空白 - すでにタイトルを持っているもののリストの内部にそれらのいずれも描かれていません。 `status` リストにはありません、そしてそれを無効にすることはできません:リストはダウンロードの故障を言えない、空っぽに見えるでしょう、壊れた。 `sf-view` 1.32.0): `search`, `filter` (地形と地形)と `look` (表の「種類」と「列」の隣) `toolbar`, `page-size` (「10」の内側) `pagination`名付けはこれらの部分のいずれかを呼ばないが、それらをすべて保存するので、以前書かれたものは同じように描く;名付けたものは一つでも、それはリスト全体であり、名付けられていない部分は描かれていない。 `chrome="toolbar search pagination"` 帽子の行に1つの検索を描き、階段はサイズを選択せずに。同じリストは、ドキュメントの種類として `head.chrome` (挑戦と挑戦) `view.chrome = [...]` あるいは `view.setChrome([...])`「フィルター」は、ホストがフィルターのフィールドを記述していない場合に、自分で行きます。
- `head` — `string`空虚(空虚)と意味(空虚) `list`何の帽子がリストにありますか? 空白は以前のようにテーブルのパネルです。 `list` リストの帽子:タイトルライン(リストの名前、種類メニュー、表示方法) `sf-segmented`テーブルの「列」と「タイプ」、リストのメニュー「─」が許可されている場合 `describe().permissions`)と帽子のライン(「フィルター」と貼り付け、フィルターフィールド、「掃除」、検索20rem、メニューから「作成」);電話の方法を表示する - マークメニュー、帽子のライン - 「フィルター」、検索と「+」、フィルターフィールドは、横に曲がる1つのライン、それぞれのウィンドウは下のパネル。 `chrome` 含む `toolbar`その後、テーブルは帽子にパネルや6つのスイッチを描きません; ラインメニューが残ります。
- `heading` - `string`、既定に空っぽです リストのタイトルラインのリスト名(`head="list"`); 空っぽ - `aria-label`の紹介。
- `row-cap` – `integer`、デフォルトでは `0` で、値は 0。組み込みリストにおける最大行数。一部が非表示の場合、「すべて表示」というアクションが表示されます。0 は、ページ上のリストと同じように、制限なし。`page-size` – ページごとのアプリケーションの表示 – とは、制限が、すでに表示されているページから要素をいくつ表示するかを決定するためです。
- `expected-columns` – `integer`、デフォルトでは `4`、値：1。 スケルトンの描画数：これはスケルトンの形式であり、上限ではない—アプリケーションからの応答が自身の列を生成します。この情報は、表示するページまたはサーバーが知っています。正しい数の列がある場合、データが到着してもリストは移動しません。
- `list-shape` — `string`既定の空白 電話上のコンパクトリストの記録形式についてのホストのヒント:記録の各部分の行数、最初の名称は、間隔または閉鎖: 「1 1 2 1」は、一行と3つのフィールドの名称、第3の2行でこの形状を描く。 `list-fields` ある行で、それぞれのフィールドはその行(フレーズの長さの意味):短い値リストは隣に置いて、2〜3の行で、したがって、短い値リスト - 状態、金額、都市 - は、記録を短く描き、それについて言わなければなりません(名前と2行の3つの短いフィールド: "1 1", 85 px 390 代わりに 109 スケレトンでは、指示なし)。 `resource` リソースリストのライン(名前のラインとその下のライン) すべての残りは、ヒントの欠如として読み取られます。 `sf-view-table`.
- `port-owner` – `string`、デフォルトでは空。このリストが組み込まれたコンポーネント。このリストを含むコンポーネントに、アプリケーションがどの交換に対応するかを知るための、アプリケーションへのリクエストとともに渡されます。要素ではなく、コンポーネントを指定するため、別の場所に組み込まれたリストには、新しい値は不要です。
- `port-record` – `string`、デフォルトでは空。組み込みのコンポーネントが表示する記録は、アプリケーションのポートへのリクエストで送信されます。
- `port-group` – `string`、デフォルトでは空。このリストで表現される、コンポーネント内のグループ。このリストは、アプリケーションポートへのリクエストとともに渡されます。
- `size` – `string`、デフォルトでは `1`、値： `1/2`、 `1`。ボタンと入力欄のサイズ、およびそれらはテーブル、ページ行、選択バーにも適用されます： `1` または、管理画面のような、密な `1/2`。
- `layout` — `string`沈黙の為に `auto`意味: `auto`, `table`, `list`, `board`, `cards`, `calendar`記録を描く方法: `auto` 席が足りるテーブルとリストはすでに `list-below`; `table`; `list` (この3つは表に送られます。 `board` コロン `sf-view-board` (`kanban` 読み聞かせとして `board`); `cards` ネットワーク `sf-view-cards`; `calendar` 月、週、日、リスト `sf-view-calendar`ホストが書いたテーブル `layout`内蔵の表示(パネルなし) この属性なし - テーブルは以前のように。
- `layout-switch` — `boolean`。既定値は `false`。テーブルのツールバーに一覧とテーブルの切り替えを表示する（`sf-view-table` の `layout-switch`）。選択は `preferences-key` と保存済みビューの設定（`settings.layout`）に記録され、そのビューを開いたときに復元される。幅が `list-below` 未満では一覧だけを表示し、切り替えは表示しない。ツールバーのないビューにも切り替えはない。
- `list-below` - `number`、前提に `600`. ピクセルテーブルのコンテナの幅は、すでに `auto`がリストを描いている(`list-below`の `sf-view-table`); 指定された場合に送信されます。
- `quick-actions` – `string` は、デフォルトでは空です。リストに表示されるボタンアイコンによる操作は、IDごとに最大3件 (`quick-actions` で `sf-view-table`) まで。残りの操作は「もっと」メニューに表示されます。IDは、アプリケーション内の行の識別子で、アイコンは `row_actions` から取得されます。
- `row-open` – `string`、デフォルトで `title`、値： `title`、 `row`。 `row`： 任意の場所で文字列をクリックすると、コントロール以外の場所をクリックすると、 `record.open` を通じて記録を開きます（`row-open` のように、`sf-view-table` で）。
- `column-search-placeholder` — `string` は、デフォルトでは空です。これは、ビューが描画するテーブルに、column-search-placeholder として渡されます。この場合、テーブル自身のページ言語での説明は表示されません。
- `column-search-empty-text` — `string` は、デフォルトでは空です。これは、ビューが描画するテーブルに、column-search-empty-text として渡されます。この場合、テーブル自身のページ言語での説明は表示されません。
- `column-move-label` — `string`。既定値は空です。指定すると、ビューが描画する表に `column-move-label` として渡されます。省略すると、表がページの言語に合わせて既定のラベルを使用します。
- `filter-apply-text` — `string`、デフォルトでは空です。これは、ビューが描画するテーブルに、filter-apply-textとして渡されます。この場合、テーブル自身のページ言語での描画が使用されます。
- `show-more-text` — `string`、デフォルトでは空です。ページ表示が作成するページネーションに渡され、それがない場合、ページ自身のページネーションが使用されます。
- `selected-label` — `string`、デフォルトでは空です。ページ表示が作成するページネーションに、"selected-label"として渡されます。この場合、ページ自身のページネーション表示は無効になります。
- `total-label` — `string`、デフォルトでは空です。ページ表示が作成するページネーションに、total-labelとして渡されます。この場合、ページ表示自身のページネーション機能は使用されません。
- `pages-label` — `string`、デフォルトでは空です。ページネーションを行う表示で、ページネーションとして渡されます。この場合、表示自身のページネーションの形式が使用されます。
- `first-label` — `string`、デフォルトでは空です。ページ表示が作成するページネーションに渡され、それがない場合、ページ自体で独自のページネーション機能が使用されます。
- `previous-label` – `string`、デフォルトでは空です。ページ表示が作成するページネーションに、previous-labelとして渡されます。これがない場合、ページ自身のページネーションが使用されます。
- `page-label` — `string`、デフォルトでは空です。ページネーションを作成するビューで、ページネーションのラベルとして渡されます。これがない場合、ページ自体で独自のページネーションの表示がされます。
- `next-label` – `string` は、デフォルトでは空です。ページ表示が作成するページネーションに、次へを示すラベルとして渡されます。このラベルがない場合、ページ自体に組み込まれたページネーション機能が使用されます。
- `last-label` — `string`、デフォルトでは空です。ページ表示が作成するページネーションに、last-labelとして渡されます。これがない場合、ページ自体に組み込まれた独自のページネーション機能が使用されます。
- `page-field-label` — `string`、デフォルトでは空です。ページネーションを描画するビューに、page-field-labelとして渡されます。これがない場合、ページ自体で独自のページネーション表示が使用されます。
- `action-choose-label` — `string`、デフォルトでは空です。ページ表示が作成するページネーションの独自のページネーション機能と連携して、action-choose-labelとしてページネーションに渡されます。
- `actions-label` — `string`、デフォルトでは空です。ページ表示が作成するページネーションに、actions-labelとして渡されます。この場合、ページ自身のページネーション機能は動作しません。
- `actions-region-label` — `string`、デフォルトでは空です。ページ表示が描くページ内での独自のページネーション機能と連携して、actions-region-label として渡されます。
- `clear-selection-label` — `string`、デフォルトでは空です。ページ表示が作成するページネーションに、clear-selection-labelとして渡されます。この場合、ページ自身のページネーション表示は無効になります。
- `page-size-label` — `string`、デフォルトでは空です。ページネーションの表示で、ページネーションラベルとして渡されます。これがない場合、ページごとの独自のページネーション表示が使用されます。
- `pagination-aria-label` — `string`、デフォルトでは空です。ページネーションに aria-label として渡され、表示が描画する際に、表示自体が aria-label を設定します。
- `paging` — `string`、デフォルトでは `both`、値： `pages`、 `more`、 `both`、 `endless`。 テーブルの行がページごとに表示される仕組み： `pages`（単にページ番号）、 `more`（最後の行の下に「もっと見る」を全幅で表示）、 `both`（ボタン、その下にページ番号と「48/1–20」のように表示、デフォルト）、 `endless`（リストの終わりを表示したときに次のページが読み込まれる。ただし、テーブルには推奨しません）。「表示」の項目における選択は、各表示タイプごとに保存されます。 `layouts.table.paging`、この属性は、各表示タイプにおいてより重要です。
- `preferences-key` – `string` は、デフォルトでは空です。このリストの個人設定を保持するキー (SF.Preferences, `sf-table/<key>`): テーブルのレイアウト、ソート方法、およびページサイズ。最初の描画と最初のリクエストで適用されます。通常はコレクションです。
- `accept-files` – `boolean`、デフォルトでは `false` です。コンピュータから表示にファイルをドラッグ＆ドロップすると、アプリケーションがファイルを読み込みます。ファイルが表示されている間、リセット領域が表示され、sf-data-view-files-drop {files} が、ファイルを離したことを通知します。
- `collection` – `string`、デフォルトでは空。アプリケーションのコレクションID; デフォルトの偏好キーは、これから取得されます (component.json settings.collection)。
- `current` - `string`、既定に空っぽです.ページに開いた記録のID:その行は `aria-current`を持ちます.この値の記録は何も送信しません (component.json settings.current)。
- `record-card` — `string`沈黙は空っぽ。 `id` パネル `sf-view-properties` ページ:リストまたはボードから開いた記録は、リストの隣に開かれ、そのステップは、順序の順序で行きます(`recordBeside`閉じる(閉じる)は焦点を返す。 `record.open` 以前と同じようにホスト。
- `aria-label` - `string`、前提に `データ表示`。
- `bulk-actions` — `array`.
- `first-answer` — `object`.

#### レイアウト文書内のプロパティ

`smart.view`のタイプのノードは [マケドの文書](/ja/guide/layouts/building/smart-component/)(`simai.composition.document.v1`)に以下を認めます。

- 特性：`template`, `chrome`, `head`, `heading`, `row-cap`, `expected-columns`, `list-shape`, `port-owner`, `port-record`, `port-group`, `size`, `layout`, `layout-switch`, `list-below`, `quick-actions`, `row-open`, `list-roles`, `column-search-placeholder`, `column-search-empty-text`, `column-move-label`, `filter-apply-text`, `show-more-text`, `selected-label`, `total-label`, `pages-label`, `first-label`, `previous-label`, `page-label`, `next-label`, `last-label`, `page-field-label`, `action-choose-label`, `actions-label`, `actions-region-label`, `clear-selection-label`, `page-size-label`, `pagination-aria-label`, `paging`, `preferences-key`, `accept-files`, `collection`, `current`, `record-card`, `aria-label`

属性の意味は、同じ名前の属性と同様に、属性のリストに記載されている類型:ラインの意味は行で書かれている(`"size": "1"`ではなく `1` - 数字は診断によって異なります `schema_enum`または `schema_type`)、論理的な - `true`または `false`。

#### メソッド

- `refresh(args?: object|string)` - `object`を返します. 新しい順序番号を含む現在のサンプルを要求します。
- `changeQuery(args: object)` - 返信 `object`. 検索、フィルター、分類、またはウィンドウを変更します。
- `openView(args: object|string)` - 返品 `object`. 保存されたプレゼンテーションを開きます。
- `saveView(args: object)` - 返信 `object`. 個人的または一般的な表現を保存します: view.save または view.save_shared ポート 1.1.0 または新しい. キーとラベルなしで TypeError を削除するか、または別のレベルのために。
- `deleteView(args: object|string)` - 返品 `object`. 保存されたプレゼンテーションを削除します。
- `applyUnderFilter(args: object)` - 返信 `object`. 現在のフィルターで全フィルター(bulk.apply_under_filter)に確認されたアクションを実行します. 確認Total が現在の総数と同等でない場合、TypeError を削除します。
- `resetColumnSettings()` - 返す `object`. 人間の柱の構成を削除する: 彼の修正に反して記録された空の個人層は、港で削除(記録ではなく削除)です。
- `clearSelection()` - 返す `object`. 行動 `clear-selection`.
- `notify(args: object)` - 返信 `object`. カードの上に1つの通知を表示するか、空のテキストで削除します. 拒否、紛争、アプリケーションの不利用は、それを自分で引き出します。
- `applyProjection(data: object)` - 返信 `null`. すべての3つのスロットでアプリケーションの回答を表示します。
- `saveColumnSettings(columnSettings: object, options?: object)` — 戻り値は `object`。列設定の個人レイヤーまたは共有レイヤー（`settings.save_personal` または `settings.save_shared`）を、リビジョンを指定して保存する。明示したリビジョンを優先し、省略した場合はレイヤー、次いでポートの対象のリビジョンを使う。競合時には `simai.dataview-port` 1.12.0 の規定に従い、応答の `answer` と並ぶ `current_revision` とレイヤーの列設定を採用する。`data.current_revision` と `data.column_settings` も読み取る。競合応答にリビジョンがなければ一覧を再取得する。
- `setHostPort(host: object)` - 返す `object`. 特定のアプリケーションのアダプターを結びつける。
- `updateRecord(id: string|integer, patch?: object)` - 返信 `boolean`. 場所に1つの記録を記録:ラインは再記録され、アプリケーションは何も求められません。
- `expandNode(id: string|integer)` - 返す `object`. アプリケーションの言葉に従って子孫を持っているノードを開く: すでに存在するものから、または tree.expand を通じてアプリケーションへの要請。
- `collapseNode(id: string|integer)` - 返す `null`. 開いたノードを閉じる. これは、紹介の問題であり、アプリケーションは尋ねられません。
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` - 返す `object`. 次のページは、レベル: 根 - 要求を通じて、 ノードの子孫 - ツリー.expand とそのコースを介して。
- `openMoveDialog(record: object)` - 返す `object`. アプリケーションを尋ね、ノードの記録(node.targets)を移動する場所を選択し、その場所から正確に移動する場所(node.move)を移動します。

#### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-view-open` - `detail`: `{ id: any }`. 行の「見直し」行為は、その記録を開くことを要求します `{id}`:キャンセル申請; アプリケーションの `record.open`に従って、処理者がそれを拒否していない場合。
- `sf-view-deleted` - `detail`: `{ ids: array }`. 適用された削除後の事実: `{ids}`。
- `sf-view-answer` – `detail`: `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`。 応答ごとに、表現に関連するポートが利用され、その応答を含むすべての応答を生成します（ポートは接続されていません、機能は宣言されていません、操作は許可されていません）。これにより、ページが結果を表示し、ポートを巻き戻さずに表示できます。アプリケーションの応答オブジェクトは完全に転送され、すべての追加フィールドは変更されません。
- `sf-view-state` — `detail`: `{ state: string, message: string, instance_id: string }`。データ表現の状態が変化するたびに（読み込み、データが入力された状態、空の状態、エラー状態）とともに、その状態を説明する文字列が、その表現の有効範囲で提示されます。
- `sf-view-tree` — `detail`: `{ intent: string, payload?: object }`。 樹木の宣言された意図、 `{intent, payload}`； 以前の `sf-table-tree-intent` は、2027年1月1日までの1回限り適用されます (aliases.json)。
- `sf-view-files-drop` — `detail`: `{ files: array }`。 ファイルを、accept-files から受け取ったファイルを使って、システムからファイルを送信しました。システムは何も読み込みず、ファイルはポートを通過しません。代わりに、アプリケーションがファイルを読み込みます。
- `sf-pagination-count` — `detail`: `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`。 全体のページ表示を要求された場合、最後のページを要求された場合、またはフィルターに対する操作を要求された場合に、ページネーションの表示を送信します。 この表示は、`query.count`という意図に応答します。アプリケーションは、この表示を監視する必要はありません。
- `sf-view-save` — `detail`: `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`ページは、一般的な外観を維持するために、その表にアップします(スローガン 1.1.5、 §9 `save`, `kind: view`ポート 1.1.0 および新規: プレゼンテーション 送信 `view.save_shared` キーと名前は、そのイベントから。 他のタイプのデータは、プレゼンテーションに触れない。 前の名前 `sf-view-saved-view-intent` (そして `sf-data-view-saved-view-intent`は、2027-01-01 まで聞こえ、 `SF.deprecations`.
- `sf-table-action-intent` — `detail`: `{ action_id: string, record_ids: array }`。ビューが購読するテーブルイベント。行または選択した複数行に対して操作が選ばれると、ビューは対象行で許可されていることを確認し、record.open（表示）、record.mutate（単一行）、または bulk.apply_selected をレコードのリビジョンとともに送る。ツリー内の移動操作では移動ダイアログを開き、作成操作では view.create_record を送る。
- `sf-table-column-settings-change` — `detail`: `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`。列幅、順序、固定状態、表示状態の変更をテーブルがビューに通知する。ビューは settings.save_personal を使って利用者の個人設定に保存する。テーブルには保存先の選択肢がなく、ビュー内のテーブルは target を渡さない。共有設定を更新するにはページのコードから saveColumnSettings(settings, {shared: true}) を呼ぶ。
- `sf-table-column-settings-reset` — `detail`: `{ target: string, tableSettingsKey: string|null }`。 ユーザーが、元の設定に戻すようにリクエストしたイベント。この表示は、`resetColumnSettings` を呼び出し、自身のバージョンとは異なる、初期設定のプライベートレイヤーを生成します。デフォルト値はアプリケーションが提供します。
- `sf-table-create-intent` — `detail`: `{ item: string|null }`。 ユーザーが作成ボタンまたはメニュー項目をクリックした際に発生するイベント。この表示は、`view.create_record` を detail を元の形式で送信します。
- `sf-table-query-intent` — `detail`: `{ reason: any, context: object, sequence: integer }`。 データのテーブルに関連するイベント：表示が、そのテーブルのコンテキスト入力ポートを監視し、自身の query.change を用いてリストを再読み込みします。
- `sf-table-template-delete` — `detail`: `{ key: string }`。あるテンプレートのイベント。このイベントは、ビューがテンプレートを閲覧する際に発生します。特定のテンプレートが削除された場合、1つのイベントが生成されます。ビューは、削除されたテンプレートの情報を `view.delete` に渡します。
- `sf-table-template-save` — `detail`: `{ templates: array }`。 フィルタのテンプレートが保存されたイベント。このイベントを監視するビューは、各テンプレートを `view.save` で処理し、key、label、revision、レベル、役割、レイアウト、および設定をそれぞれ `view.save` として管理します。keyがないレコードはスキップされます。
- `sf-table-template-select` — `detail`: `{ key: string }`。 別の保存されたテンプレートが適用される、テーブルのイベント。このイベントは、"テンプレート"タブで別の保存されたテンプレートが適用される際に発生します。このイベントでは、保存されたテンプレートで保存されたフィルターのフィールドが、その状態で保存されたものと一致するように、ビューに `open` を送信します。
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`。要素がアプリケーションポートをまだ保持していなければ、接続ごとに一度だけページにポートを要求する。これは `setHostPort` を受け取るコンポーネントに共通の取り決めで、他のコンポーネントに組み込む側が対象要素を探してメソッドを呼び出す必要はない。応答する側はイベントのターゲットで `setHostPort` を呼ぶ。その場でも後からでもよい。
- `sf-view-list-open` — `detail`: `{ reason: "row-cap", query: object }`。 ユーザーはすべてのリストを要求し、表示制限により一部のみが表示されています。 ユーザーは、同じレコードを含む完全なリストを表示するようにアプリケーションにリクエストします。このコンポーネントは、自身の住所を作成しません。
- `sf-table-cell-set` — `detail`: `{ id: string|integer, key: string, value: any, revision: string|integer|null }`。 ユーザーがセル内のチェックボックスをクリックした際のイベント。この表示は、`record.set` ポートを `simai.dataview-port` 1.11.0 (インライン編集機能付き) に送信し、`record_id`, `key`, `value`、および `revision` を渡します。そして、応答が適用されなかった場合にチェックボックスを返します。
- `sf-table-rows-reorder` — `detail`: `{ ids: array, before: string|null, order: array }`。 データの表示が、表示されたデータの並び順を変更するイベントを監視しています。表示は、新しい並び順を表示し、record.reorder ポート simai.dataview-port 1.11.0 (行の並び替え機能) を送信します。もしエラーまたは競合が発生した場合は、元の並び順に戻します。
- `sf-view-display-change` - `detail`: `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`. 人が帽子のリスト(`head="list"`)を選択した別の方法を表示する; イベントはキャンセルすることができます. キャンセルされない場合は、プレゼンテーションは `data-display`を書き、スケジュールを変更します (`switchLayout`: テーブル ↔ ボード、 マークと カード レコードが保存されます) と一度ホストにスケジュールを要求し、 `query.view {id, type}`を尋ねます; セットのスケジュールのいずれにもない方法は、不利用可能であり、提供されていません。
- `sf-view-settings-open` — `detail`: `{ id: "rights" | "export" | "record-field-add" }`。 ユーザーは、ホストが自身のページで設定しているアクセス権限や、「⋯」または「フィールドの追加」といったフィールド設定でのエクスポートといった、特定の設定を希望しました。しかし、この表示自体は何も開かません。

#### アクセシビリティ

- 役割:領域(`region`)
- 名称:必須
- キー:通常の形式要素と組み込まれたコンポーネント。
- 焦点:データ更新時に焦点が動かない

#### 最小構成のマークアップ

```html
<sf-view aria-label="記録"><sf-view-table slot="content" aria-label="記録"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### ソース

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

| | |
|:---|:---|
| タグ | `<sf-view-table>` |
| 名称 | サーバーデータを含むコレクション全体の表示：検索、フィルタ、テーブル設定、行操作、およびバッチ操作、ページング。 |
| 契約 | `smart.view-table`、バージョン `1.40.1` |
| 供給 | パッケージ `view`(`SF_BOOT_CONFIG.packages.view`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |
| コードの到着前 | サーバーは `data-sf-skeleton="rows"`を書くが、データを待つ間、その骨格を描く([コードの箱](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)) |

#### 属性

- `template` – `string`、デフォルトでは `default`、値： `default`。描画テンプレートの名前； `default` – デフォルト。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `selectable` - `boolean`、前提に `true`。
- `settings` - `boolean`、前提に `true`。
- `actions` - `boolean`、前提に `true`。
- `row-actions` - `boolean`、前提に `true`。
- `creatable` – `boolean`、デフォルトでは `true`。 「作成」ボタンとそのメニューは `actions` に表示されます。 データ表示は、ホストのポート 1.10.0 に対して、`create-record` を宣言していない場合に、これを無効にします。 以前のテーブル設定（有効期限）は、コンテナの動作に関連しており、`sf-view`、`sf-pagination`、`sf-bulk-actions` にあります。 2027年1月1日までは、以前と同様に動作します。 自身で動作するテーブルは、`SF.deprecations` で一度記録されます。
- `filter-templates` – `boolean`、デフォルトでは `true` です。フィルターをテンプレートとして保存するボタンです。データの表示が、ホストが保存したフィルターを保持していない場合に、このボタンを無効にします。以前のテーブルのタイム設定は、コンテナの機能であり、`sf-view`、`sf-pagination`、`sf-bulk-actions` で動作します。2027年1月1日までは、以前と同様に動作します。自律的に動作するテーブルは、`SF.deprecations` で一度記録されます。
- `settings-menu` – `boolean`、デフォルトでは `true`。 列の調整設定にある、列の設定を開くためのギア。 これがないと、列は依然として各行のメニューを表示し続けます。 データ表示は、ポート 1.10.0 のアプリケーションではこれを無効にします。 `personal-column-settings`
- `pagin` – `boolean`、デフォルトでは `false`。以前のテーブル設定（有効期限）は、コンテナの動作 – `sf-view`、 `sf-pagination`、 `sf-bulk-actions` です。2027年1月1日までは、以前と同じように動作します。自律的に動作するテーブルは、`SF.deprecations` で一度記録されます。
- `filter-text` - `string`. 以前の設定は、時間表:これはコンテナの作業 - `sf-view`、 `sf-pagination`、 `sf-bulk-actions`. 2027-01-01 まで、それは以前のように機能します; 表は、それ自体が立っている場合、1回は `SF.deprecations`に記載されています。
- `clear-text` - `string`. 以前の設定は、時間表:これはコンテナの作業 - `sf-view`、 `sf-pagination`、 `sf-bulk-actions`. 2027-01-01 まで、それは以前のように機能します; 表は、それ自体が立っている場合、1回は `SF.deprecations`に記載されています。
- `search-placeholder` - `string`. 以前の設定は、時間表:これはコンテナの作業 - `sf-view`、 `sf-pagination`、 `sf-bulk-actions`. 2027-01-01 まで、それは以前のように機能します; 表は、それ自体が立っている場合、1回は `SF.deprecations`に記載されています。
- `create-text` - `string`. 以前の設定は、時間表:これはコンテナの作業 - `sf-view`、 `sf-pagination`、 `sf-bulk-actions`. 2027-01-01 まで、それは以前のように機能します; 表は、それ自体が立っている場合、1回は `SF.deprecations`に記載されています。
- `pagination-total` – `integer`、デフォルトでは `10`、値：0。以前のテーブル設定（有効期限）：これはコンテナの動作— `sf-view`、 `sf-pagination`、 `sf-bulk-actions` です。2027年1月1日までは、以前と同じように動作します。自律的に動作するテーブルは、`SF.deprecations` で一度記録されます。
- `pagination-page-size` – `integer`、デフォルトでは `10` で、値は 1 から 100 まで。以前のテーブル設定（有効期限）は、コンテナの動作 — `sf-view`、 `sf-pagination`、 `sf-bulk-actions` です。2027年1月1日までは、以前と同じように動作します。自律的に動作するテーブルは、`SF.deprecations` で一度記録されます。
- `page-sizes` – `string`、デフォルトでは `10,20,30,40`。以前のテーブル設定（有効期限）は、コンテナの動作 – `sf-view`、 `sf-pagination`、 `sf-bulk-actions` です。2027年1月1日までは、以前と同じように動作します。自律的に動作するテーブルは、`SF.deprecations` で一度記録されます。
- `context-menu-columns` – `integer`、デフォルトでは `1` で、値は 1 から 4 までの範囲。設定メニューをいくつの列に分割するかを定義します。アプリケーションがさらに情報を要求するまで、この入力は直接読み込まれており、デフォルト値も、アプリケーションから渡された値も、メニューに到達しません。
- `remember-widths` – `boolean`、デフォルトでは `false` です。 アプリケーションが設定を保存しないテーブルの場合、列の幅を個人の設定として保存します（SF.Preferences、「preferences-key」または「table-settings-key」というキーを使用）。 テーブルの端をクリック2回することで、その列の幅がリセットされます。
- `table-settings-key` – `string`、デフォルトでは空で、値は1以上。このテーブルが現在使用している設定を特定します。空の値は要素のIDを意味し、存在しない場合はインスタンスのIDを意味します。そのため、各テーブルはページ内で独自の構成を保持します。デフォルト値の存在により、すべてのテーブルが同じキーを使用し、互いに上書きされる可能性があります。
- `data-state` - `string`、前提に `auto`、意味: `auto`、 `loading`、 `ready`、 `populated`、 `empty`、 `error`。
- `loading-text` — `string`.
- `empty-text` — `string`.
- `empty-description` — `string`沈黙は空っぽ。
- `error-text` — `string`.
- `retry-text` — `string`.
- `toolbar` – `boolean`、デフォルトでは `true`。 組み込みのツールバーを表示します。コンポーネントによっては、独自のパネルのスペースを提供することがあります。以前のテーブル設定（有効期限）は、このコンテナの動作です： `sf-view`、 `sf-pagination`、 `sf-bulk-actions`。 2027年1月1日までは、以前と同様に動作します。自律的に動作するテーブルは、`SF.deprecations`で一度認識されます。
- `stripes` – `boolean`、デフォルトでは `false`。行の交互（「ゼブラ」）は、主に閲覧される広い表の場合に、レポート作成者が選択する機能です。人物の視点は提供されず、行と行の間に線、および選択された行の背景色は、テーブル独自のものです。
- `pin-column-label` - `string`. 柱を固定するボタンの名前と指示。
- `unpin-column-label` - `string`. 柱を固定するボタンの名前と指示。
- `column-move-label` — `string`. 項目名（設定リスト内の列を移動させるためのもの）と、その列のラベル。
- `column-search-placeholder` — `string`. 検索フィールドのプレースホルダーと、列設定リストにある検索フィールドのラベル。
- `column-search-empty-text` — `string`. 検索でどのフィールドも見つからなかった場合に、列の設定リストの代わりに表示されます。
- `vertical-scroll` – `string`、デフォルトでは `self`、値： `self`、 `page`。 テーブルが内部でスクロールするか、ページがスクロールされるか。 2つの値を持つ文字列として宣言されています。
- `filter-apply-text` – `string`。 フィルターウィンドウ内の適用ボタンのラベル； 修正版がある間、このボタンは、クリックすることで変更される、条件の数を追加表示されます。以前のテーブル設定（期限）は、コンテナの動作— `sf-view`、 `sf-pagination`、 `sf-bulk-actions` です。2027年1月1日までは、以前と同様に動作します。自律的に動作するテーブルは、`SF.deprecations`で一度記録されます。
- `layout` — `string`、デフォルトでは `auto`、値： `auto`、 `table`、 `list`。 データの表示形式：テーブル、コンパクトなリスト、または `auto`（デフォルトはバージョン1.19.0以降のテーブル）。 コンテナの幅が `list-below` ピクセルになるまで、テーブル形式で表示されます。その後、リスト形式になります。 `table` は、常にテーブル形式で表示します。狭い画面では、横にスクロールし、最初の列をずらして表示します。 `layout-switch` では、まず人物の選択を行います。
- `layout-switch` - `boolean`、標準 `false`. スイッチ「リスト / テーブル」(`sf-segmented`の2つの文字)は「作成」の前にパネルに。 選択:それはテーブルの設定(`preferences-key`、 `table-settings-key`または `remember-widths`、ページのための別の場合)と保存されたタイプの設定で保存され、それと共に `layout="table"`は `auto`として読み取られます。 下に `list-below`はリストのみであり、スイッチはありません。 以前の設定テーブルは期間:これはコンテナの作業 - `sf-view`、 `sf-pagination`、 `sf-bulk-actions`. 2027-01-01まで、それは以前のように機能します; テーブルは、その価値は、一度に記録されます `SF.deprecations`。
- `list-below` – `number`、デフォルトでは `600` です。コンテナの幅（ピクセル単位）で、自動モードではコンパクトなリストを表示します。
- `list-fields` – `number`、デフォルトでは `3` です。コンパクトリストの各項目が、見出しの下にいくつ表示されるか（項目は、列の優先度に従って選択されます）。
- `quick-actions` – `string` は、デフォルトでは空です。リストにアイコンで表示される行の操作は、常に表示されます。これらのIDは、カンマで区切って、最大3つまでです。残りの項目は、リスト内の「もっと見る」（`more_horiz`）ボタンで開くメニューに表示されます。狭いリスト（すでに37.5rem）では、迅速な操作もメニューに移動します。アイコンがない操作は、テキストボタンで表示されます。
- `row-open` – `string`、デフォルトでは `title`、値： `title`、 `row`。 その行をクリックすると、以下の動作が起こります： `title` – タイトルへのリンクのみ（ダブルクリック、Enterキー）。 `row` – 行のどこをクリックしても、コントロール以外の場所をクリックすると、同じ意図で (`sf-view-table-apply view`) 表やリストでも同じ動作になります。
- `size` - `string`、前提に `1`、意味: `1/2`、 `1`. ボタンサイズとテーブルライン: `1`または密度 `1/2` - 32 pxのボタン高さ、テキスト 14/20. `size="1"` テーブル内の要素はテーブルサイズを得る。
- `preferences-key` – `string` は、デフォルトでは空です。テーブルのレイアウト（順序、表示、固定、幅）に関連するキーは、個別の表示として保存されます (SF.Preferences, `sf-table/<key>`）。この表示がなければ、テーブル設定のキーのみが使用され、何も保存されません。
- `row-actions-visible` – `string`、デフォルトでは `hover`、値： `hover`、 `always`。 動作ボタンを表示する場所： カーソルのある行、フォーカス、または現在の (ホバー、デフォルト) 行、またはすべての行 (常に)。
- `drag-rows` – `boolean`、デフォルトでは `false` です。 項目をリストからドラッグ＆ドロップすることで、単一行または選択されたすべての項目をコピーできます（application/x-sf-records+json）。
- `row-reorder` - `boolean`、前提に `false`. 列はリスト内でそれらを押すことによって転送することができます; リリースは sf-table-rows-reorder {ids, before, order} を送信します. データのプレゼンテーションは、アプリケーションがロー・レオーダーの可能性を提供するときに属性を設定します。
- `inline-edit` — `boolean`沈黙の為に `false`著者は、セルで人をコントロールすることを許可します 記録が呼ぶ論理フィールド `editable`ボタン: 短いフィールド - 選択、オプション、日付、数字、またはお金を持つ人物 - ボタンでダブルクリックまたはF2で開きます: オプションメニューまたはそのタイプのフィールドと「保存」 / 「キャンセル」ボタンを持つ小さな浮上ウィンドウ。 `sf-view-table-cell-set {id, key, value, revision}`長いフィールドはレコードカードを支配します データのプレゼンテーションは、ホストが提供するときに属性を設定します `inline-edit`.
- `total` - `number`、標準 `0`. ホストが知っているようにフィルターの下で記録がいくつか: `aria-rowcount` ネットワークは `total + 1`(帽子)と呼ばれ、アクションパネルは「すべてN」を提供します。
- `row-offset` — `number`、デフォルトでは `0` です。 フィルタの適用するレコードの数を、最初の描画された行（2ページ目以降のデータ表示ページ）でカウントします。 各行の情報を、そのリストにおける位置とともに `total` `aria-rowindex` を含めて。 0 は、描画された行からリストを開始します。 `sf-view` がそれを記録します `total` と共に。
- `current` – `string` は、デフォルトでは空です。ページで開かれた行のID：この行には `aria-current` と `data-current` が含まれています。この行の値を記録しますが、フォーカスを移動したり、イベントを送信したりしません (component.json の設定)。
- `aria-label` – `string`、デフォルトで `Data table`、値：1 以上の有効なテーブル名。要素からではなく、propsから読み取る：`aria-label` はプラットフォームによって反映されるため、element.ariaLabel は指定されていない場合、null を返し、コンポーネントが計算した値を上書きします。
- `active-filter-fields` — `array` から `object`.
- `bulk-actions` - `array`. 表のグループアクションは、それ自体(`{id, name}`)です。 ページのカップルに `sf-bulk-actions`がある場合、表は、その行の後にこのパネルを置き、数、ノートを削除し、「すべてのN」; なしに - 前の線の上のコンチュアボタン。 内部 `sf-view` パネルは、表現を描く。 `setBulkActions` - 2027-01-01までのパネルの前のアクション名。
- `columns` — `array`.
- `create-items` — `array`.
- `filter-fields` — `array`.
- `rows` — `array` から `object`.
- `table-data` — `object`.
- `table-settings` — `object`.
- `templates` — `array`.
- `toolbar-actions` — `array`.
- `sort` — `array`.
- `totals` - `object`. ホストから下の結果のストレッチ。
- `selection` — `array`、デフォルトで `[]`。 選択された行の識別子、行の順序で。

#### レイアウト文書内のプロパティ

`smart.view-table`のタイプのノードは [マケドの文書](/ja/guide/layouts/building/smart-component/)(`simai.composition.document.v1`)に以下を認めます。

- 特性：`template`, `selectable`, `settings`, `actions`, `row-actions`, `creatable`, `filter-templates`, `settings-menu`, `pagin`, `filter-text`, `clear-text`, `search-placeholder`, `create-text`, `pagination-total`, `pagination-page-size`, `page-sizes`, `context-menu-columns`, `remember-widths`, `table-settings-key`, `data-state`, `loading-text`, `empty-text`, `empty-description`, `error-text`, `retry-text`, `toolbar`, `stripes`, `pin-column-label`, `unpin-column-label`, `column-move-label`, `column-search-placeholder`, `column-search-empty-text`, `vertical-scroll`, `filter-apply-text`, `layout`, `layout-switch`, `list-below`, `list-fields`, `quick-actions`, `row-open`, `size`, `preferences-key`, `row-actions-visible`, `drag-rows`, `row-reorder`, `inline-edit`, `total`, `row-offset`, `current`, `aria-label`
- データ: `columns`、 `rows`。

属性の意味は、同じ名前の属性と同様に、属性のリストに記載されている類型:ラインの意味は行で書かれている(`"size": "1"`ではなく `1` - 数字は診断によって異なります `schema_enum`または `schema_type`)、論理的な - `true`または `false`。

#### メソッド

- `addRows(args: object|list)` - 返信 `object`. バックデッドから別のページを「さらに表示する」モードに追加します。
- `applyQueryResult(args: object)` - 返す `boolean`. 最後の待望の要請に答える行を適用します. 過去、繰り返しまたは未知の順序のために、返す `false`. 何も変更しない。
- `clearSelection()` - 返還 `object`. このコピーの明確な分割を削除し、変更時に1回分割港を送信します。
- `requestActionIntent(args: object)` — 戻り値は `object`。単一行または複数行に対する型付きの操作要求を送信する。操作の実行と権限の確認はアプリケーションが担う。引数が不正なら送信前に `TypeError` をスローする。
- `requestCreateIntent(args?: object|string)` - 返信 `object`. メインボタン(`null`)または作成点の宣言されたIDに `sf-table-create-intent`を送信します。
- `requestRetry()` - 返品 `object`. データの失敗した要求後に意図を繰り返します。
- `setSort(args: object)` - 返信 `object`. イベントを送信せずにアプリケーションの現在の分類をタイトルに表示します; (null, null) 削除します。
- `toggleTreeRow(args: object)` - 返す `object`. 木の線が開かれたか閉じられたことを通知します(sf-table-tree-toggle)。
- `requestTreeMore(args: object)` - 返す `object`. 木のレベルの次のページ(sf-table-tree-more)を要求します。
- `focusRow(args: object|string)` - 返す `object`. 行を表示し、焦点を与える(ネットワーク内の唯一のタブ停止)。
- `setLayout(args: object|string)` - 返す `object`. スイッチとしてリストまたはテーブルを選択: 選択はテーブルの設定に保存され、すぐに描かれています. 別の意味が異なります. 選択がすでにそのような場合、何も変わりません。
- `scrollToRow(args: object)` - 返す `object`. 表の内部の曲線の行を表示し、最初にそれを描く場合、窓がまだそれを描いていない場合; 焦点はそこに残ります. 未知の `id`のための `applied`または `rejected`を表示します。
- `getActiveFilterFieldKeys()` - 返す `array`. フィルターのフィールドは、アプリケーションのフィールドの順序で表示されます。
- `getColumnSettings()` - 返信 `object`. 柱の設定の現在の変更を読み取る。
- `getFilterPayload()` - 返信 `object`. アプリケーション側のリクエストを確認するためにフィルターの現在のブラックを読み取る。
- `getInstanceId()` - 返却 `string`. コピーの識別: `id` 著者、もしそれが存在する場合、その他の自分の計算機. 彼からID、設定のバックアップキーとポータルを引き出します。
- `getQueryContext()` — 戻す `object` | `null`。 入力ポートから受信した、最後のコンテキストを読み込む、または `null`。
- `getSelectedRecordIds()` - 返信 `array` から `string` から `integer`. テーブルの結果として選択された記録のタイプ化された識別書を読み、DOMを解読しない。
- `getSort()` - 返す `object`. タイトルに表示される分類を読む。
- `getToolbarActions()` - 返す `array`. 宣言された形式のツールパネルの行動、コピー。
- `requestContextQuery(sequence: integer)` 返す `object`内部ポートコンテキスト方法:送信 `sf-table-query-intent` 現行の背景と、新たに期待される一貫性。
- `setActiveFilterFields(keys: array)` — 戻り値は `object`。指定したフィルターフィールドだけを選択中のフィルターテンプレートに表示する。保存済みビューを開くときに使用する。settings.filter_fields には、そのビューで表示していたフィールドが列挙されている。
- `setBulkActions(actions: array)` - 返信 `object`. 選択した行のためのアクション: サインと各コード. 何も選択されていない限り、ボタンは利用できません。
- `setColumns(columns: array)` - 返品 `object`. ベッケンダから得られたカノニックの柱を置き換える。
- `setCreateItems(items: array)` - 返す `object`. 分割されたアクション(単に {id、 name})の作成ボタンのメニューポイントを指定します。
- `setDataState(state: string)` - 返却 `object`. 表示状態を変更:自動、ダウンロード、充電、空白、エラー。
- `setFilterFields(fields: array)` 返す `object`サーバーが許可したリストからフィルターのフィールドとボタン。
- `setRows(rows: array)` - 返す `object`. バッケンド結果の現在の行を置き換える。
- `setTableData(patch: object)` - 返信 `object`. 附属書で送信された表の柱、行または関連状態を更新します。
- `setTableSettings(settings: object)` - 返却 `object`. 保存の要求なしに柱の設定の変更を適用します。
- `setTemplates(templates: array)` - 返信 `object`. 保存されたフィルターおよびプレゼンテーションのテンプレートを適用します。
- `setToolbarActions(items: array)` - 返信 `object`. ツールパネルのメニューにそのアクション: `{id, label, icon?, href?}`; `href` - 同じサイトにのみ。
- `sfPortInput(port: any, value: array, meta: object)` - 返す `null`. 選択した記録(`record-ids.v1`)を `sf-composition-scope`から受け取ります. 誤ったポートまたは意味は `TypeError`のエラーであり、何も変わりません。
- `isTree()` 返す `boolean`ラインが木であるかどうか:あるラインには __tree があり、そのデータの表示はアプリケーションレベルで書かれています。
- `treeColumnKey(columns?: array)` — 元に戻す `string` | `null`。 データの最初の列または見出しの列から成長する木がある列。

#### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-view-table-select` — `detail`: `{ ids: array }`。選択行が変わったときのイベント（用語集第5節、`select {ids}`）。選択解除を含め、明示的に選択状態を変えるたびに一度だけ発生する。2027-01-01 までは従来名 `sf-port-output` のイベントも従来のデータとともに一度だけ発生する（aliases.json）。
- `sf-view-table-apply` — `detail`: `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`行の行動または記述、辞書 §5 `apply`: `{action, scope: entry | selection, ids, revisions}`ホストを決定する; イベントはまだ成功していない. 前の名前 `sf-table-action-intent` 以前のデータを1回、2027-01-01 (aliases.json) まで来ます。
- `sf-view-table-save` — `detail`: `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`人間の列の設定、辞書 §5 `save {kind: columns, reason, columnSettings, tableSettingsKey}`前の名前 `sf-table-column-settings-change` 以前のデータを1回、2027-01-01 (aliases.json) まで来ます。
- `sf-view-table-column-settings-reset` — `detail`: `{ target: any, tableSettingsKey: string|null }`。 ユーザーは、設定をデフォルトに戻すように依頼しました。この機能は、保存された設定を削除し、デフォルト値は設定のプライベート層によって上書きされ、自身の値を適用します。
- `sf-view-table-create` — `detail`: `{ item?: string|null }`ボタン「作成」またはその種類のいずれか、辞書 §5 `create {item}`前の名前 `sf-table-create-intent` 以前のデータを1回、2027-01-01 (aliases.json) まで来ます。
- `sf-view-table-filter-change` — `detail`: `{ templateKey: string, templateLabel: string, values: object, tags: object }`。 フィルタの活性化を変更した際に、アプリケーションに新しいデータを要求する：「フィルタウィンドウ内の「適用」、「フィルタの非表示」または「フィルタのリセット」”。 このデータ表示は、query.change と filters (values から取得) に変換されます。 選択したテンプレートの固有のフィールド、さらに以下の4つのフィールドが、テーブルの getFilterPayload() に含まれます。
- `sf-view-table-query` - `detail`: `{ reason: string, context: object, sequence: integer }`. コンテキストの要請 入口ポートの構成、 `query {reason, context, sequence}`. 以前の名称 `sf-table-query-intent`は、以前のデータと共に一度来る 2027-01-01 (aliases.json) 。
- `sf-view-table-refresh` — データなし。一覧の読み込みに失敗したときの再試行ボタンで発生します。操作語彙の第5節 `refresh` を参照してください。旧名 `sf-table-retry` は 2027-01-01 まで旧形式のデータで一回だけ通知されます（aliases.json）。
- `sf-view-table-search-change` — `detail`: `{ search: string }`。検索条件の変更後に、アプリケーションにデータの取得を要求（遅延 debounce 機能を使用）。
- `sf-view-table-sort-change` — `detail`：`{ key: string, direction: "asc" | "desc" | null }`。並べ替え可能な列見出しを選ぶと、昇順 asc、降順 desc、指定なし null の順に切り替わります。テーブルは見出しに並び順を示すだけです。行を並べ替えるか再取得する処理はアプリが担当します。
- `sf-view-table-template-delete` — `detail`：`{ key: string }`。「テンプレート」タブで保存済みテンプレートを削除し、「適用」を押すと発生します。削除されたテンプレートごとに一回要求し、保存済みビューの削除はアプリが行います。
- `sf-view-table-template-save` — `detail`：`{ templates: array }`。フィルターテンプレートの保存要求です。順序、固定、削除、既定・選択済みフラグ、データなどを detail の {templates} に一件以上含めます。保存済みビューの読み込みは sf-table-template-select で通知します。
- `sf-view-table-template-select` — `detail`：`{ key: string }`。「テンプレート」タブで別の保存済みテンプレートを適用したときの要求です。アプリが該当するビューを読み込みます。
- `sf-view-table-toolbar-action` — `detail`：`{ action: string, href?: string|null }`。ツールバーのメニューでビュー独自の操作を選んだ際に発生する、キャンセル可能な要求です。アプリが preventDefault で処理しなければ、同一サイト内の項目の href に移動します。
- `sf-view-table-reference-open` — `detail`: `{ field: string, value: object, href: string }`.
- `sf-view-table-expand` — `detail`：`{ id: any, expanded?: boolean }`。ツリーの行を展開または折りたたんだときに発生します。操作語彙の第5節 `expand {id, expanded}` を参照してください。旧名 `sf-table-tree-toggle` は 2027-01-01 まで旧形式のデータで一回だけ通知されます（aliases.json）。
- `sf-view-table-load-more` — `detail`：`{ direction: any, parent: any, cursor: string|null }`。ツリー階層の次のページを要求します。操作語彙の第5節 `load-more {direction: after, parent, cursor}` を参照してください。旧名 `sf-table-tree-more` は 2027-01-01 まで旧形式のデータで一回だけ通知されます（aliases.json）。
- `sf-view-table-rows-drag` — `detail`：`{ ids: array, source: string|null }`。drag-rows が有効な行を一覧からツリーなどの対象にドラッグし始めたときに発生します。同じ {ids, source} が application/x-sf-records+json としてドラッグデータに含まれます。
- `sf-view-table-move` — `detail`: `{ ids: array, before: any, order: array }`文字の引用、辞書 §5 `move {ids, before, order}`前の名前 `sf-table-rows-reorder` 以前のデータを1回、2027-01-01 (aliases.json) まで来ます。
- `sf-view-table-cell-set` — `detail`: `{ id: object, key: string, value: object, revision: object }`。この要素は、場所で変更しました。メニュー内の短いフィールドを選択するか、フラグをクリックするか、またはポップアップウィンドウで保存することで、記録、フィールド、新しい値、および記録の修正をすべて変更できます。
- `sf-view-table-view-change` — `detail`: `{ view: object, everywhere: boolean }`。 表の形式が変更されました（密度、1行、線）。 `view` – 全てのリストにおいて（デフォルトの共通設定）、 `everywhere` は `true` になり、 `false` – このリストのみの場合。
- `sf-view-table-window` - `detail`: `{ first: integer, last: integer }`. 長いリストの描かれた行が変更されました: `{first, last}`、リストの行番号。
- `sf-view-table-layout-change` — `detail`: `{ layout: "list" | "table" }`。 ユーザーがリストまたは表を、スイッチ（または呼び出し `set-layout`）で選択しました。選択はすでに保存されています。 `sf-view` は、それらを、表示と一緒に保存します。
- `sf-view-table-open` — `detail`: `{ id: any, newTab: boolean }`。レコード名をクリックするか、行をダブルクリックするか、Enter キーを押すと発生する（`newTab: false`）。レコードに URL がある場合は、修飾キーを押しながら名前をクリックした場合や中央ボタンで開いた場合も対象となる（`newTab: true`）。ビューの操作要求とともに届き、ホストがレコードカードを開くか、その URL に移動する。

#### 個人用ビュー

キー `sf-table/<preferences-key>`、この種類のすべての要素に共通するものは `sf-table/*` です。フォーマットのバージョンは `v: 1` です。 「初回描画用」列に「はい」と表示される場合、サーバーはフィールドを `data-sf-preferences` ページ内のブロックに配置できます。

| 畑 | 型 | 書く | 初めの否定 | 何がその中にあるのか。 |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | はい | キーによる人のカラムのレイアウト: `visible` (論理的), `width` (CSSの長さ), `order` (数値), `pinned` (`start` または `end`). アプリケーションのカラム設定に重ねられるため、設定にないカラムは、アプリケーションの元のカラムのままになります。 |
| `widths` | `object` | `sf-view-table` | はい | ドラッグで変更した列幅を列キーごとに `"<N>px"` の形式で保持します。`preferences-key` の指定がなくても、テーブルに `remember-widths` があればそのテーブル固有のキーで保存します。 |
| `view` | `object` | `sf-view-table` | はい | テーブルの表示設定：リスト全体の密度（`normal` または `compact`。1.30.0 より前に保存した `spacious` は `normal` として読み取ります）、しま模様、罫線、`singleLine`、`stickyHead`。`sf-table/*` では利用者の全テーブル共通設定となり、読み込み時には各テーブル固有の設定が優先されます。 |
| `sort` | 並べ替え条件の配列 `[{key, direction}]`。並べ替えを指定しない場合は空配列 |
| `pageSize` | `integer` | `sf-view` | はい | 選択したページのサイズ。データ表示のために記述・読み込みを行うため、最初の問い合わせで既にこのサイズを要求しています。 |

#### アクセシビリティ

- 役割:ネットワーク
- 名称:必須
- キー：`Tab`、`Shift+Tab`、`Enter`、`Space`、`Escape`、矢印、`ArrowLeft`と`ArrowRight`は、選択中の列の幅を変更します（変更可能の場合）。
- フォーカス：各アイコンボタンとポップオーバーにはスクリーンリーダー用の名前があります。パネルは画面内に収まり、Escape で閉じると起点のボタンにフォーカスが戻ります。列幅の変更中は該当するボタンにフォーカスを保ちます。

#### 最小構成のマークアップ

```html
<sf-view-table aria-label="記録" table-settings-key="package.records"></sf-view-table>
```

#### ソース

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table/rule.js#name=cl-view-table`

## 関連項目

- レシピ: [「選択と行動の総合」](/ja/recipes/remove/bulk-actions/)、 [「リストの上のパネル」](/ja/recipes/find/list-toolbar/)
