---
title: "スモールキャップ"
description: "小文字を小さな大文字の字形（スモールキャップ）で表示します。"
---

# スモールキャップ

クラス `small-caps` は小文字を大文字の高さで表示します。テキスト内の略語、表記、書籍の見出しに使用してください。 `small-caps-none` はキャピタルを削除します。

## 使用例

`small-caps-none` はテキスト内の文字を通常の小文字に変換します。

:::example {id="utilities/typography/font-variant" label="small-caps と small-caps-none"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

```html
<p>この文書は内務省（<span class="small-caps">moi</span>）および財務省の承認を受けました。</p>
```

もしフォントに大文字がなければ、ブラウザーは小さくした大文字から大文字を構築します。それらの大文字は、他のテキストよりも細いように見えます。

## 制限

- `small-caps-none` カパチールを除き、ケルニングを無効にします（`font-feature-settings: "kern" off`）：このクラスを持つテキストの文字ペアは、修正なしで並びます。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [文字装飾](/ja/utilities/text-formatting/text-formatting-text/)
- [数字の字形](/ja/utilities/typography/font-variant-numeric/)
