---
title: "最大の高さ"
description: "要素の最大の高さを、サイズスケール、親の高さ、ビューポートの高さ、またはコンテンツの高さで指定します。"
---

# 最大の高さ

最大高さクラスは、プロパティ `max-height`: 要素はコンテンツに応じて拡大しますが、指定された値を超えてはなりません。スクロール可能なリスト、パネル、ドロップダウンメニューなど、境界を超えないように使うことを推奨します。

## 使用例

### サイズスケール

クラス `max-h-a0` … `max-h-i9` はサイズスケールからの極限を取得します。上限を超える項目はスクロールされます——そのために隣に `overflow-auto` があります。

:::example {id="utilities/sizes/max-height" label="サイズスケールの上限"}
:::

### 親要素の高さとゼロ

点線の枠線 — 親要素の高さが `h-e6`。制限なしのリストは親要素を超え、 `max-h-full` ではその中でスクロールされる。 `max-h-0` と `overflow-hidden` はコンテンツを完全に非表示にする。

:::example {id="utilities/sizes/max-height-full" label="max-h-full と max-h-0"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上で動作します。表示ウィンドウの幅を変更してください：幅 `md` 以上になるとリストが上に移動します。

:::example {id="utilities/sizes/max-height-responsive" label="画面幅に応じた上限"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `max-h-full` | `max-height: 100%` | — |
| `max-h-screen` | `max-height: 100vh` | — |
| `max-h-min` | `max-height: -webkit-min-content; max-height: -moz-min-content; max-height: min-content` | — |
| `max-h-max` | `max-height: -webkit-max-content; max-height: -moz-max-content; max-height: max-content` | — |
| `max-h-fit` | `max-height: -webkit-fit-content; max-height: -moz-fit-content; max-height: fit-content` | — |
| `max-h-px` | `max-height: 1px` | — |
| `max-h-0` | `max-height: 0` | — |
| `max-h-{値}` | `max-height: var(--sf-{値})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:max-h-full`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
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

- スクロール可能なリストまたはパネル — サイズスケールの端点と共に `overflow-auto`。
- 親要素内のブロックで指定された高さ — `max-h-full`.
- ウィンドウより高いことのないブロック、たとえばダイアログのコンテンツ — `max-h-screen`。
- `max-h-min`、`max-h-max`、および`max-h-fit`はコンテンツの高さで制限されます。高さがその他の場合に伸びる場面では、たとえばフレックスやグリッドレイアウトにおいてです。
- `max-h-px` および `max-h-0` は要素を1ピクセルおよび0ピクセルに縮小します。

```html
<ul class="max-h-f0 overflow-auto">
  <li>…</li>
</ul>

<div class="max-h-screen overflow-auto">ディアログの内容</div>
```

### 画面幅に応じた上限

```html
<div class="max-h-e0 md:max-h-f0 overflow-auto">…</div>
```

## 制限

- 上限は自らスクロールしたり、コンテンツを切り詰めるような動作をしません。[overflow](/ja/utilities/layout/overflow/)クラスが指定されていない場合、コンテンツは要素を越えて表示されます。
- `max-h-full` 親要素の高さが設定されていない場合に効果はありません。
- `max-h-screen` — ウィンドウの高さ（`100vh`）。モバイルブラウザーでは、アドレスバーが表示されている間、見える領域よりも高い場合があります。
- 最小高さは上限を上回ります。
- このファミリーにはステートプレフィックスや負の値は存在しません。

## 関連項目

- [高さ](/ja/utilities/sizes/height/)
- [最小の高さ](/ja/utilities/sizes/min-height/)
- [要素のオーバーフロー](/ja/utilities/layout/overflow/)
- [サイズスケール](/ja/guide/size-and-type/scales/#基本単位とプリミティブのスケール)
