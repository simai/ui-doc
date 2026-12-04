---
title: "線の色"
description: "テーマの枠線のカラーロールで SVG 図形の線の色を指定します。"
---

# 線の色

クラス `stroke-*` は `stroke` — SVGの図形の枠線の色 — をテーマの境界線の役割に基づいて定義しています。線形のアイコン、スケジュール、グラフに使用してください。

## 使用例

### 役割

:::example {id="utilities/svg/svg-stroke-color" label="枠の色"}
:::

### ホバー時

円をマウスでホバー：ボーダーは色 `primary` です。

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:stroke-transparent`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 使い方

### 役割の選び方

| クラス | 役割 |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | 穏やかな境界： `--sf-outline-variant` |
| `stroke-outline` | 目立つ境界： `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | 強調された役割の境界： `--sf-primary-outline` … |
| `stroke-error`, `stroke-warning`, `stroke-success` | ステータスロールの境界 |
| `stroke-current` | 文字色 |
| `stroke-transparent` | 見えないボーダー |

ボーダーの色は、境界線（`--sf-outline-*`）の役割です。色は塗りつぶしとは異なり、`stroke-primary`はアクセント領域の境界線に一致し、塗りつぶしとは異なります。`fill-primary`

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## 制限

- このクラス群は画面幅の接頭辞に対応していません。

## 関連項目

- [線の太さ](/ja/utilities/svg/svg-stroke-width/)
- [塗りの色](/ja/utilities/svg/svg-fill-color/)
- [枠線の色](/ja/utilities/border/border-color/)
