---
title: "高さ"
description: "要素の高さを、サイズスケール、親の高さに対する割合、コンテンツ、またはビューポートの高さに対する割合で指定します。"
---

# 高さ

高さクラスは `height` を定義します。要素に特定の高さが必要なときに使用します。正確なサイズスケール、親要素の指定された高さの割合、コンテンツによる高さ、またはビューの高さに応じて設定できます。

## 使用例

### サイズスケール

クラス `h-a0` … `h-i9` はサイズスケールから値を取得します。文字はグループ、数字はそのグループ内のステップを表します。各カラムの下には、そのカラムの高さを定義するクラスがあります。

:::example {id="utilities/sizes/height" label="サイズスケールの高さ"}
:::

### 親要素に対する割合

分数は親要素の高さの割合です。親要素に高さが設定されているときのみ効果があります。点線の枠では `h-f0` です。

:::example {id="utilities/sizes/height-fractions" label="親要素の高さの割合"}
:::

### コンテンツに合わせる

フレックスレイアウトでは、 `h-auto` の要素は レイアウトの高さに拡大されます。 `h-fit`、 `h-min`、 `h-max` は 内容の高さに合わせて設定され、要素は拡大されません。

:::example {id="utilities/sizes/height-content" label="h-auto です、h-fit です、h-min です、h-max です"}
:::

### ビューポートに対する割合

`h-screen-1/4` … `h-screen-3/4` — ビューの高さの割合。ビューの高さを変更すると、カラムの高さもそれに合わせて変更されます。

:::example {id="utilities/sizes/height-screen" label="ウィンドウの高さの割合"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：幅 `md` ではバーが上に移動し、幅 `xl` ではさらに上に移動します。

:::example {id="utilities/sizes/height-responsive" label="画面幅に応じた高さ"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{値}` | `height: var(--sf-viewport-height-{値})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{値}` | `height: -webkit-{値}-content; height: -moz-{値}-content; height: {値}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{値}` | `height: var(--sf-{値})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:h-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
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

## 使い方

### 値の選び方

- インターフェイス要素の正確な高さ——ポール、アイコン、プレビュー——は、サイズスケールクラス、たとえば `h-d6` です。ステップ値は、ページ [サイズスケール](/ja/guide/size-and-type/scales/#基本単位とプリミティブのスケール) で確認できます。
- 指定された高さのブロック内の高さは、 `h-1/2` … `h-5/6` または `h-full` のいずれかです。
- コンテンツによる高さ — `h-auto`、デフォルト値。 `h-fit`、`h-min`、`h-max` は、高さが別に伸びる場面、つまりフレックスやグリッドレイアウトの場面で使用します。
- `h-min` および `h-max` — は ほんとうの名前。`h-content-min` および `h-content-max` は おなじ値をもつ。

```html
<div class="h-f0">
  <div class="h-1/2">親要素の高さの半分</div>
</div>
```

### ビューポートの高さ

`h-screen` はビューの高さ（`100vh`）に等しく、`h-screen-1/2` および他の部分はこの高さの一部です。モバイルブラウザーでは、アドレスバーが表示または非表示になるときにビューの高さが変化します。`h-screen-small`、`h-screen-large` および `h-screen-dynamic` はそれぞれ、小さい、大きい、および現在のビューの高さ（`svh`、`lvh`、`dvh`）をテーマ変数から取得します。これらの単位をサポートしないブラウザーでは、値はビューの高さになります。

```html
<section class="h-screen-dynamic">最初のスクリーン</section>
```

ウィンドウの上にコンテンツが表示される可能性がある場合は、高さではなく最小高さを設定してください — [`min-h-screen`](/ja/utilities/sizes/min-height/)

### 画面幅に応じた高さ

```html
<div class="h-d6 md:h-e6">バナー</div>
```

## 制限

- 親の高さが指定されていない場合、親の割合（`h-1/2`, `h-full`）は効果を発揮しません。その際、要素はコンテンツに応じて高さを取得します。
- 高さは内部のマージンと境界線を含みます: フレームワークはすべての要素に `box-sizing: border-box` です。
- 指定された高さを超えたコンテンツは要素を越えます。スクロールまたは切り捨てたい場合、[オーバーフロー](/ja/utilities/layout/overflow/)クラスを追加してください。
- このファミリーにはステートプレフィックスや負の値は存在しません。

## 関連項目

- [最小の高さ](/ja/utilities/sizes/min-height/)
- [最大の高さ](/ja/utilities/sizes/max-height/)
- [幅](/ja/utilities/sizes/width/)
- [サイズスケール](/ja/guide/size-and-type/scales/#基本単位とプリミティブのスケール)
- [要素のオーバーフロー](/ja/utilities/layout/overflow/)
