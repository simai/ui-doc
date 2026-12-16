---
title: "ストライプの太さ"
description: "背景のストライプの間隔を 2～5 ピクセルで指定します。"
---

# ストライプの太さ

クラス `stripe-size-{n}` は [ポリス](/ja/utilities/stripes/stripes/) のクラスが描くパターンの間隔を定義します。線の位置から次の線までの距離です。線の太さは 1px です。明確なグリッドを表示したい場合は大きな間隔、細かいテクスチャを表示したい場合は小さな間隔を使用します。

## 使用例

### スケール

各サンプルの横にステップクラスがあります。パターンと色は `stripe-1 stripe-primary` を定義します。

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：グリッドの幅 `md` でステップが大きくなります。

:::example {id="utilities/stripes/stripes-size-responsive" label="画面幅に応じたストライプの間隔"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:stripe-size-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-space-1/4` | `0.25rem; 幅 lg 以上： var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 幅 lg 以上： var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 幅 lg 以上： 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 幅 lg 以上： var(--sf-b6)` |

CSSのクラス名にスラッシュを含む場合、スラッシュは次の通りにエスケープされます: `var(--sf-space-1\/4)`。

## 使い方

| クラス | `1rem = 16px` でのステップ |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

ステップは `rem` で指定され、ケグルとともに増加します。クラスは変数 `--sf-stripe--size` を変更します。

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## 制限

- クラスがない場合、ステップの厚さは1pxとなり、帯が連続して塗りつぶされます。
- 状態のプレフィックスは存在しません。

## 関連項目

- [ストライプ](/ja/utilities/stripes/stripes/)
- [ストライプの色](/ja/utilities/stripes/stripes-color/)
