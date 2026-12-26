---
title: "改行"
description: "一行に収まらない長い単語や URL を途中で折り返してよいかを指定します。"
---

# 改行

クラスは、幅の制限により単語がブロック内に収まらない場合に、その単語を切断できるかどうかを定義します。リンク、メールアドレス、識別子などの空白のない長い文字列に対して使用してください。

## 使用例

同じテキストで長さの長いリンクを、同じ幅のブロック内で表示します。

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | 効果 |
|:---|:---|
| `text-break-word` | 単語を割る場合、その単語が行全体に収まらないときだけです。 |
| `text-break-all` | 行の終わりで任意の単語を切断して、行を埋める |
| `text-break-normal` | 単語を分割しない: 長い単語がブロックを越える |

段落、リスト、テーブル、引用は、収まらない単語を切ってしまう：これはFrameworkの基本スタイルを定義します。 `text-break-normal` はその切断を無効にし、 `text-break-word` は他の要素に切断を適用します。

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## 制限

- `text-break-all` 短い単語を切断し、テキストの読みやすさが低下します。コードや識別子に使用してください。通常のテキストには使用しないでください。
- クラス名にはハイフンを置かない：スローガンの改行には `hyphens` の性質と `lang` の属性が必要です。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [テキストの折り返し](/ja/utilities/typography/text-wrap/)
- [空白文字の扱い](/ja/utilities/typography/white-space/)
