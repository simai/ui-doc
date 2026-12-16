---
title: "グリッド行の開始位置"
description: "指定した番号の行からグリッドアイテムを配置します。"
---

# グリッド行の開始位置

クラス `row-start-*` は `grid-row-start` — 垂直方向のグリッド線を定義します。要素を垂直方向の特定の行に配置したい場合に使用します。

## 使用例

### グリッド線の番号

3コラムのグリッド。 `1` は1行目の上端を指すため、 `row-start-2` は2行目に要素を配置し、他の要素はそれをスキップします。

:::example {id="utilities/grid/grid-row-start" label="row-start-2 および row-start-3 col-start-2"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:row-start-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `row-start-1` … `row-start-7` — 要素が開始されるラインの番号。
- `row-start-auto` — プレースホルダーはキーボードのレイアウトによって選ばれます。クラスは、画面の幅が異なる場合に `row-start-*` をキャンセルするために必要です。

`row-span-*` と組み合わせると開始位置と行数を、[`row-end-*`](/ja/utilities/grid/grid-row-end/) と組み合わせると開始位置と終了位置を指定できます。[`col-start-*`](/ja/utilities/grid/grid-column-start/) も指定すれば特定のセルにアイテムを配置できます。

### 番号で指定したセル

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">2行目、3列目</div>
</div>
```

### 別名

各クラスには、 `grid-`: `grid-row-start-2`, `grid-row-start-auto` の形式の付加名があります。値は同じです。マークアップでは短い名前を使用してください — これらは列の `col-start-*` に該当します。

## 制限

- 数字が行数より大きい場合、必要な行まで空行を追加します。
- 指定された行の配置要素は他の要素よりも優先されるため、表示順がマークアップ順と異なる場合があります。キーボードのフォーカスやスクリーンリーダーの順序とは異なる可能性があります。

## 関連項目

- [グリッド行の終了位置](/ja/utilities/grid/grid-row-end/)
- [グリッドアイテムが占める行数](/ja/utilities/grid/grid-row/)
- [グリッド列の開始位置](/ja/utilities/grid/grid-column-start/)
