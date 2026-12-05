---
title: "カード"
description: "view セットの sf-view-cards はカバー、名前、最大四つのフィールドをカードのグリッドに表示します。「さらに表示」で次のグループを読み込みます。"
---

# カード

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

カードビューでは、利用可能な幅に合わせた列数のグリッドにレコードを並べます。各カードの内容はファイルフィールドにある表紙画像、タイトル、最大4つのフィールドです。「もっと表示」を押すと、アプリケーションから追加のレコードを取得し、末尾に追加します。商品、写真、表紙のある文書など、画像で見分けられるレコードに使用してください。

**`view` セットのプレビュー版コンポーネントです。** [SIMAI View](/ja/sets/view/)（リポジトリ `simai/ui-view`、npm `@simai-studio/view`）に含まれます。ライセンスは [Pro](/ja/sets/licence/) です。各リリースのコンポーネントバージョンは [データビュー](/ja/sets/view/#セットのリリース) を参照してください。

## 使用例

注文のカードが6枚のグループに分かれています。カードをクリックすると、アプリは`record.open`を受け取ります。「もっと見る」は、アプリに次のグループを要求し、そのグループを最後に加えます。

:::example {id="smart-components/view-cards/overview" label="カード形式の注文一覧" preview=sandbox}
:::

## マークアップ

通常、カードは [データの紹介](/ja/sets/view/view/) で `layout="cards"` を描画します。それは、アプリに `{page, per_page}` のウィンドウを要求し、カードに回答と、選択されたカードに対するイベントに応答します。カードがタップされると、リストの近くに [レコードカード](/ja/sets/view/properties/) が表示されます。

```html
<sf-view layout="cards" aria-label="商品" preferences-key="shop.products"></sf-view>
```

## 表示範囲の要求に対する応答

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* 記録のフィールドは、表のように */],
    records: [/* この部分の記録 */],
    total: 240,
    view_config: {layouts: {cards: {/* カードの設定 */}}},
  },
}
```

レコードの総数が分からない場合、アプリは `total` の代わりに `has_next: true` を返します。続きがある間は「さらに表示」を残します。

## カードの設定

設定は、附属書の答えに、 `view_config.layouts.cards`:

| キー | 設定内容 |
|:---|:---|
| `cover_field` | カバー画像のファイルフィールド。`null` でカバーなし。省略すると最初の画像フィールドを使います。 |
| `cover` | `fit` は枠に合わせて切り抜く `cover` または画像全体を収める `contain`。`ratio` は `1:1`、`4:3`、`3:4`、`16:9`。 |
| `title_field` | タイトルに使うフィールド。二行を超える部分は「…」で省略します。 |
| `card_fields` | タイトルの下に表示する最大四つのフィールド。SIMAI Framework の共通レンダラーが描画します。 |
| `card_labels` | フィールド名を画面に表示するかどうか。非表示でもスクリーンリーダーはフィールド名を読み上げます。 |
| `size` | カードの最小幅（`s`、`m`、`l`） |
| `density` | 表示密度（`default` または `compact`） |
| `more` | `button` にするとグリッドの下に「さらに表示」ボタンを表示します。 |

カードのグループ化はありません:フィールドの意味に関する記録は [レコード](/ja/sets/view/board/)を記録します。

## アクセシビリティ

矢印はグリッドを列ごとに移動します。「Enter」で記録を開始、「スペース」でカードをマーク、「Shift+F10」でメニューを開き、「Escape」でマークを解除します。「さらに表示」の後に、カーソルが元の位置に戻ります。

## 関連項目

- [データの紹介](/ja/sets/view/view/) - `layout="cards"`とデータポート。
- [ボード](/ja/sets/view/board/) - フィールドの意味に関する列の記録。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `view` 放出 `view-b3726e054f88` フレームワークの発行について `ui-22467e65a6a9` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-view-cards>` |
| 名称 | `view` セットのカードは、コンテナー幅に合わせて列数が変わるグリッドにレコードを表示します。各カードにレイアウトが描画するカバー、タイトル、「概要」領域のフィールド（最大四つ）を配置します。「さらに表示」で次のページを追加します。作成者が有効にした場所で `<sf-view layout="cards">` がカードを描画します。 |
| 契約 | `smart.view-cards`、バージョン `1.5.4` |
| 供給 | パッケージ `view`(`SF_BOOT_CONFIG.packages.view`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |
| コードの到着前 | サーバーは `data-sf-skeleton="block"`を書くが、データを待つ間、その骨格を描く([コードの箱](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)) |

### 属性

- `template` – `string`、デフォルトでは `default`、値： `default`。描画テンプレートの名前； `default` – デフォルト。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `size` – `string`、デフォルトでは `1/2`、値： `1/2`、 `1`。テキストとカード要素のサイズ設定。
- `card-size` — `string`、既定値は空。指定できる値は空、`s`、`m`、`l` です。`layouts.cards` の `size` より優先してカードのサイズを決めます。`s`、`m`、`l` の最小幅はデスクトップでそれぞれ 224、288、352 px（`--sf-measure-28`、`--sf-measure-36`、`--sf-measure-44`）です。コンテナー幅に応じて列数が変わります。空の場合は設定（`m`）のサイズを使います。
- `selectable` – `boolean`、デフォルトでは `true` です。カードには選択用チェックボックスがあり、スペースでカードを、Shift+スペースで範囲を選択できます。
- `creatable` — `boolean`、デフォルトでは `false`。 空のリストは「作成」（イベント `create`）を表示します。
- `total` — `integer`、意味：0。フィルターによるレコード数（合計ホスト数）。未設定—表示されるレコード。
- `has-next` – `boolean`、デフォルトでは `false` です。 次のページ (`has_next` の回答) がありますか。 もしありません — `total` 以上の表示された記録。
- `count-known` – `boolean`、デフォルトで `true`。 `false`、ホストが認識しない場合、「Nを表示」と表示し、「M」を省略します。
- `keep-selection` – `boolean`、デフォルトでは `false`。 記録のハイライトは画面上に表示されず (`sf-view` は属性を設定します：ハイライトはすべてのカードページに表示されます。各表示方法ごとにハイライトは異なります): `selected` は他のページの記録を参照できますが、パネルはすべてのハイライトをカウントします。
- `all-selected` – `boolean`、デフォルトでは `false`。 全ての記録を「カードパネルの「すべて N を選択」、テーブルの「すべて N が選択」でフィルタリング」することで、各カードは選択された状態が表示され、パネルは合計数を表示し、操作として `scope: all` を要求します。単一のカードから選択を解除すると、処理が完了します。
- `bulk-bar` — `boolean`、デフォルトでは `true`。 カードが自身の選択パネルを描画します。 `sf-view` は `false` を設定します： 選択リストのパネルはカードの後に配置されるため、テーブルから移動した際に、2つのパネルではなく、1つのパネルが表示されます。
- `current` — `string`、デフォルトでは空。 記録カードの、記録カードの隣にあるリストで開かれた場合、そのカードは選択されています。
- `aria-label` — `string`沈黙は空っぽ。
- `records` – `array`、デフォルトでは `[]`。 表示されている記録は、以下の順序で表示されます：これまでのすべてのページ (ウィンドウ `{page, per_page}`)。
- `fields` — `array`、デフォルトでは `[]` です。フィールドの説明（カラム `sf-view`）：これらには、カバー画像、タイトル、カードフィールドが含まれます。カードフィールドは、SIMAI Framework の共通のフィールド描画機能によって作成されます。
- `options` — `object`、既定値は `{}`。`simai.view-config/1` の `layouts.cards` には、`cover_field`（ファイルフィールドまたは `null`。既定は最初の画像フィールド）、`cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`、`title_field`、`card_fields`（最大四つ）、`card_labels`、`size` `s|m|l`、`density` `default|compact`、`more`（`button`）、`per_page`（24）を指定します。グループ分けはありません。
- `actions` – `array`、デフォルトでは `[]`。 選択されたホストに対する操作（グループ操作 `sf-view`）; こちらは、この記録のカードメニューでも同様に行えます。
- `selected` - `array`、前提に `[]`. 注記 `id`。
- `empty-context` – `object`、デフォルトで `{}`。なぜリストが空になっているのか、これは `sf-view` が知っています： `{kind: no-data|nothing-found|no-access|error, message?}`。そして、 `sf-empty-state` を描いています。

### メソッド

- `appendRecords(args: object)` — 戻り値：`object`。`sf-view` を使用しないホストが `more` に応答して次のページを返すと、既存のレコードを重複させずに末尾に追加します。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-view-cards-open` — `detail`：`{ id: any, trigger: string }`。カードをクリックするか Enter を押すか、カードのメニューで「開く」を選ぶと発生します（操作名：`open`、`trigger` は `pointer|keyboard|menu|api`）。ホストは一覧の隣に詳細（`sf-view-properties`）を開きます。
- `sf-view-cards-select` — `detail`：`{ ids: array, all: boolean }`。選択が変わると発生します（操作名：`select`）。「全 N 件を選択中」が絞り込み対象の一覧全体を保持している間、`all` は `true` です。その状態を終了すると `false` になります。
- `sf-view-cards-more` — `detail`：`{ page: number, offset: number, per_page: number }`。「さらに表示」を選ぶと、ホストが次のページを返します。`sf-view` が `records` でレコードを追加します。ビューを使用しないホストでは `appendRecords` を呼び出します。
- `sf-view-cards-menu` — `detail`: `{ id: any }`。現在、カードメニューが表示されます（右クリック、Shift+F10、「⋯」）。イベントをキャンセルして、ホストのメニューを描画してください。
- `sf-view-cards-apply` — `detail`：`{ action: any, ids: array, scope: string }`。選択した項目に対する操作（`scope: selection`）またはカードのメニュー操作（`scope: record`）が選ばれると、ホストに通知します。フィルターに一致するすべてのレコードが選択されている間は `scope: all` になります。
- `sf-view-cards-create` 空っぽのリストに「作る」というもの。
- `sf-view-cards-reset` — 何も伝わらない。「フィルタをクリアする」という機能で、何も見つからなかった。ホストが検索とフィルタをクリアする。
- `sf-view-cards-refresh` 再度「再度」は、ダウンロードが失敗した後に

### アクセシビリティ

- 役割:リスト
- 名称:内部
- キー: `Tab`、 `ArrowLeft`、 `ArrowRight`、 `ArrowUp`、 `ArrowDown`、 `Home`、 `End`、 `PageUp`、 `PageDown`、 `Enter`、 `Space`、 `Escape`。
- フォーカス：リスト名には `aria-label` と件数を使用し、省略時は「カード、N 件」です。グリッドは Tab キー一回分の移動先で、矢印キーは表示どおりに行を移動します。Enter で開き、スペースで選択します。ライブ領域で位置と選択・解除を穏やかに読み上げます。レコードの詳細を閉じたら、元のカードにフォーカスを戻します。

### ソース

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards/rule.js#name=cl-view-cards`
