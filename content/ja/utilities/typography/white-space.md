---
title: "空白文字の扱い"
description: "マークアップの空白や改行を保持するか、長い行を折り返すかを指定します。"
---

# 空白文字の扱い

`white-space` は、連続する空白をまとめるか、マークアップの改行を残すか、ブロックの幅に合わせて折り返すかを指定します。住所、詩、コード、ユーザーが入力した文章などに使います。

## 使用例

各サンプルのマークアップでは、改行、余計なスペース、2行目からのインデントが含まれた同じテキストが表示されます。

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

| クラス | スペース | 改行 | 幅による改行 |
|:---|:---|:---|:---|
| `whitespace-normal` | 結合される | スペースになる | あります |
| `wrap-none` | 結合される | スペースになる | なし |
| `pre` | 保存されます | 保存されます | なし |
| `pre-line` | 結合される | 保存されます | あります |
| `pre-wrap` | 保存されます | 保存されます | あります |

コメントや住所など、ユーザーが入力した文章の改行を残すには `pre-line` または `pre-wrap` で表示します。

```html
<p class="pre-line">{{ comment }}</p>
```

## 制限

- `wrap-none` および `pre` は改行されません：長い文字列はブロックを越えます。スクロール `overflow-auto` または切り捨て `truncate` を追加してください。
- テキストの最初の行に含まれるインデントも、 `pre` および `pre-wrap` で保持されます。テキストは行の最初から始めます。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [テキストの折り返し](/ja/utilities/typography/text-wrap/)
- [改行](/ja/utilities/typography/word-break/)
- [テキストの切り詰め](/ja/utilities/typography/text-overflow/)
