---
title: "背景グラデーション"
description: "gr1-、gr2-、gr3- クラスでグラデーションの各ストップにテーマの色を割り当てます。"
---

# 背景グラデーション

クラス `gr1-*`、`gr2-*`、`gr3-*` は背景グラデーションの1つ目、2つ目、3つ目の色を定義します。グラデーションはクラス `gr-line-*`、`gr-radial-*`、`gr-conic-*`、または`bg-gradient-to-*` で描かれます。テーマの役割から色が導かれる必要がある場合にこれらのクラスを使用します。

## 使用例

### 二つのカラーストップ

線形グラデーション `gr-line-2` で異なる色のペア。サンプルに合わせた色クラス。

:::example {id="utilities/background/background-gradient-background" label="gr1- および gr2- は gr-line-2 です"}
:::

### 三つのカラーストップ

同じ三色を、線形、放射状、円すい状のグラデーションで比較します。

:::example {id="utilities/background/background-gradient-background-three" label="gr1-、gr2- および gr3- に 3つのポイントでのグラデーション"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 使い方

### 仕組み

色のクラスは変数に値を代入し、タイプのクラスはそれを読みます。

| 色のクラス | 変数 | どのポイントですか |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | 最初 |
| `gr2-*` | `--sf-gradient--color-2` | 2番目 |
| `gr3-*` | `--sf-gradient--color-3` | 三つ目 |

クラス `from-*`、`via-*`、および`to-*`は同じ変数に書き込みます。1つの記録を選択し、そのページで保持してください。

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### 使用できる色

`transparent`, `current`, `inherit`, 表面 `surface-0` … `surface-2`, `on-surface`, アクセント `primary`, `secondary`, `tertiary` およびそれらのコンテナー、ステータス `success` および `warning`.

## 制限

- 色クラスの種類がなければ何も描画されません。
- グラデーションの変数は継承されます。入れ子の要素に種類だけを指定し、独自の色を設定しなければ、親の色が使われます。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [グラデーションの種類](/ja/utilities/background/background-gradient-type/)
- [グラデーションのカラーストップ](/ja/utilities/background/background-gradient-stops/)
- [背景の切り抜き](/ja/utilities/background/background-clip/)
