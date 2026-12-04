---
title: "ルート値の型"
description: "`layout.scope` のルートを通る値に使える型と、各値の形式、制限、拒否条件の一覧です。"
---

# ルート値の型

`layout.scope` のルートで他のコンポーネントへ値を渡す際は、定義済みの型を使用します。各型にはスキーマと検証処理があります。検証に成功すると変更不能なコピーを返し、失敗すると `TypeError` を送出します。型の自動変換は行いません。出力と入力の型が異なるルートは `route_type_mismatch` として拒否します。

## 型名

型名は `record-ids`、`record-removed`、`collection-changed` のようにバージョンを含めません。従来の `record-ids.v1` なども同じ型を表し、2026-12-01 まではポートマニフェスト、フラグメント定義、ルート、`static sfPorts`、ポート応答の変更通知で読み取れます。削除期限は[変更履歴](/ja/guide/connection/change-lifecycle/#変更履歴)の `value-types-without-version` に記録されています。ルートはバージョンなしの名前で照合するため、出力 `record-ids` から入力 `record-ids.v1` へ、またはその逆にも接続できます。規則は Composition Routing 1.1.0 で定義されています。

マニフェスト `sf-table` および出力 `<sf-page-host>`、フレームワークに内蔵されているものは以前のメタラベルで宣言されています。それらへのルートおよびそれらからのルートは、2つの形式のいずれかを採用します。キー `SF.Composition.VALUE_TYPES` は、以前のメタラベルです。

## 一般的なルール

- 1つのリストがコード、ポートマニフェストのスキーマ（`distr/core/contracts/composition-port-manifest.v1.schema.json`）、および1.2.0バージョンのフィクスの記述スキーマ（`distr/core/contracts/interface-fragment.v1.schema.json`）に適用されます。これらの2つのスキーマは、いずれかの2つのフォーム形式を受け取ます。ブラウザでは、リストは `SF.Composition.VALUE_TYPES` に存在します。各タイプには `summary`、`schema`、`check(value)` があります。
- JSON の値は 64キロバイトまでです。それ以上は完全に無視されます。
- 値オブジェクトは閉じられています：タイプが指定されていないキーは拒否され、進みません。必須キーの欠如も拒否されます。
- レコード識別子 — ユーザ制御文字を含まない、256文字未満の非空文字列またはJavaScriptで安全な範囲内の整数。リビジョン — 同様の文字列（128文字未満）または同様の整数。
- コレクション名 — 128文字未満の空でない文字列で、制御文字を含めません。
- 短いワードマーカー（`reason`, `key` カウンター）は、小文字のラテン文字から始まり、その後に最大127文字まで、小文字のアルファベット、数字、ピリオド、アンダーバー、コロン、ハイフンから構成される： `created`, `requests.new`。

## 複合コンポーネント内の値

これらのタイプは、1つのスケナリオの部分同士を関連付ける、たとえば1つのテーブル内の行の選択を別のコンテキストと関連付ける。

| タイプ | 値 | 却下される |
|:---|:---|:---|
| `record-ids` | 記録のユニークな識別子のリスト（最大1000件）。空のリストは「何も選択されていません」とします。 | 配列ではありません。1000要素以上、不正な識別子、重複 |
| `record-id` | 1つのレコードの識別子または `null` — 「何もなし」 | 不正な識別子 |
| `text` | シンプルなテキスト、2000文字まで。たたいては、マークアップや検索言語の使用を。 | 文字列ではありません。2000を超過します。 |
| `boolean` | 厳格に `true` または `false` | 任意の値、包括して `0`、`1` および `"true"` |

## ページの値

これらの型は、同じページにある[インターフェースフラグメント](/ja/guide/layouts/building/interface-fragments/)間で使います。各値が示すのは**何がどこで変わったか**です。実データは含みません。`record-changed` を受け取ったフラグメントは、ホストのポートを通して自身のアクセス権でレコードを再取得します。

| タイプ | 値のフォーム | 何を伝えているか |
|:---|:---|:---|
| `record-changed` | `{collection, id, revision, fields?}` | コレクションの記録が変更され、リビジョン `revision` が付与されました。 `fields` — 変更されたフィールドのキーのオプションリスト、最大256件まで、重複なし。 |
| `record-removed` | `{collection, id}` | コレクションから削除されました |
| `collection-changed` | `{collection, reason}` | コレクション内の内容が変更されたため、リストを再読みする価値があります。 `reason` — メタワード： `created`, `imported`, `reordered`, `settings` |
| `files-moved` | `{ids, from, to}` | ファイルが移動されました： `ids` — 1から1000までのユニークな識別子、 `from` および `to` — フォルダ、 `null` はルートを意味します |
| `counter` | `{key, value}` | 名前付きカウンターが変更されました: `key` — ワードマーカー（`notifications`, `requests.new`）, `value` — 0以上の整数 |
| `navigation` | `{url, region}` | この同じサイトの名前付き領域に移動する： `url` — パス、 `region` — ゾーン名 |
| `preference-changed` | `{key}` | 人がビューの設定を変更しました。 `key` — キー `SF.Preferences` (`sf-table/<キー>`, `sf-table/*`, `sf-admin-menu/main`)。設定値そのものは渡されません |

却下のルール：

- `record-changed` は `revision` なしで拒否され、追加のキー（たとえば、`values`）、空のコレクション、および `fields` 内での重複により処理される。
- `record-removed` は `id` なしで、 `id: null` とともに却下されます。
- `collection-changed` は `reason` がない場合、または `reason` がラベルとして有効な単語でない場合（例：`Created!`）に拒否されます。
- `files-moved` は空の `ids` で拒否され、 `ids` で繰り返され、識別子でないフォルダでない `null` です。
- `counter` は負のまたは分数 `value` で、 `key` の上記の文字で表される。
- `navigation` は、1つのスラッシュで始まり、最大2048文字までを含むパスのみを受け取ります。他のサイトのアドレス（`https://…`）、スキーマなしのアドレス（`//…`）および `javascript:` は拒否されます。ドメイン名は、小文字のラテン文字で始まり、その後最大31文字まで、小文字のアルファベット、数字、またはハイフンが含まれます。
- `preference-changed` 空のキー、スペース含むキー、および追加のキーに対しては拒否されます。 `value`。キーは最大256文字までです。

## 値の検証

`SF.Composition.checkPortValue(type, value)` は、`sf-composition-scope` が配信前に行うのと同じ規則で値を検証し、凍結したコピーを返します。無効な値には `TypeError` を送出します。サーバーでは `distr/core/js/composition/index.mjs` モジュールから同じ関数を呼べます。

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // true

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
  error instanceof TypeError; // true: 別サイトのアドレス
}
```

コンポーネントはイベント `sf-port-output` で `detail: {port, value}` に値を送信し、 `sfPortInput(port, value, meta)` で値を取得します。ポートとそのタイプは `static sfPorts = {outputs, inputs}` で宣言されます。 `sf-composition-scope` は出力のタイプに基づいて値を検証し、不正な値は配信されず、ルートはエラー状態に遷移します。

## 関連項目

- [ロールと接続](/ja/guide/smart-components/assemblies/#ロールと接続)では、`layout.scope` のルートを説明します。
- [インターフェイスのフレグメント](/ja/guide/layouts/building/interface-fragments/) — フレグメントの説明、出力および入力。
- [インターフェースフラグメント（`simai.interface-fragment`）](/ja/guide/standards/map/#インターフェースフラグメント-simai-interface-fragment)で、標準の要件を確認できます。
- [診断](/ja/guide/layouts/reference/diagnostics/)に、ドキュメント検証のエラーコードがあります。
