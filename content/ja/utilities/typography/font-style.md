---
title: "フォントスタイル"
description: "テキストを斜体にしたり、em 要素などに付いた斜体を解除したりします。"
---

# フォントスタイル

クラス `italic` はテキストを斜めに表示します。 `italic-none` は直行の文字に元に戻します。斜めは装飾であり、意味の強調とはなりません。

## 使用例

`italic-none` は、ブラウザーが `em` に与える傾きを削除します。

:::example {id="utilities/typography/font-style" label="斜体 および 斜体なし"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

意味的なハイライトのために `<em>`: ブラウザーは自動的に斜体で表示し、スクリーンリーダーもこれをハイライトとして認識します。フォーマットはクラスに残します。

```html
<p class="italic color-on-surface-variant">図の表記</p>
<em class="italic-none weight-bold">太字で表示する代わりに斜体にする</em>
```

## 制限

- もしフォントに斜体が存在しない場合、ブラウザーは直体を人工的に斜めに変換します。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [フォントの太さ](/ja/utilities/typography/font-weight/)
- [フォントファミリー](/ja/utilities/typography/font-family/)
