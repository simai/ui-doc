---
title: "要素内での収まり方"
description: "一定の領域内で、画像や動画の全体を表示するか、切り抜くか、引き伸ばすか、元のサイズを使うかを指定します。"
---

# 要素内での収まり方

`object-*` クラスは `<img>` や `<video>` などの置換要素に `object-fit` を指定します。画像の幅と高さが決まっていて、元のファイルと表示領域の縦横比が異なるときに使います。

## 使用例

### コンテンツの収め方

縦横比 4:3 の同じ画像を、同じ寸法の横長の領域に入れています。異なるのはクラスだけです。破線は要素の境界を示します。

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### 画面幅

画面幅の接頭辞を付けたクラスは、その幅以上で適用されます。プレビューの幅を変えてください。`md` 以上になると、画像全体を収める表示から、領域を埋めてはみ出した部分を切り抜く表示に変わります。

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:object-contain`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

- `object-cover` はカバー画像、プレビュー、アバターに適しています。縦横比を保って領域を埋め、はみ出した部分を切り取ります。
- `object-contain` は、ロゴ、図、商品など切り抜けない画像に使います。全体を表示するため、周囲に余白が生じることがあります。
- `object-fill` は領域に合わせて画像を引き伸ばすため、縦横比が変わります。
- `object-none` は画像を元のサイズで表示します。[コンテンツの位置](/ja/utilities/objects/object-position/)を指定するクラスで、見せたい部分を選びます。
- `object-scale-down` は `object-contain` と同様に画像を縮小しますが、小さい画像を元のサイズより拡大しません。

このクラスが効果を発揮するには、要素の幅と高さの両方を設定します。

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="記事の表紙">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="ロゴ">
```

### 表示位置と組み合わせる

既定では画像は表示領域の中央に配置されます。切り抜くときに重要な部分を残すには、位置を指定するクラスを追加します。

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="ポートレート">
```

## 制限

- 対象は `<img>`、`<video>`、`<object>` などの置換要素です。背景画像や通常のブロックには適用されません。
- 状態のプレフィックスは存在しません。

## 関連項目

- [コンテンツの位置](/ja/utilities/objects/object-position/)
