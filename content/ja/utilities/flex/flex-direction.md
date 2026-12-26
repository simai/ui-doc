---
title: "配置する方向"
description: "フレックスアイテムを横方向または縦方向に、順方向または逆方向で並べます。"
---

# 配置する方向

クラス `flex-row` および `flex-col` は `flex-direction` を定義します — フレックスコンテナーの主要な軸（行または列）です。 `-reverse` のバリエーションは要素を逆順に並べます。画面の幅を変更する際、要素の並び方を決定するか、または別の幅で再配置する際には、[`flex`](/ja/utilities/layout/display/) と共に使用します。

## 使用例

### 行と列

1つの順序で3つの要素。サンプルの上に表示されるラベルはコンテナークラスです。

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### 画面幅

幅のプレフィックス付きクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください。窄い画面では要素が縦に並び、幅 `md` 以上では横に並びます。

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:flex-row`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `flex-row` — フレックスコンテナーのデフォルト方向。クラスは、画面の幅が変更された際に、`flex-col`の後に改行されるようにするためです。
- `flex-col` — 互いに重なっている要素：スマートフォンでのフォーム、メニュー、カードリスト。
- `flex-row-reverse` および `flex-col-reverse` は表示順を変更するだけです。マークアップでは要素の順が変わりません。

### スマートフォンでは縦並び、広い画面では横並び

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">絞り込み</aside>
  <main class="md:basis-3/4">変数の一覧</main>
</div>
```

方向はその他のクラスの意味を変える: `flex-col` クラス [`justify-*`](/ja/utilities/grid-and-flexbox-utilities/justify-content/) は縦に、[`items-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-items/) は横に揃えます。

## 制限

- `flex-row` の方向に従い： `dir="rtl"` は右から左へ、 `flex-row-reverse` は左から右へ進む。
- `-reverse` が変えるのは見た目の並び順です。キーボードのフォーカスやスクリーンリーダーはマークアップの順序に従います。順序が意味に影響する場合は、マークアップの順序を変更してください。

## 関連項目

- [要素の表示形式](/ja/utilities/layout/display/)
- [アイテムの折り返し](/ja/utilities/flex/flex-wrap/)
- [表示順の変更](/ja/utilities/grid-and-flexbox-utilities/order/)
- [主軸に沿ったコンテンツの整列](/ja/utilities/grid-and-flexbox-utilities/justify-content/)
