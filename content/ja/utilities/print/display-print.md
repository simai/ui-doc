---
title: "印刷時の表示形式"
description: "画面では要素を隠し、印刷する場合だけ表示します。"
---

# 印刷時の表示形式

`print-{値}` は画面では要素を隠し（`display: none`）、印刷時だけ指定した `display` の値を適用します。ページの URL、発行者情報、キャプション欄など、印刷物にだけ必要な内容に使います。

## 使用例

### 印刷時だけ表示する

画面上の枠には説明などが表示されます。印刷プレビューを開くと（`Ctrl`+`P` または `Cmd`+`P`）、`print-hidden` の説明が消え、`print-block`、`print-inline`、`print-flex`、`print-table` を指定した要素が現れます。

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `print-visible` | 印刷時：`visibility: visible` | — |
| `print-hidden` | 印刷時：`display: none` | — |
| `print-invisible` | 印刷時：`visibility: hidden` | — |
| `print-only` | 画面上：`display: none` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 値の選び方

`print-` に続く値が印刷時の `display` になります。ブロックには `print-block`、行内要素には `print-inline` または `print-inline-block`、要素を並べるには `print-flex` または `print-inline-flex`、表形式には `print-table` を使います。

```html
<footer class="print-block">この文書の印刷元：example.com</footer>

<p>ページの URL<span class="print-inline">: https://example.com/order/42</span></p>
```

### 印刷時に隠す

同じクラス群の `print-visible`、`print-invisible`、`print-visible-none` は印刷時にだけ `visibility` を変更し、画面上の表示には影響しません。詳しくは[印刷時の表示と非表示](/ja/utilities/print/display-visibility/)を参照してください。

```html
<nav class="print-hidden">サイトメニュー</nav>
```

## 制限

- これらの表示形式を指定すると、画面上では常に要素が隠れます。画面と印刷の両方で要素を表示し、印刷時だけ `display` を変える用途には使用できません。
- 印刷時に要素をレイアウトから取り除くには `print-hidden`、元の位置に空白を残すには `print-invisible` を使います。
- 画面上で非表示の内容はスクリーンリーダーでも読み取れません。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [印刷時の表示と非表示](/ja/utilities/print/display-visibility/)
- [要素の表示形式](/ja/utilities/layout/display/)
- [要素の前の区切り](/ja/utilities/layout-break/break-before/)
