---
title: "ボード"
description: "view セットの sf-view-board はフィールド値別にレコードを列表示します。カードを移動すると値が変わり、列の見出しには件数と合計が表示されます。"
---

# ボード

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

`<sf-view-board>` データを列ごとに整理します。各列は、あるフィールドの値を表します（例：注文の状態、選択内容、担当者、はい/否）。カードは、個々の記録を表します。カードを別の列に移動することは、そのフィールドの値を変更することを意味します。変更はアプリケーションに保存されます。各列のヘッダーには、列名、記録数、および金額が表示されます。この表示方法をインターフェースでは「カンバン」と呼びます。

**`view` セットのプレビュー版コンポーネントです。** [SIMAI View](/ja/sets/view/)（リポジトリ `simai/ui-view`、npm `@simai-studio/view`）に含まれます。ライセンスは [Pro](/ja/sets/licence/) です。各リリースのコンポーネントバージョンは [データビュー](/ja/sets/view/#セットのリリース) を参照してください。

## 使用例

カードは注文、カラムは状態です。マウス、指、またはキーでカードを移動してください（Enterでカードを取得、矢印で移動）。この画面はすぐに新しい場所を表示し、アプリはそれを保存するか、拒否します。ここでは、未払いな注文は送信されず、カードは元の場所に戻り、例の下の行が理由を説明します。

:::example {id="smart-components/view-board/overview" label="ステータス別の注文一覧" preview=sandbox}
:::

## マークアップ

通常、このボードは [データの紹介](/ja/sets/view/view/) と `layout="board"` を使って描かれます。それは、アプリケーションから列のウィンドウを要求し、ボードへの応答を送信し、ボードのイベントに応答します。

```html
<sf-view layout="board" aria-label="注文" preferences-key="shop.orders"></sf-view>
```

このボードは、説明なしに設置でき、ページコードを使ってその上で起こる出来事に対応できます。

## 表示対象の列の範囲

同様の意図でコラムを要求する。 `query.change`表と、フィールド `window`: `{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`アプリケーションは1つの答えを答えます:各列の最初のカード、その記録の数とその金額。

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* 記録のフィールドは、表のように */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* 初めの 20 */], cursor: 'new:20',
       totals: {amount: {JPY: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {JPY: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* デスクの設定 */}}},
  },
}
```

`cursor` — 今、"さらに表示"を列 (`null` - カードがもうない) でどのように表示するか。「さらに表示」は、`lane` と `cursor` が表示されているウィンドウで、同じリクエストを使用します。

## ボードの設定

設定は、附属書の答えに、 `view_config.layouts.board`:

| キー | 設定内容 |
|:---|:---|
| `lane_field` | 各列に対応する選択肢を持つフィールド。列名、順序、色はその選択肢から取得します。 |
| `lanes` | 列の順序、非表示にする列、折りたたむ列 |
| `empty_lanes` | カードがない列を表示するかどうか |
| `card_fields` | カード名の下に表示する最大四つのフィールド。SIMAI Framework の共通レンダラーが描画します。 |
| `totals` | 列の見出しに表示する件数と金額の合計 |
| `limits` | 列ごとの目安となる上限。超えると見出しの「5 / 4」などを強調しますが、カードは移動できます。 |
| `order` | `sort` はビューの並べ替え順。`manual` は手動順で、データソースに順序フィールドがあり、並べ替えを指定していない場合に使えます。 |
| `per_lane` | 各列で最初に読み込むカードの数 |

## カードの移動

移転規則 `board.moves`. カードが持ち込まれる間、不可能なコラムは、原因を示し、原因を示す; カードのメニュー「移動する」では、そのようなコラムは利用できません。 `settleMove()`:

```js
board.moves = {sent: {from: ['paid'], reason: '「送付」から「支払い」へ」'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

このアプリは、カードを元の位置に戻し、その理由をメッセージとして、ライブ領域に表示します。カードに焦点が当てられます。

## アクセシビリティ

ボードは1つのタブ停止です 左と右のショットは列の間を移動します; 上、下、ホームとエンドは列の内部です トラブルはカードを表示し、エンターはそれを取ります、矢は持ちます; Shift+F10はカードメニューを開き、Escapeはマークを削除します スクリーンにはすでに600pxの列はスイッチの下に数字の列が1つに立っています。

## 関連項目

- [データの紹介](/ja/sets/view/view/) - `layout="board"`とデータポート。
- [カード](/ja/sets/view/cards/) - 列のないネットワークの記録。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `view` 放出 `view-576ff3348e33` フレームワークの発行について `ui-da57c86bfa12` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-view-board>` |
| 名称 | `view`: スピーカーを1列に配置するパネル。フィールド（最大4つ）を「簡潔」というフィールドに配置し、ホストが受け取るようにフィールドの変更が可能。`<sf-view layout="board">`、そのフィールドを列の窓に描画します。 |
| 契約 | `smart.view-board`、バージョン `1.5.2` |
| 供給 | パッケージ `view`(`SF_BOOT_CONFIG.packages.view`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |
| コードの到着前 | サーバーは `data-sf-skeleton="block"`を書く; データをダウンロードする際に自分の骨格がありません ([コードの箱](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)) |

### 属性

- `template` – `string`、デフォルトでは `default`、値： `default`。描画テンプレートの名前； `default` – デフォルト。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `size` — `string`、デフォルトで `1/2`、値： `1/2`、 `1`。 列、カード、およびそれらの要素のサイズ（帽子）のレベル。
- `title-field` — `string`、デフォルトでは `title`。カードが名前を取得する際のキー（そうでなければ `title`、 `name`、 `id`）。
- `order-field` – `string` は、デフォルトでは空です。手動でソースを指定するフィールド (`describe().order_field`)。
- `sort-active` — `boolean`、デフォルトでは `false`。 以下の機能が有効になっています：列内での手動による並び替えは無効です。
- `selectable` — `boolean`、デフォルトでは `true` です。カードには選択用チェックボックスがあり、空白はカードを非表示にします。
- `creatable` – `boolean`、デフォルトでは `false`。 列のヘッダーに「+」、列のメニューに「新規記録」: 列の `create` の値を表すイベント。
- `movable` — `boolean`、デフォルトで `true`。 転送は提案されます。 `false` では、すべての単語に「変更できない」という表現が使用されます。
- `sums-pending` — `boolean`、デフォルトでは `false` となります。 各列のヘッダーにある合計の行は、`setLaneTotals` が合計を表示するまで空白のままです。このページは、カードが表示された後に合計を計算するため、`sf-view` は設定しません。合計はカードと一緒に表示されます。
- `aria-label` — `string`沈黙は空っぽ。
- `lanes` – `array`、デフォルトで `[]`。ホストが指定した列のウィンドウ、各列の最初の `per_lane` 記録、列全体の記録数（フィルタリング適用時）、およびその合計、「もっと見る」用のカーソル。
- `fields` — `array`、デフォルトでは `[]` です。フィールドの説明（列 `sf-view`）：列の形式（順番、名前、色）を設定します。SIMAI Framework の共通のフィールド描画機能で、カードのフィールドを描画します。
- `options` - `object`、前提に `{}`. `layouts.board` に `simai.view-config/1`: `lane_field`、 `lanes {order, hidden, collapsed}`、 `empty_lanes` `show|hide`、 `card_fields`(4まで)、 `totals`(`count`、 `{sum: key}`)、 `limits {lane: n}`(柔らかい)、 `order` `sort|manual`、 `per_lane`(20)、 `swimlane_field`(予約)
- `moves` – `object`、デフォルトでは `{}` です。ホストの移動ルール： `{<どこへ>: {from: [...], reason}}`；カードを保持している間、拒否されるカラムは非表示になり、理由を表示し、「移動」オプションは利用できません。
- `actions` – `array`、デフォルトで `[]`。 選択されたホストに対する操作、移動後に実行されます。
- `selected` - `array`、前提に `[]`. 注記 `id`。

### メソッド

- `settleMove(args: object)` 返す `object`ホストの回答は、転送: `{answer: applied, record?}` 彼を捨てて、 `refused` あるいは `conflict` (`{reason, message}`カードを返して、なぜかを説明します。
- `appendLane(args: object)` - 返信 `object`. ホストの次の記録を一つの列に (答え `more`) を参照します。
- `setLaneTotals(args: object)` - 返品 `object`. ホストがカードの後に与えたコラムの結果(`[{value, totals}]`、通貨の金額); カードとコースは残ります。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-view-board-move` - `detail`: `{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`. カードは転送されました(タッチ、キー、カードメニュー、アクションパネル): 転送は直ちに表示され、ホストが回答するまで、 `settleMove`. イベントのキャンセルは直ちに転送を拒否します。
- `sf-view-board-open` — `detail`: `{ id: any }`。カードのタイトルまたは、メニュー内の「開く」 (辞書: `open`): ホストがカードを起動する (`sf-view-properties`)。
- `sf-view-board-create` — `detail`: `{ field: string, value: string }`。「列の値を基に、ホストが新しいレコードを作成します。」
- `sf-view-board-more` - `detail`: `{ lane: string, cursor: string|null, offset: number }`. コラムで「さらに表示する」: ホストは、このコラムの次の記録と共に `appendLane`を回答します。
- `sf-view-board-select` - `detail`: `{ ids: array }`. 選択が変更されました(スローガン: `select`)。
- `sf-view-board-save` - `detail`: `{ collapsed: array, hidden: array, order: array }`. コラムは、解散または隠された: 見た目が保存するボードの設定(`layouts.board.lanes`)。
- `sf-view-board-apply` — `detail`: `{ action: any, ids: array, scope: string }`。選択されたホスト、パネルでハイライト表示されたホストの動作。

### アクセシビリティ

- 役割:領域(`region`)
- 名称:内部
- キー: `Tab`、 `ArrowLeft`、 `ArrowRight`、 `ArrowUp`、 `ArrowDown`、 `Home`、 `End`、 `Enter`、 `Space`、 `Escape`。
- 焦点：`aria-label`に記載された名前の領域；タブを1つ配置し、内部には、列の左右、列のヘッダーの上下、そして「もっと見る」のカードに対して、矢印を表示します。この活きた、自然な領域は、すべての移動と拒否を明確に示します。一度移動が完了すると、焦点はカードに留まります。

### ソース

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-board`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-board/rule.js#name=cl-view-board`
