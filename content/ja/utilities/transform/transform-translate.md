---
title: "移動"
description: "元のレイアウトを保ち、要素をスケールの値、要素の半分、または要素全体の寸法だけ縦横に移動します。"
---

# 移動

クラス `translate-x-*` および `translate-y-*` は、要素を水平および垂直にシフトさせ、隣接要素には影響を与えません。絶対位置をもつ要素、外傘式パネル、またはマウスオーバー時の小さな反応に使用してください。

## 使用例

### 基本スケール

点線 — 要素の位置にずれがない場所。表記 — クラス。スケール（細かい） — 1px から 1rem まで。

:::example {id="utilities/transform/transform-translate" label="メインスケールにおけるシフト"}
:::

### 半分と全体

`*-half` は要素の幅または高さの半分だけをシフトします。 `*-full` はその全幅をシフトします。

:::example {id="utilities/transform/transform-translate-half" label="半分と全幅のシフト"}
:::

### 拡張スケール

名前に次元トークンが含まれるクラス（`b6`、`c6`、`d0`…）は、トークンの正確な値分だけシフトされます。

:::example {id="utilities/transform/transform-translate-ext" label="拡張スケールによるシフト"}
:::

### ホバー時

プリフィックス `hover:` は、ポインタが要素の上にない限りその要素をスライドさせます。ポインタを合わせたときの負のスライドは `-hover:translate-*` と書きます。サンプルにポインタを合わせてください。スムーズな表示はクラス `transition-transform` で実現します。

:::example {id="utilities/transform/transform-translate-hover" label="マウスオーバー時のシフト"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `translate-x-0` | `--sf-translate-x: var(--sf-a0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-0` | `--sf-translate-y: var(--sf-a0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-0` | `--sf-translate-x: calc(0rem - var(--sf-a0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-0` | `--sf-translate-y: calc(0rem - var(--sf-a0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-1` | `--sf-translate-x: var(--sf-px); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-1` | `--sf-translate-y: var(--sf-px); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-1` | `--sf-translate-x: calc(0rem - var(--sf-px)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-1` | `--sf-translate-y: calc(0rem - var(--sf-px)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-2` | `--sf-translate-x: var(--sf-a2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-2` | `--sf-translate-y: var(--sf-a2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-2` | `--sf-translate-x: calc(0rem - var(--sf-a2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-2` | `--sf-translate-y: calc(0rem - var(--sf-a2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-3` | `--sf-translate-x: var(--sf-a4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-3` | `--sf-translate-y: var(--sf-a4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-3` | `--sf-translate-x: calc(0rem - var(--sf-a4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-3` | `--sf-translate-y: calc(0rem - var(--sf-a4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-4` | `--sf-translate-x: var(--sf-a6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-4` | `--sf-translate-y: var(--sf-a6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-4` | `--sf-translate-x: calc(0rem - var(--sf-a6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-4` | `--sf-translate-y: calc(0rem - var(--sf-a6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-5` | `--sf-translate-x: var(--sf-a8); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-5` | `--sf-translate-y: var(--sf-a8); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-5` | `--sf-translate-x: calc(0rem - var(--sf-a8)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-5` | `--sf-translate-y: calc(0rem - var(--sf-a8)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-6` | `--sf-translate-x: var(--sf-b0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-6` | `--sf-translate-y: var(--sf-b0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-6` | `--sf-translate-x: calc(0rem - var(--sf-b0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-6` | `--sf-translate-y: calc(0rem - var(--sf-b0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-7` | `--sf-translate-x: var(--sf-b2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-7` | `--sf-translate-y: var(--sf-b2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-7` | `--sf-translate-x: calc(0rem - var(--sf-b2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-7` | `--sf-translate-y: calc(0rem - var(--sf-b2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-8` | `--sf-translate-x: var(--sf-b4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-8` | `--sf-translate-y: var(--sf-b4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-8` | `--sf-translate-x: calc(0rem - var(--sf-b4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-8` | `--sf-translate-y: calc(0rem - var(--sf-b4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-9` | `--sf-translate-x: var(--sf-b6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-9` | `--sf-translate-y: var(--sf-b6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-9` | `--sf-translate-x: calc(0rem - var(--sf-b6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-9` | `--sf-translate-y: calc(0rem - var(--sf-b6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-half` | `--sf-translate-x: 50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-half` | `--sf-translate-y: 50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-half` | `--sf-translate-x: -50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-half` | `--sf-translate-y: -50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-full` | `--sf-translate-x: 100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-full` | `--sf-translate-y: 100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-full` | `--sf-translate-x: -100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-full` | `--sf-translate-y: -100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:translate-x-0`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b6` | `1rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b5` | `0.9375rem` |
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

### スケール

| 値 | シフト |
| :--- | :--- |
| `0` … `9` | `0`, 1px, 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px |
| `half` | 50% 自身のサイズ |
| `full` | 100% 自身のサイズ |
| `a0` … `i9` | サイズトークンの値 `--sf-<値>` |

ピクセル単位の値は `1rem = 16px` にて示される。正のクラスは右または下に、マイナスを前に持つクラスは左または上にシフトする： `-translate-x-4`。

### 二つの軸に沿った移動

クラス `x` および `y` は組み合わせられます：それぞれが自分の変数（`--sf-translate-x`、`--sf-translate-y`）を定義し、`transform` はその両方から構成されます。

```html
<div class="absolute inset-center -translate-x-half -translate-y-half">
  親要素の中央に
</div>
```

### スライド式のパネル

`-translate-x-full` 左端にパネルを表示。クラスを削除し、パネルを元の位置に戻す：

```html
<aside class="fixed top-0 inline-start-0 h-full transition-transform -translate-x-full">…</aside>
```

## 制限

- シフトは完全に `transform` を指定します。 `rotate-*`、 `scale-*` または `skew-*` のいずれか1つの要素にのみ、その中で1つのクラスが適用されます。
- トランスフォームはキーボードの配置を変更しません。要素の位置はその場に留まり、シフトされた要素は隣接する要素を覆す可能性があります。
- 物理的方向：`translate-x-*` を右にシフトし、右から左へ書く場合、論理的な位置クラス（`inset-center`、`inline-start-0`）は右端から数えます。上記の中央寄せおよび外傘パネルは左から右へ書く場合向けたものです。
- プレフィックスには `hover:` だけ（負の値には `-hover:`）があります。画面幅のプレフィックスは存在しません。

## 関連項目

- [要素の配置](/ja/utilities/layout/element-position/)
- [回転](/ja/utilities/transform/transform-rotate/)
- [トランジションの対象プロパティ](/ja/utilities/animation/animation-transition-property/)
