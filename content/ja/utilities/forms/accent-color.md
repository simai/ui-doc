---
title: "アクセントカラー"
description: "選択済みのチェックボックスやラジオボタン、スライダーの塗りつぶし部分にテーマの色を適用します。"
---

# アクセントカラー

クラス `accent-*` は性質 `accent-color` を定義します — ブラウザーがチェックボックスのマーク、選択されたスイッチ、スライダーの埋め込まれた部分、および進行バーを描く際の色です。フォームの標準的な要素が独自の外観を持たない場合に、インターフェイスの色と一致するように使用します。

## 使用例

### 役割

それぞれのペアに対して、フラグとスイッチにクラスを設定します。`accent-current` はフォーム要素のテキスト色を取得するため、その要素の色クラスを併記します。

:::example {id="utilities/forms/accent-color" label="役割ごとの強調色"}
:::

### ホバー

`hover:` プレフィックスは、要素の上にカーソルを置く間、色を変更します。フラグとスライダーにカーソルを合わせてください。

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:accent-transparent`。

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

プロパティが継承される: フォーム要素にクラスを適用するとその要素だけが影響を受けるが、ラップ要素にクラスを適用するとその中にあるすべてのチェックボックスおよびラジオボタンが影響を受ける。チェックボックスの色はブラウザーが選択されたアクセントに合わせて自動で決定する。

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  通知を受け取る
</label>
```

ステータスロールは、利用条件（`accent-success`）または危険行動（`accent-error`）への同意に適しています。主要な選択は `accent-primary` に委ねます。ロールはテーマと共に切り替わり、明るいテーマでも暗いテーマでも同じクラスが適用されます。

## 制限

- `accent-color` はブラウザーが自ら描く要素にのみ適用されます：`checkbox`、`radio`、`range`、`progress`。`appearance-none` を持つ要素および、自身の構造を持つフレームワークコンポーネントには、それぞれの色が必要です。
- アイコンの形状、フレームの太さ、サイズクラスは変更しません — これはブラウザーが決定します。
- `accent-transparent` を使用すると、マークが透過になり、チェックボックスの状態が見えなくなる。選択の他のサインがなければ使用しないでください。

## 関連項目

- [既定スタイルのリセット](/ja/utilities/forms/appearance/)
- [キャレットの色](/ja/utilities/forms/caret-color/)
- [文字色](/ja/utilities/text-formatting/text-color/)
- [チェックボックス](/ja/components/forms/checkbox/)
