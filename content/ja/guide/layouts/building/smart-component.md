---
title: "レイアウトでスマートコンポーネントを使う"
description: "スマートコンポーネントは、宣言的な契約を通じてレイアウトのノード型として利用できます。"
---

# レイアウトでスマートコンポーネントを使う

この章は、スマートコンポーネントがマスターノードに変換され、描画時にどのようなものに変換されるかを説明しています。

## マート・コンポーネントと合成コンポーネントのレイアウト

スマートコンポーネントは、宣言的契約を通じてマッピングにノードタイプとして導入されます。本節ではその仕組みについて説明します。スマートコンポーネントの動作、イベント、状態およびホストポートについては、スマートコンポーネントに関するセクションで詳細に説明されています（参照：[ブリッジ](/ja/guide/smart-components/assemblies/) および [サーバーからのデータ](/ja/guide/smart-components/data/)）。

スロットマッピングにそのコンポーネントを挿入できるとは限らず、公開済みかつ検証済みの宣言的契約が必要です。

## 宣言的契約

スマートコンポーネントをマッピングに挿入するには、そのコンポーネントが**宣言的契約を公開している**必要があります。そのマニフェストに、タイプ名、許容される設定、スロット、レンダーレンダーやリソースを含むセクション `composition.declarative` が存在する必要があります。フレームワークはこのセクションから、コンポジションタイプのマニフェスト（`compositionTypeFromSmartManifest`）を構築します。

このセクションは `standard`、`type`、`mode`、`profiles`、`props`、`slots`、`renderer`、`assets` を必ず含み、 `presentation`、`data`、`events`、`persistence`、`host_port` は必須ではありません（アプリケーションとの接続、詳細は [ポートとチェックセット](/ja/guide/standards/ports/) を参照）。

契約のルール：

- `props` には、`composition.declarative.props` に記載された設定のみが含まれます。各設定は、コンポーネントのマニフェストの `inputs` セクションで宣言されています。その他の設定（コンポーネントのマークアップに存在していても）は、コード `schema_additional_property` で拒否されます。
- 設定値は、マニフェスト内の属性と同じタイプでなければなりません：文字列は文字列で（`"size": "1"`。数値は `1` で、コード `schema_enum` で拒否される）、論理値は `true` または `false` です。
- アプリケーションから来るデータ（たとえば、テーブルの行と列）は、コンポーネントの独自のデータ契約で記述され、属性ではなく記述されます。
- イベントは明示的に指定され、マニフェストの `events` フォルダから取得されます。

Framework の配布物ではボタン（`smart.button`）が宣言的な契約を公開しています。製品パッケージのコンポーネントは自身のマニフェストで契約を公開します。たとえば `pro` パッケージの表は、`columns` と `rows` を持つ `smart.data-view` 型です。最新の一覧は各マニフェストの `composition.declarative` を参照してください。場所は `ui` 配布物では `distr/smart/<フォルダー>/smart.manifest.json`、パッケージでは `src/smart/<フォルダー>/smart.manifest.json` です。

ノード `smart.button` がドキュメントで受け取る設定: `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle`, `aria-label`。それらの値はボタン属性の値と同一です ([ボタン](/ja/smart/actions/buttons/))。ボタンの種類は `appearance` で指定されます。このリストには以前の名前 `type` は含まれていません。マッピングドキュメントではその名前を記述していません。

## スマート・ノードがHTMLに変換される方法

以下はボタンのノードの例です:

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "お問い合わせ", "native-type": "button"}
}
```

この型のレンダラーはカスタム要素（`custom-element`）です。ノードは `<sf-button native-type="button" text="お問い合わせ">` というタグになり、設定値はエスケープして属性に出力されます。`render()` は宣言済みの `smart/button` をリソース一覧に追加し、ブラウザーで有効化するノードを `hydration` 一覧に登録します。ページ内の他のスマートコンポーネントと同様、Loader が有効化します。

タイプ `smart.button` は組み込みタイプに含まれていません。そのタイプはレジストリに追加されます。組み込みタイプおよびボタンタイプが含まれるレジストリは `extendRegistry` を収集します。ボタンのマニフェストは、そのコードの近くのパッケージに含まれています。

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

この例のドキュメント `doc` は、見出しと2つのカラムを持つセクションです。1つ目のカラムには段落、2つ目のカラムには上の例のボタン要素が含まれます。

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "会社概要"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "私たちはインターフェースを開発しています。"}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "お問い合わせ", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

このドキュメントには `result.html` です。

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">会社概要</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">私たちはインターフェースを開発しています。</p></div><div class="sf-composition-column"><sf-button native-type="button" text="お問い合わせ"></sf-button></div></div></div></div></section></main>
```

スマートノードの属性はアルファベット順で出力されます。ノードのプロパティは、キーを順序付けしたカノニカルフォームに変換されます。そのため、 `native-type` は記述順に関わらず `text` の前に表示されます。明示的に定義されたプロパティは、デフォルト値と同じであっても属性として残されます。

`result.assets` — `["composition/layout", "smart/button"]`,
`result.hydration` — `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

挿入後 `result.html` がページに存在すると、Loaderは `<sf-button>` を検出してボタンをロードします。ドキュメント内のボタンは常にスマートノードです。組み込みタイプにはボタンクラスが存在しませんので、そのようなドキュメントを持つページにはLoaderが必要です。クラスベースのボタン（`<button class="sf-button …">`）は、独自のタイプレンダラー（[独自タイプ](/ja/guide/layouts/reference/custom-type/) 参照）によってのみ表示されます。準備された要素を待つコードは、 `SF.whenDefined('sf-button')` または `customElements.whenDefined('sf-button')` を通じて待ちます（[ローダーイベント](/ja/guide/connection/loader/#loader-のイベント) 参照）。ボタン自身はイベントを持ちません。マウスまたはキーボードによるクリックは通常の `click` で行われ、親要素全体に対してデリゲーションによりハンドラを設定するのが便利です。

`createRegistry(リスト)` は渡されたリストをレジストリ全体として扱います。ボタン型しか登録していないレジストリは `layout.page` を認識できず、ドキュメントを `type_unknown` として拒否します。組み込み型を残して独自の型を追加するときは `extendRegistry` を使用します。

ドキュメントにはJavaScriptハンドラーが含まれていません。コンポーネントは動作イベントを通知します。プロジェクトはその行動についてどうするかを決定します（[スマートコンポーネント](/ja/guide/smart-components/)を参照）。

## 関連項目

- [複合コンポーネント](/ja/guide/smart-components/assemblies/)と[サーバーからのデータ](/ja/guide/smart-components/data/)では、複合コンポーネント、ルート、ホストのポートを説明します。
- [ビルトイン タイプ](/ja/guide/layouts/introduction/levels/#組み込み型) — `layout.scope` が ビルトイン タイプ の中で。
- [仕様書を取得する](/ja/guide/layouts/reference/specification/) — Composition Routing のセット
