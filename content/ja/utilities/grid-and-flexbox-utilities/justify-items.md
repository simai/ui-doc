---
title: "セル内の各要素を主軸に沿って揃える"
description: "グリッドのすべてのアイテムを、それぞれのセル内で横方向に揃えます。"
---

# セル内の各要素を主軸に沿って揃える

クラス `items-main-*` は `justify-items` を定義します：グリッドの要素がセル内で水平にどこに配置されるか — 頭に、中央に、終わりに、または全幅に。グリッドの要素がすでにカラムを持ち、拡張されない場合に使用します。

## 使用例

### 値

3コラムのグリッド、各要素のテキスト幅に応じた幅。サンプルの上に表示されるラベルはコンテナークラスです。

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:items-main-start`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `items-main-stretch` — セルの全幅を適用する要素。デフォルト値。画面の幅が変更された際にそのクラスを再利用するため。
- `items-main-start`, `items-main-center`, `items-main-end` — セルの開始部、中央、または終了部に幅を配置します。

### 列の中央にボタンを置く

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">一つ</button>
  <button type="button">ふた</button>
  <button type="button">3です</button>
</div>
```

個別の要素は[`self-main-*`](/ja/utilities/grid-and-flexbox-utilities/justify-self/)クラスを適用し、両軸同時には[`items-*`](/ja/utilities/grid-and-flexbox-utilities/place-items/)を使用します。

## 制限

- これらのクラスはグリッドでのみ有効です。フレックスコンテナーでは `justify-items` は効きません。フレックスの主軸方向の配置には [`justify-*`](/ja/utilities/grid-and-flexbox-utilities/justify-content/) を使います。
- セルの開始は文章の方向に従って、 `dir="rtl"` `items-main-start` は右端に押しつけます。

## 関連項目

- [セル内の一つの要素を主軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/justify-self/)
- [セル内の各要素を交差軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/align-items/)
- [両軸に沿った要素の整列](/ja/utilities/grid-and-flexbox-utilities/place-items/)
