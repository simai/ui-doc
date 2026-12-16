---
title: "フレックスアイテムの伸縮"
description: "フレックスアイテムの伸び方、縮み方、基準サイズを一つのクラスで指定します。"
---

# フレックスアイテムの伸縮

クラス `flex-*` は簡略化されたプロパティ `flex` を定義します：伸び、収縮、およびフレックス要素の基本サイズ。典型的な組み合わせが必要な場合、個別の `grow`、`shrink` および `basis-*` ではなく、これらを使用してください。

## 使用例

### 伸び方

3つの要素で、異なるテキスト長を持ち、各々にクラスが適用されています。 `flex-1` は等しい幅を持ち、 `flex-auto` は長いテキストがより幅を広げ、 `flex-initial` は要素が拡大せず、スペースが空きます。

:::example {id="utilities/flex/flexibility" label="flex-1、flex-auto および flex-initial"}
:::

### 縮み方

コンテナーは、要素たちよりも大きくなります。 `flex-none` または `flex-content` の要素はテキストの幅を維持し、 `flex-initial` の要素は収縮して改行されます。

:::example {id="utilities/flex/flexibility-none" label="flex-none、flex-content および flex-initial が狭いコンテナー内で動作する場合"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:flex-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

| クラス | 成長しています | 圧縮されます | 開始する |
| :--- | :--- | :--- | :--- |
| `flex-1` | はい | はい | 0 — 要素は場所を均等に分けます |
| `flex-auto` | はい | はい | 自らのサイズ |
| `flex-content` | はい | なし | 自らのサイズ |
| `flex-initial` | なし | はい | 自らのサイズ |
| `flex-none` | なし | なし | 自らのサイズ |

`flex-initial` flex-要素のデフォルト値を繰り返す。クラスは、異なる画面幅でその幅を戻すために必要です。

### 等幅の列

```html
<div class="flex gap-2">
  <div class="flex-1">カラム</div>
  <div class="flex-1">長いテキストを表示するカラム</div>
  <div class="flex-1">カラム</div>
</div>
```

### サイドパネルとメイン領域

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">固定幅のパネル</aside>
  <main class="flex-1 min-w-0">主要領域</main>
</div>
```

## 制限

- フレックスコンテナーの直接の子要素に対してのみ、クラスが適用されます。
- `flex-1` は要素がその自身の最も長い単語または画像になるようにはしません。その目的で `min-w-0` を追加してください。
- このページの `flex` は、アイテムに指定するプロパティの値です。要素自体をフレックスコンテナーにする `flex` クラスについては、[要素の表示形式](/ja/utilities/layout/display/)を参照してください。

## 関連項目

- [アイテムの伸び方](/ja/utilities/flex/flex-grow/)
- [アイテムの縮み方](/ja/utilities/flex/flex-shrink/)
- [フレックスアイテムの基準サイズ](/ja/utilities/flex/flex-basis/)
- [要素の表示形式](/ja/utilities/layout/display/)
