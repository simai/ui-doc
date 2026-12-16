---
title: "装飾線の色"
description: "下線やその他の文字装飾線にテーマの色を適用します。"
---

# 装飾線の色

クラス `decoration-*` は、テキストの色と装飾線の色を別々に設定します。装飾線を強調またはステータスで表示する場合に使用します。

## 使用例

### 役割

強調およびステータスロールをアンダーラインテキストで表示します。

:::example {id="utilities/text-formatting/text-decoration-color" label="強調およびステータス用ロール"}
:::

### 特殊な値

`decoration-current` テキストの色で線を塗り、 `decoration-transparent` 線を非表示にし、文字の配置を変更しない。

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### 状態

プレフィックスは、状態のみでラインの色を変更します。最初のリンクにマウスを合わせてください。フォーカスをタブキーで2番目のリンクに移動させ、3番目のリンクをクリックして保持してください。

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:、focus: および active:"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`active:`、`focus:`、`hover:`。例：`active:decoration-inherit`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 使い方

色のクラスは線を描画しません：すでに線が存在する要素（リンクまたは `underline`）にそのクラスを追加してください。ロールはグループ `outline`から取得されます。これは線およびグラフの色であり、テキストの色ではありません。

```html
<a class="underline decoration-primary hover:decoration-current" href="/ru/">ドキュメント</a>
<span class="underline decoration-wavy decoration-error">誤字</span>
```

`decoration-transparent` と `hover:decoration-*` は線を隠し、マウスオーバー時にのみ表示します。

## 制限

- `decoration-inherit` は親の色を取得しません：変数 `--sf-inherit` が値 `inherit` を持つ場合、その値はプロパティに伝達されず、ラインはテキストの色を取得します。
- `decoration-current` トークン `--sf-currentColor` を読み、そのテーマが宣言していない。その行はテキストの色を取得する：これはデフォルトのプロパティ値である。
- 線の色が意味を表す唯一の指標であるべきではありません。誤りはテキストまたはアイコンで確認してください。

## 関連項目

- [文字の装飾線](/ja/utilities/text-formatting/text-decoration/)
- [文字色](/ja/utilities/text-formatting/text-color/)
- [色の役割](/ja/guide/colour/colour-roles/)
