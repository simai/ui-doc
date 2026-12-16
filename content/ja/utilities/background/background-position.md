---
title: "背景の位置"
description: "背景画像を要素の角、辺、または中央に配置します。"
---

# 背景の位置

位置のクラスは `background-position` を設定し、背景画像を要素の角、辺、中央に揃えます。画像を繰り返さない場合、画像が要素より小さい場合、または `bg-cover` で切り抜く位置を決める場合に使います。

## 使用例

### 角、辺、中央

九つの画像のパターン。各サンプルの横に、その画像をクラスで指定します。

:::example {id="utilities/background/background-position" label="九の定め"}
:::

### 別名

`bg-top` および `bg-bottom` は、画像を上側または下側の中央に配置します。クラス `inline-start` および `inline-end` は、`left` および `right` と同等の配置を提供します。

:::example {id="utilities/background/background-position-names" label="bg-top、bg-bottom および inline-start、inline-end クラス"}
:::

### 画面幅

幅プレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：画像は左上隅に配置され、幅 `md` から中央に、幅 `xl` から右下隅に移動します。

:::example {id="utilities/background/background-position-responsive" label="画面の幅に関する設定"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:bg-bottom`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

| クラス一覧 | 画像はどこに表示されますか |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | 上側: 左、中央、右 |
| `bg-left`, `bg-center`, `bg-right` | 高さ方向：左、中央、右 |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | 下側: 左、中央、右 |
| `bg-top`, `bg-bottom` | 上側または下側の中央に |
| `bg-inline-start…`, `bg-inline-end…` | 同様に、`bg-left…` および `bg-right…` |

### 重要な部分を残すカバー画像

`bg-cover` 画像は端に切り取られます。配置は、縦の画像では上、横の画像では下の部分が残るように設定されます。

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### 入力欄のアイコン

入力領域の端に、繰り返しのない小さな画像：

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## 制限

- クラス `bg-inline-start…` および `bg-inline-end…` は、物理的な `left` および `right` を定義し、右から左へ書く場合でも順序が変わりません。
- 状態のプレフィックスは存在しません。

## 関連項目

- [背景のサイズ](/ja/utilities/background/background-size/)
- [背景の繰り返し](/ja/utilities/background/background-repeat/)
- [背景の基準領域](/ja/utilities/background/background-origin/)
