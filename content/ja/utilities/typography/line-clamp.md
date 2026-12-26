---
title: "表示する行数の制限"
description: "テキストの表示行数を制限し、最後に見える行の末尾に省略記号を付けます。"
---

# 表示する行数の制限

クラス `line-clamp-*` は1行から6行のテキストを表示し、その他の部分は非表示にし、…（省略記号）で表示します。カードやリストの説明に使用し、各要素の高さが同じになるようにします。

## 使用例

同じテキストで行数が異なる。 `line-clamp-none` で制限を解除します。

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

テキストを含むブロックにクラスを適用します。1行の場合は `truncate`: それは `display` 要素を変更しません。

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">2行以内に収まる商品名です</h3>
  <p class="line-clamp-3 color-on-surface-variant">商品の説明…</p>
</article>
```

## 制限

- クラスが要素 `display: -webkit-box` に適用され、その要素の自身の `display` を置き換えます。フレックスまたはグリッドコンテナーに直接適用しないでください。テキストをラップしてください。
- `line-clamp-none` は `display: block` を設定するもので、要素の元の値とは異なります。
- 隠されたテキストはマークアップに残ります。ページ内の検索やスクリーンリーダーがそのテキストを検出できます。テキスト全体を読めるようにするための方法を提供してください — リンクまたは展開機能です。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [テキストの切り詰め](/ja/utilities/typography/text-overflow/)
- [テキストの折り返し](/ja/utilities/typography/text-wrap/)
