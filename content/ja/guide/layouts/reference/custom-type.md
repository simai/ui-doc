---
title: "独自の型"
description: "組み込み型にない構造を繰り返し使う場合に、独自のノード型を定義、登録、検証する方法を説明します。"
---

# 独自の型

独自の型は、ビルトイン型にない再利用可能な構造のために必要です。動作手順は以下の通りです。

1. 要素の意味から：ページのどの部分か、そしてなぜ組み込みタイプで構成することはできないか。
2. マニフェストに定義されるタイプ：データ、設定、スロット、外観オプション、レンダラー、リソース。
3. 同じ名前でレンダラーを登録してください。
4. 正常なテスト例と、未定義のスロットや危険なリンクを含む異常なテスト例を用意し、後者が拒否されることを確認してください。
5. 同じ検証済みファイルからドキュメントに例を追加してください。

ルール

- 共通のタイプはフレームワークのリポジトリで作成され、ドメインタイプはプロジェクトの制御される拡張部分で作成されます。
- レンダラーおよび任意のコードは、ドキュメント内に配置してはなりません。

ブロックの作成者によるテンプレート、ジェネレータ、および検証がこのセットに含まれます ([自分のブロックを作成する方法](/ja/sets/editor/blocks/))。

## 商品グリッドの例

タイプ `project.product-grid` は、スロット `items`、プレセット `cards`、およびリソース `project/product-grid` を許可します。そのマニフェスト形式は `simai.composition.type-manifest` です ([マニフェストのタイプ](/ja/guide/layouts/reference/type-manifest/))。テストケースはカードの順序を確認し、否定的なケースでは未定義のスロットおよび危険な参照が拒否されることを示します。

1. マニフェストで `project.product-grid` を説明します。
2. 同じ名前でレンダラーを登録してください。
3. 2枚のカードを含む正しいチェック例を追加してください。
4. 未知のスロットの例を追加し、そのチェックが拒否されることを確認してください。
5. ドキュメントに例を接続します。

## 型の登録

タイプはレンダラーと共にレジストリに登録されます。`SF.Composition.extendRegistry(manifests, renderers)` は、ビルトイン タイプ（`layout.page`、`layout.columns`、`content.paragraph` など）およびあなたのタイプからレジストリを作成します。`renderers` のキーは、マニフェスト内の `renderer.name` の名前です。

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

レンダラーは、次のフィールドを持つオブジェクトを受け取ります：

- `node` — 確認済みノード
- `slots` には生成済みの HTML が入ります。スロット名をキーにすると文字列を、`slots.<名前>List` からは配列を取得できます。
- `manifest` — タイプのマニフェスト。
- `context` — コンテキスト `render()`
- `resolvedBindings` — フィールド `target` の紐づけに関する結果 `resolveBinding` です。

レンダラーは HTML 文字列を返します。スロットの完成済み HTML は安全ですが、ノードのデータと設定はレンダラー側でエスケープしてください。Framework は返された文字列をそのまま挿入します。エディターでノードを選択できるようにするには、独自のレンダラーで `data-sf-composition-id` を出力します。この例の `id` はスキーマで英数字、`.`、`_`、`:`、`-` に制限しているため直接挿入できますが、任意のテキストに同じ方法を使うことはできません。ドキュメントのエラーは例外ではなく `diagnostics` に返ります。

`SF.Composition.createRegistry(manifests, renderers)` は、すべてのレジストリをリストとして取得します。その中には、組み込みタイプが存在しません。1つのタイプのテストに適しています。組み込みタイプのリストは `SF.Composition.BUILTIN_TYPE_MANIFESTS` で利用可能です。
