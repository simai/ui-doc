---
title: "区切り線の太さ"
description: "リストや横並びの要素の間に区切り線を引き、線幅を指定します。"
---

# 区切り線の太さ

`divider-y-{n}` と `divider-x-{n}` をコンテナーに指定すると、隣り合う子要素の間に線を引けます。縦に並べた要素には `divider-y-*`、横に並べた要素には `divider-x-*` を使います。リスト、メニュー、ボタン列で各項目に個別の枠線を付けずに済みます。

## 使用例

### 縦に並ぶ要素の間

各リストの下には、コンテナー上の線の太さクラス。色は `divider-outline` で指定されます。

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### 横に並ぶ要素の間

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### 逆順

逆順のコンテナー（`flex-col-reverse`）では、線が正しい側に配置されません。上側の項目の上に不要な線が出現します。 `divider-y-reverse` は、線をポイントの別の側に移動させます。

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## 使い方

### スケール

| クラス | `1rem = 16px`での厚さ |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### 線が付く位置

ラインは、最初の要素を除くすべての表示される子要素のフレームです。上端は `divider-y-*` で、行の開始では `divider-x-*` です。属性 `hidden` で非表示な子要素はスキップされます。 `divider-y-reverse` および `divider-x-reverse` からは、ラインは下端または行の末尾から出現します。

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">プロフィール</li>
  <li class="p-y-2">通知</li>
  <li class="p-y-2">セキュリティ</li>
</ul>
```

### 色と線種

クラスがなければ、線の色はテキストの色になります。線の色は[セパレータの色](/ja/utilities/divider/divider-color/)クラスで、線のスタイルは[セパレータのスタイル](/ja/utilities/divider/divider-style/)で設定します。

各クラスには `divider-` を `divide-` に置き換えた別名があります。例えば `divide-y-1` は `divider-y-1` と同じです。マークアップでは `divider-` を使ってください。

### コアの divider と divider-none クラス

2つのクラスは、別々の太さや色のクラスを持たない間隔を表示・非表示します。スケールクラスと同じく、コンテナーに適用され、最初の要素を除くすべての表示される子要素に作用します。

| クラス | 1つ目のアイテム以降のアイテムのCSS |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider` 領域の境界線に1ピクセルの色を設定します。 `divider-none` ポイントのフレームの厚さを削除し、セパレータを削除します。これらのクラスにはスクリーン幅や状態のプレフィックスはありません。

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">プロフィール</li>
  <li class="p-y-2">通知</li>
</ul>
```

## 制限

- `divider-y-0` および `divider-x-0` でのリリースは、ブラウザーの平均幅（約3px）の線を描くだけで、それを削除しません。単位なしの値はフレームの厚さには適しません。線を削除するには、`divider-none` を設定してください。
- 核のクラス `divider` は、各ポイント（最初のポイントを除く）のすべての側面に 1px の枠を描きます。線の場合は、ポイント間のみを対象に、クラス `divider-y-1` または `divider-x-1`（色クラスを含む）を使用します。
- ラインはその項目のサイズに含まれます。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [区切り線の色](/ja/utilities/divider/divider-color/)
- [区切り線のスタイル](/ja/utilities/divider/divider-style/)
- [区切り線の不透明度](/ja/utilities/divider/divider-opacity/)
- [枠線の太さ](/ja/utilities/border/border-width/)
