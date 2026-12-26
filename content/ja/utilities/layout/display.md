---
title: "要素の表示形式"
description: "ブロック、インライン、フレックス、グリッド、表の一部、非表示など、要素がフローに参加する方法を指定します。"
---

# 要素の表示形式

表示クラスは、プロパティ `display`: ブロック、行、フレックスまたはグリッドコンテナー、テーブルの一部、または完全な非表示を設定します。要素がテグのデフォルトレイアウトとは異なるレイアウト方法が必要な場合、または画面の幅に応じて表示・非表示を切り替える必要がある場合に使用します。

## 使用例

### ブロックとインライン

1行の要素で、段落内に幅とマージンをもつ。サンプルの上に表示されるラベルは、その要素に適用されているクラス名です。

:::example {id="utilities/layout/display" label="inline, inline-block および block"}
:::

### フレックスとグリッド

`flex` と `grid` は直接の子要素を配置します。`inline-` で始まるクラスでも内部の配置は同じですが、コンテナー自体は文章の行内に置かれます。

:::example {id="utilities/layout/display-flex-grid" label="フレックス・およびグリッドコンテナー"}
:::

### フロートとラッパー

`flow-root` 内部にフロートブロックを保持します。 `content` ウェルトを削除します。その子要素は親要素の子要素として展開されます。赤い枠は、クラスを持たないオーバーを示しており、その状態では1つのフレックス要素として残ります。

:::example {id="utilities/layout/display-flow" label="flow-root と content"}
:::

### テーブル

テーブルクラスは、通常のブロックを行と列に分割します。列の幅は最も広いセルによって決まります。

:::example {id="utilities/layout/display-table" label="表形式のレイアウト"}
:::

### 非表示と画面幅

`hidden` レイアウトから要素を削除します。幅のプレフィックス付きクラスは、指定された幅から幅が広い範囲で動作します。表示ウィンドウの幅を変更してください：幅 `md` から開始すると、一部のサンプルが表示され、他のサンプルは非表示になり、最後の項目は1行に変更されます。

:::example {id="utilities/layout/display-responsive" label="非表示と幅のプレフィックス"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `block` | `display: block` | — |
| `inline-{値}` | `display: inline-{値}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{値}` | `display: table-{値}` | `caption`, `cell`, `column`, `row` |
| `table-{値}-group` | `display: table-{値}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:block`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### ブロックとインライン

`block` は新しい行から始まり、その行の幅を使います。`inline` はテキストの中に配置され、幅を指定できず、上下の余白で行間も広がりません。`inline-block` は行内に配置されますが、ブロックと同様に寸法と余白を指定できます。`list-item` はブロックにリストマーカーを付けます。

```html
<span class="inline-block p-1">行内に配置し、余白を付ける</span>
```

### フレックスとグリッド

方向、改行、揃え方、およびカラムは、それぞれのセクションにクラスを定義します。 `flex` および `grid` は、のみレイアウトを含みます。

```html
<div class="flex gap-1">
  <span class="flex-1">要素1</span>
  <span class="flex-1">要素2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- グリッドアイテム -->
</div>
```

### 表形式のレイアウト

`table`, `table-row-group`, `table-row`, `table-cell` およびその他のテーブルクラスは、通常の要素をテーブルのように配置します。`display-table` は `table` の別名で、同じ値を持ちます。テーブルデータには `<table>` を使用してください。テーブルクラスは表示を変更するだけであり、マークアップの意味は変わりません。

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">セル1</div>
      <div class="table-cell">セル2</div>
    </div>
  </div>
</div>
```

### 独自のボックスを持たないラッパー

`content` は `display: contents` を定義する： wrapper は独立した領域ではなくなり、その子要素は親要素の直接の子要素として展開される。

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### 画面幅で表示を切り替える

異なるスクリーンで表示・非表示を管理するには、基本クラスと幅を表すプレフィックスを持つクラスの2つを使用します。

```html
<nav class="hidden md:block">md の幅で表示されます</nav>
<button type="button" class="md:hidden">mdまで幅で表示されます</button>
```

## 制限

- `content` の要素には自らの領域がありません。その背景、枠、および内部のマージンは描画されません。意味を持つ要素（ボタン、リスト、テーブルのヘッダーなど）にこのクラスを適用しないでください。スクリーンリーダーなどの補助技術がその役割を失う可能性があります。
- `hidden` は要素を非表示にし、スクリーンリーダーなどに通知しません。視覚的にのみ隠すテキストは、[`sr-only`](/ja/utilities/interactivity/sr-only/) クラスで隠してください。
- ステートのプレフィックスは存在しません： `hover:hidden` およびそのようなクラスは存在しません。

## 関連項目

- [フレックスアイテムの伸縮](/ja/utilities/flex/flexibility/)
- [グリッドの列テンプレート](/ja/utilities/grid/grid-template-columns/)
- [フロート要素](/ja/utilities/layout/float/)
- [要素の表示と非表示](/ja/utilities/layout/visibility/)
- [視覚的に隠すコンテンツ](/ja/utilities/interactivity/sr-only/)
