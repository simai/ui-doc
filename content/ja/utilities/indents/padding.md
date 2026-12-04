---
title: "パディング"
description: "要素の端と内容との間の余白を、全方向、一辺、または軸ごとに指定します。"
---

# パディング

クラス `p-*` は性質 `padding` を定義します — 要素のコンテンツと境界間のスペースです。背景とボーダーはこの領域を含みます。カルテ、ボタン、セル、または境界までスペースが必要なブロック要素に使用してください。

## 使用例

### 余白のスケール

点線の枠 — クラスを持つ要素です。濃い背景 — その中身です。それらの間に見える明るい帯 — 内部のマージンです。

:::example {id="utilities/indents/padding" label="p-0 … p-4"}
:::

### 一辺または一軸

`p-top-*` および `p-bottom-*` は上と下のマージンを指定します。`p-inline-start-*` および `p-inline-end-*` は行の先頭と末尾を指定します。`p-x-*` および `p-y-*` は、行またはブロックの軸の両側にすぐに適用されます。

:::example {id="utilities/indents/padding-sides" label="辺と軸"}
:::

### 行頭と行末

側面 `inline-start` および `inline-end` はテキストの方向に従い、 `dir="rtl"` のときには行の右端から始まり、余白もその場所に移動します。

:::example {id="utilities/indents/padding-direction" label="p-inline-start LTR および RTL において"}
:::

### 固定スケール

形式 `p-a4`、`p-c4` のクラスは、スケール `--sf-a0` … `--sf-i9` からサイズを取得し、画面幅の変更に応じて変更されません。

:::example {id="utilities/indents/padding-ext" label="p-a4 … p-d0"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅から広い範囲で動作します。表示ウィンドウの幅を変更してください：幅 `md` から内側のマージンが広がります。

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `p-{値}` | `padding: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{値}` | `padding-top: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{値}` | `padding-inline-end: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{値}` | `padding-bottom: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{値}` | `padding-inline-start: var(--sf-space-{値}); padding-inline-end: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{値}` | `padding-top: var(--sf-space-{値}); padding-bottom: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{値}` | `padding-inline-start: var(--sf-space-{値})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:p-0`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 幅 lg 以上： var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 幅 lg 以上： var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 幅 lg 以上： 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 幅 lg 以上： var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 幅 lg 以上： var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 幅 lg 以上： var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 幅 lg 以上： var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 幅 lg 以上： var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 幅 lg 以上： var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 幅 lg 以上： var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 幅 lg 以上： var(--sf-e0)` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

CSSのクラス名にスラッシュを含む場合、スラッシュは次の通りにエスケープされます: `var(--sf-space-1\/4)`。

## 使い方

### スケールの選び方

メインスケール `p-0` … `p-8` はトークン `--sf-space-*` を読み取ります。これらは `m-*`、 `gap-*` および `space-*` と一致し、幅 `lg` から成長します。狭い画面ではステップが一部重複しています： `1/3` と `1/2`、 `2` と `3`、 `5` と `6` は同じ余白を提供します。

固定スケール（`p-a0` … `p-i9`）は、間隔が同じスケールのサイズと一致し、画面幅の変化に応じて変更されない場合に使用します。`p-{サイズ}` と四辺のクラスがありますが、軸方向のクラス（`p-x-*` および `p-y-*`）は存在しません。

### 辺の指定

左と右のマージンには `inline-start`、`inline-end`、または `p-x-*` を使用してください。その結果、右から左へ書かれる言語でも、修正なしで表示が正常になります。

```html
<div class="p-2">カード</div>
<button type="button" class="p-x-3 p-y-1">ボタン</button>
<div class="p-top-4 p-inline-end-1/2">異なる側面</div>
<div class="p-e2">固定スケールの余白</div>
```

### 画面幅に応じた余白

```html
<section class="p-2 md:p-4">
  狭い画面では密に、md幅では広く
</section>
```

## 制限

- 負の内部マージンは存在しません：値 `padding` は零を下回ることはできません。
- ステートのプレフィックスは存在しません： `hover:p-1` およびそのようなクラスは存在しません。

## 関連項目

- [マージン](/ja/utilities/indents/margin/)
- [間隔](/ja/utilities/indents/space/)
