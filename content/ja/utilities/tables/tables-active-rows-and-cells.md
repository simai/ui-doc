---
title: "強調する行とセル"
description: "選択した行やセル、ポインターの下の行を強調します。"
---

# 強調する行とセル

`table-active` は選択された行またはセルに選択の背景色を適用し、`table-hover` はマウスのポインタが当たった行にハイライトを付与します。クリックで行または行を展開するテーブルに使用してください。

## 使用例

### 選択中の行とセル

`table-active` に要素 `tr` では行をハイライトし、要素 `td` では1つのセルをハイライトします。

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active が行とセルに適用されます"}
:::

### ポインターの下の行

クラス `table-hover` のテーブルの行にマウスを合わせてください。

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-table-active-bg` | テーマで指定 |
| `--sf-table-active-color` | テーマで指定 |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | テーマで指定 |
| `--sf-table-hover-color` | テーマで指定 |

## 使い方

両方のクラスはクラス `table` のテーブル内では動作します。セルの背景は `table` で描画され、クラスはその変数 `--sf-table-accent-bg` をのみ変更します。

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

`table-hover` テーブルに設定。選択された行はハイライトされる `tbody`、ヘッダーはハイライトされない。 `table-active` 現在選択されている行またはセルに設定。

色はテーブルの変数を設定します。

| 変数 | クラス内の値 `table` |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## 制限

- 選択の背景は、[`table-stripe`](/ja/utilities/tables/tables-alternating-rows-and-columns/) の帯の背景と一致します：帯付きテーブルにおいて、選ばれた行は帯と区別がつきません。また、帯およびマウスオーバー時のハイライトは、セルの背景を設定し、[`table-active`] を行上に上書きします。このようなテーブルでは、セルに [`table-active`] を設定してください。
- ハイライト — 色だけです。選択された行にはスクリーンリーダー用のマークアップが必要です。たとえば、テーブルの役割が `grid` のテーブル内で `aria-selected="true"` を使用します。
- 画面の幅や状態のプレフィックスはありません： `table-hover` はマウスを認識します。

## 関連項目

- [行と列の縞模様](/ja/utilities/tables/tables-alternating-rows-and-columns/)
- [テーブルの既定値](/ja/utilities/tables/tables-default-parameters/)
