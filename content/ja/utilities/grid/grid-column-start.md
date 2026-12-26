---
title: "グリッド列の開始位置"
description: "指定した番号の列からグリッドアイテムを配置します。"
---

# グリッド列の開始位置

クラス `col-start-*` は `grid-column-start` — グリッドのラインを定義し、要素がそのラインから始まるようにします。このクラスを使用して、左に空のカラムを残して要素を右にずらす、またはレイアウト順序とは関係なく特定のカラムに要素を配置できます。

## 使用例

### グリッド線の番号

6 列のグリッドです。上段に列番号を示しています。グリッド線 `1` は最初の列の左端なので、`col-start-3` は 3 列目に要素を置きます。

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:col-start-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `col-start-1` … `col-start-13` — 要素が開始されるラインの番号。12列のグリッドではラインは13つあります。
- `col-start-auto` — プレースホルダーはキーボードのレイアウトで選択され、クラスは別の画面幅で `col-start-*` をキャンセルするためです。

`col-span-*` と組み合わせると開始位置と列数を指定できます。[`col-end-*`](/ja/utilities/grid/grid-column-end/) と組み合わせると開始位置と終了位置を指定できます。

### グリッドの中央のブロック

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">記事のテキスト</article>
</div>
```

## 制限

- テンプレートのライン数より大きい番号は、テンプレートの右側にカラムを追加します。
- 文字の向きに従って線が定義されます： `dir="rtl"` で `1` 線はグリッドの右端になります。

## 関連項目

- [グリッド列の終了位置](/ja/utilities/grid/grid-column-end/)
- [グリッドアイテムが占める列数](/ja/utilities/grid/grid-column/)
- [グリッド行の開始位置](/ja/utilities/grid/grid-row-start/)
