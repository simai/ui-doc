---
title: "テーブルの境界線"
description: "各セルの周りとテーブル全体に枠線を引きます。"
---

# テーブルの境界線

クラス `table-border` は、テーブルに列間の垂直線と四辺の枠線を追加します。行には上と下の境界線、セルには左と右の境界線が割り当てられます。データが豊富な密度の高いテーブルで、列を区別する必要がある場合に使用してください。

## 使用例

左のテーブルは `table` のみで、各行の下に水平線があります。右には `table-border` を追加しているため、各セルに枠線が付きます。

:::example {id="utilities/tables/table-border" label="table と table table-border"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## 使い方

要素 `table` にクラスを設定し、 `table` で線の色およびセルのマージンを指定します。

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

線は `table` クラスの `--sf-table-border-color`（既定は `outline-variant` ロール）を参照します。特定のテーブルだけ線の色を変えるには、そのテーブルに変数を設定してください。

## 制限

- フレームは行とセルの境界線から構成され、結合された境界線（ページ上のテーブルのクラスが `table` のデフォルトモード）がある場合にのみ完全に表示されます。 `border-separate` では行の境界線は描画されません。
- このクラスは直接の子要素に作用します： `thead`、`tbody`、`tfoot` およびその行。サブスクリプト `caption` はフレームを取得しません。
- 画面幅や状態の接頭辞には対応していません。

## 関連項目

- [テーブルの既定値](/ja/utilities/tables/tables-default-parameters/)
- [テーブルの境界線とセル間隔](/ja/utilities/tables/table-border-spacing/)
