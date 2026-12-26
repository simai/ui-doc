---
title: "枠線の色"
description: "テーマのカラーロールで、ライトテーマとダークテーマに適応する枠線の色を指定します。"
---

# 枠線の色

クラス `border-{color}` はテーマの色の役割を通じて `border-color` を設定します。通常の区切り枠には `border-outline-variant` を、選択、エラー、成功などのステータスを示す際の枠には `border-outline` を使用します。

## 使用例

### 役割

フレームの基本的なロール。各サンプルの横に色のクラス。太さは `border-4` で指定します。

:::example {id="utilities/border/border-color" label="境界線の色の役割"}
:::

### 淡い色とサーフェス色

`-container` および `-transparent-overlay` はその役割をぼんやりとした枠で表現します。表面の色はページの背景色と一致します。水彩の場合はその枠は切り抜きのように見えます。

:::example {id="utilities/border/border-color-soft" label="-container、-transparent-overlay および表面の色"}
:::

### 状態

プレフィックスは、状態においてのみ色を適用します。フィールドにマウスを合わせ、その中でクリックしてください。または、ボタンを押して保持してください。

:::example {id="utilities/border/border-color-states" label="hover:、focus: および active:"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `border-{値}` | `border-color: var(--sf-{値})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{値}` | `border-color: var(--sf-surface-{値})` | `page`, `area`, `veil`, `inverse` |
| `border-{値}-container` | `border-color: var(--sf-{値}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{値}-container-strong` | `border-color: var(--sf-{値}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{値}` | `border-color: var(--sf-{値}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

ログの `utility-c17-legacy-palette-classes` に記載されたその他のクラスは廃止予定で、2027-01-01 までは動作します。色調の近いロールクラス（例えば `border-on-surface`）に置き換えてください（[プロジェクトの更新](/ja/guide/connection/updating/)）。新しいマークアップでは旧名を使わないでください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`active:`、`focus:`、`hover:`。例：`active:border-transparent`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-hue-outline` | テーマで指定 |

## 使い方

### 選び方

| 役割 | クラス |
| :--- | :--- |
| 静かなカードのフレーム、分離ライン | `border-outline-variant` |
| 入力フィールドのフレーム、明確な境界 | `border-outline` |
| 選択された要素、フォーカス | `border-primary` |
| エラー、警告、成功、情報 | `border-error`, `border-warning`, `border-success`, `border-info` |
| テキストの色のフレーム | `border-current` |
| アバター周辺の切り抜き領域 | `border-surface-area`, `border-surface-page` |
| サイズを保つ非表示の枠 | `border-transparent` |

色のクラスにはフレームが含まれません。フレームの厚さは[境界線の厚さ](/ja/utilities/border/border-width/)のクラスで設定されます。コアから提供されるクラス `border` は 1px の `outline-variant` 色のフレームを含み、色のクラスはそのフレームを塗り替えることになります。

```html
<div class="border border-primary radius-surface p-3">選択されたプラン</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### 隣の要素を動かさない枠線

フレームがのみステートで表示される場合、事前に透過状態に設定してください。要素のサイズは変更されません。

```html
<button class="border-2 border-transparent hover:border-primary">料金プラン</button>
```

## 制限

- スクリーン幅のプレフィックスは存在しません。状態には `hover:`、`focus:`、`active:` があります。
- フレームの色はスクリーンリーダーなどの画面読み上げソフトウェアのステータスを伝えません。フィールドのエラーはメッセージのテキストとともに関連付けてください。

## 関連項目

- [枠線の太さ](/ja/utilities/border/border-width/)
- [枠線のスタイル](/ja/utilities/border/border-style/)
- [角丸](/ja/utilities/border/border-radius/)
- [枠線](/ja/guide/size-and-type/borders-and-radii/#境界線)
