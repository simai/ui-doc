---
title: "要素の前の区切り"
description: "要素の直前で新しい段またはページを開始するかどうかを指定します。"
---

# 要素の前の区切り

クラス `break-before-*` は性質 `break-before` を定義します：要素の前にコロンクの断絶またはページの断絶を許容、禁止、または要求します。マルチカラムブロック（[`layout-col-*`](/ja/utilities/layout-break/column/)）で使用し、印刷時に新しいコロンまたはページの開始が必要な場合に適用します。

## 使用例

### 改段

左側のカラムは自動で埋まります。右側の要素2には `break-before-column` が配置され、それからすべての次の要素とともに2番目のカラムが開始されます。

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:break-before-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 段組み

`break-before-column` 前のセルに残りスペースがある場合でも、要素で新しい列を開始します。

```html
<div class="layout-col-2">
  <section>最初の部分</section>
  <section class="break-before-column">2つ目の部分 — 新しいカラムの追加</section>
</div>
```

### 印刷

`break-before-page` は要素を新しいページから始めます。両面印刷の場合、`break-before-left` と `break-before-right` は要素が左ページまたは右ページから始まるよう、一つまたは二つのページ区切りを挿入します。`break-before-all` は段とページなど、入れ子になった領域をまとめて区切ります。印刷プレビューで確認できます。

```html
<section>第1章</section>
<section class="break-before-page">2章 — 新しいページから</section>
```

### 分割を防ぐ

`break-before-avoid` 要素の前に列やページを分割しないでください — たとえば、図の表記の前に。 `break-before-avoid-page` ページの分割だけを禁止します。 `break-before-auto` ブラウザーに解決を返します。

```html
<figure>
  <img src="chart.png" alt="スケジュール">
  <figcaption class="break-before-avoid">グラフのキャプション</figcaption>
</figure>
```

## 制限

- クラスは、マルチカラムブロック内または印刷時にのみ効果があります。フレックスおよびグリッドコンテナー内では改行がありません。
- 断りの禁止 — ブラウザーに求めること：要素が収まらない場合でも、断りが発生する。ブラウザーでのカラムサポートは `avoid` 未整備です。
- 状態のプレフィックスは存在しません。

## 関連項目

- [要素の後の区切り](/ja/utilities/layout-break/break-after/)
- [要素内の区切り](/ja/utilities/layout-break/break-inside/)
- [段組み](/ja/utilities/layout-break/column/)
- [印刷時の表示形式](/ja/utilities/print/display-print/)
