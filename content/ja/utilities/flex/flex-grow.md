---
title: "アイテムの伸び方"
description: "フレックスアイテムにコンテナーの余った領域を割り当てるかどうかを指定します。"
---

# アイテムの伸び方

クラス `grow` および `grow-none` は `flex-grow` を定義します：フレックス要素が主軸方向に自由なスペースを確保できるかどうか。隣接要素の残りスペースをすべて埋める必要がある場合に `grow` を使用します。

## 使用例

### grow と grow-none

各サンプルの上に、クラスを指定した要素を示しています。

:::example {id="utilities/flex/flex-grow" label="grow と grow-none"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：幅 `md` で中間の要素が拡大されます。

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:grow`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `grow` — 要素は余白を取得します。もし `grow` が複数の要素に配置されている場合、そのスペースはそれらの要素間に均等に分配され、各要素は自らのコンテンツの幅を維持します。
- `grow-none` — 要素は自身のサイズを維持します。これはデフォルト値です。他の画面幅で設定された `grow` をキャンセルするためにクラスが必要です。

### 入力欄とボタンを横に並べる

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="検索">
  <button type="button">探す</button>
</div>
```

要素をコンテンツにかかわらず等しい幅に拡大させるには、[`flex-1`](/ja/utilities/flex/flexibility/)を使用します。これは、伸びを指定しつつベースをゼロに設定します。

## 制限

- このクラスは、フレックスコンテナーの直接の子要素に対してのみ作用します。
- `grow` には幅の上限がありません。必要以上に広がらないようにするには、要素に `max-w-*` を追加します。

## 関連項目

- [フレックスアイテムの伸縮](/ja/utilities/flex/flexibility/)
- [アイテムの縮み方](/ja/utilities/flex/flex-shrink/)
- [フレックスアイテムの基準サイズ](/ja/utilities/flex/flex-basis/)
