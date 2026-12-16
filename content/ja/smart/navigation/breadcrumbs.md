---
title: "パンくずリスト"
description: "サイトのルートから現在のページまでの経路を表示します。長い経路は自動で折りたたみます。"
---

# パンくずリスト

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

現在のページがサイト階層のどこにあるかを示します。上位階層へのリンクを並べ、末尾に現在のページ名を表示します。長い経路は自動で折りたたみます。経路は文字列またはデータで指定できます。第 3 階層以降など、上位のセクションに戻りたいページで使います。

静的な HTML には、JavaScript を必要としない[パンくずリストの CSS クラス](/ja/components/navigation/breadcrumbs/)も使えます。

## 使用例

:::example {id="smart-components/breadcrumbs/overview" label="商品までの経路" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## マークアップ

`items` に項目を指定します。

```html
<sf-breadcrumbs aria-label="商品までの経路" items="カタログ::href=/catalog|照明"></sf-breadcrumbs>
```

短縮記法では `|` で項目を区切り、`::` の後に項目のフィールドをカンマ区切りで指定します。例は `カタログ::href=/catalog|照明` です。使用できるフィールドは `href`、`icon`、`target`、`rel`、`aria-label` と `disabled` フラグです。JSON 配列なら同じフィールドに加えて `label` に表示名を指定します。同じ属性を持つ子要素 `<sf-breadcrumbs-item>` として渡すこともできます。

既定では末尾の項目が現在のページとなり、`aria-current="page"` を持つテキストとして表示されます。そのほかの項目は `href` があればリンク、なければボタンです。ボタンが押されたときの処理は、アプリケーションでイベントを受け取って実装します。

## バリエーション

### アイコン

`separator-icon`、`home-label`、`home-icon` • [属性の一覧](#属性)

項目の `icon` フィールドでアイコンを付けます。区切りは既定の `chevron_right` から `separator-icon` で変更できます。先頭の項目にラベルがない場合は、`home-label` と `home-icon` を使います。

:::example {id="smart-components/breadcrumbs/icons" label="項目と区切りのアイコン"}
:::

### 長い経路

`max-items` • 既定値は `0` • [属性の一覧](#属性)

経路が 1 行に収まらないと、先頭と末尾側の項目を残して中間の項目を「…」ボタンにまとめます。押したときのイベントには、隠れた項目が `item.hiddenItems` に入ります。`max-items` に 3 以上を指定すると、表示件数がその上限を超えたときにも折りたたみます。`0` なら件数の上限はありません。

:::example {id="smart-components/breadcrumbs/long-path" label="長い経路の折りたたみ"}
:::

### 現在のページ

`current` • 既定値は `last` • [属性の一覧](#属性)

`current="last"` では末尾の項目に現在のページであることを示し、リンクを付けません。`current="none"` では、ページの見出しの上に親階層だけを表示します。現在のページ名は見出しにあり、アドレスを持つすべての項目がリンクになります。`sf-header-page` 内ではこちらが既定です。

:::example {id="smart-components/breadcrumbs/current" label="現在のページを含む経路と親階層だけの経路"}
:::

### 同じ階層のセクション

`siblings` • [属性の一覧](#属性)

`siblings` を有効にすると、各項目の直後に矢印ボタンを表示できます。そこから同じ階層のメニューを開き、たとえばカタログに戻らずに「フライパン」から「鍋」へ移動できます。項目の `siblings` フィールドに `{label, href}` の配列を指定します。候補がない項目にボタンは付きません。

:::example {id="smart-components/breadcrumbs/siblings" label="同じ階層のメニュー"}
:::

## 状態

### 無効な項目

項目に `disabled` フラグを指定すると選択できなくなります。

:::example {id="smart-components/breadcrumbs/state-disabled" label="無効な項目"}
:::

## 動作

### 項目を押したとき

項目を押すと、バブリングとキャンセルが可能な `sf-breadcrumbs-press` を発行します。`event.detail` の `item` は項目のデータ（`label`、`href`、`value`、`ellipsis` など）、`index` は表示中の項目内の位置、`items` は表示中の項目一覧です。「…」ボタンの `item` には `ellipsis: true` と `hiddenItems` が入ります。`onItemClick(handler)` の引数は `(item, detail, event)` です。

`event.preventDefault()` で「…」メニューを開く動作を取り消せます。`href` を持つ項目は通常のリンクで、この操作でリンク先への遷移は取り消されません。

シングルページアプリで画面遷移を扱うには、項目に `href` を設定せず `value` を渡します。項目はボタンとして描画され、遷移先をアプリ側で決められます。

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

この例では `href` のない項目に `value` を設定し、ページ内のルーターで再読み込みせずにセクションを切り替えます。

:::example {id="smart-components/breadcrumbs/router" label="再読み込みせずに移動" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## アクセシビリティ

- ルートはアクセシブルな名前を持つ `nav` ランドマークです。既定の名前はページの言語に応じて決まります。経路が複数ある場合は `aria-label` で個別に名前を付けます。
- 「…」ボタンの既定名もページの言語に従います。`expand-label` で「非表示の項目を表示」などの名前を指定できます。
- リンクと「…」ボタンには `Tab` で移動できます。現在のページの項目はフォーカスを受けず、`aria-current="page"` を持ちます。
- 区切りとアイコンは支援技術から隠します。アイコンだけの項目には `aria-label` で名前を付けます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `current` | 文字列 | `last` | `last`、`none` | `last` は `current` 指定の項目を現在のページとします。指定がなければ末尾の項目が対象です。ただし末尾に `current: false` がある場合は除きます。`none` は親階層だけを表示し、アドレスを持つ各項目をリンクにします。`sf-header-page` の `path` スロットでは `none` が既定です。 |
| `siblings` | 真偽値 | 偽 | — | `items[].siblings` の候補を項目の後のボタンからメニューで選べるようにします。 |
| `separator-icon` | 文字列 | `chevron_right` | — | 区切りのアイコン。 |
| `home-icon` | 文字列 | `home` | — | 先頭項目のアイコン。 |
| `home-label` | 文字列 | 空 | — | 先頭項目のラベル。 |
| `item-class` | 文字列 | 空 | — | 項目の CSS クラス。 |
| `link-class` | 文字列 | 空 | — | リンクの CSS クラス。 |
| `current-class` | 文字列 | 空 | — | 現在の項目の CSS クラス。 |
| `separator-class` | 文字列 | 空 | — | 区切りの CSS クラス。 |
| `container-class` | 文字列 | 空 | — | コンテナの CSS クラス。 |
| `expand-label` | 文字列 | — | — | 空ならページの言語に従います。英語では “Show hidden breadcrumbs” です。 |
| `expand-on-ellipsis` | 真偽値 | 真 | — | 「…」を押すとその横に隠れた項目のメニューを開きます。`false` ならページ側で `sf-breadcrumbs-press` を処理します。 |
| `max-items` | 整数 | `0` | 0 以上 | 3 以上で先頭、「…」、末尾側を含む表示件数の上限を設定します。0 は上限なしで、1 行に収まらない場合だけ折りたたみます。 |
| `aria-label` | 文字列 | 空 | — | 空ならページの言語に従います。英語では “Breadcrumb” です。 |
| `items` | リスト | `[]` | — | 経路の項目。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `getCapturedItems()` | オブジェクトのリスト | 子要素 `sf-breadcrumbs-item` を `label`、`href`、`icon`、`current`、`active`、`disabled`、`ellipsis`、`target`、`rel`、`itemClass`、`containerClass`、`ariaLabel`、`value`、`hiddenItems` を持つデータに変換します。 |
| `getDisplayItems(items?: array)` | オブジェクトのリスト | 実際に表示する項目を返します。折りたたみ中は幅と `max-items` に応じて隠れる項目をまとめた「…」が入り、表示順に番号が付きます。現在のページは最大 1 件です。 |
| `setState(nextState?: object)` | オブジェクト | キーを camelCase から kebab-case に変換して属性に設定します。配列は JSON、`true` は空属性、`false`、`null`、`undefined` は属性の削除として扱い、要素を返します。 |
| `onItemClick(handler: function, options?: object\|boolean)` | オブジェクト | `sf-breadcrumbs-press` に `(item, detail, event)` を受け取るハンドラーを登録し、要素を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | 項目を押したとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-breadcrumbs>`、契約 `smart.breadcrumbs`、バージョン `1.2.11` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | コードの読み込み中は、サーバーが `data-sf-skeleton="line"` を出力して 1 行のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ナビゲーションとして読み上げられます。ラベルまたは `aria-label` を指定します。`Tab` で移動し、リンクは `Enter`、「…」ボタンは `Enter` またはスペースキーで開きます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/breadcrumbs` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-breadcrumbs` |

## 関連項目

- [ステップ](/ja/smart/navigation/steps/) — 一連の処理の各段階。
- [ツリー](/ja/smart/navigation/tree/) — セクションの階層全体を表示。
- [パンくずリストの CSS クラス](/ja/components/navigation/breadcrumbs/) — 静的なマークアップで同じ経路を表示。
- 実装例：[管理画面の構成](/ja/recipes/navigate/admin-frame/)、[レコードの詳細画面](/ja/recipes/edit/record-card/)、[レコード一覧](/ja/recipes/find/resource-list/)
