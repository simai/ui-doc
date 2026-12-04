---
title: "ストライプ"
description: "要素の背景を縦線、横線、格子、または斜線で塗りつぶします。"
---

# ストライプ

クラス `stripe-1` … `stripe-4` は、要素の背景に 1px の細い線を描きます。垂直線、水平線、グリッド、または対角線。線の色は [帯の色](/ja/utilities/stripes/stripes-color/) クラス、間隔は [帯のサイズ](/ja/utilities/stripes/stripes-size/) クラスで設定します。これは、マスクの背景、ドラッグ領域、またはミリメートルグリッドに使用します。

## 使用例

### パターン

各サンプルの横にパターンクラスがあります。ステップは `stripe-size-4`、色はデフォルトで設定されます。

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### 画面幅

幅プレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：垂直スライドバーは、幅 `md` から開始してグリッド、幅 `xl` から開始して対角格子に変更されます。

:::example {id="utilities/stripes/stripes-responsive" label="画面幅に応じたパターン"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:stripe-1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## 使い方

| クラス | ライン |
| :--- | :--- |
| `stripe-1` | 縦方向の |
| `stripe-2` | 水平方向の |
| `stripe-3` | 縦横のグリッド |
| `stripe-4` | 135度の対角線 |

ステップのクラスとともにパターンクラスを設定してください。そのクラスがないと、線が一体となって塗りつぶしが起こります。

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  グラフの場所
</div>
```

色のクラスがない場合、ラインの色は `surface-inverse`: ライトテーマでは暗い色、ダークテーマでは明るい色になります。

## 制限

- デフォルトのステップは線の太さ（1px）です。したがって、 `stripe-size-*` クラスが指定されていない場合、要素は帯状の色で塗りつぶされます。
- クラスは `background-image` を定義し、その要素の背景画像またはグラデーションを置き換えます。背景の色は線の間で見えるままです。
- 状態のプレフィックスは存在しません。

## 関連項目

- [ストライプの色](/ja/utilities/stripes/stripes-color/)
- [ストライプの太さ](/ja/utilities/stripes/stripes-size/)
- [背景パターン](/ja/utilities/background/background-pattern/)
