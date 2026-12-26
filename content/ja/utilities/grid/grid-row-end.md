---
title: "グリッド行の終了位置"
description: "グリッドアイテムをどの行のグリッド線で終えるかを指定します。"
---

# グリッド行の終了位置

`row-end-*` はアイテムが縦方向に終了するグリッド線（`grid-row-end`）を指定します。高さの指定よりも開始位置と終了位置を指定する方が分かりやすい場合に [`row-start-*`](/ja/utilities/grid/grid-row-start/) と組み合わせます。

## 使用例

### 始点と終点

3コラムのグリッド。 `row-start-1 row-end-3` は1行目から2行目までを占めます。ライン `3` は2行目の下端です。

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 および row-start-2 row-end-4"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:row-end-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `row-end-1` … `row-end-7` — 要素が終了する行の番号です。 `row-start-*` が存在しない場合、要素はその行の前に1行分の領域を占めます。
- `row-end-auto` — 終了はレイアウトを選択します。クラスは、別の画面幅で `row-end-*` をキャンセルするために必要です。

### 3 行にまたがるサイドブロック

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">サイドバー</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### 別名

各クラスには、 `grid-`: `grid-row-end-3`, `grid-row-end-auto` の形式の付加名があります。値は同じです。マークアップでは短い名前を使用してください — これらは列の `col-end-*` に該当します。

## 制限

- 数字が行数より大きい場合、必要な行まで空行を追加します。

## 関連項目

- [グリッド行の開始位置](/ja/utilities/grid/grid-row-start/)
- [グリッドアイテムが占める行数](/ja/utilities/grid/grid-row/)
- [グリッド列の終了位置](/ja/utilities/grid/grid-column-end/)
