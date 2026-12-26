---
title: "行と列の縞模様"
description: "表の行または列を一つおきに着色し、目で追いやすくします。"
---

# 行と列の縞模様

クラス `table-stripe` はテーブルの本文の奇数行を塗り、 `table-stripe-col` は偶数列を塗ります。長くて広いテーブルで、視線が隣の行に素早く移る場合に使用してください。

## 使用例

左側は行ごと、右側は列ごとです。

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe および table-stripe-col"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-table-stripe-bg` | テーマで指定 |
| `--sf-table-stripe-color` | テーマで指定 |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## 使い方

クラスはテーブルに `table` と共に設定され、セルの背景は `table` で描画され、線はその変数を変更します。

```html
<table class="table table-stripe">…</table>
```

| クラス | 何が塗りつぶされたか |
| :--- | :--- |
| `table-stripe` | 1番目、3番目、5番目… 行 `tbody`。ヘッダー — なし |
| `table-stripe-col` | 2番目、4番目…すべての行の列、包括してヘッダーを含む |

ボーダーの色 — 変数 `--sf-table-stripe-bg`、デフォルト値 `var(--sf-surface-state-hover)` — ホバー層、4％。ボーダー内のテキストの色 — `--sf-table-stripe-color`。半透明の背景は、どの表面にも適用でき、両方のテーマで読みやすい。

## 制限

- ラインは行にわたって `table-active` を覆い、その色はそれと一致します。[アクティブな行とセル](/ja/utilities/tables/tables-active-rows-and-cells/) を参照してください。
- 各行のカウントは、それぞれの `tbody` 内で新たに開始されます。
- 画面幅や状態の接頭辞には対応していません。

## 関連項目

- [強調する行とセル](/ja/utilities/tables/tables-active-rows-and-cells/)
- [テーブルの既定値](/ja/utilities/tables/tables-default-parameters/)
