---
title: "一つの要素の配置"
description: "一つのグリッドアイテムを、セルの水平・垂直の両方向に揃えます。"
---

# 一つの要素の配置

クラス `self-*` は `place-self` — `align-self` および `justify-self` を一つの値で定義します。セル内の1つの要素が、[`items-*`](/ja/utilities/grid-and-flexbox-utilities/place-items/) コンテナーのサイズにかかわらず、自分のセルに配置されるようにします。角やセルの中央に1つの要素を配置したい場合に使用します。

## 使用例

### 値

指定された高さの1つのセルからなるグリッド。サンプルの上に表示されるラベルは、要素のクラスです。

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:self-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `self-auto` — 要素はコンテナークラスに属します。デフォルト値です。このクラスは、別の画面幅で `self-*` をキャンセルするために使用されます。
- `self-start`, `self-center`, `self-end` — セルの両軸において、開始部、中央、または終了部に要素のサイズを配置します。
- `self-stretch` — テーブルのセル全体を占める要素。

### カードの隅にラベルを置く

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="写真">
  <span class="row-start-1 col-start-1 self-start">新作</span>
</div>
```

## 制限

- フレックスコンテナーでは `align-self` に当たる部分だけが有効です。[`self-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-self/) と同じく、交差軸に沿ってアイテムを配置します。
- クラスを要素に、容器に設置しません。

## 関連項目

- [両軸に沿った要素の整列](/ja/utilities/grid-and-flexbox-utilities/place-items/)
- [一つの要素を交差軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/align-self/)
- [セル内の一つの要素を主軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/justify-self/)
