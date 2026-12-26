---
title: "背景のスクロール方法"
description: "ページまたは要素をスクロールしたときに背景画像がどのように動くかを指定します。"
---

# 背景のスクロール方法

`bg-scroll`、`bg-local`、`bg-fixed` は `background-attachment` を設定し、背景画像を要素の枠、スクロールする内容、またはビューポートのどれに固定するかを選びます。背景画像を持つスクロール領域や、ページをスクロールしても動かない背景を作るときに使います。

## 使用例

タブでフォーカスを当てた後、スワイプやマウスの操作、またはキーボードでパネルをスクロールします。 `bg-scroll` はパネル内の背景を動かさず、 `bg-local` はコンテンツとともに背景をスクロールさせ、 `bg-fixed` は背景をブラウザーのウィンドウに固定します。

:::example {id="utilities/background/background-attachment" label="bg-scroll、bg-local および bg-fixed"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:bg-fixed`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

| クラス | コンテンツのスクロール時の背景 | ページのスクロール時の背景 |
| :--- | :--- | :--- |
| `bg-scroll` | 場所を変えていません | 要素と共に移動します |
| `bg-local` | コンテンツと共に動き続ける | 要素と共に移動します |
| `bg-fixed` | 場所を変えていません | 窓に対して位置が変わらない |

`bg-scroll` — ブラウザーのデフォルト値。別のクラスの後に幅の広い画面でそのクラスを戻すために必要。

### 背景のサイズ・位置との組み合わせ

インジェクションクラスは、のみバインディングを定義します。サイズ、位置、繰り返しはそれぞれのセクションのクラスで定義され、画像はCSSプロジェクトのプロパティ `background-image` または属性 `style` で指定されます。

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### 画面幅

幅のプレフィックスで指定された幅以上の幅で動作します。 `md:bg-fixed` は、幅が大きい画面のみに固定の背景を表示します。

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## 制限

- モバイルブラウザーは頻繁に `bg-fixed` を無視し、 `bg-scroll` の場合と同様に背景を描きます。幅のプレフィックスを適用して効果を有効化してください。
- `bg-fixed` スクロールの各ステップで背景を再描画し、長いページでは遅延を引き起こす可能性があります。
- 状態のプレフィックスは存在しません。

## 関連項目

- [背景のサイズ](/ja/utilities/background/background-size/)
- [背景の位置](/ja/utilities/background/background-position/)
- [要素のオーバーフロー](/ja/utilities/layout/overflow/)
