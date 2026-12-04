---
title: "プレースホルダー"
description: "データや検索結果がないとき、またはセクションが未入力のときに、その理由を表示します。"
profile: reference
---

# プレースホルダー

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

フィルダは空の状態を説明します：データが存在しない、検索結果が見つからない、またはセクションが未入力です。データの読み込みを待つ際には、[スケルトン](/ja/components/feedback/skeleton/)を使用し、空の状態は使用しないでください。準備中（ロード中）の状態は、ロードインジケーターまたはパーセンテージを表す円のサインを使用し、準備完了の理由はボタン付きの[スマートコンポーネント「空の状態」](/ja/smart/feedback/empty-state/)（`kind="processing"`, `value`）で表示します。

## サンプル

:::example {id="components/placeholder/basic" label="アクションをもつ空のセクション"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `sf-placeholder` → 画像 `sf-placeholder__visual` および `sf-placeholder__content` → `sf-placeholder__header` と `sf-placeholder__title` および `sf-placeholder__description`、その後 `sf-placeholder__actions` です。

- ブロック、`sf-placeholder__content` およびタイトル `sf-placeholder__title` は必須です。タイトルは状態を示します。
- `sf-placeholder__description` 原因または次のステップを示す。
- `sf-placeholder__visual` — イルルストレーションまたは大きなアイコン。ブロックの直接の子要素であり、縮小されません。
- `sf-placeholder__actions` ユーザーが状況を修正できる場合、一つの明確なボタンを表示します。
- JavaScriptなしで動作します。

## バリエーション

### レイアウト

`sf-placeholder--column`, `sf-placeholder--row` • [リファレンス](#クラス)

`sf-placeholder--column` は画像をテキストの上に置き、全体を中央に揃えます。セクション中央の空の状態に向く既定のレイアウトです。`sf-placeholder--row` は画像とテキストを横に並べ、テキストを行頭に揃えます。表の上など、幅のある領域に向いています。

:::example {id="components/placeholder/overview" label="フィルラーパターン"}
:::

### 空です、見つかりません、エラーです

同じマーキングは3つのよくあるケースをカバーします。セクションが最初から空です——ヘッダーがその中に何かがあると述べており、メインボタンで最初の記録を作成します。検索結果が見つかりません——ヒントが検索キーワードを表示し、ボタンでその検索をリセットします。データのロードが失敗しました——赤色のアイコンが表示され、テキストが原因を説明し、ボタンで再ロードを実行します。

:::example {id="components/placeholder/states" label="空のセクション、空の検索およびロードエラー"}
:::

## アクセシビリティ

- フィルダのタイトル — レベルごとの実際のタイトル（`h2`–`h4`）で、空状態がページ構造に含まれるようにします。
- 装飾用の図は読み上げ対象から外します。アイコンには `aria-hidden="true"` を指定し、画像には空の `alt` を指定してください。
- ユーザーの操作（検索、フィルタ）後に空の状態が表示された場合、その領域を `role="status"` で囲み、フィルダを通知します。
- アクションボタンは行動を示し、状態を示さない:「プロジェクトを作成」、ではなく「空」。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-placeholder` |
| 構成要素 | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| モディファイザー | `sf-placeholder--column`, `sf-placeholder--row` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-placeholder`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## 関連項目

- [スケルトン](/ja/components/feedback/skeleton/)
- [強調アイコン](/ja/components/content/featured-icon/)
