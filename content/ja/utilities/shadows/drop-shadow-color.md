---
title: "ドロップシャドウの色"
description: "SIMAI Framework では 2027-01-01 に色付きのドロップシャドウを廃止予定です。色を表すための代替手段を説明します。"
---

# ドロップシャドウの色

`drop-shadow-{色}` は **2027-01-01** 後に SIMAI Framework から削除予定です。影に色の意味を持たせないため、直接の代替クラスはありません。それまでは[ドロップシャドウ](/ja/utilities/shadows/drop-shadow/)のクラスが描く影を着色します。新しいマークアップでは使わず、アイコンやロゴには用途に合った無彩色の影を指定してください。

## 使用例

### 用途別の影に色を重ねる

各サンプルの横に色のクラスがあります。陰は `drop-shadow-overlay` で設定されます。

:::example {id="utilities/shadows/drop-shadow-color" label="落ちる陰の色"}
:::

### ホバー

`hover:` の色はマウスオーバー時に変化します。星にマウスを合わせてください。

:::example {id="utilities/shadows/drop-shadow-color-hover" label="hover:drop-shadow-primary"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `drop-shadow-transparent` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-transparent) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-transparent) var(--sf-shadow--alfa-shade))` | — |
| `drop-shadow-{値}` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{値}) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{値}) var(--sf-shadow--alfa-shade))` | `current`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `drop-shadow-surface-{値}` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-surface-{値}) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-surface-{値}) var(--sf-shadow--alfa-shade))` | `page`, `area`, `2`, `3`, `4`, `inverse` |
| `drop-shadow-{値}-container` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{値}-container) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{値}-container) var(--sf-shadow--alfa-shade))` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `drop-shadow-surface-inverse-fixed` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-surface-inverse-fixed) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-surface-inverse-fixed) var(--sf-shadow--alfa-shade))` | — |
| `drop-shadow-on-surface-variant` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface-variant) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface-variant) var(--sf-shadow--alfa-shade))` | — |
| `drop-shadow-{値}-state-select` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{値}-state-select) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{値}-state-select) var(--sf-shadow--alfa-shade))` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `drop-shadow-{値}-container-strong` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{値}-container-strong) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{値}-container-strong) var(--sf-shadow--alfa-shade))` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `drop-shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:drop-shadow-transparent`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-current` | `currentColor` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-surface-3` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-20))` |
| `--sf-surface-4` | `light-dark(var(--sf-neutral-85), var(--sf-neutral-25))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-surface-inverse-fixed` | `var(--sf-neutral-20)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-state-select` | `light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-90--alfa-8))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-state-select` | `light-dark(var(--sf-secondary-50--alfa-8), var(--sf-secondary-90--alfa-8))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-state-select` | `light-dark(var(--sf-tertiary-50--alfa-8), var(--sf-tertiary-90--alfa-8))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-state-select` | `light-dark(var(--sf-error-50--alfa-8), var(--sf-error-90--alfa-8))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-state-select` | `light-dark(var(--sf-warning-50--alfa-8), var(--sf-warning-90--alfa-8))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-state-select` | `light-dark(var(--sf-success-50--alfa-8), var(--sf-success-90--alfa-8))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-state-select` | `light-dark(var(--sf-info-50--alfa-8), var(--sf-info-90--alfa-8))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## 使い方

色の付いた影ではなく、色のない場所の影（`drop-shadow-raised`, `drop-shadow-overlay`）を使用してください。色はマークアップや画像自体で表現してください。ページの新しい影の名前への変更方法は、[プロジェクトを更新する](/ja/guide/connection/updating/#影の名前の変更)ページの表でご確認ください。

## 制限

- このクラスは、自身の要素においてのみ `--sf-shadow-key-color` および `--sf-shadow-ambient-color` の色を変更します。クラスが存在しない場合、落ちる陰影は描画されません。
- 画面の幅のプレフィックスは存在しません。状態には `hover:` だけがあります。

## 関連項目

- [ドロップシャドウ](/ja/utilities/shadows/drop-shadow/)
- [サーフェスと影](/ja/guide/colour/elevation/)
