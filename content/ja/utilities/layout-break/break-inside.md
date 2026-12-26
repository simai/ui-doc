---
title: "要素内の区切り"
description: "一つの要素を複数の段やページに分割してよいかを指定します。"
---

# 要素内の区切り

クラス `break-inside-*` は性質 `break-inside` を定義します：要素をコラムまたはページ間で分割するかどうかを許可または禁止します。カード、テーブル、マルチコラムブロック内の図などに適用し、印刷時にもブロックが一体として残るようにします。([`layout-col-*`](/ja/utilities/layout-break/column/))

## 使用例

### カードを分割しない

クラスを付けない場合、背の高い 2 枚目のカードは段をまたいで分割されます。`break-inside-avoid` または `break-inside-avoid-column` を指定すると、カード全体が次の段に移ります。

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid と break-inside-avoid-column"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:break-inside-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 値の選び方

- `break-inside-avoid` — 要素をカラムまたはページ間で分割しないでください。
- `break-inside-avoid-column` — コลム間で分割しないでください。印刷時にページが要素を切ることもあります。
- `break-inside-avoid-page` — ページ印刷時にページ間で分割しない。コラム内で要素が切断される可能性がある。
- `break-inside-auto` — ブラウザー側の解決策。クラスが存在しない場合、その要素はこう動作する。

### 段組みで並べたカード

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">カード1</article>
  <article class="break-inside-avoid">カード2</article>
  <article class="break-inside-avoid">カード3</article>
</div>
```

### 印刷時のテーブル

```html
<table class="break-inside-avoid-page">
  <!-- テーブルの行 -->
</table>
```

## 制限

- クラスは、マルチカラムブロック内または印刷時にのみ機能します。
- 切断禁止 — ブラウザーへの要請：要素がコラムまたはページの上に位置していても、必ず切断されます。
- 状態のプレフィックスは存在しません。

## 関連項目

- [要素の前の区切り](/ja/utilities/layout-break/break-before/)
- [要素の後の区切り](/ja/utilities/layout-break/break-after/)
- [段組み](/ja/utilities/layout-break/column/)
