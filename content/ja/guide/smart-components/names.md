---
title: "命名と共通用語"
description: "スマートコンポーネントとそのファミリーの命名、名前レジストリ、共通語彙 simai.smart-vocabulary を扱います。レコード画面のロール、キー、ロシア語を添えた動詞、データの語句、イベント名の書式、旧名の別名と期限を説明します。"
---

# 命名と共通用語

コンポーネントおよびイベントの名前は、一般的なルールに従い、動詞、キー、データ語は一般辞書から採用されます。 `simai.smart-vocabulary` 1.1.5 すべてのコンポーネントにおいて同じ行動は同じ名前で表され、スタディーおよびホストポートは同じマップを参照します。

## 役割を表すタグ名

- タグは一般から特定へと進む：`sf-[セット]-<家族>[-<バリエーション>]`。**家族は先頭に来ます**、バリエーションはその次： `sf-button-icon`, `sf-input-date`, `sf-menu-context`, `sf-header-page`, `sf-view-table`。
- **家族** — これはどのような部品ですか： `button`、`input`、`menu`、`header`、`view`、`slider`。 家族の中心メンバーはその名前を一つ使用します： `sf-button`、`sf-input`、`sf-menu`、`sf-view`。 他のメンバーはその変形を追加します： `sf-button`、`sf-button-icon`、`sf-button-copy`、`sf-button-close`。
- **セット**は、そのセット内にのみ存在するコンポーネントが存在する場合にのみ前に配置されます。 `sf-admin-menu`, `sf-chat-threads`, `sf-chat-composer`。セット名の一般的な部分は持ちません。
- 親子関係のない部品 — 1語で構成される1つの家族： `sf-modal`, `sf-tabs`。役割だけが類似する部品（パンのかけら、ステップ、ページなど）は、異なる家族であり、1つの家族とは言えない。
- 1つの要素のビューは、その設定である — 新しい名前ではなく: 表示が異なるテーブルも `sf-view-table`。
- プリフィックスの後に最大で3語まで。

## 名前に含めない情報

| できません | 理由 | その代わりに |
|:---|:---|:---|
| ビューまたは配置：compact、horizontal、dark、big | こののは設定とテンプレートです | `sf-admin-menu` から `compact` に、ではなく `sf-admin-menu-compact` に |
| 場所または製品: `larena`, `bitrix`, `simai`, エスクリーンの名前 | 複数の画面や製品で同じコンポーネントを利用します。 | 目的による名前 |
| `--`, `__`, `.` | クラスの構成では、モディファイカと要素が記述されます（`.sf-menu--compact`） | 一つの語をハイフンで区切る |
| バージョン | バージョンはマニフェストに記録します。 | フィールド `version` |

## ファミリー、接頭辞、レジストリ

- マニフェストはコンポーネントのグループを指定します: `"family": "menu"`。カタログ、ドキュメント、スタディアはグループに従って整理されるため、メニューは名称に関わらず一括して表示されます。
- **1つのプレフィックス `sf-`** — SIMAI Framework およびすべての [コンポーネントセット](/ja/sets/) 用。
- 誰かが唯一の所有者である。セットのパスポートは、その所有する家族を一覧で示す（`admin`、`chat`、`mail`、`view`…）。総合登録では、2つのセットが同じ家族を宣言した場合や、すでに名前が使われている家族は登録されない。詳細は [セット内の名前](/ja/sets/names/) を参照。
- **全体的なもの — SIMAI Framework で。** 一つのセット以上で使用される必要がある部品は、SIMAI Framework でセットから離れて「共通スマートコンポーネント」として存在し、セットはそのコンポーネントを使ってスクリーンを構成します。
- 製品を作成したコンポーネントは、名前が `sf-` のセットまたは SIMAI Framework に移動し、以前のものは日付: `sf-chat-composer` でUI Chatで作成され、セット `chat` に移動しました。
- **パートナーまたはプロジェクトのパッケージ**は、プレフィックスを取得します。ただし、常に `sf-` — 参照: [パートナーおよびプロジェクトのパッケージ](/ja/guide/smart-components/packages/)
- 製品、場所、種類の名前が名前には含まれていない場合、検証は標準とともに提供されるリスト `naming-words.json` から行われます。
- コレクション内部では、いくつかの要素を**ロール**（`search`, `list`, `source`）と呼びます。ロールの名前は、そのコレクション内部でのみ存在し、タグとの重複は起こりません。

## レコード画面のロール

記録画面 — Larena の管理画面のセクション、チャットウィンドウ、メールボックスはこれらのロールから構成されます。製品は必要なロールを取得します。

| ロール | 効果 | 現在どこですか |
|:---|:---|:---|
| `source` | ホストにポート `collection`、`query`、`filters`、`sort`、`page` を通じてデータを要求する。最新の応答（`concurrency: latest`）のみを適用する。データの状態を計算する。問い合わせなしに送られたデータや、事実に基づくフローを通知する | データとプロパティのポート、チャットポート |
| `search` | テキストクエリ | テーブルの検索と管理メニュー |
| `filter` | 予約条件 | テーブルのフィルター |
| `list` | 記録を表示します。1つを開きます、複数を選択します | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | ページ、ページサイズ、ブロードアクションバー | `sf-pagination` |
| `feed` | タイムライン、最新投稿が下部に、検索時に早期に取得 | `sf-list-feed` |
| `record` | 1つのレコードを表示し、操作します。 | `sf-view-properties` |
| `actions` | 選択されたアイテムまたはレコード用のコマンド | ツールパネル、操作バー |
| `composer` | 新しいレコードを追加します | UI Chat 入力フィールド |
| `confirm` | 変更前に確認します。変更の確認をした後、ハッシュ値を返します。 | `sf-confirm-change` |
| `navigation` | 人間の場所。セクション間の移動 | `sf-admin-menu` |

## 画面のキー

| キー | タイプ | 言葉 | 通常の所有者 |
|:---|:---|:---|:---|
| `query` | string | 検索テキスト | search |
| `filters` | object | フィルター | filter |
| `sort` | リスト `[{key, direction}]`、`direction` — `asc` または `desc`。最初はメインカラムです | 順序 | list。ユーザーによる変更は要求として通知し、順序はホストが書き込みます。 |
| `sort-hint` | object | 順序のヒント | source |
| `page` | 数、1です | ページ | ページネーション。新しいクエリはページを移動させず、そのページの最初に戻します。ルールにより `data.query` に設定されています。次のページへのナビゲーションでは、レコードのキー `cursor` を読み取ります。 |
| `page-size` | number | ページ上の記録数 | pagination |
| `items` | list | レコード | source |
| `total` | 数値または null | レコード数 | source |
| `total-exact` | boolean | 正確な数 | source |
| `has-more` | boolean | まだあります | source |
| `state` | state | 状態 | source |
| `capabilities` | list | 可能性 | ソース。ホストが可能性を宣言した場合にのみ、コントロール要素が表示されます |
| `selected` | string | 記録コード | list |
| `selection` | list of string | レコードのコード | list |
| `record` | object | 記録 | source |
| `address` | string | アドレス | source |
| `saved-view` | `{id, layer, target}` | 保存されたビュー | リスト。スロイ `package`、`shared`、`personal`。名前 `view` は標準で予約されています |
| `settings` | `{layer, …}` | 設定 | list |
| `draft` | object | 草案 | composer または record |
| `unread` | number | 読まれていません | source |
| `caption` | string | 署名 | source |
| `message` | string | サーバーのメッセージ | source |
| `reason` | string | 理由 | source |

1つのレコードのキーは、[レコード: レコードとノード](/ja/guide/smart-components/entries/)ページで表示されます。

## イベント名

- ご依頼: `<タグ>-<動詞>`; ファクト: `<タグ>-<動詞>ed`。名前には **コンポーネントのタグ** が含まれます: `sf-view-properties-close`, `sf-view-table-apply`, `sf-chat-threads-open`, `sf-view-properties-saved`。タグがリネームされた場合、そのイベントも一緒にリネームされ、旧イベント名は旧タグと同じ日付で追加されます。パートナーのパッケージコンポーネントは自身のタグを設定します: `acme-map-pick`。
- マニフェストはイベントを動詞で宣言（`close`, `saved`）し、DOM名は構造を出力します。
- フローの事実はその名前を維持します： `chunk` — 事実ですが、過去形ではありません（`sf-message-log-chunk`）。
- ロールの名前（`list`、`record`）はマニフェストおよびスタディで存在し、DOMイベントの名前には含まれません。ホストはコードをもとにコンポーネントを検索して特定します。
- スフィックス `-intent` およびコロンは存在しません。
- 複数のコンポーネントにイベントを伝達する際、そのイベントは線（チャート）によって命名されます。線： `sf-field-reset` から `tag` へ `detail` です。
- ホストポートを介してメッセージを送信するコンポーネント用の事実は必須ではありません。結果はホストからの応答で得られます。ページスクリプトに必要となる場所でのみ事実を送信します。

## 動詞

動詞は「削除」（「削除を依頼する」）です。その依頼が実行されたことには結果が含まれ、過去形で表されます（`deleted`, `saved`）。コンポーネントが依頼を送出します。実際の処理はソースまたはホストが担当します。

| 動詞 | コンテンツ | 言葉 | ポートの意図 |
|:---|:---|:---|:---|
| `open` | `{id}` | 開く | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | 完全に開く | `list.open`; ポートなし — により `address` |
| `close` | `{reason, unsaved}`、却下される | 閉じる | — |
| `cancel` | — または `{id}` でフロー | 取り消す | — ; パネル内では — `close {reason: cancelled}`; フロー内ではホストにチャットポートの送信を中止してほしい（`reply-cancel` チャットポート） |
| `toggle` | `{id?}` | 切り替えます | — |
| `expand` | `{id}` | 展開する | `tree.expand` |
| `select` | `{ids}` | 選ぶ | — |
| `refresh` | — | 更新する | `query.change` |
| `count` | — | 計算する | `query.count` |
| `load-more` | `{direction: after  または  before, parent?}` | さらに表示 | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | 保存する | `record.mutate {action_id: edit}`、`group.save`、`record.save` そしてその他 |
| `delete` | `{ids, revisions}` | 削除 | `record.mutate {action_id: delete}`、`record.delete` そしてその他 |
| `targets` | `{id}` | どこに移動できるか | `node.targets` |
| `create` | `{kind?, parent?}` | 作成する | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | 名前を変更する | `conversation.rename` |
| `archive` | `{ids}` | アーカイブに | `conversation.archive` |
| `restore` | `{ids}` | 戻す | `conversation.archive` (オフ) |
| `move` | `{ids, parent, before, revisions}` | 移動する | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection  または  filter, ids?, revisions?}` | 適用する | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | リセットする | — |
| `query` | `{query}` — すべてのリクエスト：フィルター、検索、順序、ページ | クエリを変更する | `query.change` |
| `navigate` | `{id, href}` | 進む | ナビゲーション `admin-navigation-port` |
| `download` | `{id}` | ダウンロード | ファイルのダウンロード |
| `rejected`（事実） | `{files, reason}` | 却下された | — ; ファイルの記録前に削除します |
| `submit` | `{values, client-key}` | 送信します | `message.send` |
| `retry` | `{key}` | 繰り返す | `message.retry`, `file.retry` |
| `read` | `{id}` | 読まれました | `message.read` |
| `rate` | `{id, value, reason?}` | 評価する | `message.rate` |
| `attach` | `{files}` | 添付する | ファイルのアップロード |
| `detach` | `{id  または  key}` | 離す | ファイルの削除 |
| `answer` | `{accepted, digest?}` | 返信する | `proposal.decide` |
| `settle` | `{id, answer, record?}` | 記録を完了する | — ; ホストによるレコード変更に対する応答 |
| `minimize` | — | 折りたたむ | — |
| `reset` フィールドの近く | `{tag, value, inherited-value, name}`、イベント `sf-field-reset`、却下される | 継承元に復元します | — |

`refresh` を再読し、`retry` は同じキーで同じ変更を繰り返す。ホストデータの変更を引き起こす動詞とその変更の内容は、[サーバーのデータ](/ja/guide/smart-components/data/#変更と競合) のページに説明されている。

フローの事実 — `begun`（開始）、`chunk`（部分）、`completed`（完了）、`failed`（失敗）、`cancelled`（中止）— は、AIの回答、ファイルのアップロード、および長期間タスクの共通の状態です。順序は、[フロー](/ja/guide/smart-components/data/#ストリーム) のページ内の同じセクションで示されています。

## コンポーネント独自の動詞

コンポーネントは、辞書に該当する動詞が存在しない場合、辞書の動詞とは異なる動詞でイベントを宣言できます。その動詞はマニフェストに自身の語彙で宣言され、辞書内の動詞の同義語は検証されません。事実は過去形（`-ed`）で、要求は動詞の原始形（グローバル動詞）です。描画フェーズのコピー（`ready`, `update`）はインターフェースイベントによって生成されたものではありません。

| 旧名称 | 新しい名前 |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}` (ストリームの終了), `-failed {id, reason}`, `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | 交換されません |
| `sf-admin-menu-intent` | `sf-admin-menu-<動詞>` に `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop` — インプットフィールドのタグに応じて |

チャットには自らの言葉があります： `check`、 `stop` および記録フィールド `wait`。ポート `simai.chat-port` 1.0.0 で利用されます。 `stop {conversation, id?}` は「待ちを終える」と意味し、 `wait` は `delayed`、 `stopped`、 `network`、または `none` のいずれかを受け取ります。

## データに関する語彙

移動可能なフィールドおよびパラメータは、グロス辞書の語彙で署名され、スタディはそれらの語彙に基づいて対応します。

テキスト、検索文字列、数値、レコード数、精密な数値、真偽値、日付、値、レコードコード、レコードコードのリスト、レコード、レコードのリスト、状態、ページ、並び順、並べ替えのヒント、フィルター、表示、設定、機能、アドレス、メッセージ、メッセージ一覧、サーバーのメッセージ、理由、会話、会話一覧、ファイル、ファイル一覧、ユーザー、下書き、レコードキー、バージョン、送信、削除済み、未読、ラベル、親、位置、子要素あり、展開済み、続きあり、有効、フォーム内の名前、継承値、継承中、変更元、利用不可、読み取り専用、フィールドエラー、現在のレコード、選択済み項目、許可されたアクション、変更可能、レベル、パス、続き、レコードの完了、閉じた理由、未保存の変更、ユーザーの回答、保存済みの表示、文言コード、方向、ページあたりのレコード数。

## 旧名の別名

**タグ**。2026年11月のタグリネーミングの波（`sf-table` → `sf-view-table`、`sf-datepicker` → `sf-input-date` など）は、[更新](/ja/guide/connection/updating/)ページのテーブルに記載されています。旧タグは2027年1月1日まで動作し、置き換えべきタグをコンソールに表示します。

**キーワード**。言語ファイルおよび `SF.language.register()` ではハイフンで表します: `pages-label`, `show-more-text`。 `sf-pagination` は **2026-12-01** まで camelCase（`pagesLabel`）の旧キーワードを受付します。その他のコンポーネントでは、旧キーワードは変更されません。

**陰**。陰は場所（`shadow-raised`、`--sf-shadow-overlay`）によって名付けられ、その名前は番号ではなくなります。以前の名称は2027年1月1日まで有効です。以前の名称 → 場所 のテーブルは、[更新](/ja/guide/connection/updating/#影の名前の変更)ページにあります。

**イベントとキーフレーム** 1波（2026年10月）：

コンポーネント群が新しい名前に移行する際、旧名は有効期限のある別名として機能します。互換レイヤーは新名、次に旧名の順にイベントを発行し、同じ `detail` とキャンセル結果を共有します。各別名の `since` と `remove_after` を記録し、期限後の旧名は `expired` として扱います。

| 対象 | 値 |
|:---|:---|
| すべてのリネームです | 72: 52 は解決済み、10 はすでに SIMAI Framework に含まれており、8 はどのプランにも含まれず、辞書で解決されています。2 は置き換えなしで削除されます。 |
| 同じ `detail` | 61; さらに8がフィールドを追加し、3は1つの古い名前を複数の名前に分割します |
| 却下される | 12; 旧い名前と新しい名前は、どちらも削除可能です |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01: 30日以上、月の1日を基準に清掃 |

コード内のホスト名は、ui-admin、bx-simai.main、bx-simai.property、Larena の16つの名前で構成されています。ホストは、仮名が切れる前に警告を発します。 `populated` は仮名として残ります。 `ready`

キーと完了通知にも期限付きの別名があります（`since` は 2026-10-27、`remove_after` は 2026-12-01）。ソースと表は両形式を読み取りますが、マニフェストには新しい名前だけを宣言します。

| 古いフォーム | 新しい |
|:---|:---|
| キー `view` | `saved-view` |
| 順序の記録 `{field, dir}` | `{key, direction}` |
| `page` オブジェクトとして `{number, size}` | 数 `page` および `page-size` |
| `page` オブジェクトとして `{cursor}` | 記録のキー `cursor` |
| フローの事実 `started` | `begun` |

スクリーン記録の動詞でない名前は辞書外に残ります： `sf-updated`、`sf-after-render`、`sf-region-load`、`sf-props-change`、`sf-notification`。将来に備えて、テキストセット、存在確認、他者による読まれた記録、および反応が予約されています。長期間のタスクの進行は、そのフローの `chunk {id, done, total}` です。名前 `progress` は使用されません。

スパインナーのピクセルサイズ。属性 `width`、`height`、`stroke-width`、`dot-radius` および `<sf-spinner>` と `data-width`、`data-height`、`data-stroke-width`、`data-dot-radius`、クラスベースのスパインナー（およびコンストラクタパラメータ `width`、`height`、`strokeWidth`、`dotRadius`）は、2026-12-01まで読み取られます。これらのいずれかを使用したスパインナーはピクセル単位で描画され、`SF.deprecations.list()`に含まれます。その代わりに、ステップを指定してください：`size` またはクラス `sf-loader--size-…`。

マニフェスト外の名前。メソッド `setHostPort` における `<sf-admin-menu>` — ペスエドニック `connectPort`。ページが応答したポートのクエリ `sf-host-port-request` およびメニュー設定イベントにおけるフィールド `base_revision` は、 `baseRevision` の代わりに 2026-12-01 まで届く。属性 `data-sf-drawer-container` は 2026-12-01 まで `data-sf-overlay-container` と読み取られる（ログ記録 `attribute-overlay-container`）。

**削除されるコンポーネント**。 `<sf-theme-generator>` は **2027-01-01** まで動作します。その代わりに、[色フィールド](/ja/smart/forms/color/#ブランドカラー) `<sf-input-color variant="brand">` が「デザイン」画面および `variant="theme"` でのサイトヘッダーに表示されます。色フィールドのイベント `change` は、ジェネレータイベントと同じ `theme`、 `variables`、 `css` を持ちます。ジェネレータ自身のイベント `sf-theme-generator-change` および `sf-theme-change` は以前の名前 `change` を保持し、 `sf-theme-generator-apply` および `sf-theme-apply` は以前の名前 `sf-theme-generator-committed` を保持しています。これらは **2026-12-01** まで提供されます。

### メッセージフィード `sf-message-log`

`pro` パッケージの `<sf-message-log>` は[フィード](/ja/smart/content/list-feed/)（`<sf-list-feed>`）の旧名です。旧名は 2027-01-01 まで使用でき、使用履歴は `SF.deprecations` に記録されます。ページ内で最初の `<sf-message-log>` が現れたときだけ、コンソールにも通知されます。

| 旧名称 | フィード名 |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`; `context` に `log` ではなく `feed` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | 設定 `has-more`（`hasMore`） |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

タイムラインの各イベントは、元の名前を維持しながら同じ `detail` で存在します。一つの `preventDefault()` が両方をキャンセルします。2026-12-01まで、より古い名前が有効です：イベント `sf-message-log-load-earlier` は `-load-more` です。メッセージのフィールド `pending` および `author_name` はそれぞれ `growing` および `author-name` です。 `remove(id)` は `detach(id)` です。ページのスタイルは `.sf-message-log`、 `.sf-message-log__*`、 `--sf-message-log--*` に適用されるもので、 `.sf-list-feed`、 `.sf-list-feed__*`、 `--sf-list-feed--*` に移されます。

### コンポーネント別の旧名

`ui-22467e65a6a9` およびパッケージのマニフェストから構成され、それらと共に更新されます。旧名称は最終列の日付まで有効で、 `SF.deprecations` で記載されます。新しい構成では、最初の列の名称を使用してください。

#### `<sf-accordion>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-accordion-toggle` | `sf-accordion:toggle` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-admin-menu>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-admin-menu-refresh` | `sf-admin-menu-intent` | 別名として機能します | — |

#### `<sf-alert>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance` | `variant` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="neutral"` | `status="clear"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `heading` | `title` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| メソッド `dismiss()` | `close()` | 別名として機能します | — |

#### `<sf-alert-bar>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-avatar>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `hue` | `tone` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `heading` | `title` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-avatar-group>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `fields` | `data` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-badge>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status` | `scheme` — だけ `info`、`success`、`warning`、`error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `icon-start` | `icon-left` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `icon-end` | `icon-right` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `icon-only` | `compact` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="tonal" (or no appearance: tonal is the default)` | `appearance="main" (with a colour other than error)` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-breadcrumbs>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-breadcrumbs-press` | `sf-breadcrumb-click` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-button>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `icon-start` | `icon-left` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `icon-end` | `icon-right` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing` | `tightness` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="danger"` | `status="error"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `status="danger"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `height` | `spacing` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-button-copy>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-button-copy-copied` | `sf-copy` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-button-copy-copy-failed` | `sf-copy-error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-button-copy-copied` | `sf-copy-button-copied` | 別名として機能します | — |
| イベント `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | 別名として機能します | — |

#### `<sf-button-icon>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `kind` | `variant` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing` | `tightness` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="danger"` | `status="error"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-chat-composer>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-chat-composer-submit` | `sf-chat-send` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-composer-stop` | `sf-chat-stop` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-composer-attach` | `sf-chat-files` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-composer-detach` | `sf-chat-action` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-chat-message>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-chat-message-retry` | `sf-chat-action` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `display` | `view` | 別名として機能します | 2026-12-01 |

#### `<sf-chat-threads>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-threads-open` | `sf-thread-list-select` | 別名として機能します | — |
| イベント `sf-chat-threads-restore` | `sf-thread-list-unarchive` | 別名として機能します | — |
| イベント `sf-chat-threads-apply` | `sf-thread-list-action` | 別名として機能します | — |
| イベント `sf-chat-threads-toggle` | `sf-thread-list-view` | 別名として機能します | — |
| イベント `sf-chat-threads-create` | `sf-thread-list-create` | 別名として機能します | — |
| イベント `sf-chat-threads-open` | `sf-thread-list-open` | 別名として機能します | — |
| イベント `sf-chat-threads-rename` | `sf-thread-list-rename` | 別名として機能します | — |
| イベント `sf-chat-threads-archive` | `sf-thread-list-archive` | 別名として機能します | — |
| イベント `sf-chat-threads-restore` | `sf-thread-list-restore` | 別名として機能します | — |
| イベント `sf-chat-threads-apply` | `sf-thread-list-apply` | 別名として機能します | — |
| イベント `sf-chat-threads-load-more` | `sf-thread-list-load-more` | 別名として機能します | — |
| イベント `sf-chat-threads-toggle` | `sf-thread-list-toggle` | 別名として機能します | — |

#### `<sf-chat-window>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-chat-window-open` | `chat-port:open` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-load-more` | `chat-port:older` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-submit` | `chat-port:send` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-retry` | `chat-port:retry` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-save` | `chat-port:edit` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-delete` | `chat-port:delete` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-read` | `chat-port:read` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-rate` | `chat-port:rate` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-retry` | `chat-port:file-retry` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-answer` | `chat-port:decide` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-check` | `chat-port:check` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-stop` | `chat-port:stop` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-create` | `chat-port:create` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-rename` | `chat-port:rename` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-archive` | `chat-port:archive` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-select` | `chat-port:interlocutor` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-open` | `chat-window:view` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-load-more` | `chat-window:more` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-query` | `chat-window:search` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-pin` | `chat-window:pin` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-attach` | `chat-window:attach` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-detach` | `chat-window:detach` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-open` | `chat-window:files` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-chat-window-delete` | `chat-window:file-remove` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-checkbox>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `invalid` | `error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-confirm>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status` | `destructive` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `state="waiting"` と `waiting-text` 属性を追加 | 既存の状態：`open`, `pending`, `accepted`, `declined`, `expired` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-confirm-change>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `state="waiting"` と `waiting-text` 属性を追加 | 既存の状態：`open`, `pending`, `accepted`, `declined`, `expired` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-confirm-change-answer` | `sf-change-confirm-accept` | 別名として機能します | — |
| イベント `sf-confirm-change-answer` | `sf-change-confirm-decline` | 別名として機能します | — |
| イベント `sf-confirm-change-expired` | `sf-change-confirm-expire` | 別名として機能します | — |
| イベント `sf-confirm-change-answer` | `sf-change-confirm-answer` | 別名として機能します | — |
| イベント `sf-confirm-change-expired` | `sf-change-confirm-expired` | 別名として機能します | — |

#### `<sf-contents>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-drawer>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size="1"` | `size="medium"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size="2"` | `size="large"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-drawer-open` | `drawer:before-open` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-drawer-opened` | `drawer:after-open` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-drawer-close` | `drawer:before-close` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-drawer-closed` | `drawer:after-close` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-drawer-snapped` | `drawer:snap` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `heading` | `title` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-dropdown>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size="2"` | `size="3"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `change` | `sf-dropdown:change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-field-reset` | `sf-field:reset` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-editor-inline>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-editor-inline-input` | `sf-inline-edit-input` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-editor-inline-change` | `sf-inline-edit-commit` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-editor-inline-input` | `sf-inline-editor-input` | 別名として機能します | — |
| イベント `sf-editor-inline-change` | `sf-inline-editor-change` | 別名として機能します | — |
| イベント `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | 別名として機能します | — |

#### `<sf-editor-overlay>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-editor-overlay-apply` | `sf-composition-overlay-action` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-editor-overlay-change` | `sf-composition-overlay-edit` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-editor-overlay-select` | `sf-composition-overlay-select` | 別名として機能します | — |
| イベント `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | 別名として機能します | — |
| イベント `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | 別名として機能します | — |
| イベント `sf-editor-overlay-move` | `sf-composition-overlay-move` | 別名として機能します | — |
| イベント `sf-editor-overlay-change` | `sf-composition-overlay-change` | 別名として機能します | — |
| イベント `sf-editor-overlay-open` | `sf-composition-overlay-open` | 別名として機能します | — |

#### `<sf-empty-state>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `heading` | `title` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-file-download>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `file-type` | `icon` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-file-download-request` | `sf-download-file:click` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-download-request` | `sf-download-file-download` | 別名として機能します | — |
| イベント `sf-file-download-retry` | `sf-download-file-retry` | 別名として機能します | — |
| イベント `sf-file-download-request` | `sf-file-download-download` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-file-download-request` | `sf-download-file-request` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-file-download-cancel` | `sf-download-file-cancel` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-file-preview>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `kind` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `file-size` | `size` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `kind="auto"` | `kind="default"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-file-preview-download` | `sf-file-preview:download` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-preview-detach` | `sf-file-preview:remove` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `file-name` | `name` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-file-upload>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size="2"` | `size="3"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-upload-finished` | `sf-file-upload:complete` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-upload-attached` | `sf-file-upload:file-add` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-upload-completed` | `sf-file-upload:file-complete` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-upload-failed` | `sf-file-upload:file-error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-upload-rejected` | `sf-file-upload:reject` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-upload-detach` | `sf-file-upload:remove` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-upload-retry` | `sf-file-upload:retry` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-file-upload-attach` | `sf-file-upload:select` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-form>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-gallery>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `change` | `sf-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-gallery-closed` | `sf-close` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-gallery-opened` | `sf-open` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `heading` | `title` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `backdrop-blur` | `blur` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| — | `modal-id` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `text` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `arrows` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `dots` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `thumbs` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `space-between` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `speed` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `button-type` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `button-size` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `dots-type` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `dots-size` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `thumbs-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `thumb-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `slide-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `inline-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `overlay` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `show-header` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `show-close` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `close-on-esc` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `close-on-overlay` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `preserve-scroll-gap` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `position` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `fullscreen` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `width` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `height` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `blur-type` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `overlay-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `close-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `surface-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `surface-padding` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `panel-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `header-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `body-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `content-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `footer-class` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |
| — | `getModal()` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2026-12-01 |
| — | `getInlineSlider()` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2026-12-01 |
| — | `getLightboxSlider()` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2026-12-01 |

#### `<sf-header-page>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-header-page-toggle` | `sf-page-header-star` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-header-page-toggle` | `sf-page-header-toggle` | 別名として機能します | — |

#### `<sf-header-site>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `collapse <step> fit: from the step up the bar fits its row in the C372 order` | `collapse <step>: ナビゲーションのsf-menuはセクションを「さらに」に自動で収納し、ツールはそのまま保持されます` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-header-site-open` | `sf-site-header-open` | 別名として機能します | — |
| イベント `sf-header-site-opened` | `sf-site-header-opened` | 別名として機能します | — |
| イベント `sf-header-site-close` | `sf-site-header-close` | 別名として機能します | — |
| イベント `sf-header-site-closed` | `sf-site-header-closed` | 別名として機能します | — |

#### `<sf-help-mark>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-help-mark-opened` | `sf-help-mark-open` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-help-mark-closed` | `sf-help-mark-close` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `heading` | `title` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-icon>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `type="outlined"` | `type="shape"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3""` | `size="1"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/2""` | `size="2"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1""` | `size="3"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (14 has no ladder step; 16 is the smallest)"` | `size="1/2"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (12 has no ladder step; 16 is the smallest)"` | `size="1/3"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/4" (12, kept)"` | `size="1/4"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-input>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size="2"` | `size="3"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-field-reset` | `sf-field:reset` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `invalid` | `error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `icon-start` | `left-icon` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `text-end` | `right-text` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-input-code>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-input-code-completed` | `sf-code-input:complete` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-input-code-completed` | `sf-code-input-completed` | 別名として機能します | — |
| `invalid` | `error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-input-color>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-field-reset` | `sf-field:reset` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-input-country>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `hide-code` | `show-code="false"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-input-date>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `size` | `input-size` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance` | `input-type` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `change` | `sf-datepicker-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `change` | `sf-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-input-image>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-input-image-attach` | `sf-image-field:select` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-input-image-detach` | `sf-image-field:remove` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-input-image-rejected` | `sf-image-field:reject` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-input-image-attach` | `sf-image-field-attach` | 別名として機能します | — |
| イベント `sf-input-image-detach` | `sf-image-field-detach` | 別名として機能します | — |
| イベント `sf-input-image-library` | `sf-image-field-library` | 別名として機能します | — |
| イベント `sf-input-image-rejected` | `sf-image-field-rejected` | 別名として機能します | — |
| `invalid` | `error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-input-lookup>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-input-lookup-create` | `sf-lookup-create` | 別名として機能します | — |

#### `<sf-input-quantity>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-field-reset` | `sf-field:reset` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-input-quantity-remove` | `sf-quantity-remove` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `invalid` | `error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-input-textarea>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance` | `type` | 互換性のため採用されます | — |
| イベント `sf-field-reset` | `sf-field:reset` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spell-check` | `spellcheck` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `invalid` | `error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-language>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `shrink="code": code and arrow while data-shrunk` | `the code trigger never shrinks` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-list>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| — | `requestMore()` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `moreFailed()` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `sf-list-load-more` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |

#### `<sf-list-attention>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-list-description>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `.sf-list-description-empty in --sf-on-surface-not-set` | `.sf-list-description-empty in the label's colour` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-list-item>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `kind` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-list-item-open` | `sf-list-item-activate` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-list-timeline>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-mail-library>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-menu>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-menu-navigate` | `sf-menu:navigate` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-menu-toggle` | `sf-menu:toggle` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-menu-context>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-menu-context-select` | `sf-context-menu-select` | 別名として機能します | — |
| イベント `sf-menu-context-change` | `sf-context-menu-change` | 別名として機能します | — |
| イベント `sf-menu-context-changed` | `sf-context-menu-changed` | 別名として機能します | — |
| イベント `sf-menu-context-reset` | `sf-context-menu-reset` | 別名として機能します | — |
| イベント `sf-menu-context-open` | `sf-context-menu-open` | 別名として機能します | — |
| イベント `sf-menu-context-opened` | `sf-context-menu-opened` | 別名として機能します | — |
| イベント `sf-menu-context-close` | `sf-context-menu-close` | 別名として機能します | — |
| イベント `sf-menu-context-closed` | `sf-context-menu-closed` | 別名として機能します | — |
| イベント `sf-menu-context-search` | `sf-context-menu-search` | 別名として機能します | — |
| イベント `sf-menu-context-tab` | `sf-context-menu-tab` | 別名として機能します | — |
| — | `position` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | — |
| — | `tooltip` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | — |
| — | `tabs` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |

#### `<sf-modal>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-closed` | `modal:after-close` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-minimized` | `modal:after-hide` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-opened` | `modal:after-open` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-expanded` | `modal:after-show` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-close` | `modal:before-close` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-minimize` | `modal:before-hide` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-open` | `modal:before-open` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-expand` | `modal:before-show` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-content-upload` | `modal:before-content-upload` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-modal-content-uploaded` | `modal:after-content-upload` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `heading` | `title` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `backdrop-blur` | `blur` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `minimizable` | `hide` | 別名として機能します | 2026-12-01 |
| `dismissible` | `unclose` | 別名として機能します | 2026-12-01 |

#### `<sf-pager>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-pagination>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="more"` | `top` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-pagination-apply` | `sf-action-apply` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-pagination-action-change` | `sf-action-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-pagination-count` | `sf-count-request` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-pagination-change` | `sf-page-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-pagination-size-change` | `sf-page-size-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-pagination-selection-clear` | `sf-selection-clear` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-pagination-load-more` | `sf-show-more` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| — | `bottom` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `top-class` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `bottom-class` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `pages-label` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `total-label` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `selected-label` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `selected-count` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `page-sizes` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `show-page-size` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `show-actions` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `actions` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `action` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `action-apply-text` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `show-action-for-all` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `action-for-all` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `action-for-all-label` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `actions-label` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `action-choose-label` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `actions-region-label` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `clear-selection-label` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `sf-pagination-size-change` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `sf-pagination-selection-clear` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `sf-pagination-action-change` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |
| — | `sf-pagination-apply` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |

#### `<sf-popover>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `surface-role` | `role` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-profile-picker>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-profile-picker-select` | `sf-profile-select` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-profile-picker-create` | `sf-profile-create` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-profile-picker-rename` | `sf-profile-rename` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-profile-picker-delete` | `sf-profile-delete` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-profile-picker-reset` | `sf-profile-reset` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-progress-bar>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status` | `tone` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="neutral"` | `status="primary"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-progress-ring>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-progress-run>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-progress-scale>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status` | `tone` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="neutral"` | `status="primary"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-radio>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `invalid` | `error` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-resizer>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-resizer-resize` | `sf-resize` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-segmented>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `height` | `spacing` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `change` | `sf-button-group-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `spacing` | `tightness` | 別名として機能します | — |

#### `<sf-settings>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `head = search (48 / 40 / 40), close in the checks' column` | `head 45 / 41 / 37, close 8 px past the checks` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-skeleton>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `kind` | `variant` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-slider>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `change` | `sf-slide-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-slider-range>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `precision` | `decimals` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `change` | `sf-range-slider-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `change` | `onSliderChange` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `prefix-text` | `prefix` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| — | `text-position` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | — |

#### `<sf-sortable>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-sortable-move` | `sf-sortable-intent` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-spinner>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `kind` | `variant` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size` | `width` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size` | `height` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size` | `stroke-width` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `size` | `dot-radius` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |

#### `<sf-steps>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-steps-change` | `sf-step-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| — | `separator-icon` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | — |

#### `<sf-switch>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-field-reset` | `sf-field:reset` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-tabs>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-tabs-change` | `sf-tab-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| — | `scheme` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | 2027-01-01 |

#### `<sf-tag>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `kind` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `height` | `spacing` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-tag-close` | `close` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-tile-metric>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-toast>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `status` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="danger"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="error"` | `status="critical"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="neutral"` | `status="default"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `status="info"` | `status="primary"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `heading` | `title` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-tooltip>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `appearance` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-tree>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-tree-select` | `sf-tree-selection-change` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-tree-move` | `sf-tree-records-drop` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-tree-attach` | `sf-tree-files-drop` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-tree-open` | `sf-tree-item-click` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-tree-toggle` | `sf-tree-item-toggle` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-tree-item>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `kind` | `type` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| イベント `sf-tree-item-open` | `sf-tree-item-click` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |
| `label` | `text` | 動作する。 `SF.deprecations` で記載されている。 | 2026-12-01 |

#### `<sf-view>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-view-tree` | `sf-table-tree-intent` | 別名として機能します | — |
| イベント `sf-view-open` | `sf-data-view-open` | 別名として機能します | — |
| イベント `sf-view-deleted` | `sf-data-view-deleted` | 別名として機能します | — |
| イベント `sf-view-answer` | `sf-data-view-answer` | 別名として機能します | — |
| イベント `sf-view-state` | `sf-data-view-state` | 別名として機能します | — |
| イベント `sf-view-tree` | `sf-data-view-tree` | 別名として機能します | — |
| イベント `sf-view-files-drop` | `sf-data-view-files-drop` | 別名として機能します | — |
| イベント `sf-view-save` | `sf-data-view-saved-view-intent` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-view-save` | `sf-view-saved-view-intent` | 動作する。 `SF.deprecations` で記載されている。 | 2027-01-01 |
| イベント `sf-view-list-open` | `sf-data-view-list-open` | 別名として機能します | — |

#### `<sf-view-properties>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-view-properties-delete` | `sf-property-view-delete-record` | 別名として機能します | — |
| イベント `sf-view-properties-open` | `sf-property-view-open-record` | 別名として機能します | — |
| イベント `sf-view-properties-close` | `sf-property-view-close` | 別名として機能します | — |
| イベント `sf-view-properties-open-full` | `sf-property-view-open-full` | 別名として機能します | — |
| イベント `sf-view-properties-saved` | `sf-property-view-saved` | 別名として機能します | — |
| イベント `sf-view-properties-failed` | `sf-property-view-failed` | 別名として機能します | — |
| イベント `sf-view-properties-open` | `sf-property-view-open` | 別名として機能します | — |
| イベント `sf-view-properties-delete` | `sf-property-view-delete` | 別名として機能します | — |
| イベント `sf-view-properties-created` | `sf-property-view-created` | 別名として機能します | — |
| イベント `sf-view-properties-cancel` | `sf-property-view-cancel` | 別名として機能します | — |
| イベント `sf-view-properties-state` | `sf-property-view-state` | 別名として機能します | — |
| イベント `sf-view-properties-address-copy` | `sf-property-view-address-copy` | 別名として機能します | — |
| イベント `sf-view-properties-favourite` | `sf-property-view-favourite` | 別名として機能します | — |
| — | `unplaced-hint-text` | 削除: 何の操作も実行せず、 `SF.deprecations` に記録される | — |
| — | `panel-width` | 旧来: 互換性のために読み込まれ、 `SF.deprecations` で記載される。 | 2027-01-01 |

#### `<sf-view-table>`

| 名前 | 旧名称 | 状態 | 使用後は削除されます。 |
|:---|:---|:---|:---|
| イベント `sf-view-table-select` | `sf-port-output` | 別名として機能します | — |
| イベント `sf-view-table-apply` | `sf-table-action-intent` | 別名として機能します | — |
| イベント `sf-view-table-save` | `sf-table-column-settings-change` | 別名として機能します | — |
| イベント `sf-view-table-create` | `sf-table-create-intent` | 別名として機能します | — |
| イベント `sf-view-table-query` | `sf-table-query-intent` | 別名として機能します | — |
| イベント `sf-view-table-refresh` | `sf-table-retry` | 別名として機能します | — |
| イベント `sf-view-table-expand` | `sf-table-tree-toggle` | 別名として機能します | — |
| イベント `sf-view-table-load-more` | `sf-table-tree-more` | 別名として機能します | — |
| イベント `sf-view-table-move` | `sf-table-rows-reorder` | 別名として機能します | — |
| イベント `sf-view-table-save` | `sf-table:column-settings-change` | 別名として機能します | — |
| イベント `sf-view-table-save` | `onColumnSettingsChange` | 別名として機能します | — |
| イベント `sf-view-table-search-change` | `onSearchEnd` | 別名として機能します | — |
| イベント `sf-view-table-template-save` | `onTemplateSave` | 別名として機能します | — |
| イベント `sf-view-table-filter-change` | `onFilterUpdate` | 別名として機能します | — |
| イベント `sf-view-table-select` | `sf-table-select` | 別名として機能します | — |
| イベント `sf-view-table-apply` | `sf-table-apply` | 別名として機能します | — |
| イベント `sf-view-table-save` | `sf-table-save` | 別名として機能します | — |
| イベント `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | 別名として機能します | — |
| イベント `sf-view-table-create` | `sf-table-create` | 別名として機能します | — |
| イベント `sf-view-table-filter-change` | `sf-table-filter-change` | 別名として機能します | — |
| イベント `sf-view-table-query` | `sf-table-query` | 別名として機能します | — |
| イベント `sf-view-table-refresh` | `sf-table-refresh` | 別名として機能します | — |
| イベント `sf-view-table-search-change` | `sf-table-search-change` | 別名として機能します | — |
| イベント `sf-view-table-sort-change` | `sf-table-sort-change` | 別名として機能します | — |
| イベント `sf-view-table-template-delete` | `sf-table-template-delete` | 別名として機能します | — |
| イベント `sf-view-table-template-save` | `sf-table-template-save` | 別名として機能します | — |
| イベント `sf-view-table-template-select` | `sf-table-template-select` | 別名として機能します | — |
| イベント `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | 別名として機能します | — |
| イベント `sf-view-table-reference-open` | `sf-table-reference-open` | 別名として機能します | — |
| イベント `sf-view-table-expand` | `sf-table-expand` | 別名として機能します | — |
| イベント `sf-view-table-load-more` | `sf-table-load-more` | 別名として機能します | — |
| イベント `sf-view-table-rows-drag` | `sf-table-rows-drag` | 別名として機能します | — |
| イベント `sf-view-table-move` | `sf-table-move` | 別名として機能します | — |
| イベント `sf-view-table-cell-set` | `sf-table-cell-set` | 別名として機能します | — |
| イベント `sf-view-table-view-change` | `sf-table-view-change` | 別名として機能します | — |
| イベント `sf-view-table-window` | `sf-table-window` | 別名として機能します | — |

## 関連項目

- [ページでの使い方](/ja/guide/smart-components/page/)：要素上でのイベント。
- [サーバーから取得するデータ](/ja/guide/smart-components/data/)：ホストの応答と状態。
- [検証](/ja/guide/smart-components/quality/)：名前の検証。
