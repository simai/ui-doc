---
title: "テキストの切り詰め"
description: "一行に収まらないテキストに省略記号を付けるか、ブロックの端で切り取ります。"
---

# テキストの切り詰め

クラスは、ブロック内に収まらないテキストの終端をどのように表示するかを定義します。複数の文字列を1行に表示する際には、ファイル名や住所、名前などに `truncate` を使用します。

## 使用例

`truncate` はすべてを一括して実行します。`t-ellipsis` および `t-clip` は `overflow-hidden` と改行禁止 `wrap-none` と共に動作します。

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

`truncate` — ページ遷移の禁止、不要な部分の非表示、および一つのクラス内で省略記号の使用

```html
<p class="truncate">とても長い名前の報告書ファイル.xlsx</p>
```

`t-ellipsis` および `t-clip` は、のみ `text-overflow` を定義します。コンポーネントの他のクラスまたはスタイルが、オーバーフローおよびキャリーをすでに定義している場合に使用してください。

フレックスコンテナー内の要素は、デフォルトでそのコンテンツよりも小さいサイズに収縮せず、切り捨ても発生しません。その要素に `min-w-0`:

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">とても長い名前の報告書ファイル.xlsx</span>
</div>
```

## 制限

- 省略記号は一行の末尾だけに付きます。複数行を制限する場合は `line-clamp-*` を使います。
- 見えないが、構造内に残ります。読者に完全な値が必要な場合、ヒントまたは別ページで表示してください。
- このクラス群には画面幅や状態の接頭辞がありません。

## 関連項目

- [表示する行数の制限](/ja/utilities/typography/line-clamp/)
- [空白文字の扱い](/ja/utilities/typography/white-space/)
- [要素のオーバーフロー](/ja/utilities/layout/overflow/)
