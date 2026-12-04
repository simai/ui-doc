---
title: "グリッドの行テンプレート"
description: "グリッドコンテナーに同じ高さの行を指定数だけ作ります。"
---

# グリッドの行テンプレート

クラス `grid-row-*` は `grid-template-rows` を定義します：グリッドコンテナーの行数。各行は等しい高さになります。要素がカラムに配置される際（`grid-flow-col`）または固定高さのブロックを等しい帯に分割する際には使用します。

## 使用例

### 行数

`grid-flow-col` 要素は上から下へ列を埋めます。行のテンプレートが次の列が開始されるタイミングを決定します。指定された高さの行は、高さを均等に分割します。どの行にもテキストが多めでも、その分だけ高さが増えることはありません。

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:grid-row-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `grid-row-1` … `grid-row-6` — 高さが等しい行。
- `grid-row-none` — テンプレートを削除：行はコンテンツに基づいて作成され、高さはクラス [`auto-rows-*`](/ja/utilities/grid/grid-auto-rows/) で指定されます。
- `grid-row-subgrid` では、入れ子のブロックが親グリッドの行を使います。そのブロックが親グリッドで複数の行を占めるように配置してください。

### 列ごとに並ぶリスト

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>1点</li>
  <li>2項</li>
  <li>3. ポイント</li>
  <li>4. ポイント</li>
  <li>5. ポイント</li>
</ul>
```

## 制限

- 名前 `grid-row-2` と `row-span-2` は似ていますが、異なる動作をします。1つ目はコンテナーの文字列のテンプレートを指定し、2つ目は要素が占用する文字列の数を指定します。[グリッドの行のサイズ](/ja/utilities/grid/grid-row/)を参照してください。
- 行は `minmax(0, 1fr)` として指定されます：ブロックの高さが指定されている場合、スペースの余裕のないコンテンツは行を越えます。

## 関連項目

- [グリッドの列テンプレート](/ja/utilities/grid/grid-template-columns/)
- [グリッドアイテムが占める行数](/ja/utilities/grid/grid-row/)
- [グリッドの自動配置](/ja/utilities/grid/grid-auto-flow/)
