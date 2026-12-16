---
title: "一つの要素を交差軸に沿って揃える"
description: "フレックスまたはグリッドの一つのアイテムだけ、ほかと異なる交差軸上の位置に揃えます。"
---

# 一つの要素を交差軸に沿って揃える

クラス `self-cross-*` は `align-self` を定義します：要素がメインの軸に沿って横に配置され、[`items-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-items/) コンテナーのサイズにかかわらずその状態を維持します。カードの下部にあるボタンや、右上隅のアイコンのような、1つの要素が特別な配置を必要とする場合に使用します。

## 使用例

### 値

`items-cross-stretch`: 端の要素は全体の高さに拡大され、中央の要素はクラスで揃えられます。

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:self-cross-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `self-cross-auto` — 要素はコンテナークラスに属します。デフォルト値です。このクラスは、別の画面幅で `self-cross-*` をキャンセルするために使用されます。
- `self-cross-start`, `self-cross-center`, `self-cross-end` — 自身の高さの開始部、中央、または終端に配置されます。
- `self-cross-stretch` — 行の高さをすべて使用する要素。
- `self-cross-baseline` — 隣接する要素の基準ラインに沿って、そのような要素に並べられたテキストの行。

### 引き伸ばさないボタン

```html
<div class="flex gap-2">
  <p>複数の行で構成された長い説明テキスト。</p>
  <button class="self-cross-start" type="button">詳細</button>
</div>
```

## 制限

- フレックスコンテナーまたはグリッドの直接の子要素に作用します。
- [`flex-col`](/ja/utilities/flex/flex-direction/) で横軸が水平になる場合：クラスは幅に沿って揃えます。

## 関連項目

- [セル内の各要素を交差軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/align-items/)
- [セル内の一つの要素を主軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/justify-self/)
- [一つの要素の配置](/ja/utilities/grid-and-flexbox-utilities/place-self/)
