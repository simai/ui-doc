---
title: "表示順の変更"
description: "マークアップの順序を保ったまま、フレックスやグリッドのアイテムの表示順を変えます。"
---

# 表示順の変更

クラス `order-*` は `order` を定義します：フレックスコンテナーまたはグリッド内で要素が隣接する要素の順番で表示される位置を示します。数値が小さい要素は先に表示されます。画面の幅が変更されたときにブロックの順序を変更したい場合に使用します。

## 使用例

### 順序

マークアップ順に要素が番号付けされ、番号の横にクラスが表示されます。クラスを持たない要素は `0` です。

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 … order-last および order-none"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上で動作します。表示ウィンドウの幅を変更してください。窄い画面では要素1が最後に表示され、幅 `md` から先は最初に表示されます。

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:order-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `order-1` … `order-12` — 隣接要素の間での順位。同じ値を持つ要素は、マークアップ順に並ぶ。
- `order-first` — 一番最初に、`order-last` — 一番最後に。
- `order-none` — デフォルトの並び方（`0`）。クラスは、画面の幅が異なる場合に `order-*` をキャンセルするために使用されます。

### スマートフォンでは文章の下に画像を配置

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="写真">
  <p>電話で最初に表示されるテキスト</p>
</div>
```

## 制限

- クラスは表示だけを変更します。フォーカスやスクリーンリーダーは、構造の順序に従って動作するため、リンクやフォームフィールドはマークアップ内で順序を調整してください。
- このクラスは、フレックスコンテナーまたはグリッドの直接の子要素に対してのみ作用します。

## 関連項目

- [配置する方向](/ja/utilities/flex/flex-direction/)
- [グリッドの自動配置](/ja/utilities/grid/grid-auto-flow/)
