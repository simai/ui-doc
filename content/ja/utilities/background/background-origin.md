---
title: "背景の基準領域"
description: "背景画像の位置を、枠線、パディング、コンテンツのどの端から測るかを指定します。"
---

# 背景の基準領域

クラス `bg-origin-*` は `background-origin` を定義します：背景画像の位置とサイズは、要素のどの領域から測定されます。画像がフレームの内側に開始されるか、あるいはコンテンツと共に外側に離れるかを決定する際に使用します。

## 使用例

すべての3つのサンプルでは、断続的なフレーム、内部の余白、および左上隅に再現されない画像が表示されます。カーソルの起点のみが変化します。

:::example {id="utilities/background/background-origin" label="bg-origin-border、bg-origin-padding および bg-origin-content"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:bg-origin-border`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | 背景はどこから数えられますか |
| :--- | :--- |
| `bg-origin-border` | フレームの外縁から |
| `bg-origin-padding` | フレームの内側縁から — ブラウザーのデフォルト値 |
| `bg-origin-content` | コンテンツの端から |

このクラスは背景画像に影響を与え、背景の色には影響しません。画像の繰り返し設定がなく、またはサイズがパーセントで指定されている場合に顕著に現れます。 `bg-size-100` と `bg-origin-content` はコンテンツ領域に画像を拡大します。

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

幅のプレフィックスクラスは、指定された幅以上で動作します。たとえば `md:bg-origin-border`。

## 制限

- 画像がフレームの内側に見えるのは、その背景がカットされていない場合に限る。 `bg-clip-padding` または `bg-clip-content` クラスが `bg-origin-border` を適用すると、画像がシフトされるが、フレームの下部に属する画像の一部は描画されない。
- 状態のプレフィックスは存在しません。

## 関連項目

- [背景の切り抜き](/ja/utilities/background/background-clip/)
- [背景の位置](/ja/utilities/background/background-position/)
- [背景のサイズ](/ja/utilities/background/background-size/)
