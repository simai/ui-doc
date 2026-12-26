---
title: "アイテムの折り返し"
description: "コンテナーに収まらないフレックスアイテムを次の行に折り返します。"
---

# アイテムの折り返し

クラス `flex-wrap`、`flex-wrap-reverse` および `flex-nowrap` は `flex-wrap` を定義します：フレックス要素が1行に収まるか、次の行に移動するかを決定します。ラベル、ボタン、カードなどのセットに対して `flex-wrap` を使用してください。その数は事前に不明です。

## 使用例

### 折り返す場合と一行の場合

狭いコンテナー内で幅が同じ7つの要素。サンプルの上にクラス名のラベル。改行なしで要素がコンテナーを越えて表示され、スクロール可能。

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### 画面幅

幅クラスのプレフィックスは、指定された幅から広い範囲で適用されます。表示ウィンドウの幅を変更してください。窄い画面では要素が改行され、幅 `md` からでは1行に並びます。

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:flex-wrap`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `flex-nowrap` — 1行。フレックスコンテナーのデフォルト値。要素は収縮し、収容できない場合はコンテナーを越える。
- `flex-wrap` — 新しい行は最初の行の下に続きます。
- `flex-wrap-reverse` — 新しい行は最初の行よりも上に表示されます。

### ラベルのグループ

```html
<ul class="flex flex-wrap gap-1">
  <li>デザイン</li>
  <li>開発</li>
  <li>ドキュメント</li>
</ul>
```

要素間および行間の間隔は[`gap-*`](/ja/utilities/grid-and-flexbox-utilities/gap/)クラスで設定され、コンテナー内の行の揃え方は[`content-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-content/)で指定されます。

## 制限

- 改行が必要です。行の揃え方クラスが機能しないからです。改行がないとコンテナー内の要素は1行に収まり、その行を揃える手段がありません。`content-cross-*`
- `flex-wrap-reverse` レンダリングだけを変更します。フォーカスのキーボード操作およびスクリーンリーダーは、レイアウト順序に従います。

## 関連項目

- [配置する方向](/ja/utilities/flex/flex-direction/)
- [フレックスアイテムの基準サイズ](/ja/utilities/flex/flex-basis/)
- [要素間の間隔](/ja/utilities/grid-and-flexbox-utilities/gap/)
