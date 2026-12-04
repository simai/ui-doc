---
title: "両軸に沿った要素の整列"
description: "一つのクラスで、グリッド内の全アイテムを各セルの水平・垂直の両方向に揃えます。"
---

# 両軸に沿った要素の整列

クラス `items-*` は `place-items` — `align-items` および `justify-items` を一つの値で定義します。各要素はグリッドのセルにそれぞれ配置されます。 `items-center` を使用して、セル内のコンテンツを中央に配置します。

## 使用例

### 値

高さが指定された3コラムのグリッド。サンプルの上に表示されるラベルはコンテナークラスです。

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:items-start`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `items-start`, `items-center`, `items-end` — 各セルの両軸において、開始部、中央、または終端にサイズを配置します。
- `items-stretch` — テーブルのセル全体を占める要素。デフォルト値はグリッドです。

### セル中央のアイコン

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="最初">
  <img src="2.svg" alt="2番目">
  <img src="3.svg" alt="第三">
  <img src="4.svg" alt="第四">
</div>
```

1軸ごとにクラス [`items-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-items/) および [`items-main-*`](/ja/utilities/grid-and-flexbox-utilities/justify-items/) を揃えます。

## 制限

- フレックスコンテナーでは、垂直方向の部分のみが有効です： `flex items-center` は横軸に要素を揃え、 `items-cross-center` と同様です。主要軸では、[`justify-*`](/ja/utilities/grid-and-flexbox-utilities/justify-content/) クラスを使用して要素を配置します。

## 関連項目

- [セル内の各要素を交差軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/align-items/)
- [セル内の各要素を主軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/justify-items/)
- [一つの要素の配置](/ja/utilities/grid-and-flexbox-utilities/place-self/)
