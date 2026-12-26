---
title: "文字色"
description: "テーマのカラーロールを使い、ライトテーマとダークテーマに適応する文字色を指定します。"
---

# 文字色

クラス `color-*` はテーマに基づく色の役割を通じてテキストの色を定義します。表面のテキスト（`color-on-surface`）、強調およびステータスの役割（`color-primary`、`color-error`）およびそれらの背景上のテキストです。役割は明るいおよび暗いテーマに合わせて自動調整されます。個別のパレットステップ用のクラスは存在しません。役割外のトーンは [静的パレット](/ja/guide/colour/palettes/#固定パレット) から取得されます。

## 使用例

### 背景上の文字

通常の表面では3つのテキストレベル、反転表面のテキスト、およびテーマの切り替えとは関係のない2つの色が存在します。サイトのテーマを切り替えます：役割は色を変更しますが、 `-fixed` は変わりません。

:::example {id="utilities/text-formatting/text-color" label="表面のテキストのロール"}
:::

### アクセントとステータス

通常の表面における強調およびステータスロール。

:::example {id="utilities/text-formatting/text-color-accent" label="強調およびステータス用ロール"}
:::

### 塗りつぶした背景上の文字

役 `color-on-*` は 自分の役 `bg-*` に読み込まれます。

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* での塗りつぶし"}
:::

### コンテナーに置く文字とアイコン

淡い背景の `bg-*-container` では、文字に `color-on-*-container`、アイコンに `color-on-*-container-graphic` を指定します。

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container および -graphic"}
:::

### 状態

プレフィックスは、状態のみで色を適用します。最初のサンプルにマウスを合わせてください。フォーカスを2番目のサンプルにTabキーまたはクリックで移動してください。3番目のサンプルをクリックして保持してください。

:::example {id="utilities/text-formatting/text-color-states" label="hover:、focus: および active:"}
:::

### 特殊な値

`color-inherit` および `color-current` は、要素が色を持つ場合（たとえばボタンの場合）、その親の色を取得します。 `color-transparent` はテキストを非表示にします。

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `color-{値}` | `color: var(--sf-{値})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{値}` | `color: var(--sf-on-{値})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{値}` | `color: var(--sf-on-surface-{値})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{値}-container` | `color: var(--sf-on-{値}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{値}-container-graphic` | `color: var(--sf-on-{値}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

ログの `utility-c17-legacy-palette-classes` に記載されたその他のクラスは廃止予定で、2027-01-01 までは動作します。色調の近いロールクラス（例えば `color-on-surface`）に置き換えてください（[プロジェクトの更新](/ja/guide/connection/updating/)）。新しいマークアップでは旧名を使わないでください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`active:`、`focus:`、`hover:`。例：`active:color-transparent`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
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
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | テーマで指定 |
| `--sf-on-hue` | テーマで指定 |
| `--sf-on-hue-container` | テーマで指定 |
| `--sf-on-hue-container-graphic` | テーマで指定 |

## 使い方

### 背景上の文字

表面の通常テキストには3つのレベルがあります。

| クラス | 用途 |
|:---|:---|
| `color-on-surface` | メインのテキスト |
| `color-on-surface-variant` | 補助テキスト：解説、注釈、メタデータ |
| `color-on-surface-inverse` | 逆表面のテキスト `bg-surface-inverse` |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">タイトルおよびメインテキスト</h2>
  <p class="color-on-surface-variant">補助的説明またはメタデータ</p>
</article>
```

`color-on-surface-fixed` および `color-on-surface-inverse-fixed` はテーマの切り替えとともに変更されません。テキストの背景に使用されるため、その背景自体が変更されないためです。たとえば、写真のときです。

### アクセントとステータス

`color-primary`、`color-secondary`、`color-tertiary` はテキストの強調役に使用します。`color-success`、`color-warning`、`color-error` はステータス用です。`color-on-surface-disabled` は非表示要素のテキストの色です。情報通知には `color-info` を使用してください。

色付きの背景には、対応する文字色を組み合わせます。`bg-primary` には `color-on-primary`、`bg-primary-container` には `color-on-primary-container` です。内側の要素に `color-on-primary` を指定しても同じです。`bg-<ロール>` の濃い背景では、背景自体の色ではなく、その上で使う文字色が適用されます。色付きのラベル内の `code` は文字色と下地を自動で取るので、個別の色クラスは不要です。末尾が `-graphic` の色はコンテナー上のアイコンや図形に、末尾にそれがない色は文字に使います。

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">error</i>
  <span class="color-on-error-container">保存できませんでした</span>
</div>
```

### 状態

プレフィックス `hover:`、`focus:`、`active:`はマウスオーバー、フォーカス、クリック時に色が変化します。`focus:`はフォーカス時に反応し、マウスクリック後も含まれます。

```html
<a class="color-on-surface hover:color-primary" href="/ru/">ドキュメント</a>
```

## 制限

- `color-secondary` — 強調される役割であり、テキストの重要性のレベルではありません。補助的なテキストについては `color-on-surface-variant` を使用してください。
- `--sf-surface-disabled` — 非表示要素の背景色はほぼ透過的で、その上にテキストを表示すると読みづらくなります。非表示要素のテキスト色は `color-on-surface-disabled` です。
- トークン `--sf-on-surface-muted` の既存クラスはありません。それは `--sf-on-surface-variant` よりも弱いです。プロジェクトにそのレベルが必要な場合、独自のクラスを宣言し、両方のテーマにおけるコントラストを確認してください。

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- このクラス群は画面幅の接頭辞に対応していません。画面幅で文字色は変わりません。
- 色は意味の唯一のサインとは限りません。エラーまたは成功はテキストまたはアイコンで確認してください。

## 関連項目

- [色の役割](/ja/guide/colour/colour-roles/)
- [色のプリミティブとパレット](/ja/guide/colour/palettes/)
- [背景色](/ja/utilities/background/background-color/)
