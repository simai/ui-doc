---
title: "テーブルのレイアウト"
description: "ブラウザーが列幅を決める際に、全セルの内容を参照するか、先頭行を基準にするかを指定します。"
---

# テーブルのレイアウト

クラス `table-auto` および `table-fixed` は性質 `table-layout` を定義します — ブラウザーがテーブルの幅を列間で分配する方法です。データに応じて予測可能な幅を持つ列が必要な場合に `table-fixed` を使用します。

## 使用例

同じテーブルで異なるクラス。 `table-auto` 長いテキストはほぼ全幅をカラムに取り、 `table-fixed` カラムは幅を均等に分配し、テキストは改行される。

:::example {id="utilities/tables/table-layout" label="table-auto と table-fixed"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | 列の幅 |
| :--- | :--- |
| `table-auto` | すべてのセルの内容に基づく。テーブルのデフォルト動作 |
| `table-fixed` | 最初の行または要素 `col` に従い幅で割る。残りは均等に分配する |

`table-fixed` 列の幅を、最初の行のセルで設定します。

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">コード</th><th>概要</th><th class="w-f0">ステータス</th></tr>
  </thead>
  …
</table>
```

大きなテーブルでは `table-fixed` を使うと描画が速くなります。ブラウザーは列幅を決めるためにすべての行を読む必要がありません。

## 制限

- `table-fixed` は、テーブルに幅が指定されている場合にのみ動作します。クラス `table` は `width: 100%` を設定します。
- 狭いカラム内のスペースを無視して単語をつなげると、セルを越えて表示されます。単語の改行を追加してください。`table-fixed`
- 画面幅や状態の接頭辞には対応していません。

## 関連項目

- [テーブルの既定値](/ja/utilities/tables/tables-default-parameters/)
- [テーブルの境界線とセル間隔](/ja/utilities/tables/table-border-spacing/)
