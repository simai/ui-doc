---
title: "幅"
description: "要素の幅を、サイズスケール、親要素に対する分数やパーセント、内容の幅、またはビューポートの幅で指定します。"
---

# 幅

幅クラスは `width` を設定します。要素に特定の幅が必要なときに使用します。正確なサイズスケール、親要素の割合、コンテンツによる幅、またはビューの幅を指定できます。

## 使用例

### サイズスケール

クラス `w-a0` … `w-i9` はサイズスケールから値を取得します。文字はグループ、数字はそのグループ内のステップを表します。各バーの上には、そのバーの幅を定義するクラスが表示されます。

:::example {id="utilities/sizes/width" label="サイズスケールの幅"}
:::

### 親要素に対する割合

分数は親要素の幅の部分として定義される：5分の1、6分の1および12分の1の部分はカラムの並びに加算される。

:::example {id="utilities/sizes/width-fractions" label="親要素の幅の割合"}
:::

### パーセント

`w-1` … `w-99` は親要素のパーセントで幅を指定し、1パーセントごとにステップをとります。

:::example {id="utilities/sizes/width-percent" label="パーセント単位の幅"}
:::

### コンテンツに合わせる

点線の枠 — 親要素。 `w-auto` はその幅をすべて占めます。 `w-fit` と `w-max` はテキストの長さに等しく、 `w-min` は最も長い単語の長さに等しいです。

:::example {id="utilities/sizes/width-content" label="w-auto、w-fit、w-min および w-max"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：窄い画面ではバーが全幅になります。幅 `md` から半分、幅 `xl` から三分之一になります。

:::example {id="utilities/sizes/width-responsive" label="画面幅に応じた幅"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{値}` | `width: var(--sf-viewport-width-{値})` | `small`, `large`, `dynamic` |
| `w-{値}` | `width: -webkit-{値}-content; width: -moz-{値}-content; width: {値}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{値}` | `width: var(--sf-measure-{値})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{値}` | `width: var(--sf-{値})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:w-auto`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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

- インターフェイス要素の正確な幅 — イコン、アバター、フィールド、固定幅のカラム — サイズスケールのクラス、たとえば `w-e8`。 ステップ値は、ページ [サイズスケール](/ja/guide/size-and-type/scales/#基本単位とプリミティブのスケール) で確認できます。
- 行内のカラム — フラクション: `w-1/2`, `w-1/3`, `w-3/12`。 `w-1/1` および `w-full` は同じ値をもつ。
- 任意のパーセント — `w-1` … `w-99`。全体の幅に — `w-full`。
- テキストによる幅 — `w-fit`: 要素はコンテンツよりも広く、親要素よりも広くならない。 `w-max` はテキストを1行で表示し、テキストが長い場合、親要素を越える。
- `w-auto` はデフォルトの幅を返します。たとえば、幅の小さい画面での値を上書きします。

```html
<div class="flex">
  <aside class="w-3/12">メニュー</aside>
  <main class="w-9/12">コンテンツ</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### ビューポートの幅

`w-screen` はビューの幅です。`w-screen-small`、`w-screen-large`、`w-screen-dynamic` はテーマ変数（`svw`、`lvw`、`dvw`）から小さい、大きい、および現在のビューの幅を取得します。これらの単位をサポートしないブラウザーでは、値はビューの幅になります。

### 画面幅に応じた幅

基本クラスは狭い画面で幅を定義し、プレフィックス付きクラスはその幅以上の幅を定義します。

```html
<div class="w-full md:w-1/2 xl:w-1/3">カード</div>
```

## 制限

- 幅は内側のマージンおよびフレームを含みます: Framework はすべての要素に `box-sizing: border-box` を設定します。
- 割合とパーセントは親要素の幅に基づいて計算されます。行要素の場合、幅は適用されません — その要素をブロック要素に変更してください。たとえば、クラス `inline-block` を使用してください。
- 垂直スクリーンポールを持つウィンドウ内で、ページ領域よりも幅が広く、水平スクロールを提供します。`w-screen`
- このファミリーにはステートプレフィックスや負の値は存在しません。

## 関連項目

- [最小幅](/ja/utilities/sizes/min-width/)
- [最大幅](/ja/utilities/sizes/max-width/)
- [高さ](/ja/utilities/sizes/height/)
- [サイズスケール](/ja/guide/size-and-type/scales/#基本単位とプリミティブのスケール)
- [要素の表示形式](/ja/utilities/layout/display/)
