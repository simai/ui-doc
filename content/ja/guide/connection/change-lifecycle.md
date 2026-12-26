---
title: "変更のライフサイクル"
description: "公開 API の変更を予告し、互換期間を経て旧名を削除するまでの手順を説明します。"
---

# 変更のライフサイクル

Framework の公開名（属性、値、イベント、クラス、トークン、ユーティリティ、設定、プロパティ、コンポーネント）を廃止するときは、あらかじめ告知します。変更レジストリに記録し、互換期間を設けた後、予告した日に削除します。このページではその仕組みを説明します。プロジェクトへの変更の適用方法は[プロジェクトの更新方法](/ja/guide/connection/updating/#プロジェクトの更新方法)を参照してください。

ライフサイクルのルールは `ui-source` リポジトリの `contracts/lifecycle-policy.json` と標準 `simai.change-lifecycle` に定められています。

## 日付に基づく削除

非推奨の名前を削除する時期は、バージョン番号ではなく**日付**で決まります。非推奨とした時点で削除日を公開するため、プロジェクトはいつまでに正式名に移行すればよいかを確認できます。

## 移行の 2 段階

1. **互換期間**（`compat`）。非推奨の名前は別名として引き続き機能します。変更レジストリには置き換え先と削除日を記載します。ドキュメントの例には正式名だけを使用し、旧名は各コンポーネントのリファレンスにある「旧名」表に掲載します。実行中のページでコンポーネントが別名を読み取ると `SF.deprecations` に記録されます。既定ではコンソールに警告は表示されません（[ページ上で使用中の非推奨項目](#ページ上で使用中の非推奨項目)）。
2. **削除済み**（`removed`）。配布物から旧名を扱うコードが取り除かれ、旧名は読み取られず、`SF.deprecations` にも記録されません。以前のどのリリースからでも更新できるよう、変更レジストリの記録は残ります。

## スケジュール

**削除処理**は毎月 1 日に行います。
- 非推奨となってから **30 日以上が経過した後、最初の削除処理の日**に旧名を削除します。
- 削除期限は**一度だけ、最大 30 日間**延長できます。延長する場合は、まだ旧名に依存する製品と、その移行予定を示してください。延長は期限前に行います。
- 削除処理の **7 日前**から、Framework のチェックで期限が近い項目を警告します。警告だけでチェックが失敗することはありません。

例えば 10 月 9 日に非推奨となった名前の場合、30 日後は 11 月 8 日です。それ以降で最初の削除日は **12 月 1 日**です。9 月 30 日に非推奨となった名前は 11 月 1 日に削除します。

もし互換性チェックのログに、削除された日付を過ぎた記録がある場合、そのバージョンは公開されません。したがって、古くなった名前は、正式に宣言された期限よりも長く配布されることはありません。

## 変更履歴

**変更ログ** — 開かれたリポジトリ [`simai/ui-source`](https://github.com/simai/ui-source)（フォーマット `simai.change-journal`）に格納されたマシン可読ファイル `contracts/changes/journal.json`。配布物 `ui`には変更ログが含まれず、同様に `ui-source`にインストールツール `sf-upgrade`（参照 [`sf-upgrade` ツール](/ja/guide/connection/updating/#sf-upgrade-ツール)）が存在する。これはプロジェクトの修正が必要な変更を含む唯一の完全なリストである。記録は追加されるだけで削除されない。

ファイル — 1つのJSONオブジェクトで、3つのフィールドを持つ：フォーマットの名前、ライフサイクルルールへのリンク、およびレコードのリスト：

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

ログを読み、`records`フィールドから記録を取得するスクリプト。各記録は次の質問に答えている。

|フィールド|質問|
|:---|:---|
| `id`, `summary`, `recorded_on` |何が変わったか、その理由と記録された時期|
| `kind` |対象の種類。`attribute` は属性、`value` は値、`event` はイベント、`class` はクラス、`token` はトークン、`utility` はユーティリティ、`option` は設定、`property` はプロパティ、`component` はコンポーネント、`behaviour` は動作、`format` はデータ形式名、`global` は `window.SF` 内の名前を表します|
| `items` |各古い名前（`from`）、それに代わる書き方（`to`）、どのコンポーネント（`component`）；`component`を持たない要素はすべてのコンポーネントに該当する|
| `deprecated_on`, `remove_after` |廃止され、削除日が過ぎた場合。レコードにはバージョン番号がありません：レコードは各バージョンで有効であり、そのバージョンのソースコードジャーナル（`build_inputs.source.commit`レコードバージョンの記録）にすでに存在しています。|
| `stage` |`compat` または `removed`|
| `rewrite` |メカニカルに置き換え可能（`rename-attribute`、`rename-value`、`rename-event`、`rename-class`…、`replace-component`）、手作業が必要か（`manual`）、または置き換えが必要ない（`none`）|
| `examples`, `manual` |置き換え前と置き換え後の例および手動修正のためのインストラクション|
| `extended_to`, `extension_reason` |存在すれば延長、なければなし|
| `removed_on`, `removed_in_pair` |どのバージョンでどのようなリリースで削除されましたか？|

記録の例（簡略化され、`items`では1つのコンポーネントのみが残された）：

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

各項目には、機械的に置換できるか（`rewrite`）、いつまで使えるか（`remove_after`）、どのように書き換えるか（`examples`）が記載されています。ツールによる適用方法は[変更履歴と適用例](/ja/guide/connection/updating/#変更履歴と適用例)を参照してください。

ガイドに記載されているジャーナルの項目は示されていません。毎月変更されます。最新のリストはジャーナルファイル自体に記載されています。

## ページ上で使用中の非推奨項目

スマートコンポーネントは、それらが仮名を通じて読み取る古い属性と値をマークします。そのリストはブラウザ内で直接利用可能です。

```js
SF.deprecations.list();
```

各行はコンポーネント、種類（属性または値）、古くなった名前、標準名、およびその出現回数を示します。デフォルトではコンソールは何も表示しません。即座に警告を表示したい場合は、ルート要素に属性を追加してください：

```html
<html data-sf-deprecations="warn">
```

または `SF.deprecations.warn = true`を実行してください。

このリストの範囲：

- オブジェクト `SF.deprecations`は`core.js`直後に存在し、スマート要素のないページでも同様に存在する；スマートコンポーネントが以前の名前を読み取る際にそのオブジェクトが埋められる；
- スマートコンポーネントが扱うものだけを表示しています：属性とその値；
- その中には、コンポーネントがパラメータを通じて読み取る名前だけが含まれます。以前の名前の中の一部は、そのコードによって処理され、それらは`data-sf-deprecations="warn"`（たとえば、`sf-badge`の「ステータス」に関する`scheme`）でさえも記録されません。コンポーネントの以前の名前がどの程度記録されているかは、そのページの「以前の名前」テーブルの「状態」列で示されます。リストが空であることは、そのページに以前の名前が存在しないことを証明しません；完全な検証は`sf-upgrade`によって行われます。
- 非推奨のクラス、ユーティリティ、トークン、イベント名は、この一覧には表示されません。プロジェクトのソースを `sf-upgrade` で調べます（[`sf-upgrade` ツール](/ja/guide/connection/updating/#sf-upgrade-ツール)）。例えば `token-heading-font-unused` では、参照するルールがない `--sf-heading--font-family`、`--sf-heading--font-weight`、`--sf-heading--font-style` を 2026-12-01 の後に Core から削除します。見出し（`h1`〜`h6`、`sf-h-1`〜`sf-h-6`）のフォントと太さには `--sf-heading--family` と `--sf-heading--weight` を、大きな見出し `sf-display-*` には `--sf-display--family` と `--sf-display--weight` を使います。見出しに独自クラスを指定することもできます。値を対応する変数に移し、プロジェクトのテーマから旧変数を削除してください（[変数一覧](/ja/guide/colour/all-tokens/)）。
