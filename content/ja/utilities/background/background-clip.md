---
title: "背景の切り抜き"
description: "要素の背景を枠線、パディング、コンテンツの領域、または文字の形に切り抜きます。"
---

# 背景の切り抜き

`bg-clip-*` は背景をどこまで描画するか（`background-clip`）を指定します。対象を枠線の下まで、パディングまで、内容の下だけ、文字の内側だけに限定できます。半透明の枠線や破線の下に背景を見せたくないときや、文字をグラデーションで塗るときに使います。

## 使用例

### 枠線、余白、コンテンツ

すべての3つのサンプルでは、破線のフレームと内部の余白が見られます。フレームの間のスペースに背景の色が見えるのは `bg-clip-border` だけです。 `bg-clip-content` では、内部の余白の領域は空欄のままです。

:::example {id="utilities/background/background-clip" label="bg-clip-border、bg-clip-padding および bg-clip-content"}
:::

### 文字の形で切り抜く

`bg-clip-text` 文字の上だけ背景を残す。テキストの色を透過にすることで、背景が見えるようにする。

:::example {id="utilities/background/background-clip-text" label="bg-clip-text にグラデーション"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:bg-clip-border`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

| クラス | 背景が見える場所 |
| :--- | :--- |
| `bg-clip-border` | フレームの外縁まで — ブラウザーのデフォルト値です |
| `bg-clip-padding` | 枠の内側縁まで、枠の下には背景がありません。 |
| `bg-clip-content` | パディングを除いたコンテンツの下だけ |
| `bg-clip-text` | テキストの内部だけに |

### グラデーションの文字

`bg-clip-text` テキストの透過色と背景画像（グラデーションまたは画像）と組み合わせて使用されます。

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  グラデーション付きのタイトル
</h2>
```

### 画面幅

幅のプレフィックスクラスは指定された幅から広い範囲で動作します。たとえば `md:bg-clip-padding`。

## 制限

- `bg-clip-text` と `color-transparent` と共にテキストが背景画像なしで見えません。ページの明るいおよび暗いテーマでのグレードと背景のコントラストを確認してください。
- 状態のプレフィックスは存在しません。

## 関連項目

- [背景の基準領域](/ja/utilities/background/background-origin/)
- [グラデーションの種類](/ja/utilities/background/background-gradient-type/)
- [文字色](/ja/utilities/text-formatting/text-color/)
