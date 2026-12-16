---
title: "アウトラインの色"
description: "アウトラインにテーマの色を適用し、ホバー時、フォーカス時、押下時の色も設定します。"
---

# アウトラインの色

クラス `outline-{color}` は `outline-color` — フレームの外側に描かれる境界線の色を指定します。レイアウト上ではスペースを消費しません。境界線の太さやスタイルのクラスとともに使用することで、周囲の要素をずらさずに要素を強調できます。

## 使用例

### 役割

各サンプルの横に色のクラス。輪郭は `outline outline-2` および `outline-offset-2` を外す。

:::example {id="utilities/outline/outline-color" label="輪郭の色のロール"}
:::

### 状態

プレフィックスは、状態にのみ色を適用します。最初のボタンにマウスを合わせてください。フォーカスを第二のボタンにTabキーで移動させてください。第三のボタンをクリックして保持してください。

:::example {id="utilities/outline/outline-color-states" label="hover:、focus-visible: および active:"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`active:`、`focus-visible:`、`focus:`、`hover:`。例：`active:outline-transparent`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## 使い方

| 役割 | クラス |
| :--- | :--- |
| 静かな境界 | `outline-outline-variant` |
| 目立たない中立的輪郭 | `outline-outline` |
| 選択、指定 | `outline-primary` |
| ステータス | `outline-error`, `outline-warning`, `outline-success` |
| 文字色 | `outline-current` |
| コンターは存在するが、表示されない | `outline-transparent` |

境界色のクラスが描画されません：デフォルトでは要素の境界線スタイルは `none` です。コアのクラス `outline` は 1px の `outline-variant` 色の実線境界線を含んでいます。色のクラスはその色を上書きし、[太さ](/ja/utilities/outline/outline-width/) のクラスは太さを変更します。

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">選択されたカード</div>
```

### フォーカス

コアはキーボード操作のフォーカス（`:focus-visible`）を、`--sf-focus--*` トークンで設定したアウトラインで示します。一つの要素だけ色を変えるには `focus-visible:outline-*` を使い、プロジェクト全体を変更するにはトークンを変更します。

## 制限

- `focus:` でクリック時に発生し、キーボードフォーカス時には `focus-visible:` を使用します。
- このクラス群は画面幅の接頭辞に対応していません。
- 現在のブラウザーではアウトラインが要素の角丸に沿って描かれます。古いブラウザーでは長方形になります。

## 関連項目

- [アウトラインの太さ](/ja/utilities/outline/outline-width/)
- [アウトラインのスタイル](/ja/utilities/outline/outline-style/)
- [アウトラインのオフセット](/ja/utilities/outline/outline-offset/)
- [フォーカス](/ja/guide/size-and-type/focus/)
