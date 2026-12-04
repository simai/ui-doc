---
title: "コンポーネントセット"
description: "管理画面、データビュー、チャット、ページ編集、グラフ、エフェクトなど、用途ごとのスマートコンポーネントをセットとして SIMAI Framework に一行で追加できます。"
---

# コンポーネントセット

SIMAI Framework の無料配布物には、ユーティリティ、コンポーネント、スマートコンポーネント、基本的なリストとテーブルなど、用途に依存しない UI 部品が含まれます。管理画面、タスクボード、チャット、ページ編集、グラフなど、特定の用途に必要な部品は **コンポーネントセット** として追加できます。

セットを利用するには SIMAI Framework `5.20261103.2154`（`core.runtime` 1.25.0）以降が必要です。必要な Core のバージョンはセットのリリースごとに異なります。下のカタログで確認してください。旧 `pro` パッケージは、リリースを固定済みのプロジェクトで 2027-03-01 まで利用できます。詳細は [Pro](/ja/pro/) を参照してください。

## セットとは

セットは、一つの用途を担うスマートコンポーネントをまとめてリリースする仕組みです。

- 各セットは `effects` や `chat` のような短い名前で識別します。
- セットは SIMAI Framework 上で動作し、Framework の既存コンポーネントを利用します。
- セット自身が構成コンポーネントを記述するため、セットに部品を追加する際に Framework を再リリースする必要はありません。
- npm では `@simai-studio/<セット名>` として、セット固有のバージョンで配布します。

ページに SIMAI Framework を読み込む一行で、利用するセットも指定できます。

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

Loader が読み込むのは、ページ内で使用するセットのコンポーネントだけです。詳しくは [セットの組み込み](/ja/sets/connect/) を参照してください。

## Framework とセットの役割

- ボタン、入力欄、メニュー、リスト、フォーム、ダイアログ、トークン、テーマなどの汎用部品は SIMAI Framework に含まれます。
- セットはこれらの部品を組み合わせ、特定の用途に合わせたコンポーネントを提供します。
- セットはほかのセットを利用することもあります。例えばチャットの会話表示には `view` のコンポーネントを使います。その場合は、必要なセットをすべてページに指定します。

基本的なリストとテーブルは無料の SIMAI Framework に含まれます。並べ替え、フィルター、ページ切り替え、複数の表示形式が必要な場合は `view` セットを使用します。

## セットのカタログ

このカタログは `@simai-studio/sets` のリリースカタログおよび各セットのマニフェストから生成され、更新時には各セットの最新リリースを表示します。

:::card
### 管理画面 — `admin`

管理画面のシェルです。管理メニュー `sf-admin-menu`（ナビゲーションポート経由のサイトセクション、検索、オブジェクトメニュー、編集モード、設定）、ページフレーム `sf-admin-shell`、通知一覧 `sf-admin-notifications`、バックグラウンドタスクのインジケーター `sf-admin-activity` を提供します。

- バージョン **1.2.3**。リリース `admin-dfdf718c8ae4`（2026年11月27日）、SIMAI Framework `ui-4f5678e8c0ed`（Core `>=1.67.0`）上でビルド。
- コンポーネント：`sf-admin-menu` 1.17.2、`sf-admin-shell` 1.0.1（プレビュー）、`sf-admin-notifications` 1.0.0（プレビュー）、`sf-admin-activity` 1.0.0（プレビュー）
- npm パッケージ：`@simai-studio/admin`。ページ上の指定：`data-sf-sets="admin"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
- [セットの詳細](/ja/sets/admin/) · [セットのサイト admin.simai.io](https://admin.simai.io/)
:::

:::card
### グラフ — `chart`

折れ線、棒、円、ヒートマップ、ファネル、ゲージ、散布図、箱ひげ図、レーダー、ローソク足、ウォーターフォール、ツリーマップ、タイムライン、サンキー図、サンバースト、地図に対応します。各グラフにツールチップ、キーボードで移動できるカーソル、テキストの説明、データ表があります。

- バージョン **1.3.0**。リリース `chart-105ea59b8819`（2026年11月22日）、SIMAI Framework `ui-078a4b4c6f6e`（Core `>=1.38.0`）上でビルド。
- コンポーネント：`sf-chart-bar` 0.6.0（プレビュー）、`sf-chart-box` 0.2.0（プレビュー）、`sf-chart-candlestick` 0.1.1（プレビュー）、`sf-chart-funnel` 0.1.1（プレビュー）、`sf-chart-gauge` 0.1.1（プレビュー）、`sf-chart-heatmap` 0.1.2（プレビュー）、`sf-chart-line` 0.5.0（プレビュー）、`sf-chart-map` 0.1.1（プレビュー）、`sf-chart-metric` 1.0.0（プレビュー）、`sf-chart-parts` 0.4.0（プレビュー）、`sf-chart-pie` 0.4.0（プレビュー）、`sf-chart-radar` 0.2.0（プレビュー）、`sf-chart-sankey` 0.1.1（プレビュー）、`sf-chart-scatter` 0.2.0（プレビュー）、`sf-chart-sparkline` 0.2.1（プレビュー）、`sf-chart-sunburst` 0.1.1（プレビュー）、`sf-chart-timeline` 0.1.1（プレビュー）、`sf-chart-treemap` 0.1.1（プレビュー）、`sf-chart-waterfall` 0.2.0（プレビュー）
- npm パッケージ：`@simai-studio/chart`。ページ上の指定：`data-sf-sets="chart"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
- [セットの詳細](/ja/sets/chart/)
:::

:::card
### チャット — `chat`

ページ内の会話に使うチャットウィンドウ `sf-chat-window`（会話一覧、会話本文、入力欄、参加者）、メッセージ `sf-chat-message`、入力欄 `sf-chat-composer`、会話相手の選択 `sf-chat-interlocutor`、会話一覧 `sf-chat-threads` を提供します。

- バージョン **1.1.2**。リリース `chat-781e310b0302`（2026年11月27日）、SIMAI Framework `ui-4f5678e8c0ed`（Core `>=1.58.0`）上でビルド。
- コンポーネント：`sf-chat-window` 1.14.6、`sf-chat-message` 1.8.2、`sf-chat-composer` 1.3.1、`sf-chat-interlocutor` 1.0.9、`sf-chat-threads` 2.0.5
- npm パッケージ：`@simai-studio/chat`。ページ上の指定：`data-sf-sets="chat"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
- 依存先セット：`view` `>=1.3.0 <2.0.0`
- [セットの詳細](/ja/sets/chat/)
:::

:::card
### ページエディター — `editor`

`sf-editor` はテキストとレイアウトを一つの文書で扱うブロックエディターです。階層をたどる編集、ブロックカタログ、設定、データの関連付け、ブロックビルダー、ページパネルを備えます。ページ、ブロック、テーマ、権限、データソースはアプリが提供します。

- バージョン **1.6.3**。リリース `editor-bf638d73f3ea`（2026年11月28日）、SIMAI Framework `ui-4f5678e8c0ed`（Core `>=1.43.0`）上でビルド。
- コンポーネント：`sf-editor` 1.6.3
- npm パッケージ：`@simai-studio/editor`。ページ上の指定：`data-sf-sets="editor"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
- [セットの詳細](/ja/sets/editor/)
:::

:::card
### エフェクト — `effects`

ページの背景アニメーションを表示する `sf-effect`、描画エンジン、エフェクトカタログを提供します。

- バージョン **1.0.0**。リリース `effects-ad9823f83a56`（2026年11月3日）、SIMAI Framework `ui-eea8c0a97cc7`（Core `>=1.25.0`）上でビルド。
- コンポーネント：`sf-effect`（プレビュー）
- npm パッケージ：`@simai-studio/effects`。ページ上の指定：`data-sf-sets="effects"`
- ライセンス：SIMAI Framework と同じ Apache-2.0
- [セットの詳細](/ja/sets/effects/) · [セットのサイト effects.simai.io](https://effects.simai.io/)
:::

:::card
### メール — `mail`

メールエディターを構成するメール一覧 `sf-mail-letters`、ブロックライブラリ `sf-mail-library`、構造パネル `sf-mail-structure`、キャンバス `sf-mail-canvas`、プロパティパネル `sf-mail-inspector` です。メールとブロックの供給、保存はアプリが担当します。

- バージョン **1.0.2**。リリース `mail-2cc3c5454ba2`（2026年11月27日）、SIMAI Framework `ui-4f5678e8c0ed`（Core `>=1.69.0`）上でビルド。
- コンポーネント：`sf-mail-library` 1.0.8、`sf-mail-letters` 1.1.3、`sf-mail-structure` 1.1.2、`sf-mail-canvas` 1.1.10、`sf-mail-inspector` 1.1.5
- npm パッケージ：`@simai-studio/mail`。ページ上の指定：`data-sf-sets="mail"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
- [セットの詳細](/ja/sets/mail/)
:::

:::card
### データビュー — `view`

データポートを使うビュー `sf-view`、検索・フィルター・並べ替え・ページ・列・行操作を備えたテーブル `sf-view-table`、レコード詳細 `sf-view-properties`、フィード `sf-view-flow`、ボード `sf-view-board`、カード `sf-view-cards`、カレンダー `sf-view-calendar` でアプリのレコードを表示します。

- バージョン **1.20.1**。リリース `view-576ff3348e33`（2026年11月28日）、SIMAI Framework `ui-4f5678e8c0ed`（Core `>=1.69.0`）上でビルド。
- コンポーネント：`sf-view` 1.41.1、`sf-view-table` 1.40.1、`sf-view-properties` 1.33.1、`sf-view-flow` 1.3.2（プレビュー）、`sf-view-board` 1.5.2（プレビュー）、`sf-view-cards` 1.5.4（プレビュー）、`sf-view-calendar` 1.3.3（プレビュー）
- npm パッケージ：`@simai-studio/view`。ページ上の指定：`data-sf-sets="view"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
- [セットの詳細](/ja/sets/view/)
:::

## セットの使い方

- [セットの組み込み](/ja/sets/connect/) — ページへの追加方法
- [バージョンと互換性](/ja/sets/versions/) — 使用中の SIMAI Framework に適合するリリースの選び方
- [ライセンス](/ja/sets/licence/) — 有償セットの利用条件
- [コンポーネント名](/ja/sets/names/) — セット間の名前の衝突を防ぐ仕組み
