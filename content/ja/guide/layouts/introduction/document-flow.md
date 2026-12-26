---
title: "ビルドの流れ"
description: "ビルドは Recipe とデータのスナップショットから Document を生成し、Document から HTML を生成します。"
---

# ビルドの流れ

ビルディングはRecipeとデータスナップショットをDocumentに、DocumentをHTMLに変換します。この章はページのフローと、ビルディングが提供する保証について説明します。

## ページが組み立てられるまで

ビルドは常に一つの方法で行われます。

```text
Recipe + 設定とコンテンツのスナップショット
              ↓ SF.Composition.resolveRecipe()
     Document + 依存関係一覧
              ↓ SF.Composition.render()
        HTML + リソース + インタラクティブ化に必要な情報
```

1. **レシピの公開**。フレームワークはレシピを読み、製品から許可された設定とコンテンツを取得し、選択されたテンプレートおよびオプションのみを公開します。
2. **検証および標準化**。生成されたツリーはDocumentとして検証され、標準形式に変換され、ハッシュ値が生成されます。
3. **描画。** レンダラーは、ドキュメントをHTMLに変換し、必要なリソースを列挙するための関数型の関数です。

## 全体を適用するか、すべて取り消すか

どのステップでもエラーが発生すると、全体のビルドが中断されます。その場合、 `document` は `null` になります。依存関係のリストも `null` になります。診断は原因を示します。部分的なドキュメントは存在せず、それを公開することはできません。テキストへのアクセス拒否、テンプレートのリビジョンの不一致、参照のサイクル、リミットの超過——これらはすべてエラーであり、「空の場所」とは限りません。

この順序は、プレビュー、公開、またはテンプレートまたはコンテンツの変更後の再構成において同じです。結果で使用されたデータは常にわかっていて、不完全なページはアクティブになりません。

## レンダラーはデータを取得しません

ドキュメントを取得した後、レンダラーは**オプションを再び選択したり、データを要求したりしません**。HTMLの出力に必要なすべての情報はすでにドキュメントに存在しています。これにより、結果が再現可能になります：1つのドキュメントはサーバーおよびブラウザで同じHTMLを生成します。

## 製品側で Recipe を作成する場合

製品は自身で Recipe を構築できます。たとえば、静的サイトジェネレーターは Markdown を読み、サイト・セクション・ページの継承された設定をもとに Recipe を生成し、Framework の共通ビルダーにそれを渡します。製品のレンダラーは、その Document を静的 HTML に変換します。

```text
Markdown + サイト設定
             ↓ 製品のアダプター
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ 製品のレンダラー
       静的 HTML
```

ソースコードの読み取りおよび設定の継承は、製品の担当課題です。全体的な標準は、検証可能なツリーのビルドを担当します。ページレポートにはRecipeおよびDocumentのハッシュ値が含まれており、結果がどのような入力から得られたか常に確認できます。

サーバー側では、Framework のソースリポジトリを用意する必要はありません。Composition の ESM モジュールは `ui` の配布物に Core と一緒に含まれます（`distr/core/js/composition/`）。ブラウザーでは Core（`core.min.js` または可読版の `core.js`）の実行直後から `SF.Composition` が利用でき、Loader のイベントを待つ必要はありません（[Loader のイベント](/ja/guide/connection/loader/#loader-のイベント)）。

サーバーまたはNode.jsのバンドルで、モジュールは配布からインポートされます。モジュール `index.mjs` は、 `SF.Composition`（`resolveRecipe`、`validate`、`normalize`、`render`、`extendRegistry`、`createRegistry`、`BUILTIN_TYPE_MANIFESTS`、`compositionTypeFromSmartManifest` およびその他）に含まれるすべての項目を同じ名前でエクスポートし、デフォルトエクスポートとしてオブジェクト `Composition` を提供します。

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// スマートコンポーネントの型は、同じ配布物に含まれるマニフェストから取得する。
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // ドキュメント simai.composition.document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

ドキュメントにスマートノードがある場合、結果ページはCoreおよびLoaderを接続します。ノードはコンポーネントタグで出力され、Loaderによって読み込まれます（詳細は[レイアウトにおけるスマートコンポーネント](/ja/guide/layouts/building/smart-component/)を参照）。

ブラウザのオブジェクト（たとえば `window` および `document`）は必要ありません。このモジュールは、Node.js 20以降で提供されている `crypto.subtle`、`TextEncoder`、`URL` の3つのグローバルオブジェクトのみを使用します。ゲートフレームワークは Node.js 20 で動作します。ブラウザ環境では、`crypto.subtle` は保護されたコンテキスト（`https` または `localhost`）においてのみ存在し、その外部では `render()` が `composition_crypto_unavailable` をスローします。

## 関連項目

- [テンプレート、インサート、バリエーション](/ja/guide/layouts/building/recipe-templates-and-variants/) — テンプレート、インサート、バリエーション Recipe.
- [コンテンツとデータ](/ja/guide/layouts/content-and-data/) — インプット、スナップショット、および依存関係の一覧。
- [ビルドおよびレンダリングAPI](/ja/guide/layouts/reference/api/) — オペレーション、引数、および結果。
