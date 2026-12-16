---
title: "レイアウトの階層"
description: "レイアウトをページ、セクション、コンポーネントに分ける方法と、Framework が提供するノード型を説明します。"
---

# レイアウトの階層

この章は、レイアウトの責任レベル、ノードの種類およびFrameworkの組み込みタイプについて説明しています。

## 三つの階層と役割

レイアウトは上から下へと読まれます。

| 階層 | 何のために責任を持つのか | 何をしないのですか |
|:---|:---|:---|
| **ページ** | 1ドキュメントの境界、共通コンテナー | 他のページの内側に挿入されません |
| **セクション** | ページの意味的な部分：導入、メリット、提供、連絡先 | データをロードせず、操作も実行できません。 |
| **コンポーネント** | セクション内の特定の要素：ボタン、カード、フィールド | 隣人を管理しません |

レベルを選択する方法：

- 必要なのは隣接要素や全体のトーンの配置だけです — **セクション**。
- 複数のページで同じテーマのページ部分が再利用されています — それを**ブロック**として保存してください。つまり、Recipe（ブロック）テンプレートにします ([ブロック](/ja/guide/layouts/building/block/))。
- 繰り返し可能なインターフェイス要素 — カテゴリから**コンポーネント**。
- 行動と状態を持つ要素が必要です — **スマートコンポーネント**（[レイアウトにおけるスマートコンポーネントと合成コンポーネント](/ja/guide/layouts/building/smart-component/#宣言的契約)）。

各段落を個別にセクションに囲まないでください。過剰なネストはドキュメントを複雑にし、追加の価値をもたらしません。

たとえば商品カタログのセクションに見出しと二つのカラムを配置し、一方に絞り込み、もう一方に商品カードを置きます。絞り込みをリセットするボタンはコンポーネントとして扱います。この構造を表すドキュメントは次のとおりです。

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.ja.json" lang="json" title="カタログのページ、セクション、コラム"}
:::

## ノードの種類

各ノードは**タイプ**を持ちます。タイプとは、ノードが受け取るデータと設定、スロット、描画方法、必要なリソースに関する契約です。この契約は**タイプのマニフェスト**（[タイプのマニフェスト](/ja/guide/layouts/reference/type-manifest/)）に記述され、複数のマニフェストが**タイプのレジストリ**を形成します。タイプが不明なノードは拒否されます——フレームワークがそのタイプを推測できません。

タイプ名はスペースと名前からなります: `layout.section`, `content.paragraph`, `smart.button`, `project.product-card`.

## 組み込み型

フレームワークは、独自の型を一切必要とせず、ページを構築するための基本的な型を提供します。

| タイプ | 用途 | 描画 |
|:---|:---|:---|
| `layout.page` | ドキュメントのルート、スロット `default` | `<main>` |
| `layout.section` | 意味のセクション、スロット `default` | `<section>` |
| `layout.columns` | カラム、スロット `columns`、設定 `columns` 1 から 12 まで | カラムのグリッド |
| `layout.container` | セクションの幅の一部を占めるスロット `default` | `<div>` コンテナで |
| `layout.grid` | ブロックのグリッド（カタログでの名前）：同じ大きさのセル、スロット `default`、デフォルトでどの画面でも3列、間隔5。何も描画しないブロックにはセルを割り当てない | グリッドを持つ `<div>` |
| `layout.spacer` | 縦方向の空きスペース、 `size` の設定（1 から 8 まで） | 空 `<div>` |
| `layout.area` | 作者が書く場所、フォルダ内 | `<div>` |
| `content.heading` | レベル1〜6の見出し | `<h1>`–`<h6>` |
| `content.paragraph` | 構造化テキストの段落 | `<p>` |
| `layout.regions`, `layout.region` | ページの名前付き領域 ([ページ領域](/ja/guide/layouts/building/slots/#ページの領域)) | 基準点 `header`、`main`、`aside` など |
| `layout.scope` | ルートでコンポーネントを結びつけるための共通の親 ([マップ内の複合コンポーネント](/ja/guide/layouts/building/composite-smart-component/)) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | ボタン（ `href` — ボタンとして表示されるリンク）、アイコンボタン、ラベル、アイコン | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | ブロックごとのフォーム（設定 `method`: `post` または `get`）およびそのフィールド。署名のないフィールドは、その名前をもとに語を取得する（`name`, `phone`, `email`, `message`）またはドキュメントの言語で「フィールド」。 | `<form>`, `<sf-input>`, `<sf-input-textarea>`, `<sf-checkbox>`, `<sf-switch>`, `<sf-dropdown>`, `<sf-button>` フォームの送信 |

エディターのカタログでは、二つのブロックが同じ名前を持つことはなく、名前で検索するとまさにそのブロックが挿入されます。`layout.grid` は「ブロックのグリッド」、`form.select` は「ドロップダウンリスト」、`form.textarea` は「複数行フィールド」です。

バリエーション `accent` のセクション（`layout.section`）は、フォン `accent` — `bg-primary color-on-primary` を設定し、そのブロック内のテキストは `on-primary` の役割を担います。

完全なリストおよび許容される値 — タイプレジスト（`distr/core/contracts/composition-types.v1.json` 供給 `ui`）にて。

組み込みタイプのノードは、属性 `data-sf-composition-id` でノードのIDを指定して出力されます。編集者がホルスト上でそのノードを検索する際に使用されます（[ホルストとオーバーレイ](/ja/guide/layouts/editor/overview/#キャンバスとオーバーレイ)）。スマートコンポーネントのノードは、この属性を含まないコンポーネントタグで出力されます。タイプごとのレンダラーは、編集者がそのノードを選択する必要がある場合に、この属性を自動で追加します。

ビルトインタイプのデータと設定：

| タイプ | ノードのフィールド | オプション `presentation` |
|:---|:---|:---|
| `layout.page` | スロット `default` | — |
| `layout.section` | スロット `default` | プリセット `surface`, `contrast`; モディファイザー `contained`, `spacious` |
| `layout.columns` | `props.columns` — 1 から 12 までの整数。スロット `columns` — 1 から 12 の子供 | modifier `equal`, `responsive` |
| `content.heading` | `data.level` — 1 から 6 まで。 `data.content` — ステータス付きテキスト。 `props.align`, `props.hidden` — 各スクリーンごとに別々 | — |
| `content.paragraph` | `data.content` — 構造化されたテキスト。 `props.align`、`props.hidden` — 各画面ごとに別々の | modifier `lead`, `muted` |

スロット `default` および `columns` は、カテゴリーノード `layout`、 `content` および `smart` を受け取ります。

組み込みレンダラーが出力する内容：

- `layout.columns`（1.1.0）は SIMAI Framework のユーティリティで `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">` を生成し、`columns` スロットの子を一つずつ `<div class="sf-composition-column">` で囲みます。子一つが一列に相当します。`columns` と `gap` は画面幅別に指定できます。`"columns": {"xs": 1, "md": 2}` なら `grid-col-1 md:grid-col-2` が適用され、単一値の `"columns": 2` はスマートフォンを含むすべての画面に適用されます。一列に複数ノードを置くには `layout.section` にまとめ、`columns` の子にこのセクションを配置します。各ノードはその `default` スロットに置きます。これは各段落に不要なセクションを追加する操作とは異なります。子の数は `columns` の設定値と照合しないため、`columns: 2` でも三つ目の子は診断なしで三列目になります。
- `presentation` はタイプのマニフェストで検証されます。HTMLにおけるセクションやコラムのプレセットおよびモディファイカは含まれません。段落のモディファイカはユーティリティを出力します: `lead` — `text-large color-on-surface-variant`, `muted` — `color-on-surface-variant`.
- `content.heading` および `content.paragraph` は `<h1>`–`<h6>` および `<p>` を表示します。設定がなければクラスは存在せず、デフォルトのテキストスタイルで表示されます。`align` は `text-start`、 `text-center`、または `text-end` を表示し、 `hidden` は `hidden` または `block` を表示します。各スクリーンでは別々の設定が適用されます。`"align": {"xs": "center", "md": "start"}` は `text-center md:text-start` を提供します（マークとリンクの表示 — [構造化テキスト](/ja/guide/layouts/content-and-data/structured-text/) を参照）。
- `layout.section` (1.2.0) では設定なしにマージンとページコンテナの余白が表示されます: `<section class="p-y-8">` パーティー部分 `frame` および `content` (詳細は[セクション](/ja/guide/layouts/building/section/)を参照)。
- `layout.page` は常に `<main>` を出力します。プロジェクトページにすでに `<main>` が存在する場合、ドキュメントのルートとしてセクション（`layout.section`）またはその他のタイプを使用します。ドキュメントのルートはページである必要はありません。
- 列 `render()` は `assets` リソース `composition/layout` と呼ばれます。その名前のファイルはパッケージに含まれていません：その役割を代行するのはページの CSS です。

### 幅の狭い画面でのカラム

`layout.columns` 1.1.0 から SIMAI Framework のユーティリティがカラムのグリッドを表示し、CSS によるカラムの設定は不要です。`columns` の値はすべてのスクリーンで適用されます。スマートフォンでカラムを縦に並べるには、各スクリーンごとに値を設定してください。

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

キーポイントは、ユーティリティと同じです（参照：[画面幅：キーポイント](/ja/guide/utilities/conditions/#画面幅のブレークポイント)）。ステップ `gap` は空間スケールからの値です（参照：[インターバルの値](/ja/guide/size-and-type/spacing-scale/)）。HTMLにおけるモディファイア `equal` および `responsive` は適用されません。
