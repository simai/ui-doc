---
title: "ビルドと描画の API"
description: "ブラウザーでは `SF.Composition`、`ui` 配布物では ESM モジュールとして、同じ API を利用できます。"
---

# ビルドと描画の API

ブラウザで `SF.Composition` として利用可能で、 `ui` (`distr/core/js/composition/index.mjs`) から ESM モジュールとして提供されています。モジュールは `SF.Composition` に含まれる名前をそのままエクスポートし、デフォルトではそのオブジェクト自身を提供します。そのため、サーバー側の製品はフレームワークの元リポジトリをインクルードしません。主要な操作:

| 操作 | 効果 | 何を返すか |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | レシピを展開します | 約束： `document`, `dependencyReceipt`, `trace`, `diagnostics` |
| `validate(document, registry, options)` | ドキュメントを検証します。同期で実行します。 | `valid`, `diagnostics` |
| `normalize(document, registry, options)` | canonical 形に変換して検証する | 約束: `document`, `digest`, `dependencies` (リソースおよびバインディング), `diagnostics` |
| `render(document, context)` | 検証し、正規化し、描画する | 約束： `html`, `assets`, `hydration`, `digest`, `diagnostics` |
| `extendRegistry(manifests, renderers)` | 組み立てたインライン型と渡された型のリストを取得します | リスト |
| `createRegistry(manifests, renderers)` | 送られたマニフェストのみからレジストを収集する：リストはすべてのレジストです | リスト |
| `BUILTIN_TYPE_MANIFESTS` | — | ビルトインタイプのマニフェスト |
| `checkPortValue(type, value)` | ルート値の種類に基づいてポート値を検証します ([ルート値の種類](/ja/guide/layouts/reference/value-types/)) | 値のフリーズコピー または `TypeError` |
| `VALUE_TYPES` | — | 値の種類の閉鎖的リスト：各 `summary`、`schema`、`check` |
| `checkFragmentDescriptor(descriptor)` | フリーグメントの説明を検証します ([インターフェイスのフリーグメント](/ja/guide/layouts/building/interface-fragments/#定義の検証)) | 問題リスト。空 — 説明は正しいです |
| `publishEffects(effects, {origin})` | ホストページの出力ポートの応答の結果を公開します `<sf-page-host>` ([ホストページ](/ja/guide/layouts/building/interface-fragments/#ページホスト)) | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | スマートコンポーネントのマニフェストからマニフェストを構築します ([デクリエーション・コントラクト](/ja/guide/layouts/building/smart-component/#宣言的契約)) | タイプのマニフェスト |

ブラウザモジュールは、要素 `sf-composition-scope`、 `sf-page-host`、 `sf-fragment` を自動で検出します。モジュールは、それらを定義する関数 `defineCompositionScope()`、 `definePageHost()`、 `defineFragmentBoundary()` をエクスポートします（その中で `SF.Composition` には最初の関数のみが含まれます）。これらは、デフォルトで `customElements` となる要素リストを受け取り、同じ要素を再定義しません。

以下は、RecipeからHTMLへの完全なパスを示しています。

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // 製品が指定するサイトのスコープ
  inputs,            // スナップショット simai.composition.inputs
  ports,             // {readReference, readInput} — 製品が実装するソース読み取り関数
  registry,          // 独自の型がある場合は型レジストリを渡す
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

何が重要かを理解しておくこと

- `ports` — **ソースからの読み取りポート**：製品はアクセス可能かどうかを確認してそれらを実装します。スマートコンポーネントのホストポートおよびルーティングポートには該当しません（それらはそれぞれ `compositionPorts` として別途提供されます）。
- `registry` を省略すると検証の対象は組み込み型だけです。独自の型やスマートノードを含むドキュメントは、組み込み型と追加した型を含む `extendRegistry([...])` のレジストリを使って検証、描画します。`createRegistry(リスト)` は指定したリストのみを登録するため、組み込み型がリストになければ `layout.page` などは `type_unknown` として拒否されます。組み込みのマニフェストは `SF.Composition.BUILTIN_TYPE_MANIFESTS` にあります。`extendRegistry(リスト)` は `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...リスト])` に相当します。
- `render()` はチェックおよび正常化を自動的に実行します。ドキュメントが不正であれば、`html` が空で、その原因は `diagnostics` にあります。`validate()` および `normalize()` をその前に別途呼び出す必要はありません。
- `render()` は `digest` を `crypto.subtle` で計算する。ブラウザでは、保護されたコンテキストにおいてのみ存在し、 `https` のページまたは `localhost` で利用可能である。通常の `http` のページで、別のアドレス `render()` では `composition_crypto_unavailable` を発生させる。ノードにレンダラーが存在しない場合、そのノードは `renderer_unavailable` でスキップされる。診断結果はいずれも公開されない。
- `render()` の結果の `assets` は、生成した HTML が依存するリソースを示します。スマートノードには `smart/<名前>`、カラムには `composition/layout` を記録します。Loader はタグを検出してスマートコンポーネントを自動で読み込みます。Loader を使わない場合、`smart/<名前>` は配布物の `distr/smart/<名前>/` に対応します。`composition/layout` というファイルは存在せず、SIMAI Framework の `core.css` にあるユーティリティがカラムを配置します（[組み込みレンダラーの出力](/ja/guide/layouts/introduction/levels/#組み込み型)）。
- `resolveRecipe()` の `ports` は製品側で実装します。アクセス権を確認してから入力とテンプレートの指定バージョンを読み取ります。レンダラーが同じデータを再取得することはありません。

## `render()` に渡すコンテキスト

2つ目の引数 `render(document, context)` — キーを持つオブジェクト：

| キー | 何を伝えるか |
|:---|:---|
| `registry` | `extendRegistry()` または `createRegistry()` のタイプリスト。そのない場合、のみインストールされたタイプが存在する |
| `options` | チェックおよび正常化設定： `limits` — 標準の範囲を自社の範囲に置き換える、 `supportedExtensions` — ハンドラーが認識できる必須拡張、 `ports` — ルーティングポートのマニフェストを `layout.scope` 用に、 `unknown` — 登録されていないタイプのノードに遭遇したときの処理： `'refuse'`（デフォルト： `type_unknown` によりドキュメントが無効になる）または `'placeholder'`（編集ホルダー用： `type_unknown` は注釈となり、ノードは `.sf-composition-unknown` というタイプ名で描画され、そのデータや領域は含まれない）、 `embedded` — `true`、ドキュメントがページ内に描画され、そのページに既にメイン領域がある場合（例：編集ホルダー内）： `layout.page` およびメイン `layout.region` は通常の要素として描画され、 `data-sf-composition-landmark="main"` が適用されるため、ページ上では一つの `<main>` が残る。デフォルトでは `false`、論理値ではなくエラー |
| `resolveBinding` | 任意の機能 `(binding, {document, node})`: その結果はレンダラーが `resolvedBindings` の `target` フィールドに取得する |
| `resolveSource` | ホストが自ら画像を保管する場合のオプション機能 `(src, {node})`： `content.figure` および `content.media` ドキュメントはそのホスト名（例： `media:<id>`）を保持し、描画時にそのアドレスを返す。アドレスはドキュメントアドレスのルールで検証され、さらにページ自体のソースから `blob:` アドレスも有効化される。不適切なアドレスは描画されず、 `diagnostics` に送られる `unsafe_url` |
| `media` | ドキュメントのポートのメディアへのリンク用のオプション関数 `(ref, {node, field})`：`content.figure` と `content.media` の `src`、または `content.file` の `href` に、ドキュメントは `media:<id>` 形式のリンクを保持します。このドキュメントは関数がなくても有効です。描画時に関数がアドレスを返し、そのアドレスは同じアドレス規則で検証されます。関数がないか、アドレスが得られない場合、ブロックはプレースホルダーとして描画されます。画像はその比率（比率がなければ16:9）の空の領域、ファイルはリンクのない名前の行になります。名前のないファイルはページにまったく描画されません（エディターでは名前が空の行になります）。リンクそのものが名前の代わりに表示されることはありません。`diagnostics` には `media_unresolved` が入り、ページは全体が描画されます |

スマートノードページの言語は不要です。ページ上のコンポーネントがその言語を決定します。同様に `registry` および `options` は `validate(document, registry, options)` および `normalize(document, registry, options)` を受け取ります。

## `result.html` を挿入する条件

組み込みレンダラーおよびスマートノードレンダラーは、テキストおよび属性値をエスケープし、描画前にチェックにより危険なリンクアドレス（`unsafe_url`）やフィールド（`html`、`script`）を除外します。したがって、`result.html`の組み込みタイプおよびスマートノードは、たとえば`innerHTML`を介してページに埋め込むことができます。スクリプトは含まれていません。スマートエレメントはLoaderによって活性化されます。

独自の型の HTML はプロジェクトのレンダラーが組み立てます。ノードから取得したデータのエスケープもそのレンダラーが担当します（[独自の型](/ja/guide/layouts/reference/custom-type/)）。ページのコンテンツセキュリティポリシー（CSP）はプロジェクト側で設定します。
