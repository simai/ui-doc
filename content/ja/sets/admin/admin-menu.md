---
title: "管理メニュー"
description: "ナビゲーションポートを介して、管理画面のセクションバー、セクション内メニュー、検索、お気に入り、通知、プロフィールをアプリの応答から構成します。"
---

# 管理メニュー

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.18.0]{variant=outline scheme=on-surface size=1/2}

管理メニューは、セクションのレールと、開いているセクションの列で管理画面のナビゲーションを構成します。検索、お気に入り、通知、プロフィールも含まれます。何を表示し、どの操作を許可するかはアプリケーションが決めます。メニューは必要な情報を要求して表示します。管理画面やサイドメニューを備えたアプリケーションで使用してください。[ページヘッダー](/ja/smart/composite/page-header/)にはページタイトル、レコード件数、ページの操作が表示されます。

**`admin` セットのコンポーネントです。** `simai/ui-admin` リポジトリの [`admin`](/ja/sets/admin/) で配布します。SIMAI Framework 本体には含まれません。ライセンスは [Pro](/ja/sets/licence/) です。セット全体のドキュメント、管理画面のレイアウト、通知の詳細は [admin.simai.io](https://admin.simai.io/ru/components/admin-menu/) を参照してください。

## 使用例

レール上の該当箇所をクリックして、ルーペまたはキー `Cmd+K` / `Ctrl+K` で検索を開き、星で行をハイライト表示し、下部のプロファイルを開き、サーバーを右側のアイコンで切り替えます。サンプル例のログによると、メニューがアプリケーションに問い合わせています。

:::example {id="smart-components/admin-menu/overview" label="ポートに接続したメニュー" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

例示は、ページのメモリ内のデモンストレーションホストで示されます。実際のページは、自身のサーバーから応答します。

## 用途

### セットの組み込み

エレメントは、ページがコアのスクリプトに `admin` セットを呼び出すときにアップロードされます:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

バージョンを固定するために、その情報を名前の後に記載します: `data-sf-sets="admin@1.2.2"`。ビルドアドレスは、コアスクリプトの前に `SF_BOOT_CONFIG.packages.admin` に設定されます。詳細については、[セットの組み込み](/ja/sets/connect/) のセクションをご覧ください。

### ナビゲーションポート

ポートは、 `port`、 `version`、 `capabilities`のフィールドと `raise(intent, payload)`の方法で、アプリケーションの回答を返します。メニューは、 `1.0.0`から `1.2.0`のバージョンの `simai.admin-navigation-port`ポートを受け入れ、その効果は `connectPort(port)`によって得られます。別のポートは、それは拒否します。

`capabilities`は、アプリケーションが知っていることを記録します. 管理ができないメニューは、描かない。

| 機会 | 何が現れる | 意図 |
|:---|:---|:---|
| — | メニューとラインの移動 | `navigation.load`, `item.open` |
| `site-switch` | サイトを選択する場合、サイトが1つ以上 | `site.switch`, `sites.search` |
| `search` | 検索ウィンドウ [`sf-search`](/ja/smart/composite/search/) で `Cmd+K` または `Ctrl+K`: 項目、記録、コマンド、アプリケーショングループをフィルターとして、最近の検索、キーを [`sf-kbd`](/ja/components/content/kbd/) で | `search.query`, `search.choose` |
| `favourites` | 星とブロックの選び方 | `favourite.toggle` |
| `menu-profiles` | メニュープロファイルと設定モード | `view.profile`, `view.create`, `view.rename`, `view.delete`, `view.save`, `view.reset` |
| `notifications` | 読み取れない数を呼ぶ鐘 | `notifications.load`, `notifications.read` |
| `preferences` | テーマと言語は人間の設定として、テーマはライン [`sf-settings`](/ja/smart/navigation/settings/) プロフィールメニュー | `preference.theme`, `preference.language` |
| `sign-out` | プロフィールメニューへの出力 | `session.sign-out` |

目的の答え - フィールドを含む物体 `answer`: `applied`, `refused` あるいは `unavailable`例外は、 `raise` メニューは答え `unavailable`答え `applied` で `navigation.load` メニュー全体: `revision`, `current`, `items`, `favourites`, `profiles`, `rights` で、 `person`オープンオブジェクトのメニュー `context`ストレッチ・V `items` — `{key, kind, level, label, icon, href, children}`; `kind` 意味を受け入れる `root`, `section`, `page`, `divider`, `heading`, `link`☆☆☆ `level="install"` すべてのサイトに共通のラインを指定します ラインの計算機は、読み取れず、期待されていないだけです 記録の数は表示されます [ページの帽子](/ja/smart/composite/page-header/).

メニューラインへの移行は実行されません:それは `item.open`を上げ、 `applied`の回答後 `sf-admin-menu-navigate`を送信します `{key, href}`. アプリケーションとそのルーターはこのイベントに移動します. 行き出さないページ(保存されていない変更がある)はイベント `preventDefault`をキャンセルします:現在のライン、スクリーンと焦点が位置に残ります. すべての意図は、そのスローガルによってイベントによって倍増されます - `sf-admin-menu-open`、 `-toggle`、 `-save`、 `-query`およびその他の (リスト - 下のガイドラインで):そのページは、人が要求したものを見るが、ポートだけを返信します。

もし、選択項目やセクションがメニューから変更になった場合 – 例えば、ページの上部に星が表示された場合 – 以下のコマンドを実行してください: `refresh()`. これにより、メニューが自動的に `navigation.load` を呼び出します。

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### オブジェクトメニュー

オブジェクト（サーバー、ウェブサイト、アプリケーションなど）が開かれた場合、そのオブジェクトのメニューがフィールド `context` に表示され、メニューが通常のセクションの代わりに2列目に表示されます。

:::example {id="smart-components/admin-menu/object" label="公開サーバーのメニュー"}
:::

### ページに埋め込む初期応答

サーバーは、`navigation.load` のセクションで `data-sf-settings` のエリアで最初の応答を生成できます (設定: `first-answer`): メニューは、準備段階なしでセクションを直接描画し、ポートがそれに続いで応答します。以下に示す例は、ポートを使用せずに完全に動作します。

:::example {id="smart-components/admin-menu/first-answer" label="サーバーの初回応答から作成したメニュー"}
:::

答えがない限り、メニューの作成は幅広い画面でサーバーが `expected-columns`で指定したほどの列を占めています: `1` - ページに開かれたセクションなしで、 `2` - 開かれた。

### セクション内のメニュー列

セクションの列は、人が隠し、自分自身を示す、 `Ctrl/Cmd+B`はキーボードから同じことをします; 選択は [個人的な姿](/ja/guide/smart-components/view-preferences/)の鍵の下に記憶されます `sf-admin-menu/main`. このページは、行動 `showColumn()`、 `hideColumn()`および `toggleColumn()`に役立ちますが、 `sf-admin-menu-column-change`のイベントは `{open}`は、列が開いたか閉じたことを示しています。

狭い画面のメニューが、ページが保存されるまで表示されます。 `open`：つまり、メニューはページのボタンとして機能します。

## アクセシビリティ

- メニューは `navigation` を指定します ページの言語で名前を `aria-label` を介して、例えば「管理分割」: 英語の既定の意味。
- リンクとボタンを通常の順序で表示します。`Tab`、`Enter`、および`Space`は、特定の行またはセクションを開きます。
- メニューを開いた後、コンテキストメニューが最初に表示される要素にフォーカスを当てます。 `Escape` は、メニューを開いた要素に戻ってフォーカスを戻します。
- `Cmd+K` または `Ctrl+K` (`search-shortcut`) は、ページ上での検索を開始し、`Escape` は、検索、サイト選択、およびプロフィールメニューを順番に閉じます。
- 「準備」、 `Escape` そして「設定を完了する」は設定モードを閉じ、開いたボタンに焦点を返します。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `admin` 放出 `admin-5e9efe2d552a` フレームワークの発行について `ui-22467e65a6a9` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-admin-menu>` |
| 名称 | アプリケーションのナビゲーションポートを通じた管理画面のナビゲーション：アイコンの帯、セクションの列、検索、ブックマーク、通知、および設定モード。 |
| 契約 | `smart.admin-menu`、バージョン `1.18.0` |
| 供給 | パッケージ `admin`(`SF_BOOT_CONFIG.packages.admin`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |
| コードの到着前 | サーバーは `data-sf-skeleton="menu"`を書く; データをダウンロードする際に自分の骨格がありません ([コードの箱](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)) |

### 属性

- `template` – `string`、デフォルトでは `default`、値： `default`。描画テンプレートの名前； `default` – デフォルト。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `search-shortcut` – `string`、デフォルトでは `mod+k`。 ページ内のどこからでも検索を開くためのキー。 キーが空の場合、機能しません。
- `current` — `string`、デフォルトでは空。ページが存在する行は、そのキーによって決定されます。ページが開いている行は、そのアドレスによって示されます。
- `expected-columns` - `integer`、默认 `2`、意味: 1 から 2. アプリケーションが回答するまで広い画面のメニューの列の数: `1` - 開かれたセクション(例えば、コントロールパネル)、 `2` - 開かれたページで. 正しいメニューの数は、回答後の幅を変更しません。
- `open` — 型は `boolean`、既定値は `false`。ページ固有のボタンでメニューを開く場合は、ページが設定します。スマートフォンでは `false` の間、メニューが非表示になります（`data-open`）。`sf-admin-shell` の外で省略すると、メニュー自身が「メニュー」ボタンとドロワーを表示します。`sf-admin-shell` 内では、シェル上部のボタンがメニューを開きます。
- `first-level` — 型は `string`、既定値は `overlay`。指定値は `expanded`、`overlay`、`rail`。デスクトップで `overlay` を使うとアイコンレールが表示されます。ポインターを300ミリ秒置くかレールにフォーカスを移すと、第1階層がコンテンツの手前に展開します。ポインターが外れて150ミリ秒後に閉じます。`expanded` は名前とアイコンを通常のフローに表示します。`rail` はアイコンのみを表示し、名前と件数はツールチップに表示します。プロフィールの「メニュー表示」での選択が優先され、`SF.Preferences` の `sf-admin-menu/main` に `firstLevel` として利用者ごとに保存されます。タブレットで `adapt="auto"` の場合、`expanded` は `overlay` になります（R10）。スマートフォンは常にドロワーを使います（R11）。タッチ入力では `overlay` が `rail` として動作します（R14）。`data-first-level`（`expanded`、`overlay`、`rail`、`drawer` のいずれか）と `data-resolved` に結果が反映されます。
- `panels` — 型は `string`、既定値は `two`。指定値は `one` または `two`。`two` は第1階層とセクション列を並べます。`one` は第1、第2階層を同じパネルに表示します。ルート項目を開く方法は `branches` で指定します。列を隠すボタンはピン留めボタンに変わり、パネルの展開と折りたたみを切り替えます。この設定は `sf-admin-menu/main` の `collapsed` に利用者ごとに保存され、`data-panels` に反映されます。
- `branches` — 型は `string`、既定値は `inline`。指定値は `inline`、`flyout`、`drill`。1パネルの場合にルート項目の開き方を指定します。`inline` はその場で開きます。`flyout` はアイコンレールの場合に限りルート項目の隣にパネルを開きます（R7）。`expanded` と `overlay` はその場で開きます（R8）。`drill` はルート項目の中に入り、「戻る」行で元へ戻れます。スマートフォンでは `flyout` が `drill` になります（R12）。2パネルの場合は無視されます。`data-branches` に反映されます。
- `side` — 型は `string`、既定値は `start`。指定値は `start` または `end`。メニューを配置するページの論理的な端です。右から左に読むページでは左右が反転します。オーバーレイやフライアウトはその端から内側へ開き、スマートフォンのドロワーはその端からスライドします。`side="end"` の場合、`sf-admin-shell` は行の終端にメニューを配置します。`data-side` に反映されます。
- `adapt` — 型は `string`、既定値は `auto`。指定値は `auto` または `none`。`auto` の場合、44remから72remまでのタブレット幅でコンテンツの領域を確保するため、`expanded` は `overlay` として表示されます（R10）。`none` の場合、スマートフォンの幅になるまで指定された表示を維持します。スマートフォンではどちらもドロワーを使います。
- `aria-label` - `string`、前提に `Admin menu`、意味: 1 より短くありません。
- `first-answer` - `object`. 最初の答えは、ページと共に印刷された `navigation.load`(JSON で `data-sf-settings`):メニューはすぐにそれから描かれ、準備ができず、ポートはトラックで答えます。

### レイアウト文書内のプロパティ

`smart.admin-menu`のタイプのノードは [マケドの文書](/ja/guide/layouts/building/smart-component/)(`simai.composition.document.v1`)に以下を認めます。

- 属性: `template`、 `search-shortcut`、 `current`、 `expected-columns`、 `open`、`first-level`、`panels`、`branches`、`side`、`adapt`、`aria-label`。

属性の意味は、同じ名前の属性と同様に、属性のリストに記載されている類型:ラインの意味は行で書かれている(`"size": "1"`ではなく `1` - 数字は診断によって異なります `schema_enum`または `schema_type`)、論理的な - `true`または `false`。

### メソッド

- `refresh()` - 返信 `object`. メニュー外の何かがその内容を変更した後、アプリのナビゲーションメニューを再読します(ページのタイトルのスター)。
- `toggle(args: object)` - 返す `object`. 選ばれた人にラインを追加するか、それから取り除く(`favourite.toggle`)。
- `showColumn()` - 返す `object`. 再度セクションの列を表示する: ページのオブジェクトメニューまたはページが位置するセクション. 列に表示するものがない場合は、何も開かない. ページの「列を表示する」ボタンがそれを呼び出す。
- `hideColumn()` - 返す `object`. セクションの列を隠す: 標識の線は残り、列は空き場所を残さない。
- `toggleColumn()` 返す `object`開いた列を隠すか、隠された列を Ctrl/Cmd+B として表示します。
- `setHostPort(host: object)` - 返信 `object`. ポート `simai.admin-navigation-port`で回答するアプリケーションを接続し、そのメニューの後、準備の代わりに回答からナビゲーションを描きます。
- `connectPort(port: object)` 返す `object`基本的なSIMAI Framework `connect-port {port}`航海ポートを送信し、そのまま保存されます。 `sfPort`結果を示す(`refused other-port` 別の港へ、 `port-unsupported` メニューが使わないようにする(同じように) `setHostPort`.

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-admin-menu-query` - `detail`: `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. 質問: kind site または search.
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`. kind view.
- `sf-admin-menu-navigate` - `detail`: `{ id: any, key: string, href: string|null, region?: boolean }`. アプリケーションは、 `item.open` が適用されました: ページは現在この行に属しています. アプリケーションは、そのルーターを通過し、回答のアドレスではなく. キャンセルすることができます: 行を離れる準備ができていないページ(保存されていない変更があります) を引き起こす `preventDefault` - 現在の行、画面と焦点は残ります、メニューはどこにも移動しません、オブジェクトのメニューのリンクは開かない; 同意した後、ページはそれ自体を通過し、ラインを `current` を呼びます。
- `sf-admin-menu-refresh` - `detail`: `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`. 附属書には `navigation.load`または `notifications.load`が要求されています。
- `sf-admin-menu-open` - `detail`: `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`. 要求された `item.open`、 `site.switch`、 `view.profile`または `search.choose`。
- `sf-admin-menu-toggle` — `detail`: `{ kind: string, intent: string, payload: object, id: any, on: boolean, layer?: "overlay" | "drawer" | "flyout" | "inline", open?: boolean, source?: "user" | "method" | "adapt" }`. `kind: "favourite"` で `favourite.toggle` を要求します。表示レイヤーが開閉した場合、`kind: "layer"`、レイヤーの種類（`layer`）、開閉状態（`open`）、発生元（`source`）、フライアウトやその場で開く分岐のルート項目の `id` が渡されます。オーバーレイとドロワーの `id` は `null` です。
- `sf-admin-menu-save` - `detail`: `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`. 好みの保留または `view.save`を要求する。
- `sf-admin-menu-create` — `detail`: `{ kind: string, intent: string, payload: object }`求める `view.create`.
- `sf-admin-menu-rename` — `detail`: `{ kind: string, intent: string, payload: object, id: any, title: string }`求める `view.rename`.
- `sf-admin-menu-delete` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`求める `view.delete`.
- `sf-admin-menu-read` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`求める `notifications.read`: `ids` 読書の鍵(すべてが空いている) `payload` — `{keys, all}` 港。
- `sf-admin-menu-sign-out` — `detail`: `{ kind: string, intent: string, payload: object }`求める `session.sign-out`.
- `sf-admin-menu-column-change` - `detail`: `{ open: boolean }`. 人が表示またはページを隠した分の列; `open`は、正確に言います. 人間のために記憶される(`SF.Preferences` `sf-admin-menu/main` `second`)。
- `sf-admin-menu-layout` — `detail`: `{ firstLevel: "expanded" | "overlay" | "rail" | "drawer", branches: "inline" | "flyout" | "drill" | "column", panels: "one" | "two", side: "start" | "end", collapsed: boolean, resolved: array, source: "user" | "adapt" | "method" }`. 表示レイアウトが変わったことを通知します。`resolved` には設定値を変えたルールのIDが含まれます。`source` はプロフィールの「メニュー表示」、Cmd/Ctrl+B、ピン操作による変更なら `user`、表示幅や入力方法による変更なら `adapt`、ページが `open` でドロワーを変更すると `method` です。初回表示時には発生しません。
- `sf-host-port-request` – `detail`: `{ component: object, context: object }`。 アプリケーションのポートを、ページの接続時に問い合わせる。ポート `simai.admin-navigation-port` を返答したページはメニューを表示し、何も返答しないページは、接続されるまでプレースホルダーのメニューを表示する。以前の方法：ページは `connectPort({port})` を通じてポートを送信し、2026年12月1日までは、イベントが送信される。

### アクセシビリティ

- 役割: 航行(`navigation`)
- 名称:必須
- キー: `Tab`、 `Enter`、 `Space`、 `Escape`。
- 焦点は、描画後に表示されるコンテキストメニューに設定されます。Escキーは、メニューを開いたボタンに戻します。TabキーとShift+Tabキーは、メニューを閉じ、そのボタンからフォーカスを戻します。メニュー外のフォーカスは変わりません。「完了」とEscキー、「設定を終了」は、設定モードを終了し、メニューを開いたボタンに戻します。

### 最小構成のマークアップ

```html
<sf-admin-menu aria-label="Admin menu" expected-columns="2"></sf-admin-menu>
```

### ソース

- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu`
- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## 関連項目

- [ページの帽子](/ja/smart/composite/page-header/) - メニューの隣にあるページの帽子。
- [特性の紹介](/ja/sets/view/properties/) - セット `view`から記録カード。
- [管理画面](/ja/sets/admin/) - セット `admin`:構成、発行および接続。
- [ドキュメンタリー「admin」](https://admin.simai.io/) - 管理の枠、通知とメニュー。
- [Admin Menu](/ja/components/internal/admin-menu/) - メニューが構築されているSIMAI Frameworkクラス。
