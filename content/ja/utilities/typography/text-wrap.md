---
title: "テキストの折り返し"
description: "行の折り返し方を指定し、見出しの行の長さや段落の読みやすさを整えます。"
---

# テキストの折り返し

クラスはブラウザーがテキストを行に分割する方法を定義します。ヘッダーには `text-balance` を使用して、各行の長さが近くなるようにし、段落には `text-pretty` を使って最後の行が単語1つだけになるのを防ぎ、テキストを1行に残すには `text-nowrap` を使用します。

## 使用例

サンプルの上に配置されるキャプション — そのサンプルに適用されるクラスです。クラスは改行文字を追加せず、コピーされるテキストを変更しません。

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | 使用箇所 |
|:---|:---|
| `text-wrap` | ブロックの幅に基づく通常の改行 |
| `text-balance` | 複数行の短いタイトルとキャッチコピー |
| `text-pretty` | 段落 |
| `text-nowrap` | ボタン、ラベル、コマンド、コードの行 |

```html
<h2 class="text-balance">複数行の長いタイトル</h2>
<p class="text-pretty">正確な最終行を持つ文章…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

`text-nowrap` の行では、オーバーフローの解決としてスクロール `overflow-auto` または切り捨て `truncate` が求められます。

## 制限

- `text-balance` ブラウザーは、複数行のブロックにのみ適用され、長いテキストはバランスを取らない。
- `text-balance` および `text-pretty` は、ブラウザーがそれらをサポートする場所で動作します。その他のブラウザーでは、テキストが通常の方法で改行されます。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [空白文字の扱い](/ja/utilities/typography/white-space/)
- [改行](/ja/utilities/typography/word-break/)
- [テキストの切り詰め](/ja/utilities/typography/text-overflow/)
