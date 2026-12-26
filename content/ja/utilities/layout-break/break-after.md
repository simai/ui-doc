---
title: "要素の後の区切り"
description: "要素の直後で新しい段またはページを開始するかどうかを指定します。"
---

# 要素の後の区切り

クラス `break-after-*` は性質 `break-after` を定義します：要素の直後にコロンまたはページの切断を許可、禁止、または要求します。マルチカラムブロック（[`layout-col-*`](/ja/utilities/layout-break/column/)）で使用し、印刷時にセクションがコロンまたはページの終わりに来る必要がある場合に適用します。

## 使用例

### 改段

左カラムは自動で埋まります。要素2の後に `break-after-column` が配置され、要素3は2つ目のカラムを開始します。

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:break-after-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 段組み

`break-after-column` 要素の後に列を終了します：次の要素は新しい列を開始します。現在の列に余白がある場合でも、新しい列に移行します。

```html
<div class="layout-col-2">
  <section class="break-after-column">最初の部分</section>
  <section>2つ目の部分 — 新しいカラムの追加</section>
</div>
```

### 印刷

`break-after-page` は要素の後で改ページします。両面印刷の場合、`break-after-left` と `break-after-right` は次が左ページまたは右ページになるよう、一つまたは二つのページ区切りを挿入します。`break-after-all` は段とページなど、入れ子になった領域をまとめて区切ります。印刷プレビューで確認できます。

```html
<section class="break-after-page">第1章</section>
<section>2章 — 新しいページから</section>
```

### 分割を防ぐ

`break-after-avoid` 要素の後に列やページを分割しないでください — たとえば、見出しの後にテキストが残らないようにします。 `break-after-avoid-page` ページの分割だけを禁止します。 `break-after-auto` ブラウザーに解決を返します。

```html
<h2 class="break-after-avoid">セクションの見出し</h2>
<p>セクションの最初の段落</p>
```

## 制限

- クラスは、マルチカラムブロック内または印刷時にのみ効果があります。フレックスおよびグリッドコンテナー内では改行がありません。
- 断りの禁止 — ブラウザーに求めること：要素が収まらない場合でも、断りが発生する。ブラウザーでのカラムサポートは `avoid` 未整備です。
- 状態のプレフィックスは存在しません。

## 関連項目

- [要素の前の区切り](/ja/utilities/layout-break/break-before/)
- [要素内の区切り](/ja/utilities/layout-break/break-inside/)
- [段組み](/ja/utilities/layout-break/column/)
- [印刷時の表示形式](/ja/utilities/print/display-print/)
