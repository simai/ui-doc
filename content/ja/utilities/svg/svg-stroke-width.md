---
title: "線の太さ"
description: "SVG 図形の線幅を 0～10px のスケールで指定します。"
---

# 線の太さ

クラス `stroke-0` … `stroke-10` は `stroke-width` — SVGの図形のボーダーの厚さを定義します。線形のアイコン、スケッチ、グラフに使用してください。

## 使用例

### スケール

段階の数 — ピクセル単位の厚さで `1rem = 16px`。例では、描画の1ピクセルがスクリーンの1ピクセルに相当します。

:::example {id="utilities/svg/svg-stroke-width" label="厚さスケール"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：幅 `md` から幅が厚く、幅 `xl` からさらに厚くなります。

:::example {id="utilities/svg/svg-stroke-width-responsive" label="画面幅による厚さ"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:stroke-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## 使い方

### スケール

| クラス | トークン | 太さ |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px … 9px |
| `stroke-10` | `--sf-b0` | 10px |

### 図形の拡大縮小

線幅を CSS 単位で指定しても、実際の描画では SVG の座標系が使われます。`viewBox` が要素サイズの半分なら、線は指定の 2 倍の太さに見えます。例えば `viewBox="0 0 24 24"` のアイコンを 48px で表示すると、`stroke-2` の線幅は 4px です。

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## 制限

- 状態用のプレフィックスは存在しません。

## 関連項目

- [線の色](/ja/utilities/svg/svg-stroke-color/)
- [線の端の形](/ja/utilities/svg/svg-stroke-line-cap/)
- [線の角の形](/ja/utilities/svg/svg-stroke-line-join/)
