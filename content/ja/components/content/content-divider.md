---
title: "区切り線"
description: "隣り合うコンテンツを線で区切ります。必要に応じてラベルやボタンを添えられます。"
profile: reference
---

# 区切り線

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

セパレータは、コンテンツまたは操作の隣接する部分間に線で区切る。単純な区切り線を表示するには `<hr>` で十分です。線にサブテキスト（「または」、セクション名）またはボタンが表示される場合、または縦方向の境界線が必要な場合に、このコンポーネントを使用します。

## サンプル

:::example {id="components/content-divider/overview" label="水平分割ライン"}
:::

## マークアップ

最小の構成は上記の例のようにです: `<hr class="sf-divider sf-divider-horizontal">`.

- `sf-divider` は色と線の太さを指定し、方向を示すオーティン（`sf-divider-horizontal` または `sf-divider-vertical`）クラスを設定します。
- 空の水平分離ライン — 完全な線。中身がラベルまたはボタンがある場合、線はそれらの左側と右側に描かれます。
- このコンポーネントには独自の JavaScript は存在しません。

## バリエーション

### 方向

`sf-divider-horizontal` はブロック間を幅いっぱいに横切る区切り線です。`sf-divider-vertical` は同じ行の要素間に置き、行の高さまで縦に伸びます。縦の区切り線には `role="separator"` と `aria-orientation="vertical"` を指定してください。

:::example {id="components/content-divider/orientation" label="方向"}
:::

### ラベル

`sf-divider-content--bold`, `sf-divider-content--small` • [リファレンス](#クラス)

`sf-divider-content` 行の中央にテキストを配置：14/20pt（スマートフォンやコンパクトビューでは12/16pt）、フレームなし。 `sf-divider-content--bold` そのテキストを太字に：セクションのタイトル用。以前の名前 `sf-divider-content--small` および `sf-divider-content-border` は、同じ通常のサブタイトルを描く：サブタイトルにフレームは存在しない。これらは2027-01-01まで有効で、 `SF.deprecations` で記録される。

:::example {id="components/content-divider/content" label="ラインのラベル"}
:::

### ライン上のボタン

`sf-divider-buttons` • [リファレンス](#クラス)

`sf-divider-buttons` に通常の [ボタン](/ja/components/actions/buttons/) `sf-button` および [アイコン付きボタン](/ja/components/actions/icon-buttons/) `sf-icon-button` を 1/2 サイズで `outline` の外観で配置し、その間を 8px の間隔（コンパクト領域では 4px）を確保します。以前のボタン `sf-divider-button`（ `--left`、 `--right`、 `--solo`）は 2027-01-01 まで使用可能で、 `SF.deprecations` に記録されています。 `sf-button` を記述してください。こうしてエディタでブロックを挿入またはブロックの順序を変更します。

:::example {id="components/content-divider/buttons" label="ライン上のボタン"}
:::

### ブロックフレーム

`sf-divider sf-divider-borders` ブロックの内部コンテンツの上と下に線を描くことで、帯状領域を強調し、そのサイズを変更しない。

:::example {id="components/content-divider/borders" label="上と下に線があるブロック"}
:::

## 状態

### フォーカス

Tab キーで区切り線上のボタンに移動すると、`:focus-visible` のフォーカスリングが隣のボタンより手前に表示されます。サンプルでは `focus-visible` クラスで再現しています。CSS はこれを `:focus-visible` と同様に扱います。

:::example {id="components/content-divider/state-focus" label="フォーカス時のライン上のボタン"}
:::

## アクセシビリティ

- `<hr>` はテーマの変更を通知します。他の要素での区切りは、境界が意味を持つ場合に `role="separator"` を取得します。装飾線については役割を要しません。
- ライン上のラベルで明らかに繰り返される部分（「または」）は、`aria-hidden="true"`で非表示にし、`aria-label`を介して分離子に渡します。
- ライン上のテキストのないボタンには `aria-label`が必要です。複数のボタンには、共通のグループ名を設定します。
- ハイコンストラストモードでは、線と枠はテキストのシステムカラーで描かれ、フォーカスリングはハイライトカラーで描かれます。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-divider` |
| 構成要素 | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-divider`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | `var(
      --sf-divider-borders--border-color,
      var(--sf-outline-variant)
    )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | 未設定。モディファイアによる設定例：`.sf-divider-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## 関連項目

- [アコーディオン](/ja/components/content/accordion/)
