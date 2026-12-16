---
title: "カード"
description: "背景色、細い枠線、角丸を持つ 1 枚のパネルに、複数のコンテンツをまとめます。"
profile: reference
---

# カード

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

カードは、タイトル、段落、リスト、アクションを複数のブロックとして一つの領域にまとめて、細かい境界線と丸い角を持つように表示します。ページ内の他の部分からこのブロックグループを離す必要があるとき（商品カタログ内の商品、プラン、タイムライン内の記録など）に使用します。このコンポーネントには独自のJavaScriptは存在しません。

## サンプル

:::example {id="components/card/overview" label="タイトル付きカード"}
:::

## マークアップ

最小の構成は上記の例のように： `<div class="sf-card">` ブロック内にブロックを含む。

- ブロック内の要素は、1つのカラムで配置され、テキストのリズムに合わせた間隔をもつ。`--sf-content--space-text`
- ブロックの外側のマージンは削除されます：見出しまたは段落内ではページのマージンを追加しません。
- カードのセマンティクスは存在しません。その中身が1つの記事または1つのリンクである場合、この要素はカードの内部に配置され、カードそのものに設置されません。

このコンポーネントがコンテンツブロック `content.card` を描画します（`props.variant`: `default` または `plain`）、そして `content.grid` がカードをカラムに分割します。[コンテンツブロック](/ja/guide/layouts/content-and-data/content-types/) を参照してください。

## バリエーション

### 枠線なし

`sf-card--plain` • [リファレンス](#クラス)

`sf-card--plain` コลムを保持しますが、表面を削除します：塗りつぶし、境界線、および内側のマージンは存在しません。カードのグリッドに適しています。枠は必要ありません。

:::example {id="components/card/plain" label="枠付きカードと枠なしカード"}
:::

### 構成

カードの本文には、見出し、段落、リスト、ボタンの通常のテキストブロックが並ぶ。これらは縦に並び、テキスト間の間隔をもつ。カードは独自の部分を持たない。ボタンはカード全体の幅をもつ `sf-button--full-width`。

:::example {id="components/card/composition" label="料金プランカード"}
:::

### カードのグリッド

カードはグリッドで配置されます：スマートフォンでは1列、幅が広いと2列、3列に。同じタイプのカードのリストは `ul` でマークアップし、リンクはタイトルに設定してください。そのようにすると、画面読み取りプログラムはカードのタイトルを読み取り、全体のテキストは読み取らないで済みます。

:::example {id="components/card/grid" label="3枚のカードからなる記事一覧"}
:::

## アクセシビリティ

強制色モードでは、境界は `CanvasText` で描かれます。
## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-card` |
| 構成要素 | `sf-card-header` |
| モディファイザー | `sf-card--plain` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-card`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-card-background-color` | カードの埋め込み。 | `var(--sf-surface-card)` |
| `--sf-card-color` | カードのテキストの色です。 | `var(--sf-on-surface)` |
| `--sf-card-border-color` | カードの境界線の色です。 | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | カードの境界線の厚さ。 | `var(--sf-px)` |
| `--sf-card-radius` | カルトゥードの角の丸め方 | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | コンテンツの上と下に間隔をあける。 | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | コンテンツの左右に与える余白。 | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | カードブロック間の間隔。 | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | カートの内部の見出しは、その名称です。 | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | カード内のヘッダーの満たされ方 — その名称です。 | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-card`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## 関連項目

- レシピ：[「記録カード」](/ja/recipes/edit/record-card/)、[「タイル表示」](/ja/recipes/notify/dashboard/)、[「設定フォーム」](/ja/recipes/edit/settings-form/)
