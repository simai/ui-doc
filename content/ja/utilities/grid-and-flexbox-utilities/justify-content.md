---
title: "主軸に沿ったコンテンツの整列"
description: "フレックスアイテムやグリッド列を主軸の始点、中央、終点に揃え、余った領域を配分します。"
---

# 主軸に沿ったコンテンツの整列

クラス `justify-*` は `justify-content` を定義します：フレックスコンテナーが主要軸において要素をどこにずらすか、および自由なスペースを要素間でどのように分配するかを決めるものです。グリッドでは、そのクラスはすでにコンテナーに存在するカラムを配置します。ボタン付きパネル、ヘッダー、ナビゲーションなどに使用してください。

## 使用例

### 値

フレックスコンテナー内の3つの要素。サンプルの上に表示されるラベルは、コンテナークラスです。

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### 画面幅

幅のプレフィックスクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください。窄い画面では要素が中央に配置され、幅 `md` からでは端に配置されます。

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:justify-start`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `justify-start`, `justify-center`, `justify-end` — これらはそれぞれ始め、中央、または終わりに配置されます。
- `justify-between` — 境 boundary における極端な要素、それ以外は要素間で均等に分配されます。
- `justify-around` — それぞれの要素に両側に同じフィールドが存在するため、端部の領域は要素間の領域の半分になります。
- `justify-evenly` — 要素間および端部で均等に配置。

### ヘッダーの左にロゴ、右にメニュー

```html
<header class="flex justify-between items-cross-center">
  <a href="/">ロゴ</a>
  <nav>メニュー</nav>
</header>
```

主軸はフレックスの方向に従います。[`flex-col`](/ja/utilities/flex/flex-direction/) では縦方向に揃えます。もう一方の軸は [`items-cross-*`](/ja/utilities/grid-and-flexbox-utilities/align-items/)、両軸をまとめて指定する場合は [`start-start` ～ `end-end`](/ja/utilities/grid-and-flexbox-utilities/flex-align/) を使います。

### 別名

各クラスには、第二の名前があります： `content-main-start`, `content-main-center`, `content-main-end`, `content-main-between`, `content-main-around`, `content-main-evenly`。値は同じです。マークアップでは `justify-*` を記述します。

## 制限

- クラスはのみ余白を割り当てます。要素が拡大される（`grow`, `flex-1`）場合、余白は存在せず、クラスは変更しません。
- `justify-start` および `justify-end` は文章の進行方向に従います： `dir="rtl"` の場合、行の右端から始めます。

## 関連項目

- [セル内の各要素を交差軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/align-items/)
- [二つの軸に沿って揃える](/ja/utilities/grid-and-flexbox-utilities/flex-align/)
- [両軸に沿ったコンテンツの整列](/ja/utilities/grid-and-flexbox-utilities/place-content/)
- [配置する方向](/ja/utilities/flex/flex-direction/)
