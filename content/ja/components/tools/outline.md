---
title: "目次"
description: "この目次用クラスは 2027-01-01 に廃止予定です。ページの目次には sf-contents を使用してください。"
profile: reference
---

# 目次

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

`sf-outline` は配色トークン `--sf-outline` と同じ名前のため、SIMAI Framework で廃止予定です。クラスは 2027-01-01 まで従来どおり表示され、ページ内で初めて使用した際に `SF.deprecations` に記録されます。ページの[目次](/ja/smart/navigation/contents/)には `<sf-contents>` を使います。スクロールに合わせて現在のセクションを自動で示します。

| ありました | なりました |
|:---|:---|
| `nav.sf-outline` の中に `sf-outline__list` のリストを置きます。 | `<sf-contents>` |

以下は以前の構成です — まだその構成を使用しているページ向けです。

## サンプル

:::example {id="components/outline/overview" label="ページの目次"}
:::

## マークアップ

最小の構成は上記の例で示されている。構成は次の通り： `nav.sf-outline` → リスト `ul.sf-outline__list` → `li` → 階層 `sf-outline__link`。 `ul.sf-outline__list` が `li` の中に含まれるため、次のレベルに属し、余白が適用される。

- ルートにはアクセシブルな名前を持つ `<nav>` を使い、目次をサイトのメインナビゲーションと区別します。
- リストのレベルはヘッダーのレベルと一致します: `h2` は最初のレベル、 `h3` はネストされたレベルです。余白のためレベルをスキップしないでください。
- リンクは `id` ヘッダー（`href="#install"`）に向けます。
- JavaScriptなしで動作します：現在のタブはアプリケーションを示します。

## 状態

### 現在のセクション

`aria-current="location"` を指定したリンクの背景には `--sf-primary-container-active`、文字には `--sf-on-primary-container` が適用されます。行頭に帯は付きません。画面内の現在のセクションを示す 1 件だけに指定してください。`data-sf-outline-active` でも同じ外観になりますが、スクリーンリーダーは現在地として読み上げません。

:::example {id="components/outline/state-current" label="通常リンクと現在のリンク"}
:::

### フォーカス

Tabキーで移動する際に、リンクは `:focus-visible` でフォーカスリングを取得します。例では、フォーカスは `focus-visible` というクラスで示され、CSSコンポーネントは `:focus-visible` と共にそれを読み取ります。

:::example {id="components/outline/state-focus" label="フォーカス中のリンク"}
:::

## アクセシビリティ

- `nav` で `aria-label`（「ページのコンテンツ」）は、ナビゲーションの他の領域と区別される。
- 現在のセクションは `aria-current="location"`：スクリーンリーダーがそれを発言します。色だけではなく、その内容です。
- リンクの順序はページ上の見出しの順序と一致します。
- ネストされたレベルの余白は、文字列の論理的開始位置に位置し、右から左へ書く場合に鏡像されるです。

## クラス

| 対象 | クラス |
|:---|:---|
| 構成要素 | `sf-outline__link`, `sf-outline__list` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-outline`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## 関連項目

- [スクロールバー](/ja/components/tools/scrollbar/)
- [目次 `<sf-contents>`](/ja/smart/navigation/contents/)
