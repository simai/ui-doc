---
title: "枠線のスタイル"
description: "実線、破線、点線、二重線を、枠全体、一つの軸、または一辺に指定します。"
---

# 枠線のスタイル

`border-{スタイル}` クラスは、 `border-style`：一貫した、点線、点描線、二重線、または内側に凹んだ線の枠をすべての側面、軸、または1つの側面に適用します。ドラッグゾーン、草稿、挿入場所など、枠が一貫したものとは異なる場合に使用します。

## 使用例

### 線種

各サンプルの横にスタイルクラスがあります。太さと色は `border-4` と `border-outline` で設定します。

:::example {id="utilities/border/border-style" label="ラインのスタイル"}
:::

### 辺と軸

側面クラスは自身の側面のみのスタイルを変更し、他の側面はすべて固有のスタイルを維持します。

:::example {id="utilities/border/border-style-sides" label="側面および軸のスタイル"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `border-{値}` | `border-style: {値}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{値}` | `border-inline-start-style: {値}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{値}` | `border-inline-end-style: {値}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{値}` | `border-top-style: {値}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{値}` | `border-bottom-style: {値}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{値}` | `border-inline-start-style: {値}; border-inline-end-style: {値}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{値}` | `border-top-style: {値}; border-bottom-style: {値}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

| クラス | ライン |
| :--- | :--- |
| `border-solid` | スローブー — すべての要素用のデフォルトスタイル |
| `border-dashed` | 線の描画 |
| `border-dotted` | ポイント |
| `border-double` | 2行。太さがわかりやすい `border-3` |
| `border-inset` | 押された枠：上と左側がより濃いです |
| `border-hidden`, `border-none` | フレームが存在しません |

コアはすべての要素に `border-style: solid` を設定するため、一貫した境界線には厚さクラスだけが十分です。スタイルクラスは別々の線のときや、別のスタイルの後に一貫した境界線を戻すために使用します。

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  ここにファイルをドラッグアンドドロップしてください
</div>
```

### 辺の指定

| テンプレート | 何が変化するのか |
| :--- | :--- |
| `border-top-{スタイル}`, `border-bottom-{スタイル}` | 上側または下側 |
| `border-inline-start-{スタイル}`, `border-inline-end-{スタイル}` | 文字列の先頭か末尾か |
| `border-x-{スタイル}` | 水平方向で双方 |
| `border-y-{スタイル}` | 上側と下側 |

## 制限

- 横方向の側面は論理的に命名されており、右から左へ書く場合、`inline-start` と `inline-end` は位置を交換します。
- `border-hidden` と `border-none` では違いがあります — フレームマージテーブル `hidden` では隣接セルのフレームも削除します。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [枠線の太さ](/ja/utilities/border/border-width/)
- [枠線の色](/ja/utilities/border/border-color/)
- [区切り線のスタイル](/ja/utilities/divider/divider-style/)
