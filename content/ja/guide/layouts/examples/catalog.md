---
title: "商品カタログ"
description: "カタログの例では、専用の型を作らずに、組み込み型と外部データへの参照を組み合わせます。"
---

# 商品カタログ

外部データへの参照と、個別のカタログ型なしで、組み込み型がどのように動作するかを示します

- 見出しと導入文を持つセクション
- カラムを二つ配置し、一つ目には絞り込み、二つ目にはカードの領域を設けます。
- 所有者 `project/catalog` のデータセット `products`（リビジョン `42`）にセクションを紐付けます。

このデモはネットワークに接続せず、データへの参照とレイアウトの枠組みを表示します。商品の取得とアクセス権の確認はプロジェクト側で行います。カタログを[ブロック](/ja/guide/layouts/building/block/)（Recipe テンプレート）として保存した場合も、ドキュメントは同じ外部参照を保持します。

サイト管理システムまたはアプリとの統合に適した例です。インターフェイスの構造と商品の取得を分離します。

## ブラウザーで試す

「カタログ」を選択してください。最初のカラムは絞り込み用、二つ目はカード用です。デモでは商品の実データを読み込まず、外部データへの参照とカラム構成を表示します。ドキュメントとレポートの `bindings` を比較してください。

:::internal_preview {size="tall" title="動作する例"}
[デモを表示](/ja/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ja.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ja.js" lang="javascript" title="index.js"}
:::
