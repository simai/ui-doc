---
title: "フロートの解除"
description: "指定した側のフロートより下にブロックを配置し、横に回り込まないようにします。"
---

# フロートの解除

クラス `clear-*` は性質 `clear` を定義します：ブロックは、その側面に配置されたフロート要素の下に開始されます。画像または挿入コンテンツの[フロート処理](/ja/utilities/layout/float/)の後に次のブロックが改行して開始される場合に使用します。

## 使用例

各サンプルの前に、2つのフローティング要素があります。行の開始部に短い要素、終端に高い要素が配置されています。サンプルの上にあるラベルは、ブロックに属するクラスです。

:::example {id="utilities/layout/clear" label="clear-none、clear-inline-start、clear-inline-end および clear-both"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:clear-inline-start`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 辺の選び方

- `clear-inline-start` — ブロックは `float-inline-start` の要素の下に開始されます。
- `clear-inline-end` — ブロックは `float-inline-end` の要素の下に開始されます。
- `clear-both` — すべてのフローティング要素の下にブロックが開始されます。
- `clear-none` — これはフロート要素の横に配置されます。クラスは、他のクラスまたは画面幅が小さい場合の改行設定をキャンセルします。

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="写真">
<p>テキストは画像を囲む。</p>
<h2 class="clear-both">次のセクションは、画像の下から始まります</h2>
```

### 画面幅に応じて回り込みを解除する

幅のプレフィックスを持つクラスは、指定された幅以上で動作します。

```html
<div class="clear-both md:clear-none"></div>
```

### フロートを含むコンテナー

コンテナーがフローティング要素を含むようにするには、終端の `clear-both` を代わりにコンテナーに [`flow-root`](/ja/utilities/layout/display/) を設定してください。

## 制限

- `clear-inline-start` は `clear: left` を設定し、 `clear-inline-end` は `clear: right` を設定します。テキストの方向が左右にかかわらず、ドキュメントが右から左へ（`dir="rtl"`）表示されている場合、[`float-inline-start`](/ja/utilities/layout/float/) および `float-inline-end` とは一致しません。 `clear-both` を使用してください。
- フレックスコンテナーとグリッドコンテナーの直接の子では回り込みが起きないため、`clear` は効果を持ちません。
- 状態のプレフィックスは存在しません。

## 関連項目

- [フロート要素](/ja/utilities/layout/float/)
- [要素の表示形式](/ja/utilities/layout/display/)
