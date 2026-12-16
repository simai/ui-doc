---
title: "背後のぼかし"
description: "要素の背後をぼかし、すりガラスのように見せます。"
---

# 背後のぼかし

クラス `backdrop-blur-*` は、要素の後ろにあるもののすべてをぼやける一方、その要素自体およびその中身ははっきりと保たれます。画像やスクロール可能なコンテンツの上に配置されたパネルやヘッダーに使用してください。

## 使用例

### スケール

各サンプルでは、中央にフレーム（クラス名：）が表示され、その下の画像はフレーム内のみが変更されます。`backdrop-blur` および `backdrop-blur-medium` は同じ結果をもたらします。

:::example {id="utilities/backdrop-filter/backdrop-blur" label="背景のぼかしの度合い"}
:::

### ホバー時

画像にマウスを合わせると、フレームの背景がぼやけて見えます。

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### すりガラス風のパネル

半透明なロールの背景、ブレンド、および背景の濃度を1つのパネルで設定します。

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="フィルターバッククラスの組み合わせ"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:backdrop-blur-small`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | テーマで指定 |
| `--sf-backdrop-contrast` | テーマで指定 |
| `--sf-backdrop-grayscale` | テーマで指定 |
| `--sf-backdrop-hue-rotate` | テーマで指定 |
| `--sf-backdrop-invert` | テーマで指定 |
| `--sf-backdrop-opacity` | テーマで指定 |
| `--sf-backdrop-saturate` | テーマで指定 |
| `--sf-backdrop-sepia` | テーマで指定 |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## 使い方

### 効果の強さの選び方

| クラス | トークン | 角丸の半径 |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

値は `1rem = 16px` にて示される。同じトークンは [要素のブレンドクラス](/ja/utilities/filters/filter-blur/) を読み取る。

### すりガラス風のパネル

ぼかしには半透明な背景が必要です。テキストのコントラストを維持し、その下の細かい詳細をぼかすことができます。

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

異なるファミリのフィルタのクラスは1つの要素にまとめて適用されます。 `hover:` のクラスは他のクラスに追加されます。

## 制限

- 効果は、要素の透過的または半透過的な背景を通してのみ見える。不透明な背景は、その後ろにある内容を隠す。
- 背景フィルターは継承されます。`backdrop-*` を持つ要素が同じクラス群を使う別の要素の内側にある場合、祖先のフィルター効果も受けます。例えば `backdrop-blur` の内側に `backdrop-sepia` を置くと、ぼかしとセピアの両方が効きます。
- 任意の値は、要素に新しいレイヤーのコンテキストを作成し、子要素に含むブロックを生成します `position: fixed`。

## 関連項目

- [要素のぼかし](/ja/utilities/filters/filter-blur/)
- [背後の明るさ](/ja/utilities/backdrop-filter/backdrop-brightness/)
- [背後の彩度](/ja/utilities/backdrop-filter/backdrop-saturate/)
