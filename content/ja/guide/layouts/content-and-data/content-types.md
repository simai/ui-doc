---
title: "コンテンツブロック"
description: "記事ページは structured-content プロファイルのドキュメントです。使用できるブロックの種類、Framework が使うレンダラー、レイアウトへの配置方法を説明します。"
---

# コンテンツブロック

ページのテキスト — 記事、インストラクション、ニュース — マイクアップと同じドキュメントに保存されますが、プロファイル `structured-content` で指定されます。同じドキュメント構造 v1 を使用し、同じ ID、検証、カノニカルビュー、ハッシュ値を持ちます。ブロックの種類は Framework のタイプ一覧に追加され、新しい種類はすべて 1.0.0 バージョンで登録されます。Recipe のコンtrak およびそのハッシュ値は変更されていません。

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "はじめに"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "作業を始める前に"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "作業内容を保存してください。"}]}}]}}
    ]}
  }
}
```

ブロックは呼び出しです： `data` にはコンテンツ、 `props` にはパラメータが指定され、パラメータがデフォルト値と異なる場合にのみ記録されます。SIMAI Framework コンポーネントにパラメータの語が存在する場合は、その語を使用します。その他の場合は Docara の名前が適用されます。

[ページエディタ](/ja/sets/editor/editor/)を使ってこのようなページを作成するのは便利です。

## ブロックの種類

| タイプ | コンテンツ（`data`） | パラメータ（`props`） | 領域 | どのようなもので描かれるか |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article`、ヘッダー — `h1` |
| `content.paragraph`, `content.heading` | `content` (テキスト)、ヘッダー `level` (1–6) | | | `p`, `h1`–`h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` / `ol` |
| `content.list-item` | `content`（テキスト） | | `default`: 嵌め込まれたブロック | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` | | コンポーネント `highlight` |
| `content.divider` | | | | コンポーネント [セパレータ](/ja/components/content/content-divider/) |
| `content.table` | `rows`（セル — テキスト）、`caption` | `header` (row, column, both, none)、`align`（start, center, end — 列ごと）、`widths`（各列の相対的な幅の比重。ページ出力用） | | ユーティリティ `table-frame` |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio` (auto, 1/1, 4/3, 3/2, 16/9, 21/9, 3/4), `fit` (cover, contain) | | コンポーネント [図](/ja/components/content/figure/) |
| `content.file` | `href`, `label`, `mime`, `size` (バイト), `value` (ストレージキー) | | | 行 [`sf-file-download`](/ja/smart/actions/download-file/)：種類に応じたアイコン、名前、サイズ。URL も名前もない場合は何も表示しない |
| `content.alert` | `title`（テキスト） | `status` (neutral, info, success, warning, error), `appearance` (default, outlined, flat) | `default` | クラス `sf-alert` |
| `content.details` | `summary`（テキスト） | `open`, `layout` (surface, lines) | `default` | `details`: スクリプトなしで展開されます |
| `content.tabs` | `label` | | `tabs`: `content.tab` | コンポーネント `tabs` |
| `content.tab` | `label` | | `default` | タブペイン |
| `content.steps` | | `current`, `layout` (timeline, list) | `steps`: `content.step` | コンポーネント [ステップごとの指示](/ja/components/content/procedure/) |
| `content.step` | `title`（テキスト） | | `default` | 手順 |
| `content.grid` | | `columns` (1–4), `gap` (0–4) | `default` | ユーティリティ `grid`、スマートフォンでは1つのカラム。何も描画しないブロックにはセルを割り当てない |
| `content.card` | `title` (テキスト), `action_icon`, `action_label`, `action_href` — カードのヘッダー：タイトルと終端に1つのアイコンボタン。3つのアクションフィールドがすべて設定されたとき、ボタンが描画される | `variant` (default, plain) | `default` | コンポーネント [カード](/ja/components/content/card/) |
| `content.media` | `src`, `alt`, `width`, `height` | `side` (left, right), `ratio` | `default` | ユーティリティとコンポーネント `grid` および `figure` |
| `content.html` | `markup` | | | html@1 の部分集合 |
| `content.diagram` | `source` | `engine` (mermaid), `title` | | ホストを登録するレンダーライブラリ |
| `content.math` | `source` (TeX) | `label` | | ホストを登録するレンダーライブラリ |
| `content.outlet` | | | | ページを描く場所 |

テキストフィールド（`content`、`title`、`summary`、`caption`、テーブルのセル）は[構造化テキスト](/ja/guide/layouts/content-and-data/structured-text/)として構成されています。各リンクおよび各画像のアドレスはドキュメントアドレス規則に従います。その他の部分はコード `unsafe_url` で拒否されます。

データのないブロックは何も表示しません。URL も名前もないファイルは、空の段落と同じくページに描画されません。場所を取らず、グリッドのセルにもならず、隣接するブロックの余白も変えません。ストレージのアドレス（`media:<id>`）が名前の代わりに表示されることはありません。エディターでは、何を入力すればよいかわかるように、このようなファイルはアイコンと空の名前を持つ行として残ります。グリッド（`content.grid` と `layout.grid`）は、何も描画しないブロックにセルを割り当てません。

## 型スキーマ以外の規則

- `content.list-item`、`content.tab`および`content.step`はそれぞれ自身の親にのみ存在し、その他の場合に `content_parent_invalid`です。
- マッケートでは1つの `content.outlet`（`outlet_duplicate`）までです。このタイプはマッケートでのみ使用可能です。
- `content.html` — 事前準備されたマーキング用の明示的な出力。出力時に html@1 のルールをクリーンアップし、 `sf-input-rich` と共有される: `p h2 h3 h4 strong em a[href] ul ol li blockquote br` および、安全な `href` を除く他の属性は一切存在しない。キー — `markup`: ドキュメント内でのキー `html` はどこでも禁止されている。コンバータはこのブロックを自ら生成しない — 作者の直接的な要望がある場合にのみ生成される。

## レンダラーの検証項目

レンダーフレームワーク（`SF.Composition.validate` および `SF.Composition.render`）は、基準となる。別の言語（たとえばサーバー側）でのレンダーフレームワークは、`contracts/conformance/structured-content/` のセット（`simai/ui-source` 個）で検証される。各ケースでは、入力としてドキュメント、出力として期待されるHTMLおよび診断、さらにHTMLの比較ルールが含まれる。セットを通過すれば、どのレンダーフレームワークからも同じページが生成される。

## 図と式

ダイアグラムエンジンおよびフォームULAセットは本フレームワークに含まれていません。そのため、 `content.diagram` および `content.math` は登録されるタイプです。レンダラーはホストを提供し、そのホストに必要なファイルを自らロードします（結果リストの `assets` には `composition/diagram` および `composition/math` が表示されます）。

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

レンダラーのない場合 `render` は `renderer_unavailable` を通知し、ブロックの場所に何も描画しません。

## レイアウト内のページ

`layout.region` — マイクロのブロックを持つマッピング領域。外部から来たページは `content.outlet` に配置されます。1つのマッピングは複数のページに使用され、ページの作成者がマッピングの作成を変更しません。

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

ページのドキュメントは `structured-content` を持つ必要があります。その他の場合、 `outlet_content_invalid` です。検証および描画は同じレジストリで行われ、そのノートは `$.content` に届けられます。そのファイルはレイアウトファイルに追加されます。不正なページが表示場所に存在する場合、何も描画されません。

## 編集画面のパラメータ

パラメータを持つ各タイプには、エディタ用のマニフェストがあります。パラメータごとに `key`、 `choices`、 `default`、および表示条件をフィールドに割り当て、各フィールドは公開されたタイプのいずれか（選択、整数、テキスト、スイッチ）です。エディタはこのマニフェストからブロックのパラメータフォームを構築します。

`content.table` の配置 `align` と幅 `widths` は列ごとに指定します。マニフェストでは `each: "column"` を持つフィールドで、エディターは表の中で直接編集します。リストの代わりに一つの値（`"align": "center"`、`"widths": 40`）を書くと、すべての列にその値を指定したものとして読み取られます。検証はドキュメント自体を書き換えません。画像とファイルの URL フィールドには `property.format: "media"` が付いています。エディターはそこでアップロードを提示できますが、通常の URL もそのまま有効です。詳しくは[エディターのマニフェスト](/ja/sets/editor/blocks/#エディターのマニフェスト)を参照してください。
