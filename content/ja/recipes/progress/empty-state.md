---
title: "空の画面と最初の操作"
description: "初回利用時、検索結果がない場合、データを読み込めない場合を区別し、理由と説明、次に実行できる操作を一つ示します。"
---

# 空の画面と最初の操作

新しいセクションにまだ項目がないときは、理由を説明し、「商品を追加」「サイトを作成」「メンバーを招待」のように次の操作を一つ示します。データの準備中、フィルターに一致しない場合、接続や読み込みの失敗、権限がない場合も一覧は空になります。原因ごとに説明と操作を変えます。

## 使用例

「追加」ボタンをクリックすると、最初の商品が表示されます。画面には、「リセット」ボタンがあり、それをクリックすると、画面を初期状態に戻します。

:::example {id="recipes/empty-state/overview" label="最初の商品" preview=sandbox log_console=true log_open=false}
:::

## 適した場面

| なぜ空っぽ | `kind` | アクション |
|:---|:---|:---|
| レコードがまだない | `no-data` | 最初のレコードを作成する主操作を一つ表示 |
| セクションを初めて開いた | `first-use` | 説明と「最初のサイトを作成」などの操作を一つ表示 |
| データを準備中 | `processing` | 操作を置かず、処理内容と待ち時間を伝える |
| 検索や絞り込みに一致しない | `nothing-found` | 「絞り込みを解除」または「すべて表示」 |
| 接続できない | `offline` | 確認すべき項目と「再試行」 |
| 読み込みに失敗した | `error` | コンポーネントに組み込まれた「再試行」 |
| 閲覧権限がない | `no-access` | 操作を置かないか、「アクセスを申請」 |

画面のセクションが空の場合、枠内にリストの代わりに `2` のサイズが表示されます。パネルと表では `1/2`、ドロップダウンリストと検索では1行 (`layout="inline"`) が表示されます。

## 状態

空白には様々な種類があり、それぞれが異なるメッセージを伝えます。初めての空白は、説明と一つの行動を伴います。データが準備される際、何が起こっているのか、どれくらいの時間がかかるのかを説明します。何も見つからない場合、検索をどのように変更すればよいかを示します。接続が確立しない場合、エラーの読み込みを表示し、「再試行」という通知を表示します。

:::example {id="recipes/empty-state/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

画面上に空白の状態が表示され、操作ボタンは画面いっぱいに表示されます。「例を全画面表示」を選択し、電話の画面幅に合わせてください。

:::example {id="recipes/empty-state/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面が空の状態—コンパクトな構成で：`data-sf-density="compact"` 描画、テキスト、およびボタンをステップに省略します。

:::example {id="recipes/empty-state/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| セクションの見出し | [ページヘッダー](/ja/smart/composite/page-header/) | レコードがなければ `count` と `actions` のボタンを省略。主操作は空の状態だけに置く |
| 空の状態 | [空の状態](/ja/smart/feedback/empty-state/) | `kind="no-data"`、`size="2"`、`heading-level="2"` と適切な `heading`、`text` |
| 最初の操作 | [ボタン](/ja/smart/actions/buttons/) | 既定のスタイルのボタンを `actions` スロットに置く |
| 表示位置 | 枠 | 今後リストが表示される位置に `radius-surface border border-outline-variant` を指定 |
| 最初のレコード | [リスト](/ja/smart/content/list/) | 空の状態を一覧に置き換え、「追加」ボタンをヘッダーに移す |

## アクセシビリティ

- スクリーンリーダーの見出し移動で見つけられるよう、セクションに合った `heading-level` を設定します。
- イラストは装飾として読み上げ対象から外し、見出しと本文で状況を説明します。
- ボタンには「商品を追加」のように作成する対象を含めます。
- 最初のレコードが表示されたら、そのレコードにフォーカスを移します。

## 実装のポイント

:::example {id="recipes/empty-state/do-dont" label="実装のポイント"}
:::

- 空の状態では次に進む操作を一つに絞ります。インポートやヘルプは補足リンクにするか、最初のレコードを追加してから表示します。
- 絞り込みの結果が空なら、その理由と解除方法を示します。「商品がありません」では、既存の商品が消えたと誤解されます。
- 「追加」は空の状態で一度だけ表示し、最初のレコードを作成したらヘッダーに移します。
- 読み込みに失敗した場合は `kind="error"` と「再試行」を表示します。「一致する結果はありません」は検索結果が空のときだけに使います。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「空の画面と最初の操作」。リリース ui-1ed6b6c9a040。
実装のルール：
1. レコードがなければ no-data、初回利用は first-use（作成操作を一つ）、準備中は processing（状況と所要時間を説明）、検索結果が空なら nothing-found。接続切れは offline（手動と自動の再試行）、読み込み失敗は error（再試行ボタンは組み込み）、権限不足は no-access。
2. セクション全体が空なら、一覧の位置に radius-surface border border-outline-variant の枠を置き、sf-empty-state size="2" heading-level="2" を使う。パネルでは size="1/2"、ドロップダウンでは layout="inline"。
3. slot="actions" に操作を一つ置く。no-data は既定の sf-button、nothing-found は「絞り込みを解除」ボタンに appearance="outline" scheme="on-surface" を指定する。
4. レコードがない間は sf-header-page に count や操作ボタンを表示しない。最初のレコードの追加後に「追加」をヘッダーに移す。再読み込みせずに切り替える場合は、初期化時から <div slot="actions" hidden> にボタンを置き、後で hidden を外す。 -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="商品">
      <sf-breadcrumbs slot="path" aria-label="ページへのパス" items='[{"label":"ショップ","href":"/shop/"},{"label":"商品"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="商品はまだない。" text="商品を最初に追加する - 店が注文を受け取る.">
        <sf-button slot="actions" icon-start="add" text="商品を追加する" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## 関連項目

- [レコード一覧](/ja/recipes/find/resource-list/) 検索後空き
- [ドロワー内のフィルター](/ja/recipes/find/filter-drawer/) - フィルター後空
