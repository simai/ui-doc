---
title: "グリッドの自動配置"
description: "位置を明示していないアイテムを行または列に沿って自動配置し、隙間を埋めるかどうかを指定します。"
---

# グリッドの自動配置

クラス `grid-flow-*` は `grid-auto-flow` を定義します：グリッドコンテナーが配置されていない要素をどの方向に配置し、空きを埋めるかです。列方向に要素を配置するか、異なる幅のカードを密に並べる際に使用します。

## 使用例

### 行と列

`grid-flow-row` 要素は行を埋め、次の行に移行します。 `grid-flow-col` は上から下へ列を埋めます。2行のグリッドで表示されます。

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row と grid-flow-col"}
:::

### 空きを埋める

2 および 3 の要素は幅が広いです。それらの後に隙間が生じ、その場所に空のセルが残ります。 `grid-flow-row-dense` を挿入すると、その空きに次の要素が配置され、視覚的な順序が変化します。

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row および grid-flow-row-dense"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:grid-flow-row`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `grid-flow-row` — 行単位。グリッドコンテナーのデフォルト値。画面の幅によってそのクラスを再設定するため。
- `grid-flow-col` — 列単位。行の数は[`grid-row-*`](/ja/utilities/grid/grid-template-rows/)で指定してください。指定がない場合、すべての要素が1行に並びます。
- `grid-flow-row-dense` および `grid-flow-col-dense` — それと同じですが、幅の大きい隣接要素が残した空きを埋めます。

### 隙間の少ないギャラリー

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">広い写真</figure>
  <figure class="col-span-3">パノラマ</figure>
  <figure>写真</figure>
  <figure>写真</figure>
</div>
```

## 制限

- フォーカスの順序やスクリーンリーダーによるナビゲーション順序と、視覚的に見える順序が一致しない場合があります。順序が重要な場面では使用しないでください。リンクのリスト、フォーム、ステップなどです。

## 関連項目

- [グリッドの列テンプレート](/ja/utilities/grid/grid-template-columns/)
- [グリッドの行テンプレート](/ja/utilities/grid/grid-template-rows/)
- [自動生成されるグリッド列の幅](/ja/utilities/grid/grid-auto-columns/)
