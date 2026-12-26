---
title: "ボックスシャドウの色"
description: "SIMAI Framework では 2027-01-01 に影の色指定を廃止予定です。色を表すための代替手段を説明します。"
---

# ボックスシャドウの色

`shadow-{色}` は **2027-01-01** 後に SIMAI Framework から削除予定です。影のシステムでは影に色の意味を持たせないため、直接の代替クラスはありません。色付きの光はフォーカスや状態の表示と受け取られるため、フォーカスには[リング](/ja/utilities/outline/ring/)、状態の表示には要素自体の色を使います。廃止までは[ボックスシャドウ](/ja/utilities/shadows/element-shadow/)のクラスが描く二つの影を両方とも着色します。新しい箇所では使用しないでください。

## 使用例

### 用途別の影に色を重ねる

各サンプルの横に色のクラスがあります。陰は `shadow-overlay` で設定されます。

:::example {id="utilities/shadows/element-color" label="シャドウの色"}
:::

### 状態

プレフィックスは、状態に応じてのみシャドウの色を変更します。ボタンにマウスを合わせ、その後押して保持してください。

:::example {id="utilities/shadows/element-color-states" label="hover: および active:"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`active:`、`hover:`。例：`active:shadow-primary`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## 使い方

色の陰を代わりに：

| 必要でした | 何を取るのですか |
| :--- | :--- |
| 選択したカードをハイライトする | 塗りつぶし `primary-container` または ロールカラーのフレーム |
| フォーカスを表示します | [選択リング](/ja/utilities/outline/ring/) |
| ステータス（エラー、成功）を表示する | 要素自体の色：背景、枠、アイコン |
| 注目ボタンを上げる | 場所の影 `shadow-raised` 色なし |

新しいシャドウ名にページを再命名する — ページのテーブルで [プロジェクトを更新](/ja/guide/connection/updating/#影の名前の変更)。

## 制限

- このクラスは、自身の要素においてのみ `--sf-shadow-key-color` および `--sf-shadow-ambient-color` の色を変更します。クラスが存在しない場合、陰影は描画されません。
- 陰の色は[落ちる陰](/ja/utilities/shadows/drop-shadow/)に対して効果を及ぼしません：その陰には独自の色のクラスがあり、同じ日付に適用されます。

## 関連項目

- [ボックスシャドウ](/ja/utilities/shadows/element-shadow/)
- [サーフェスと影](/ja/guide/colour/elevation/)
