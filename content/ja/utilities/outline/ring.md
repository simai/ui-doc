---
title: "選択リング"
description: "要素のサイズを変えずに影で周囲にリングを描き、その太さと色を指定します。"
---

# 選択リング

クラス `ring-{n}` はプロパティ `box-shadow` で要素に連続した輪を描きます。クラス `ring-{color}` はその色を指定します。この輪はスペースを消費せず、隣接要素をずらしません。選択された要素を強調するために使用します：ターミナル、カード、色サンプル。

キーボードフォーカスはこれらのクラスでは描画されません。フレームワークがすべての要素に対して自ら描画します（[フォーカス](/ja/guide/size-and-type/focus/)を参照）。

## 使用例

### 太さ

各サンプルの横に——厚さのクラス。色は `ring-primary` を指定します。

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### 色

各サンプルの横に色のクラス。太さは `ring-2` で指定します。

:::example {id="utilities/outline/ring-color" label="リングの色"}
:::

### 状態

プレフィックスのないリングは選択された要素を示します。プレフィックス `hover:` は、マウスのポインタの上だけにリングを表示します。2番目のカードにマウスを合わせてください。

:::example {id="utilities/outline/ring-states" label="選択とマウスオーバー："}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `ring-{値}` | `--sf-ring-color: var(--sf-{値})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{値}` | `--sf-ring-color: var(--sf-surface-{値})` | `page`, `area`, `veil`, `inverse` |
| `ring-{値}-container` | `--sf-ring-color: var(--sf-{値}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{値}-container-strong` | `--sf-ring-color: var(--sf-{値}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{値}` | `--sf-ring-color: var(--sf-{値}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{値}` | `--sf-ring-offset-color: var(--sf-{値})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{値}` | `--sf-ring-offset-color: var(--sf-surface-{値})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{値}-container` | `--sf-ring-offset-color: var(--sf-{値}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{値}-container-strong` | `--sf-ring-offset-color: var(--sf-{値}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{値}` | `--sf-ring-offset-color: var(--sf-{値}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `--sf-ring-width: var(--sf-line--border); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-2` | `--sf-ring-width: var(--sf-line--indicator); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-0` | `--sf-ring-width: var(--sf-0); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`focus-visible:`、`focus:`、`hover:`。例：`focus-visible:ring-transparent`。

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
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | テーマで指定 |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | テーマで指定 |
| `--sf-ring--alfa` | テーマで指定 |
| `--sf-place-shadow` | テーマで指定 |

## 使い方

### リングの組み立て方

| 役割 | クラス一覧 |
| :--- | :--- |
| 太さ | `ring-1` … `ring-4` — 1px から 4px まで。 `ring-0` ラインを削除します |
| 色 | `ring-primary`、`ring-error`、`ring-outline` およびその他のロール |
| 要素内のリング | [`ring-inset`](/ja/utilities/outline/ring-inset/) |
| 不透明度 | [`ring-opacity-*`](/ja/utilities/outline/ring-opacity/) |

太さと色を一緒に設定してください：色のクラスがないと、リングは描かれません。

```html
<div class="ring-2 ring-primary radius-surface">選択されたプラン</div>
```

### リングを表示するタイミング

| プレフィックス | どのようなタイミングで動作しますか |
| :--- | :--- |
| `hover:` | マウスをオーバーしたとき |
| `focus-visible:`, `focus:` | フォーカスのとき。Framework が自ら描きます。リングはその上に配置しないでください。 |

### リングと影

リングには `box-shadow` を使います。一つの要素にリングと[ボックスシャドウ](/ja/utilities/shadows/element-shadow/)のクラスを指定すると、CSS の後にある方が適用されます。カードの影と選択リングを両方表示したい場合はラッパーを使うか、[`outline-*`](/ja/utilities/outline/outline-color/) で強調してください。

## 制限

- 色クラスが存在しないとリングは描画されません：リングの色変数はコアで空値に設定されており、フォールバックテキスト色が代入されません。
- このリリースの `ring-offset-{n}` は余白を作りません。リングが指定幅の分だけ太くなり、`ring-offset-{色}` の色はリングの下に隠れます。`ring-offset-0` はリング全体を消します。隙間を空けるには、アウトラインに [`outline-offset-*`](/ja/utilities/outline/outline-offset/) を指定してください。
- このクラス群は画面幅の接頭辞に対応していません。

## 関連項目

- [内側のリング](/ja/utilities/outline/ring-inset/)
- [リングの不透明度](/ja/utilities/outline/ring-opacity/)
- [アウトラインの色](/ja/utilities/outline/outline-color/)
- [フォーカス](/ja/guide/size-and-type/focus/)
