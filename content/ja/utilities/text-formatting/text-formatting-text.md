---
title: "文字装飾"
description: "文字を大文字、小文字、または各単語の先頭だけ大文字に変換します。"
---

# 文字装飾

クラスはテキストの表示スタイルを定義し、マークアップ自体を変更しません。デザイン上大文字で表示されるサブタイトル、ボタン、セクションの見出しに使用してください。

## 使用例

各サンプルの上に、そのサンプルで使用したクラス名を示しています。

:::example {id="utilities/text-formatting/text-formatting-text" label="uppercase, lowercase, capitalize, normalcase"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

テキストは通常の記述で記述してください。大文字はクラスを指定してください。これにより、テキストが正確にコピーされ、スクリーンリーダーによる読み取りにも適します。 `normalcase` はクラスまたは親要素から継承された変換をキャンセルします。

```html
<p class="uppercase tracking-wide text-1/2">セクション</p>
<h2 class="uppercase">タイトル<span class="normalcase">iOS</span></h2>
```

大文字はより濃いように読まれます：短いサインには、文字間の間隔 `tracking-wide` を追加してください。

## 制限

- `capitalize` それぞれの単語（前置詞を含む）の最初の文字を大文字にし、他の文字を小文字にしない。
- 結果は言語によって異なります：ドキュメントまたはブロックに `lang` を指定することで、ブラウザーは文字の表記規則を決定します。
- 大文字のテキストは読みづらいです：サブタイトルと短い見出しに限ってください。

## 関連項目

- [字間](/ja/utilities/typography/letter-spacing/)
- [スモールキャップ](/ja/utilities/typography/font-variant/)
