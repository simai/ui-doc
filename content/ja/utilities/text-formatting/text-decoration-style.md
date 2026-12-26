---
title: "装飾線のスタイル"
description: "文字の装飾線を実線、二重線、点線、破線、波線から選びます。"
---

# 装飾線のスタイル

クラスはテキストの装飾ラインの外観を定義します。誤りの波打つ線、ヒント付き用語の点線を識別するため、これらのクラスを使用します。

## 使用例

太線の強調テキスト。サンプルの上に表示されるラベルは、その上に適用されているクラスです。

:::example {id="utilities/text-formatting/text-decoration-style" label="ラインのスタイル"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

スタイルが線を描画しません: 要素に `underline`、 `overline`、 `line-through`、またはリンクにクラスを追加してください。デフォルトでは線は太線です。 `decoration-solid` はこのスタイルを元に戻します。

```html
<abbr class="underline decoration-dotted" title="Cascading Style Sheets">CSS</abbr>
<span class="underline decoration-wavy decoration-error">誤字</span>
```

## 制限

- 細い点線や点線は見えにくいです：線の太さを `decoration-2` 以上に設定してください。
- 線の描画だけが意味を示すとは限りません。

## 関連項目

- [文字の装飾線](/ja/utilities/text-formatting/text-decoration/)
- [文字の装飾線の太さ](/ja/utilities/text-formatting/text-formatting-thickness/)
- [装飾線の色](/ja/utilities/text-formatting/text-decoration-color/)
