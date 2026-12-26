---
title: "以前の構成との比較"
description: "SfBaseElement を継承するクラス、smart.manifest.json など、SIMAI Framework の従来のスマートコンポーネントと現行標準の考え方を表で対応付けます。"
---

# 以前の構成との比較

標準の導入前は、SIMAI Framework のスマートコンポーネントを `SfBaseElement` の派生クラスとして実装し、作者が `smart.manifest.json` を記述していました。以下の表では、旧方式の各概念と現在の標準との対応を示します。SIMAI Framework のペアリリースごとに一つのコンポーネント群を移行し、`ui-8e0b5505db8f` から `ui-363de49bdfa8` までのリリースですべての移行が完了しました。`ui-e84590925e63` 以降は、すべてのスマートコンポーネントが形式 1.4 のフォルダーに配置されています。イベントとメソッドの旧名は引き続き別名として使えます。期限は[名前と共通用語](/ja/guide/smart-components/names/)にあります。

新しいコンポーネントは初回リリースからスタンダードに従います。マニフェストがまだ存在しないコンポーネントに対して一時的にインターフェースを提供するのはアダプターです。アダプターにはその他のタスクはありません。

## 構造とインターフェース

| 旧い概念 | 標準における位置 | どこで説明されていますか |
|:---|:---|:---|
| 属性とプロパティ（`static props`, `inputs`） | **設定**（`settings`）および**値**（`values`）。人間が変更する値は、`values`で1回のみ指定されます。 | [コンポーネントモデル](/ja/guide/smart-components/model/) |
| コンポーネントの状態 | 値を外部に公開し、画面で判別できる状態はホスト属性 `host-states` で表します。 | [マークアップとテンプレート](/ja/guide/smart-components/markup/#マークアップから参照できる状態) |
| パブリックメソッド（`methods`） | **動作**（`actions`）は、結果 `applied` または `refused` で終了します。メソッドが生成されます。読み取り用メソッドは存在しません。 | [コンポーネントモデル](/ja/guide/smart-components/model/#操作とその結果) |
| `SfBaseElement`、`index.js`、`rule.js`、`meta.mjs` に属するクラス | 手書きのファイルは一つのフォルダーにまとめます。`component.json`、`examples.json`、`index.js`（補助コードは `js/`）、`lang/<言語>.json`、`docs.md` の五つです。ローダーのルールやレジストリなどはビルド時に生成します。 | [コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/) |
| オーバーライド可能なメソッド（`onConnected`、`beforeRender` など） | `behaviour.js` 計算値とアクションコード。描画イベント — 基本的なもののみ | [コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース) |
| Lit テンプレート および `templateContext()` | この標準の目的は、**HTMLテンプレート** に `{{…}}`、`:attr`、`@event`、`if`、`each … key` を使用し、それらを Lit にコンパイルすることです。現在、多くのコンポーネントは JavaScript でマークアップを描画しています（`js/templates/`）。 | [マークアップとテンプレート](/ja/guide/smart-components/markup/) |
| 外部テンプレート（`template="compact"`） | `template.<名前>.html` にコンポーネントのフォルダ内に。テンプレートは配置位置によって命名されます | [外観](/ja/guide/smart-components/look/) |
| 基本要素の公開 `refresh(reason)`、`set()`、`state` | 語彙で定めた操作名として `refresh` を使えるように、`rerender`、`assign`、非公開の `#state` に改名し、旧名を別名として残しました。 | [コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース) |
| 子要素のテグから取得されたスロット | コンテンツは設定され、コピーされません。 `accepts` および `each` のスロットです。 | [スロット](/ja/guide/smart-components/slots/) |
| コードの投入前に準備、スケレトーン | 各例の静的マーキングと、1フレームでその取得 | [マークアップとテンプレート](/ja/guide/smart-components/markup/#静的マークアップ) |
| コンポーネントのバージョンおよびスクリーン互換性 | 契約のハッシュ値がブロッキングファイルおよびレジストリに記録される。役割は `part@<旧バージョン>` で割り当てられる。使用中のメンバーの変更は、ロード時に詳細を拒否する | [コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/#契約のフィンガープリント) |
| コンポーネントが自ら取り除くハンドラーとタイマー | **インスタンスの領域**：すべての実行はキャンセル信号にバインドされ、インスタンスとともに終了します。 | [ビルド](/ja/guide/smart-components/assemblies/#インスタンスのスコープ) |
| マニフェストの保存をツールで実行する | 保存されたビュー：新しいファイルはカノニカルに、既存のファイルはバイトの保存を維持。AIはJSON Patchで制御します。 | [コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/#マニフェストの保存形式)、[AI 向けの情報](/ja/guide/smart-components/ai/#パッチによるマニフェストの編集) |

## イベント

| 旧い概念 | 標準における位置 | どこで説明されていますか |
|:---|:---|:---|
| コロン付きイベント（`sf-menu:navigate`, `modal:after-close`） | `<タグ>-<動詞>` と `<タグ>-<動詞>ed`。旧名は期限付きの別名です。 | [命名と共通用語](/ja/guide/smart-components/names/#イベント名) |
| マニフェストにおけるイベント名はDOM名として使用します（`events.sf-modal-closed`） | イベントは動詞で宣言されます（`closed`）、DOM名は構造を出力します | [ページの面](/ja/guide/smart-components/page/#イベント名) |
| 付品 `-intent`（`sf-table-query-intent`） | 辞書の動詞：`sf-view-table-query`, `sf-view-table-apply` | [命名と共通用語](/ja/guide/smart-components/names/#コンポーネント独自の動詞) |
| 同意 `change` | `change` は人間による変更についてのみを通知します。外部からの変更は `data.<キー>` を介して聴取されます。 | [ページの面](/ja/guide/smart-components/page/#change-イベント) |
| `modal:before-close` および類似の「前」 | キャンセル可能な要求 `<タグ>-close {reason, unsaved}` | [ウィンドウとパネル](/ja/guide/smart-components/layers/#閉じた理由の通知) |
| ステップ `sf-connected`、`sf-before-render`、`sf-disconnected` | 基本イベント `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error`。ステージのコピーは作成されません | [コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース) |
| `data-sf-modal-*`, `data-sf-drawer-*` | 1つのボタン `data-sf-action="<id>.<動作>"` | [ページの面](/ja/guide/smart-components/page/#data-sf-action-ボタン) |

## 複合コンポーネントとデータ

| 旧い概念 | 標準における位置 | どこで説明されていますか |
|:---|:---|:---|
| 複合コンポーネント（`kind: "composite"`） | **構成**（`kind: "assembly"`）：役割別の部品、1つの所有者によるデータ、ルール | [ビルド](/ja/guide/smart-components/assemblies/) |
| コードなしプロジェクトのコンポーネント間の接続、`composition` | `roles` および `bind`。タイミング — `rules` 「いつ → しかるべき条件 → 実行」 | [適用ルール](/ja/guide/smart-components/rules/) |
| ネストされた要素内のイベントのバブルアップ | コンポーネントのイベントはアセンブリフレームで停止します。外部には `emit` だけです。 | [ビルド](/ja/guide/smart-components/assemblies/#外部に公開する値の範囲) |
| 製品コンポーネントパッケージ（オーナー前綴） | SIMAI Framework およびそのコンポーネントセット（view、chat、mail、editor、effects、chart、pro）におけるコンポーネントは、共通の前接語 `sf-` で表される。製品のスクリーンは「バージョンパッケージ」と呼ばれる。パートナーまたはプロジェクトは、自社の前接語でパッケージを公開し、インターフェースを通じてそのパッケージをバージョンパッケージに統合する。 | [コンポーネントのフォルダーとマニフェスト](/ja/guide/smart-components/folder/#コンポーネントの開発場所)、[パートナー用およびプロジェクト用パッケージ](/ja/guide/smart-components/packages/) |
| プロジェクトのコードにおける計算とフラグ | 閉じた読み取りリストおよび条件から派生したキー。ステップ `append` および `remove`。その他は詳細のコードです | [ビルド](/ja/guide/smart-components/assemblies/#派生キー)、[適用ルール](/ja/guide/smart-components/rules/) |
| スタイルでフィールドを隠す | `if` DOMからデッタを削除し、フォームや検証を実施。 `hidden` それを残し、内部のフィールドを無効にする | [ビルド](/ja/guide/smart-components/assemblies/#部品の表示と非表示) |
| ホストの拒否後の変更失敗時の処理 | ブランチ `otherwise` は、ソースを `{"outcome": "answer"}`、 `"reason"`、 または `"message"` から読み込みます。 `from` はイベントを読み込みます。 | [適用ルール](/ja/guide/smart-components/rules/#代替分岐から参照できる値) |
| 複数のイベントに1つのハンドラー | `on` 場合のリスト。 `from` 一般フィールドのみを読みます | [適用ルール](/ja/guide/smart-components/rules/#トリガー) |
| コード内で集約された通知または質問のテキスト | ルールはコードと数を渡します。複数形の語は `roles.<役>.words` ファイルに記載されています。 | [言語](/ja/guide/smart-components/language/#規則のコードに対応する文言) |
| 設定のオプション、タブ、列のラベル | マニフェストには `value` と `key` だけを置きます。文言は辞書ファイルの `roles.<ロール>.items` と `roles.<ロール>.columns` に記述します。 | [言語](/ja/guide/smart-components/language/#固定リストの文言) |
| 項目リストで定義されたタブ | コンテナ内の各レコードごとの役割は、コンテナパネルそのものと同一です。コンテナは同じリストを使用します。 | [ビルド](/ja/guide/smart-components/assemblies/#コンテナーパネル内の部品) |
| 応答を待ちながら再送を繰り返す | 1つの設定 `concurrency` — `parallel`, `queue`, `drop`, `latest` — から `timeout` と `retry`; 初期値 `cancelled` | [適用ルール](/ja/guide/smart-components/rules/#並行実行) |
| チャットの増加した応答、ファイルのアップロード（`upsert`, `file-complete`） | 一生涯の流れ： `begun`, `chunk`, `completed`, `failed`, `cancelled`; レコードのキー `growing` | [サーバーから取得するデータ](/ja/guide/smart-components/data/#ストリーム) |
| フォームの全チェック（通常の） `<form>` | アセンブリとしてのフォーム： `form.aggregates` は `valid`、 `value`、 `check-validity` および `reset` を生成します | [フォーム入力欄](/ja/guide/smart-components/forms/#フォームとしての複合コンポーネント) |
| Recipe および Document が複合モデルの2つ目として機能します | 1つのコンポジションモデル — アセンブリ。Recipe および Document はアセンブリにコンパイルされるか、もしくは保存形式として保持される | [ビルド](/ja/guide/smart-components/assemblies/#共通の構成モデル) |
| ホストのポートと意図 | `port` マニフェストおよび生成されたアダプター。データを提供するのは **ソース** `sf-source`。**4つの回答** ホスト | [サーバーから取得するデータ](/ja/guide/smart-components/data/) |
| 各コンポーネントに手動で渡されたポート | `connect-port` 上部アセンブリで1回；ランタイムは任意の深さでポートを部品にまで調整します | [サーバーから取得するデータ](/ja/guide/smart-components/data/#複合コンポーネント内のポート) |
| リストの取得: 型、順序、ページ | キー `saved-view`, `sort` リスト `[{key, direction}]`、数値 `page` および `page-size`。旧形は2026-12-01までパロノイムです | [命名と共通用語](/ja/guide/smart-components/names/#画面のキー) |
| 閉じられたタブのデータの再読み込み | 閉じられたコンテナー内の実行済みデッドは、読み取りを遅延させ、開閉時に1回だけ読み取りを行います。 | [初回描画と遅延読み込み](/ja/guide/smart-components/first-paint/) |
| データの状態（`populated` など） | 辞書の7つの状態。 `ready` 代わりに `populated` | [サーバーから取得するデータ](/ja/guide/smart-components/data/#データの七つの状態) |
| 個人ビュー（`persistence.view_preference`） | コンポーネントにはマニフェストに `persistence.view_preference` が残ります。ビルドキーには `"persist": "local"` または `"host"` のフラグがあります。 | [ビルド](/ja/guide/smart-components/assemblies/#履歴と保存) |
| プロパティタイプのフィールド、テーブルのセル | 値を表示するセルは、クラスのメタデータで指定されます。スマートエレメントは編集時のみ表示されます。セル内の記録は `settle` を待ちます | [レコード：行とノード](/ja/guide/smart-components/entries/) |

## `smart.manifest.json` から `component.json` への移行

| それ以前に | 標準で |
|:---|:---|
| `inputs` (JSON スキーマ) | `settings` および `values` |
| `events` | `events` 辞書の名前で |
| `methods` | `actions`; 読者たちが離れます |
| `state.machines` | コンポーネントのデータでは、データの状態 `state`。フィールドでは、ホストの属性として見える状態（`at-min`、`inherited`）がある |
| `persistence` | `persist` キーに |
| `composition` | `roles` および `bind`。`uses` は構成を出力します。`declarative.slots` → `slots`。`declarative.host_port` → `port` |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | カタログ `catalogue.json` |
| `provenance`, `runtime_pair` | 構成ブロックファイル |
| スタディー用データ | `examples.json` |
| `readiness` | 基準の検証 |
| `contracts.*`（自由テキスト） | `docs.md` または例 |
| `accessibility.keyboard`, `accessible_name` | `accessibility.keys` 行動と `accessibility.name.from` |
| `aria-label`, `role` は入力設定です | ホストの属性、設定の代わりに |
| 数値による文字列設定（`min`, `max`, `step`, `heading-level`） | `number` から `integer`、`min`、`max` および `step` |
| 部品のキー操作を示す `keys` | `keyboard`。現在の `keys` は複合コンポーネントのデータにのみ使います。 |
| 自由形式での副作用 | `side-effects` |
| `announces` 上位レベル | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | そのままです |

ビューのフォルダ1.4 `smart.manifest.json` は誰も書かない： `rule.js`、 `aliases.json`、 `meta.mjs`、 スタディのファイルおよび `probe.json` と共に、 `component.json`、 `examples.json`、 `lang/` から構築を生成する。

元の形式のマニフェストはスクリプトに渡され、そのスクリプトが配置できなかった項目はコンポーネントごとにリストアップされ、翻訳されたマニフェストが検証されます。コンポーネントとマニフェストについての詳細は、[コンポーネントフォルダとマニフェスト](/ja/guide/smart-components/folder/)を参照してください。

## 現行の配布物で判明している相違点

スタンダードは、現在の供給品のコンポーネントがまだ対応していない場所をリストアップしています。各修正は、そのファミリの移行とともに実施されます。

すでにクローズされ、テーブルから削除されました:

- コアはページ全体を隠さず、要素は静的子要素の横に描画されず、基本的な部分で取得（simai/ui-source#39, #40、リリース `ui-133dc02b833d`）。
- `sf-tree` 平面で記録をクラスごとにキーに基づいて行で描画し、300件以上が表示されている場合にのみ、現在のウィンドウ内のもののみを描画（simai/ui-source#43, `sf-tree` 2.0, リリース `ui-363de49bdfa8`）
- `sf-view-properties` は記録に1つのバージョンを保持し、`group.load`（25および35の移動項目、1.15.0バージョンのポート、`ui-dde3ef154c34`、ui-pro `c6f3cfc`）を介してセクションを読みます。
- 偽の `if`、閉じたコンテナー内または `start` `opened` または `visible` ではコードがロードされず、フィールドの編集者 `sf-view-properties` は遅延ロード（simai/ui-source#47、バージョン `ui-6d7ee4232223`。ui-pro `41956dc`）されます。
- 基本操作 `connect-port` はすべてのスマートエレメントに存在し、 `SF.Assembly` はポートを部品（リリース `ui-8ae9162049f4`）まで進める。
- チェック36 — ブラウザでの候補検証：削除されたコンポーネントは、イベントハンドラー、タイマー、リクエストを残さない（36の移行項目、発行 `ui-5b5b8543358e`）
- 要素のコードはページが提供したフレームだけを保持し、スタイルの後に描画され、ローディングはメインフローを50ms以上保持しない（ステンダード25、リリース `ui-f528fb4a3c0a`）
- ページ内で1つのスマート要素の共通環境を使用し、各バージョン（発売 `ui-1fe369009512`）に要素レイヤーの複製を必要としない。
- 要素で宣言されたポート：コアはコンポーネントのコードよりも最初の行を早く問い合わせます（`SF.EarlyPort`、リリース `ui-9d72994c3163`）
- レジストリの記録 `smart.manifest.json` は `component.json` と一致しなくなります。その記録は、構成（標準 1.4、すべての SIMAI Framework のスマートコンポーネント、発売日 `ui-e84590925e63` 以降）によって生成されます。

残り：

| 対象 | 役割 |
|:---|:---|
| `sf-modal` はスロットのコンテンツを `outerHTML` でコピーし、ページのハンドラが失われる。 | simai/ui-source#42 |
| クラスベースの入力欄とスマート入力欄で、カウンターから生成する ID が一致します。 | simai/ui-source#41 |
| レイヤーのリスト3つとz-indexのベース2つ | simai/ui-source#36, #37 |
| `sf-view-table` 100以上のノードを1行に描画し、ウィンドウを持たない | simai/ui-pro#2 |
| `sf-switch` の説明は名前に入る。`Escape` は `sf-menu` ですべてのレイアウト用に宣言される | simai/ui-source#44 |
| `SF.language.use` が勝つ `[lang]`。複数形はない。ペアは単語ファイルを提供しない | simai/ui-source#45 |
| `sf-modal` が `body` で 言語・テーマ・ホスト変数を失う。有効な `sf-switch` の色は ロールトークンのみです | simai/ui-source#46 |
| `value` を省略した `sf-switch` をオンにすると、フォームに空文字列が送られます。`on` は送られません。 | simai/ui-source#38 |
| フィールドのエラーが設定された場合、そのフィールドだけを赤く表示するだけで、フォームが送信されます。 | A2標準のシナリオ |
| 一部の設定には試作時の名前が残っています。`aria-label`、`title`、`role`、`blur`、`prefix`、`spellcheck` が該当します。`aria-label` と `role` は設定から外し、ほかは名前を変更して旧名を別名として残します。 | 26番の移動 |
| マニフェスト変換ツールは現在、イベントキーを DOM イベント名として記録します。今後は動詞に移行します。 | 27番の移動 |
| フィールド `keys`（キーボード）、副作用および `announces` 旧地での動作。1.4.0以前のバージョンでは警告とともに旧形式が読み込まれます | 28番条項の移動 |
| 設定の部分は数値を文字列として保存しています。それらは `number` | 29番条項の移動 |
| ドキュメント内の一部のコンポーネントには、 `docs.md` の横に第二のテキストが存在します。また、マニュアルは出荷時から構築されており、候補者からではなく構築されています。 | 30番条項の移動 |
| `sf-message-log` は各応答の部分に対してメッセージノードを置き換え、フォーカスは `body` に移動します。タブレットはのみメソッドによって設定されます。 | 31番 プロパティの移動 |
| `sf-chat-composer` プロダクト内で作成。そのイベント `sf-chat-send` および `sf-chat-stop` は `sf-chat-composer-submit` および `sf-chat-composer-stop` になります | 32番条項の移動 |
| スタディーはマニフェストを開けません。1つの保存でマニフェストの一部が失われます： `id`, `version`, `family`、役割の名前、「自ら」の記号、語彙ファイル | 33番条項の移動 |
| すべてのタグは1つの共通の要素レジストリで定義されているため、ページ上では2つの異なるバージョンのタグが共存しません。 | 34番条項の移動 |
| ui-admin は各コンポーネントにポートを手動で渡します（`setHostPort`）かつ自身が `sf-host-port-request` に応答します。ランタイムのブuidkはポートを統合し、パネルを再生成し、読み取りを延期してコードに言葉を発します。 | 37番 プロパティの移動 |
| データ表示ポート 1.12 は `confirm` を大量に `bulk.apply_selected` に送信しないでおり、ホストが確認を求めているにもかかわらず、ポート 1.13.0 はフィールドを追加しています。 | simai/ui-source#48、38番目の移動項目 |
| `sf-view-properties` は `saved` を通知せず、閉じることもないので、ページはパネルを自ら作成し削除します。 | simai/ui-pro#4、39番目の移動項目 |
| UI-Admin ポリゴンは起動時にリストを2回更新します。標準ホストはハイフンで、Larenaはアンダースコアで原因を記述します。標準ホストは `record.delete` に対して応答しません。 | simai/ui-admin#1、40番目の移動項目 |
| キー `view` は予約名を占めます。順序は `{field, dir}` と記述されています。 | 41番 プロパティの移動 |
| `sf-tabs` は `setItems` によりポイントを取得し、`items` を行う。`sf-modal` および `sf-toast` は `code` および `count` を取得しない | 42番 プロパティの移動 |
| デタールカタログでは、一部のイベントがDOM名で指定されており、一部のイベントフィールドは要素そのものを持ち、一部の設定はホスト属性を保持し、一部のメンバはプロトタイプ名で指定されており、いくつかの文字列設定はリストを保持しています。イベントフローの事実 `started` は `begun` と呼ばれます。 | 43番転送の項目 |
| 文字列の設定は、人間の言葉で表現されます。デフォルトの言葉は `runtime` ファイルに記録されます。置換用の `sf-source` は `page` オブジェクトを使用しました。 | 44番条項の移動 |

## 標準の未解決事項

以下は標準 1.3.12 の対象外で、その答えは規定していません。

- SIMAI Framework のリリースの組み合わせに対する ui-pro のメジャーバージョン
- ドキュメントの構成値の種類とキーの種類の対応表：方向は指定されているが、DocaraまたはLarenaがコンパイルする最初のドキュメントから表を作成する。
- `sf-source` の後に追加する振る舞いのコンポーネント：`sf-form-state`（レイヤーの `unsaved` が参照するフォーム変更状態のキー）とキーボードショートカット。
- スタディーチェックポストでの個別キーの最適化変更とそのロールバック
- 1つのタグの2つの古いバージョンを1ページ内に静的マーキング。
- 接続オペレーター（`debounce`を除く）および閉じたリストの上位読み：それぞれが出現するのは、そのステンドが証明したときだけです。
- ステップ `do` はルールに何も返さない：ホストのサマリーおよび確認のハッシュは、ソース値を通じてルールに到達するが、オプションの `answer` が `do` において、 `ask` と同様に、ソースインターフェースからそれらを削除できる。
- `persist: "host"` の要件。ブラウザーに代わって設定を保存するには、ホストがどの機能を提供する必要があるか。
- 構成されるレイヤー：自身で `layer` を宣言するか、全体のレイヤーステックに含まれるか
- マニフェストで指定されたファイル、レイアウトファイル、単語ファイルが存在することを確認します。 `docs.md`
- ワード・エッジ： `field-inherit@1` は設定ワードの6つのフィールドに `inherited-text` および `reset-label` を提供し、インターフェースが独自にそのエッジのワードを表示するかどうかを公開する。

## 関連項目

- [スマートコンポーネント](/ja/guide/smart-components/)：この章の概要。
- [命名と共通用語](/ja/guide/smart-components/names/#旧名の別名)：旧名の別名とその期限。
