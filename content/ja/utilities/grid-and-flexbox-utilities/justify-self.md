---
title: "セル内の一つの要素を主軸に沿って揃える"
description: "一つのグリッドアイテムを、そのセル内で横方向に揃えます。"
---

# セル内の一つの要素を主軸に沿って揃える

クラス `self-main-*` は `justify-self` を定義します：グリッドの要素が、[`items-main-*`](/ja/utilities/grid-and-flexbox-utilities/justify-items/) コンテナーのサイズにかかわらず、横に自分のセルに配置されます。要素が隣接する要素とは異なる配置が必要な場合に使用します。

## 使用例

### 値

1つのカラムからなるグリッド。テキストの幅に合わせた幅を持つ要素。サンプルの上に表示されるラベルは、要素のクラス名です。

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:self-main-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `self-main-auto` — 要素はコンテナークラスに属します。デフォルト値です。このクラスは、別の画面幅で `self-main-*` をキャンセルするために使用されます。
- `self-main-start`, `self-main-center`, `self-main-end` — セルの開始部、中央、または終了部に幅を配置します。
- `self-main-stretch` — セル全体の幅を持つ要素。

### フォームの末尾に置くボタン

```html
<form class="grid gap-2">
  <label>名前<input type="text"></label>
  <button class="self-main-end" type="submit">送信</button>
</form>
```

## 制限

- このクラスはグリッドレイアウトでのみ動作します。フレックスコンテナーでは `justify-self` が効果を発揮しません。フレックス要素を行の末尾にずらすには、マージン `m-inline-start-auto` を使用します。
- セルの開始は文章の方向に従って、 `dir="rtl"` `self-main-start` は右端に押しつけます。

## 関連項目

- [セル内の各要素を主軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/justify-items/)
- [一つの要素を交差軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/align-self/)
- [一つの要素の配置](/ja/utilities/grid-and-flexbox-utilities/place-self/)
