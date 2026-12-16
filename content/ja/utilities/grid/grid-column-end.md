---
title: "グリッド列の終了位置"
description: "グリッドアイテムをどの列のグリッド線で終えるかを指定します。"
---

# グリッド列の終了位置

クラス `col-end-*` は `grid-column-end` — グリッドの線で、要素の終了位置を定義します。開始と終了を示すほうが、幅を示すより分かりやすい場合に、`col-start-*` と共に使用します。[/ru/utilities/grid/grid-column-start/](/ja/utilities/grid/grid-column-start/)

## 使用例

### グリッド線の番号

6 列のグリッドです。上段に列番号を示しています。グリッド線 `7` は 6 列目の右端なので、`col-start-1 col-end-7` は行全体を占めます。

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:col-end-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `col-end-1` … `col-end-13` — 要素が終了する行の番号です。 `col-start-*` が存在しない場合、要素はその行の前に1つのカラムを占めます。
- `col-end-auto` — 終了はレイアウトを選択します。クラスは、別の画面幅で `col-end-*` をキャンセルするために必要です。

### 始点と終点

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">2番目から5番目までのカラム</div>
</div>
```

## 制限

- テンプレートのライン数より大きい番号は、テンプレートの右側にカラムを追加します。
- 文字の向きに従って線が決定されます： `dir="rtl"` において、最後の線はグリッドの左端になります。

## 関連項目

- [グリッド列の開始位置](/ja/utilities/grid/grid-column-start/)
- [グリッドアイテムが占める列数](/ja/utilities/grid/grid-column/)
- [グリッド行の終了位置](/ja/utilities/grid/grid-row-end/)
