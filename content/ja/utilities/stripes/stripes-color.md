---
title: "ストライプの色"
description: "テーマのカラーロールで背景のストライプの色を指定します。"
---

# ストライプの色

`stripe-{color}` クラスは、[ストライプ](/ja/utilities/stripes/stripes/) クラスの線の色を定義します。背景のフェードにはソフトな色を、強調部分にはアクセント色を使用してください。

## 使用例

各サンプルの横に色のクラスがあります。パターンとステップは `stripe-3 stripe-size-4` を決します。

:::example {id="utilities/stripes/stripes-color" label="色の帯"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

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
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## 使い方

| 役割 | クラス一覧 |
| :--- | :--- |
| 目立つ線 | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| 静かな線 | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| 文字色 | `stripe-current` |
| 線を削除し、パターンのクラスを保持します | `stripe-transparent` |

クラスは変数 `--sf-stripe--color` を変更します。クラスがない場合、線の色は `surface-inverse` になります。

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## 制限

- `stripe-inherit` 親要素の変数値を取得します — カラーリングが適用されていない要素が継承するものと同じです。
- このクラス群では画面幅や状態を示す接頭辞を使用できません。

## 関連項目

- [ストライプ](/ja/utilities/stripes/stripes/)
- [ストライプの太さ](/ja/utilities/stripes/stripes-size/)
