---
title: "背景のサイズ"
description: "背景画像で領域を覆う、画像全体を収める、スケール上の幅を指定するなど、拡大縮小の方法を選びます。"
---

# 背景のサイズ

`bg-auto`、`bg-cover`、`bg-contain`、`bg-size-*` は、背景画像をどの大きさで描くか（`background-size`）を設定します。ブロック全体を覆うカバー画像には `bg-cover`、画像全体を見せるには `bg-contain`、タイルやアイコンの幅を指定するには `bg-size-*` を使います。

## 使用例

### キーワード

`bg-auto` 自身のサイズで画像を描きます、`bg-cover` 要素を埋め込み、余分な部分を切り取ります、`bg-contain` 画像を完全に配置し、空の領域を残します。

:::example {id="utilities/background/background-size" label="bg-auto、bg-cover および bg-contain"}
:::

### パーセントとスケール

`bg-size-{パーセント}` は要素幅に対する割合で、`bg-size-{段階}` はサイズスケールで画像の幅を指定します。高さは画像の縦横比に合わせて自動調整されます。

:::example {id="utilities/background/background-size-scale" label="bg-size-25 … bg-size-100, bg-size-e0, bg-size-f0"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `bg-auto` | `background-size: auto` | — |
| `bg-cover` | `background-size: cover` | — |
| `bg-contain` | `background-size: contain` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:bg-auto`。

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

### 選び方

| クラス | 効果 |
| :--- | :--- |
| `bg-auto` | 画像の固有のサイズ — ブラウザーのデフォルト値です |
| `bg-cover` | 要素全体を埋める。画像の端が切り取られます。 |
| `bg-contain` | 画像は完全に表示され、縁に余白が残ります。 |
| `bg-size-0` … `bg-size-100` | 要素の幅のパーセントで指定 |
| `bg-size-a0` … `bg-size-i9` | サイズスケールによる幅 |

### カバー画像

```html
<div class="bg-cover bg-center h-f8"
     style="background-image: url(/images/cover.jpg)"></div>
```

### タイル状のパターン

スケールのサイズは、ファイルのサイズとは関係なくタイルのステップを決定します。

```html
<div class="bg-repeat bg-size-c6" style="background-image: url(/images/tile.svg)"></div>
```

### 画面幅

幅のプレフィックスは指定された幅から広い範囲で動作します: `bg-contain md:bg-cover` は狭い画面では画像を完全に表示し、広い画面ではブロックを埋めます。

## 制限

- `bg-size-*` 1つの値を指定する — 幅。高さはクラスに設定されていない。
- スケール `bg-size-a0` … `bg-size-i9` は `rem` で定義され、ケグの大きさとともに増加します。
- 状態のプレフィックスは存在しません。

## 関連項目

- [背景の位置](/ja/utilities/background/background-position/)
- [背景の繰り返し](/ja/utilities/background/background-repeat/)
- [背景の基準領域](/ja/utilities/background/background-origin/)
