---
title: "区切り線の色"
description: "隣り合う子要素の間に、テーマのカラーロールで区切り線を引きます。"
---

# 区切り線の色

`divider-{色}` をコンテナーに指定すると、[区切り線の太さ](/ja/utilities/divider/divider-width/)のクラスが描く線の色が変わります。控えめな区切りには `divider-outline-variant`、目立たせるには `divider-outline` を選びます。線の色で意味を伝える場合はアクセントやステータスのロールを使えます。

## 使用例

### 役割

`divider-y-2`; 各項目の横に色のクラス。

:::example {id="utilities/divider/divider-color" label="セパレータカラーの役割"}
:::

### ホバー

`hover:` の色はコンテナーにマウスを合わせたときに変更されます。リストにマウスを合わせてください。

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:divider-transparent`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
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
| リストまたはメニューの薄い線 | `divider-outline-variant` |
| 目立つ線 | `divider-outline` |
| 強調 | `divider-primary`, `divider-secondary`, `divider-tertiary` |
| ステータス | `divider-error`, `divider-warning`, `divider-success` |
| コンテナーのテキストの色 | `divider-current` |
| 線は存在しますが、表示されません | `divider-transparent` |

色のクラスは線を自動で描画しません。線の太さは別にクラスが必要です。

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">受入</li>
  <li class="p-y-2">送信済み</li>
</ul>
```

各クラスには `divider-` を `divide-` に置き換えた別名があります。例えば `divide-primary` は `divider-primary` と同じです。マークアップでは `divider-` を使ってください。

## 制限

- `hover:` コンテナー上にマウスを乗せたときに動作する。
- このクラス群は画面幅の接頭辞に対応していません。

## 関連項目

- [区切り線の太さ](/ja/utilities/divider/divider-width/)
- [区切り線の不透明度](/ja/utilities/divider/divider-opacity/)
- [枠線の色](/ja/utilities/border/border-color/)
