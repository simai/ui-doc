---
title: "マージン"
description: "要素の外側の余白を、全方向、一辺、または軸ごとに指定します。負の値と自動マージンも使えます。"
---

# マージン

クラス `m-*` は性質 `margin` を定義します — 要素の外側の空間で、隣接要素および親要素の境界を押し外します。これらを使用して、ブロックを環境から離し、 `auto` で要素を境界に押し付けるか、負のマージンでずらすことができます。

## 使用例

### 余白のスケール

濃いブロックは点線の枠内にあり、それらの間の明るい帯は外側のマージンです。サンプルの上に表示されるラベルは、濃いブロックのクラスです。

:::example {id="utilities/indents/margin" label="m-0 … m-4"}
:::

### 一辺または一軸

`m-top-*` および `m-bottom-*` は上と下のマージンを指定します。`m-inline-start-*` および `m-inline-end-*` は行の先頭と末尾を指定します。`m-inline-*` および `m-block-*` は、行またはブロックの軸の両側にすぐに適用されます。

:::example {id="utilities/indents/margin-sides" label="辺と軸"}
:::

### 行頭と行末

側面 `inline-start` および `inline-end` はテキストの方向に従い、 `dir="rtl"` のときには行の右端から始まり、余白もその場所に移動します。

:::example {id="utilities/indents/margin-direction" label="m-inline-start LTR および RTL において"}
:::

### 負のマージン

マイナスが前にあるクラスは、要素を隣接ブロックまたは親要素の端へ外へ引っ張ります。

:::example {id="utilities/indents/margin-negative" label="-m-top-3 および -m-inline-start-3"}
:::

### 自動マージン

`auto` は自身の側のすべての余白を取得します：指定された幅のブロックを中央に配置するか、フレックス・コンテナー内の要素を遠い端に押し付けます。

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto, m-top-auto"}
:::

### 固定スケール

形式 `m-a4`、`m-c4` のクラスは、スケール `--sf-a0` … `--sf-i9` からサイズを取得し、画面幅の変更に応じて変更されません。

:::example {id="utilities/indents/margin-ext" label="m-a4 … m-d0"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅から広い範囲で動作します。表示ウィンドウの幅を変更してください：幅 `md` から外周のマージンが広がります。

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `m-{値}` | `margin: var(--sf-space-{値})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{値}` | `margin-top: var(--sf-space-{値})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{値}` | `margin-inline-end: var(--sf-space-{値})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{値}` | `margin-bottom: var(--sf-space-{値})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{値}` | `margin-inline-start: var(--sf-space-{値})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{値}` | `margin-left: var(--sf-space-{値}); margin-right: var(--sf-space-{値}); margin-inline: var(--sf-space-{値})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{値}` | `margin-top: var(--sf-space-{値}); margin-bottom: var(--sf-space-{値}); margin-block: var(--sf-space-{値})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{値}` | `margin: calc(0rem - var(--sf-space-{値}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{値}` | `margin-top: calc(0rem - var(--sf-space-{値}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{値}` | `margin-inline-end: calc(0rem - var(--sf-space-{値}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{値}` | `margin-bottom: calc(0rem - var(--sf-space-{値}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{値}` | `margin-inline-start: calc(0rem - var(--sf-space-{値}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{値}` | `margin-left: calc(0rem - var(--sf-space-{値})); margin-right: calc(0rem - var(--sf-space-{値})); margin-inline: calc(0rem - var(--sf-space-{値}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{値}` | `margin-top: calc(0rem - var(--sf-space-{値})); margin-bottom: calc(0rem - var(--sf-space-{値})); margin-block: calc(0rem - var(--sf-space-{値}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:m-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-space-auto` | `auto` |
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

メインスケール `m-0` … `m-8` はトークン `--sf-space-*` を読み取ります。これらは `p-*`、 `gap-*` および `space-*` と整合しており、幅 `lg` から拡大されるため、幅の大きい画面ではプリフィックスなしでより多くの余白を獲得します。狭い画面でのスケールのステップは部分的に一致しています： `1/3` と `1/2`、 `2` と `3`、 `5` と `6` は同じ余白を提供します。

固定スケール（`m-a0` … `m-i9`）は、そのスケールのサイズ（幅、高さ、または半径）に合わせたマージンが必要な場合に使用します。画面の幅が変化してもそのサイズは変更されません。すべての方向と負のバリエーションが用意されていますが、軸方向のクラス `m-inline-*` および `m-block-*` は存在しません。

### 辺の指定

左・右のマージンには `inline-start` と `inline-end` を使用してください。物理的な側面ではなく、そのようにすることで、右から左へ書かれる言語でも修正なしにレイアウトが動作します。

```html
<div class="m-bottom-3">下に余白を持つ段落</div>
<span class="m-inline-start-1">テキストの後にアイコン</span>
<section class="m-block-4">上・下にマージンがあるセクション</section>
```

### 中央揃えと端寄せ

```html
<div class="w-f4 m-inline-auto">ブロックを中央に配置する</div>

<div class="flex gap-1">
  <a href="#">セクション</a>
  <a href="#">セクション</a>
  <button type="button" class="m-inline-start-auto">ログイン</button>
</div>
```

### 負のマージン

負のマージンは親要素の内側マージンを引きずり、たとえばカード内の画像を全幅に拡大したり、要素同士を重ねたりします。幅のプレフィックスはマイナスの前に配置されます: `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>カードのテキスト</p>
</div>
```

## 制限

- クラス `-m-auto`、`-m-top-auto`、`-m-inline-auto` およびその他の負の値 `auto` は CSS に存在しますが、その値は無効であり、ブラウザーは宣言を無視します。結果として、マージンはゼロになります。これらを使用しないでください。
- 隣接するブロックの垂直間隔は、通常のフローでは結合されます。その間の間隔は、2つの間隔のうち大きい方になります。フレックスやグリッドコンテナーでは、間隔は結合されません。
- ステートのプレフィックスは存在しません： `hover:m-1` およびそのようなクラスは存在しません。

## 関連項目

- [パディング](/ja/utilities/indents/padding/)
- [間隔](/ja/utilities/indents/space/)
- [要素の表示形式](/ja/utilities/layout/display/)
