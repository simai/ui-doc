---
title: "強調アイコン"
description: "色付きの背景にアイコンを表示し、カード、ステータス、空の状態の主題を伝えます。"
profile: reference
---

# 強調アイコン

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

強調アイコンは、[アイコン](/ja/components/content/icons/)をカラフルな背景に配置し、カード、セクション、ステータス、または空の状態のテーマを強調します。コンテンツを展開する際には使用します。テキスト内またはボタンの背景にアイコンを配置する場合は必要ありません。

## サンプル

:::example {id="components/featured-icon/overview" label="強調アイコン"}
:::

## マークアップ

最小の構成は上記の例のように： `<span class="sf-featured-icon">` にアイコン `<i class="sf-icon">` を内側に配置。

- モディファイカがなければ、グレーの円 `--sf-surface-container` で、色がぼやけたマーク `--sf-on-surface-variant`、サイズ `1`。基本色およびその他の色は選択可能。モディファイカは各軸を個別に変更します。
- アイコンはテキストの横に12px離して表示されます（`gap-1/2`。スマートフォンやコンパクトビューでは8px）。
- アイコンのサイズと色は、背景に設定されます。サイズのクラスは `sf-icon` に必要ありません。

## バリエーション

### 種類

`sf-featured-icon--soft`, `sf-featured-icon--solid` • [リファレンス](#クラス)

2つのタイプがあります： `sf-featured-icon--soft` — デフォルトのソフトなトーン、ほとんどのカード用。 `sf-featured-icon--solid` — ロールの色で完全に塗りつぶす、1つの主要な強調用。以前の名前 `--medium`、 `--light`、 `--mid`、 `--modern` および `--elevated` はソフトなトーンを描きます。 `--dark` は塗りつぶしを表します。これらは2027-01-01まで有効で、 `SF.deprecations` で記録されています。サインの陰影は存在しません。

:::example {id="components/featured-icon/tones" label="ソフトなトーンとフェルト"}
:::

### 色

色は役割を設定します: `primary` — プロダクトのテーマ、 `neutral` — ネイティブなセクション、 `info`、 `success`、 `warning` および `error` — ステータス。

:::example {id="components/featured-icon/colors" label="アクセントアイコンの色"}
:::

### 形状

`sf-featured-icon--circle`, `sf-featured-icon--square` • [リファレンス](#クラス)

`sf-featured-icon--circle` — 円、デフォルトの形状です。 `sf-featured-icon--square` — 角を、サイズに一致した半径で丸め、直角を持つカードに適しています。

:::example {id="components/featured-icon/shapes" label="丸で四角い裏面"}
:::

### サイズ

サイズ `1/3`、`1/2`、`1`、`2`、`3` は、背景のマージン、アイコン、および四角形の円角を一貫して変更します。アイコンが隣接するヘッダーの段階を採用します。

:::example {id="components/featured-icon/sizes" label="アンカーフォントのサイズ"}
:::

## アクセシビリティ

- 隣接するテキストが意味を伝える場合、背景を完全に非表示にします: `aria-hidden="true"`.
- 自立した意味のあるアイコンは `role="img"` および短い名前を `aria-label` で取得し、その `sf-icon` は内部で隠される。
- ステータスは色だけでは伝えることなく、必ずサインまたはテキストを併記してください。
- ハイコンストラストモードでは、背景はシステムフォンに変更され、テキストの色でフレームが表示されます。

:::example {id="components/featured-icon/accessibility" label="装飾的かつ意味のあるアイコン"}
:::

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-featured-icon` |
| モディファイザー | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| サイズ | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-featured-icon`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## 関連項目

- [アイコン](/ja/components/content/icons/)
