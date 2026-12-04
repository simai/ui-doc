---
title: "データビュー"
description: "view セットは共通のデータポートからアプリのレコードを取得し、テーブル、レコード詳細、ボード、カード、カレンダーで表示します。"
---

# データビュー

`view` セットは注文、商品、タスク、利用者などのアプリのレコードを表示します。レコード、権限、保存はアプリが管理します。コンポーネントはデータポート `simai.dataview-port` に問い合わせ、その応答を表示します。同じ一覧をテーブル、ボード、カード、カレンダーに切り替えるには、`<sf-view>` の `layout` 属性を指定します。

| 用途 | 使用するコンポーネント |
|:---|:---|
| サーバー上の多数のレコードを検索、絞り込み、並べ替え、ページ分割したい | [`<sf-view>`](/ja/sets/view/view/) 内の[テーブル](/ja/sets/view/table/) |
| 状態別の列にレコードを表示し、カードを移動したら状態フィールドを更新したい | [ボード](/ja/sets/view/board/)（`layout="board"`） |
| 画像付きのレコードをグリッドに並べたい | [カード](/ja/sets/view/cards/)（`layout="cards"`） |
| レコードを日付ごとに表示したい | [カレンダー](/ja/sets/view/calendar/)（`layout="calendar"`） |
| 一件のレコードのフィールドを表示・編集したい | [レコードの詳細](/ja/sets/view/properties/) |

シンプルなリストとシンプルな表（ポートなし）は、SIMAI Framework内で無料で使用できます： [リスト](/ja/smart/content/list/) および [タブレット ユーティリティ](/ja/utilities/tables/)。

## 組み込み

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

このバージョンのセットで、セクションのサンプルで示される実例は、「セットのバージョン」に記載されている、そのバージョンとコンポーネントのバージョンで使用可能です。

## ページ

- [ビュー](/ja/sets/view/view/) — `<sf-view>`: アプリケーションのデータポート経由での記録、検索、フィルタ、並び替え、表示方法およびページ。
- [テーブル](/ja/sets/view/table/) — `<sf-view-table>` は `<sf-view>` で：列、行、操作、選択、列とページの構成設定。
- [レコードの詳細](/ja/sets/view/properties/) — `<sf-view-properties>`: 1つの記録をセクションごとに表示し、1回の修正で閲覧と編集が可能。
- [ボード](/ja/sets/view/board/) — `<sf-view-board>`: あるフィールドの値を比較するための、各カラムからの記録。カードの移動によって、このフィールドが変更されます。
- [カード](/ja/sets/view/cards/) — `<sf-view-cards>`: カードを並べた記録。各カードには表紙、タイトル、および最大4つのフィールドが含まれます。
- [カレンダー](/ja/sets/view/calendar/) - `<sf-view-calendar>`:日付、月、週、日とリストの日記。

## セットのリリース

出版物のカタログから収集された情報 `@simai-studio/sets` パスポートのセット。

- バージョン **1.20.1**。リリース `view-576ff3348e33`（2026年11月28日）、SIMAI Framework `ui-4f5678e8c0ed`（Core `>=1.69.0`）上でビルド。
- コンポーネント：`sf-view` 1.41.1、`sf-view-table` 1.40.1、`sf-view-properties` 1.33.1、`sf-view-flow` 1.3.2（プレビュー）、`sf-view-board` 1.5.2（プレビュー）、`sf-view-cards` 1.5.4（プレビュー）、`sf-view-calendar` 1.3.3（プレビュー）
- npm パッケージ：`@simai-studio/view`。ページ上の指定：`data-sf-sets="view"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
