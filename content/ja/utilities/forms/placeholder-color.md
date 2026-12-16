---
title: "プレースホルダーの色"
description: "空の入力欄のプレースホルダーにテーマの色を適用します。ホバー時やフォーカス時の色も指定できます。"
---

# プレースホルダーの色

`placeholder-*` は、空の入力欄に表示するヒント（`::placeholder`）の文字色を設定します。通常と異なる背景色でも読みやすくしたい場合や、状態によってヒントの色を変えたい場合に使います。

## 使用例

### 役割

各フィールドの下にヒント用のクラスがあります。フィルディング `bg-primary` では、ヒントはペアの役割 `placeholder-on-primary` を担います。

:::example {id="utilities/forms/placeholder-color" label="役割のヒントの色"}
:::

### ホバーとフォーカス

プレフィックスは状態のみで色を適用します。最初のフィールドにマウスを合わせ、2つ目のフィールドをクリックしてください — ヒントが消えます。

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* および focus:placeholder-*"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `placeholder-{値}` | `.placeholder-{値}::-webkit-input-placeholder { color: var(--sf-{値}) }; .placeholder-{値}::-moz-placeholder { color: var(--sf-{値}) }; .placeholder-{値}:-ms-input-placeholder { color: var(--sf-{値}) }; .placeholder-{値}::-ms-input-placeholder { color: var(--sf-{値}) }; .placeholder-{値}::placeholder { color: var(--sf-{値}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{値}` | `.placeholder-on-{値}::-webkit-input-placeholder { color: var(--sf-on-{値}) }; .placeholder-on-{値}::-moz-placeholder { color: var(--sf-on-{値}) }; .placeholder-on-{値}:-ms-input-placeholder { color: var(--sf-on-{値}) }; .placeholder-on-{値}::-ms-input-placeholder { color: var(--sf-on-{値}) }; .placeholder-on-{値}::placeholder { color: var(--sf-on-{値}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{値}` | `.placeholder-on-surface-{値}::-webkit-input-placeholder { color: var(--sf-on-surface-{値}) }; .placeholder-on-surface-{値}::-moz-placeholder { color: var(--sf-on-surface-{値}) }; .placeholder-on-surface-{値}:-ms-input-placeholder { color: var(--sf-on-surface-{値}) }; .placeholder-on-surface-{値}::-ms-input-placeholder { color: var(--sf-on-surface-{値}) }; .placeholder-on-surface-{値}::placeholder { color: var(--sf-on-surface-{値}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{値}-container` | `.placeholder-on-{値}-container::-webkit-input-placeholder { color: var(--sf-on-{値}-container) }; .placeholder-on-{値}-container::-moz-placeholder { color: var(--sf-on-{値}-container) }; .placeholder-on-{値}-container:-ms-input-placeholder { color: var(--sf-on-{値}-container) }; .placeholder-on-{値}-container::-ms-input-placeholder { color: var(--sf-on-{値}-container) }; .placeholder-on-{値}-container::placeholder { color: var(--sf-on-{値}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{値}-container-graphic` | `.placeholder-on-{値}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{値}-container-graphic) }; .placeholder-on-{値}-container-graphic::-moz-placeholder { color: var(--sf-on-{値}-container-graphic) }; .placeholder-on-{値}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{値}-container-graphic) }; .placeholder-on-{値}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{値}-container-graphic) }; .placeholder-on-{値}-container-graphic::placeholder { color: var(--sf-on-{値}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`focus:`、`hover:`。例：`focus:placeholder-transparent`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## 使い方

ヒントは補足的なテキストなので、通常の表面では色は `placeholder-on-surface-variant` です。フィールドやコンテナーの役割 `placeholder-on-*` は、その役割を持つフィールドやコンテナーに適用されます： `placeholder-on-primary` に `bg-primary`、 `placeholder-on-error-container` に `bg-error-container`。

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="名前と姓">
```

`focus:placeholder-transparent` を指定すると、フィールドにフォーカスが移ったときにプレースホルダーが消えます。色とは別に不透明度を指定するには [`placeholder-opacity-*`](/ja/utilities/forms/placeholder-opacity/) を使います。

## 制限

- ヒントはフィールドのサブミットを置き換えるものではありません。入力するとヒントは消えます。スクリーンリーダーが常にそのヒントを読み取るとは限りません。ヒントは `label` または `aria-label` の要素に設定してください。
- 明るい背景上の明るいヒントは、コントラスト4.5:1を達成しない可能性があります。両方のテーマで確認してください。
- このクラス群は画面幅の接頭辞に対応していません。

## 関連項目

- [プレースホルダーの不透明度](/ja/utilities/forms/placeholder-opacity/)
- [文字色](/ja/utilities/text-formatting/text-color/)
- [入力フィールド](/ja/components/forms/inputs/)
