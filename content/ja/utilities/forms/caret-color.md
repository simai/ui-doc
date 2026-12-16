---
title: "キャレットの色"
description: "入力欄やテキストエリアで点滅するキャレットの色をテーマのロールで指定します。"
---

# キャレットの色

クラス `caret-*` は性質 `caret-color` を定義します — ミグレするカーソルの色で、入力位置を示します。カーソルがフィールドのアクセントと一致するか、エラーを示すフィールドを強調する必要があるときに使用します。

## 使用例

フィールドをクリックしてください：カーソルはクラスの色でふわっと光ります。 `caret-transparent` では見えません。

:::example {id="utilities/forms/caret-color" label="キャレットの色"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 使い方

カーセットは通常、フォーカスまたはフィールドのステータスの色で塗られます。

```html
<input class="border border-error caret-error" aria-invalid="true">
```

クラスのない場合、フィールドのテキスト色を取得します。 `caret-current` で明示的に設定できます — たとえば、カーソルがブロック内のテキスト色を変更した場合に元のテキスト色を復元するためです。

## 制限

- 画面の幅のプレフィックスや状態のセミフォーマットは存在しません：フォーカスされているフィールド内でのみカーソルが表示されますので、 `focus:` は必要ありません。
- `caret-transparent` 入力場所を非表示にします。カーソルがその場所に表示される他の場所（たとえば、独自のカーソルを持つフィールド）以外では、その場所を残してください。

## 関連項目

- [アクセントカラー](/ja/utilities/forms/accent-color/)
- [プレースホルダーの色](/ja/utilities/forms/placeholder-color/)
- [入力フィールド](/ja/components/forms/inputs/)
