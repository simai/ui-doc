---
title: "最大幅"
description: "要素の最大幅を、サイズスケール、画面幅、行の文字数、または親の幅で指定します。"
---

# 最大幅

最大幅クラスは、プロパティ `max-width`: 要素はすでに設定されているかもしれませんが、指定された値を超えてはなりません。幅の大きい画面でブロックの幅を制限したり、テキストの読みやすさを確保したり、親要素の幅に合わせた画像の幅を制限するために使用します。

## 使用例

### サイズスケール

クラス `max-w-a0` … `max-w-i9` はサイズスケールからの極限を取得します。ポールはすべての幅を占めようとする（`w-full`）が、極限で停止し、幅がカラムを越えるポールはそのカラムの全幅を占めます。

:::example {id="utilities/sizes/max-width" label="サイズスケールの上限"}
:::

### ブレークポイント名で指定する上限

`max-w-sm` … `max-w-xxl` — スクリーン幅に基づく境界値。境界値がカラムより広い帯は、そのカラムの全幅を占めます。表示ウィンドウの幅を変更して、その違いを確認してください。

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### 行の長さ

`max-w-prose` 読みやすさに適した長さのテキストを制限します。 `max-w-none` 制限を解除します。

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose と max-w-none"}
:::

### 親要素の幅とコンテンツ幅

点線の枠線 — 親要素。 `max-w-full` 要素は指定された幅で親要素を超えません。 `max-w-min` はブロックを最も長い単語にまで狭め、 `max-w-fit` はテキストの長さまで狭めます。

:::example {id="utilities/sizes/max-width-content" label="max-w-full、max-w-min および max-w-fit"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：窄い画面ではバーが全幅に拡大され、幅 `md` からでは幅が制限されます。

:::example {id="utilities/sizes/max-width-responsive" label="画面幅に応じた上限"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{値}` | `max-width: var(--sf-measure-{値})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{値}` | `max-width: var(--sf-{値})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:max-w-full`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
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
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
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

- 広い画面で必要以上に広げたくないフォーム、カード、ダイアログには、`w-full` と最大幅を組み合わせます。サイズスケールを使う場合は `max-w-h0`、ブレークポイント名を使う場合は `max-w-md` などが選べます。
- 記事のテキスト — `max-w-prose`.
- 画像や他の自身の幅を持つ要素 — `max-w-full`、親要素と共に幅を縮小します。
- `max-w-none` リサイズの上限を削除します。たとえば、幅の大きい画面で使用します。

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### ブロックを中央に配置する

水平方向の自動外側マージンを追加することで、制限されたブロックを中央に配置できます。

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### 画面幅に応じた上限

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## 制限

- `max-w-sm` ～ `max-w-xxl` の上限はリリースの CSS でピクセル値として固定されています。テーマを切り替えても変わりません。
- `max-w-screen` は、表示ウィンドウの幅に垂直スクリーンスクロールバーを含めた値です。
- 幅よりも幅が強い： `w-full max-w-f6` 要素は `max-w-f6` 以下である。最小幅は制限より強い。
- このファミリーにはステートプレフィックスや負の値は存在しません。

## 関連項目

- [幅](/ja/utilities/sizes/width/)
- [最小幅](/ja/utilities/sizes/min-width/)
- [コンテナー](/ja/utilities/layout/container/)
- [コンテナーの最大サイズ](/ja/utilities/layout/max-container/)
- [サイズスケール](/ja/guide/size-and-type/scales/#基本単位とプリミティブのスケール)
