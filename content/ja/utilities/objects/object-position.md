---
title: "コンテンツの位置"
description: "画像や動画のサイズが表示領域と一致しないときに、どの部分を表示するかを指定します。"
---

# コンテンツの位置

`object-*` クラスは、領域内で画像や動画を揃える基準位置を `object-position` で設定します。`object-cover` や `object-none` と組み合わせ、切り抜いた後も見せたい部分が残るようにします。

## 使用例

### 基準位置

同じ画像を元のサイズ（`object-none`）のまま、同じ寸法の領域に配置しています。サンプルの上にあるクラス名で、どの部分を表示するかを指定します。

:::example {id="utilities/objects/object-position" label="九つのバインディングポイント"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:object-bottom`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

既定値の `object-center` は領域の中央に画像を揃えます。少なくとも一方の軸で画像が領域より大きいときに違いが分かります。`object-cover` では切り取る側、`object-none` では表示する部分が変わります。

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="ポートレート">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="マップ">
```

画面幅の接頭辞を使うと、指定した幅以上で位置を変更できます。例：`object-center md:object-top`。

## 制限

- `inline-start` と `inline-end` は論理方向です。左書きではそれぞれ左端と右端を表し、`dir="rtl"` では左右が入れ替わります。`object-inline-start` は行頭側に画像を寄せます。
- 対象は `<img>` や `<video>` などの置換要素です。`object-fill` では画像が領域全体を占めるため、位置を変えても表示は変わりません。
- 状態のプレフィックスは存在しません。

## 関連項目

- [要素内での収まり方](/ja/utilities/objects/object-fit/)
