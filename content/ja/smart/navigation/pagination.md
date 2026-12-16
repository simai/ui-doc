---
title: "ページネーション"
description: "長い一覧をページに分けます。矢印と番号入力、ページごとの表示件数、追加読み込みを選べます。"
---

# ページネーション

:badge[sf-pagination]{value=1.11.0 variant=outline scheme=on-surface size=1/2}

カタログ、検索結果、管理画面の表など、一つの長い一覧で現在のページを示し、別のページに移動できるようにします。アプリケーションが件数とページ番号を渡し、移動イベントに応じて必要なレコードを読み込みます。

前後の記事など、順序のある別のコンテンツへの移動には[前後のページへのナビゲーション](/ja/smart/navigation/pager/)を使います。静的なマークアップには[ページネーションの CSS クラス](/ja/components/navigation/pagination/)があります。

## 使用例

:::example {id="smart-components/pagination/overview" label="検索結果のページ移動" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## マークアップ

一覧の件数、表示形式、ナビゲーション領域の名前を指定します。

```html
<sf-pagination appearance="numbers" aria-label="カタログのページ"
  current="1" total="240" page-size="20"></sf-pagination>
```

`total` は全件数、`page-size` は 1 ページの件数、`current` は 1 から始まる現在のページ番号です。ページ数は自動計算され、現在の番号も範囲内に収まります。

## バリエーション

`appearance` で表示形式を選びます。先頭・末尾で使えないボタンもその場に残るので、ページを送っても行の幅は変わりません。

### ページ番号の入力

`appearance` • 既定値 `field` • [属性の一覧](#属性)

`appearance="field"` は管理画面の密な表に適しています。最初・前・次・最後の矢印と、現在の番号を入力する欄、総ページ数を表示します。番号を入力して Enter で移動します。範囲外は最初か最後のページに調整します。欄の幅は最長の番号に合わせて一定です。

:::example {id="smart-components/pagination/field" label="ページ番号の入力欄"}
:::

### ページ番号の一覧

`appearance` • 既定値 `field` • [属性の一覧](#属性)

`appearance="numbers"` は「‹ 1 … 4 [5] 6 … 12 ›」のように表示し、サイト、カタログ、検索に適しています。最大 7 枠、携帯画面では 5 枠を使い、先頭と末尾を常に表示して間を省略記号で示します。

:::example {id="smart-components/pagination/numbers" label="ページ番号の一覧"}
:::

### 前と次

`appearance` • 既定値 `field` • [属性の一覧](#属性)

`appearance="arrows"` はページ数が不明または概算のとき、「前へ・3 ページ・次へ」と表示します。最後への移動ボタンや番号欄はありません。`has-next` が次のページの有無を示します。

:::example {id="smart-components/pagination/arrows" label="前後への移動"}
:::

### 先頭と続き

`appearance` • 既定値 `field` • [属性の一覧](#属性)

`appearance="cursor"` は次のまとまりの有無だけが分かる一覧向けです。先頭に戻る操作と次に進む操作を表示し、現在番号と最終ページは表示しません。`has-next` で続きを指定します。

:::example {id="smart-components/pagination/cursor" label="カーソルによる移動"}
:::

### さらに表示

`appearance` • 既定値 `field` • [属性の一覧](#属性)

`appearance="more"` は「さらに 20 件を表示」の下に「240 件中 40 件を表示」と細い進捗バーを置きます。押すと `sf-pagination-load-more` を送り、アプリが一覧の末尾に追加します。`current` は表示したまとまりの数です。全件表示後は件数だけが残ります。この形式は矢印と別の行に置きます。

:::example {id="smart-components/pagination/more" label="一覧の末尾に追加" log="sf-pagination-load-more" log_open=false}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

`size` は入力欄・ボタン・ページ番号に共通のサイズ段階で、`1`（既定）または `1/2` です。管理画面の密度は `size` ではなく領域で指定します（下の「密度」を参照）。

:::example {id="smart-components/pagination/sizes" label="二つのサイズ"}
:::

### 密度

`data-sf-density` • [表示密度](/ja/guide/size-and-type/density/)

コンパクト密度（画面またはパネルのルートに `data-sf-density="compact"`）では、入力欄、ボタン、ページ番号がボタンや入力欄とともに一段階小さくなります。専用の密度属性はなく、明示した `size` が密度より優先されます。スマートフォンでは密度が効かないため、二つの例は同じ表示になります。

:::example {id="smart-components/pagination/density" label="標準密度とコンパクト" preview=inline}
:::

## 状態

### 一覧の先頭と末尾

最初のページでは「先頭へ」「前へ」、最後では「次へ」「最後へ」を無効にします。どのボタンも位置は変わりません。

:::example {id="smart-components/pagination/ends" label="先頭と末尾のページ"}
:::

### 読み込み中

`show-more-busy` • [属性の一覧](#属性)

アプリが次のまとまりを読み込む間は `show-more-busy` で「さらに表示」を待機状態にします。

:::example {id="smart-components/pagination/show-more-busy" label="追加読み込み中"}
:::

### 全件数が不明な場合

`count-known`, `has-next`, `can-count` • [属性の一覧](#属性)

毎回の通信で全件数を集計しない場合は `count-known="false"` とし、`has-next` で次のページの有無を渡します。番号欄の総ページ数は消えます。`can-count` があれば「最後へ」が先に `sf-pagination-count` を送り、`detail.reason` に要求理由が入ります。集計中は待機表示を出し、完了時に `total` と `count-known` を更新して `counting` を解除します。

:::example {id="smart-components/pagination/unknown-count" label="総ページ数が不明な一覧"}
:::

## 動作

### データソースからのデータ

`data-sf-source` • `data-sf-for`

ページネーションは自分でデータソースを読み込む（`data-sf-source`）か、隣のリストに従います。`data-sf-for="<id>"` はその id を持つ要素のデータソースを使い、そのページを表示します。ページ移動、「さらに表示」、サイズの変更は同じデータソースを読み取ります。`page-size` と現在のページがリストの最初の読み込みを決め、新しいリクエストを送るとページネーションは最初のページに戻ります。ページがまだない間、ページネーションはページを描画せず、`aria-busy` を付けます。エラーと「再試行」は、従っているリストが表示します。詳しくは[ページのデータ](/ja/guide/smart-components/data/#ページのデータ-data-sf-source)を参照してください。

```html
<sf-list id="orders" label="注文" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

### ページ移動とイベント

コンポーネント自身が `current` を更新し、バブリングするイベントで知らせます。アプリはそれを受けてレコードを読み込みます。`event.detail` にはデータだけを含みます。

| イベント | 発生時点 | フィールド `event.detail` |
|:---|:---|:---|
| `sf-pagination-change` | 別のページへ移動 | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | 「さらに表示」を選択 | `direction` (常に `after`), `current`, `total`, `pageSize`, `pageCount`, `hasNext` |
| `sf-pagination-count` | 全件数の集計を要求 | `reason`, `current`, `pageSize` |

コードからは `goToPage(n)` と `showMore()` で同じ操作ができます。`onPageChange(handler)` は新しいページ番号をハンドラーの最初の引数に渡します。

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### リンクとページ URL

`href`, `page-param`, `page-in-title` • [属性の一覧](#属性)

`href` に `?page={page}` などの URL テンプレートを指定できます。`{page}` は番号、`{page-size}` は表示件数です。番号と矢印がリンクになり、前後の移動に `rel="prev"`、`rel="next"` が付きます。サーバーが出力する一覧ならスクリプトなしでもリンクで移動できます。`sf-pagination-change` をキャンセルするハンドラーはリンク遷移を止めてその場で読み込めます。`page-param` は URL に番号を保存し、ブラウザーの「戻る」「進む」に対応します。`page-in-title` は文書のタイトルに「ニュース — 3 ページ」のように番号を追加します。

```html
<sf-pagination appearance="numbers" aria-label="ニュースのページ"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### 管理画面の一覧フッター

「240 件中 41～60 件」や「20 件ずつ」の選択は一覧側の機能です。[データビューの表](/ja/sets/view/table/)のフッターが、番号入力形式のページネーションや選択行への操作と並べて表示します。

### ラベル

前後や先頭への移動、追加読み込み、番号入力などの表示名・読み上げ名にはページ言語の文言が使われます。個別に変えるには `previous-label`、`next-label`、`first-label`、`last-label`、`page-field-label` などの属性を指定します。

## アクセシビリティ

- ルートは `nav` ランドマークです。既定の名前は結果ページを表します。一つのページに複数の一覧がある場合は個別の `aria-label` を指定します。
- 矢印は名前とヒントを持つアイコンボタンまたはリンクです。番号一覧では現在のページを `aria-current="page"` で示します。
- ラベルの付いた番号欄は Enter で移動します。Tab キーで矢印と番号欄を順に移れます。
- 範囲の端では移動できないことを通知し、リンクから URL を外して `aria-disabled` を付けます。
- 矢印形式はライブ領域で現在ページを読み上げます。新しい項目がページネーションから離れた位置に現れるなら、`role="status"` の領域で読み込み完了を伝えてください。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `appearance` | 文字列 | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | 番号入力、番号一覧、前後の矢印、カーソル、追加読み込みから選びます。行の端のボタンは無効になり、幅は変わりません。省略時は 2027-01-01 まで旧形式のフッター（件数範囲、表示件数、番号欄、独立した追加読み込みボタン、進捗バー）と互換です。 |
| `middle` | 真偽値 | 真 | — | ページ移動と一覧の概要を表示します。 |
| `main-class` | 文字列 | 空 | — | ナビゲーションブロックに追加する CSS クラス。 |
| `page-label` | 文字列 | — | — | 読み上げ用にページ番号の前に付ける語。省略時はページ言語の既定値です。 |
| `previous-label` | 文字列 | — | — | 前のページへ移動する操作の読み上げ名。 |
| `next-label` | 文字列 | — | — | 次のページへ移動する操作の読み上げ名。 |
| `last-label` | 文字列 | — | — | 最後のページに移動する操作のラベル。 |
| `show-more-text` | 文字列 | — | — | さらに読み込むボタンのラベル。 |
| `total` | 整数 | `10` | 0 以上 | 一覧全体の件数。0 以上の整数です。 |
| `page-size` | 整数 | `10` | 1 以上 | 1 ページの表示件数。正の整数です。 |
| `page-size-label` | 文字列 | — | — | 表示件数の選択欄に表示し、読み上げるラベル。 |
| `count-known` | 真偽値 | 真 | — | 全件数が判明しているか。false の場合は件数を表示せず、必要に応じて集計を要求します。 |
| `total-exact` | 真偽値 | 真 | — | total が概算なら false。件数に「~」を付け、最終ページとページ数を確定値として扱わず、件数のリンクから集計を要求できます。 |
| `can-count` | 真偽値 | 偽 | — | アプリケーションが要求に応じて件数を集計できるか。false では集計の操作も要求もありません。 |
| `counting` | 真偽値 | 偽 | — | 集計中は件数の代わりに待機表示を出します。 |
| `has-next` | 真偽値 | 偽 | — | 次のページの有無。全件数が不明なとき、次のページに進む操作と追加読み込みに使います。 |
| `loading` | 真偽値 | 偽 | — | 最初のページを取得中。ページネーションはページを知らないためページを描画せず（既定の総数から「1 2」と推測すると存在しないページを表示してしまう）、`aria-busy` を付けます。自分のデータソースを持つ場合は読み込み表示を出し、別の要素に従う場合はその要素が表示します。どの値でもエラー（`load-failed`）は解除されます。sf.data のデータソース（`data-sf-source` または `data-sf-for`）は自動で設定し、最初のページで解除します。 |
| `show-count-label` | 文字列 | — | — | 全件数の集計を要求する操作の表示名。 |
| `counting-label` | 文字列 | — | — | 件数を集計している間の読み上げ名。 |
| `first-label` | 文字列 | — | — | 最初のページに戻る操作の読み上げ名とヒント。 |
| `page-field-label` | 文字列 | — | — | ページ番号を入力する欄のラベル。 |
| `show-more-busy` | 真偽値 | 偽 | — | 追加読み込み中にボタンを無効にし、インジケーターを表示します。 |
| `shown-label` | 文字列 | — | — | 追加読み込みの下の状態表示。{shown} は表示済み件数、{total} は全件数。読み込み後にスクリーンリーダーが読み上げます。 |
| `load` | 文字列 | `button` | `button`, `auto` | button は押したとき、auto は利用者がスクロールしてボタンが見えたときにも sf-pagination-load-more を送ります。初期表示だけで要求しません。どちらもボタンを残すためキーボードや IntersectionObserver のない環境で操作できます。 |
| `size` | 文字列 | `1` | `1/2`, `1` | 入力欄、ボタン、ラベル、ページ番号のサイズ段階。1/2 は管理画面向けのコンパクトな表示です。 |
| `href` | 文字列 | 空 | — | ページ URL のテンプレート。{page} がページ番号、{page-size} が表示件数です。設定すると矢印は prev/next リンクになり、入力した番号の URL にも移動できます。sf-pagination-change をキャンセルするとリンク遷移を止めてアプリ内で処理できます。省略時はボタンです。 |
| `page-param` | 文字列 | 空 | — | 現在ページを保持するクエリパラメーター名。初期化時と履歴の前後移動時に読み取り、ページ移動では履歴を追加します。1 ページ目はパラメーターを省略し、未指定なら URL を変更しません。 |
| `page-in-title` | 真偽値 | 偽 | — | 文書タイトルにページ番号を追加します。1 ページ目や要素の取り外し時は元のタイトルです。文書で一つのページナビゲーションだけが更新します。 |
| `current` | 整数 | `1` | 1 以上 | 現在のページ番号。1 から数えます。 |
| `aria-label` | 文字列 | 空 | — | ナビゲーション領域の読み上げ名。未指定ならページ言語の既定値です。 |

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
| `goToPage(args: object\|number)` | オブジェクト | 番号を整数として解釈し、1 以上、件数が既知なら最終ページ以下に制限します。実際にページが変わると sf-pagination-change を送ります。0 ページなら何もしません。 |
| `showMore()` | オブジェクト | 現在のページ情報と渡された項目で sf-pagination-load-more を送ります。通信や状態の変更は行いません。 |
| `loadFailed(args: object)` | オブジェクト | 最初の読み込みに失敗し、表示するものがない場合。ページネーションはページを描画せず、読み込み表示を解除します。自分のデータソースを持つ場合はエラーを表示し、データソースが利用できなければ「再試行」も表示します。従っている要素は自分のエラーと「再試行」を表示します。ホストがページを書き込む（`total`、`has-next`、`count-known`、`current`、`page-size` が変わる）か、設定 `loading` で消えます。sf.data のデータソース（`data-sf-source` または `data-sf-for`）は自動で呼び出します。 |
| `getTopSection()` | オブジェクトまたは null | 上部の .sf-pagination-top 要素。未描画なら null。 |
| `getMainSection()` | オブジェクトまたは null | 中央の .sf-pagination-main 要素。未描画なら null。 |
| `getBottomSection()` | オブジェクトまたは null | 下部の .sf-pagination-bottom 要素。未描画なら null。 |
| `setPageSize(size: number\|string)` | オブジェクト | 正の表示件数を設定し、現在の番号を新しいページ数に収めて sf-pagination-size-change を通知します。数値以外、0 以下、現在と同じ値は無視します。 |
| `setAction(action: string)` | オブジェクト | 一括操作を値で選び、空なら解除します。値が変わると sf-pagination-action-change を送ります。 |
| `setActionForAll(value: boolean)` | オブジェクト | 絞り込み後の全件に一括操作を適用するか設定し、sf-pagination-action-for-all-change を送ります。有効化時に件数が不明なら reason が action-for-all の集計も要求します。 |
| `setState(nextState: object)` | オブジェクト | 各キーを kebab-case の属性名にして設定します。false、null、undefined、空文字列は属性を削除し、true は値なしの属性、それ以外は文字列にします。 |
| `onPageChange(handler: function, options?: object\|boolean)` | オブジェクト | sf-pagination-change のハンドラーに (current, detail, event) を渡します。関数以外は無視します。 |
| `onShowMore(handler: function, options?: object\|boolean)` | オブジェクト | sf-pagination-load-more のハンドラーに (detail, event) を渡します。関数以外は無視します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `sf-pagination-retry` | 空のオブジェクト | ページネーション自身のデータソースのエラー表示にある「再試行」（`load-failed error`、辞書 §5、`retry`）。ページネーションは読み込み表示を出し、ホストが同じリクエストを繰り返します（sf.data のデータソースは自動で行います）。イベントをキャンセルするとエラーのままになります。別の要素に従うページネーション（`data-sf-for`）は、エラーと「再試行」をその要素に任せ、何も送りません。 |
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | 別のページへ移動したとき。 |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | 全件数の集計が必要なとき。 |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | 次のまとまりを要求したとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-pagination>`、契約 `smart.pagination`、バージョン `1.11.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。製品で使用されていますが、今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中の領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前の付いたナビゲーションです。ラベルまたは aria-label を指定します。Tab で移動できます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/pagination` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-pagination` |

## 関連項目

- [ページネーションの CSS クラス](/ja/components/navigation/pagination/) — 静的なマークアップ。
- [ドロップダウン](/ja/smart/navigation/dropdown/) — 表示件数の選択にも使われる操作。
- レシピ「[一覧の末尾](/ja/recipes/find/list-bottom/)」。
