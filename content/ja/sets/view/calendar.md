---
title: "カレンダー"
description: "view セットの sf-view-calendar はレコードを日付ごとに月、週、日、リスト形式で表示します。マウス、タッチ、キーボードで移動と期間変更ができます。"
---

# カレンダー

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

カレンダーには、レコードが日付ごとに表示されます。6週間の月間グリッド、時間帯別の週間・日間ビュー、日ごとの一覧を選べます。マウス、タッチ、キーボードでレコードを別の日付や時刻に移動したり、端から期間を調整したりできます。カレンダーは変更直後の状態を表示します。アプリケーションが変更を保存するか、拒否した理由を示します。日付が整理の基準となるレコードに使用してください。

**`view` セットのプレビュー版コンポーネントです。** [SIMAI View](/ja/sets/view/)（リポジトリ `simai/ui-view`、npm `@simai-studio/view`）に含まれます。ライセンスは [Pro](/ja/sets/licence/) です。各リリースのコンポーネントバージョンは [データビュー](/ja/sets/view/#セットのリリース) を参照してください。

## 使用例

今月の注文の配送状況です。配送の日程を変更するか、表示を切り替えて、週ごとの表示とリストを確認してください。このアプリは日曜日は配送を行いません。配送の変更を試みたら、配送は元の場所に戻ります。

:::example {id="smart-components/view-calendar/overview" label="一か月の配送予定" preview=sandbox}
:::

## マークアップ

カレンダーが描く [データの紹介](/ja/sets/view/view/) と `layout="calendar"`: アプリから表示日記を要求し、それらをカレンダーに送信します。 `options` あるいは、 `view_config.layouts.calendar` 応答アプリ:

```html
<sf-view layout="calendar" aria-label="配達">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| 設定 | 用途 |
|:---|:---|
| `date_field` | 開始日フィールド。`date` は終日、`datetime` は時刻付きの予定です。 |
| `end_field` | 開始日と同じ型の終了日フィールド。予定の長さをドラッグで変えるとこの値が変わります。 |
| `mode`, `modes` | 初期表示と選択可能な表示形式（`month`、`week`、`day`、`list`） |
| `color_field` | 選択肢を持つフィールド。予定には選択肢の色が付きます。 |
| `event_fields` | 一覧の行と予定のツールチップに表示する最大三つのフィールド |
| `per_day` | 月表示で「+N」とまとめる前に各日に表示する予定数 |
| `hours`, `slot` | 週・日表示の時間帯と、ドラッグで時刻を変更するときの刻み幅（分） |
| `weekends` | 週末を表示（`show`）するか隠す（`hide`）か |
| `undated` | 日付のないレコードの表示方法（`button`、`panel`、`none`） |

## 要求と応答

要求 `query.change` 視覚的な日と文脈を示す。

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Europe/Moscow', weekStart: 1, locale: 'ru'}
```

アプリケーションは、これらの日記と日付フィールドのルールに準拠しています。 `rules`: `past`, `sunday` … `saturday`, `weekdays`, `min`, `max`, `dates`各自の理由で `reason`移行・延長:意図 `record.set` と `patch` 日付のフィールドと `revision`返信が終わるまで、事件は薄くなります(拒否)`refused` と `message`) イベントを場所に戻し、日程の原因はメッセージで表示されます。 `can: {update: false, reason}` 耐えられない。

## アクセシビリティ

ネットワークは、タブの一つの項目です。矢印は、一日と週、ホームとエンディングは、週の始まりと終わり、ページアップとページダウンは、期間を表します。Shiftは年を表し、Tは今日を表します。Enterは、その日のイベントに組み込まれ、イベント内でEnterは記録を開きます。Shift+F10はイベントのメニューを開きます。Ctrl+矢印は、イベントを一日または時間単位で移動します。各移動は、画面のナレーションのために行われます。

## 関連項目

- [データの紹介](/ja/sets/view/view/) - `layout="calendar"`とデータポート。
- [シマイフレームワーク](/ja/smart/forms/datepicker/) - フォームフィールドで日付を選択します。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `view` 放出 `view-b3726e054f88` フレームワークの発行について `ui-22467e65a6a9` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-view-calendar>` |
| 名称 | セットカレンダー `view`: 月、週、日、リスト; 日記の日記の日記の日記、転送または延長 - ホストが受け取る日記のフィールドの変更。 `<sf-view layout="calendar">` 窓から描いてる日。 |
| 契約 | `smart.view-calendar`、バージョン `1.3.3` |
| 供給 | パッケージ `view`(`SF_BOOT_CONFIG.packages.view`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |
| コードの到着前 | サーバーは `data-sf-skeleton="block"`を書く; データをダウンロードする際に自分の骨格がありません ([コードの箱](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)) |

### 属性

- `template` – `string`、デフォルトでは `default`、値： `default`。描画テンプレートの名前； `default` – デフォルト。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `size` – `string`、デフォルトは `1/2`、設定: `1/2`、 `1`。 パネルのサイズ、日数の、「+」、「+N」、リストの行の値を設定します。
- `title-field` — `string`、デフォルトでは `title`。イベントのタイトルを取得する際の、キー。通常は `title`、 `name`、 `id` など。
- `mode` — `string`。デフォルトでは空、値：`month`、`week`、`day`、`list`。 表示されているモード（別には`mode`から`layouts.calendar`、別には`month`）。 携帯電話の場合、1週間は3日間、1日をオプションで設定。
- `date` – `string`、デフォルトでは空です。表示されている期間の日、`yyyy-mm-dd`（または、リクエストのタイムゾーンの今日）。
- `time-zone` – `string` は、デフォルトでは空です。リクエストのタイムゾーン (`context.timeZone`): 日付と時刻はここに記録され、空の場合は、ユーザー（またはブラウザ）のタイムゾーンです。
- `week-start` — `integer`、値：0～7。リクエストにおける曜日 (`context.weekStart`)：0または7 – 日曜日、6まで – 土曜日；指定がない場合 – ページの言語による（`ru` – 月曜日）。 記憶されません。
- `locale` — `string`、デフォルトでは空です。月と日の名称の言語（Intl）、ページ言語は空。
- `now` — `string`、デフォルトでは空。 一つのページ（`yyyy-mm-ddThh:mm`）を表示する際に、「現在」は：今日と現在の時刻。空の場合は：時刻。
- `selectable` — `boolean`、デフォルトでは `true` です。リスト表示の行には選択フラグがあり、スペースは行を区切ります。
- `creatable` – `boolean`、デフォルトでは `false`。 (マウスオーバー時、フォーカス時、タップ時 – 常に): `create` イベント（日付付き）。
- `movable` – `boolean`、デフォルトでは `true` です。ドラッグ＆ドロップが可能です。 `false` では、すべての単語の変更を許可しません。
- `truncated` — `boolean`、デフォルトでは `false` です。ホストは期間の最初の1000件のみを表示しました：「すべてのデータを表示しない - フィルタを絞りましょう。」
- `undated-total` — `integer`、値：0。フィルターで日付のないレコードの数（「日付なし N」の数）；それ以外は、日付のないリストの長さ。
- `undated-open` – `boolean`、デフォルトでは `false`。 「日付なし」列は有効になっています（状態は `save` を通じて保持されます）。
- `current` — `string`、デフォルトでは空。 記録カードに開かれた記録：そのイベントが記録されました。
- `aria-label` — `string`沈黙は空っぽ。
- `records` - `array`、前提に `[]`. 日記のスクリーン(窓 `{range}`)、1000まで; 各 `id`、レビュー、フィールドの日付と `can {update, reason}`、ホストがそれを制限する。
- `undated` – `array`、デフォルトでは `[]`。日付のない記録（「日付なし」列の入力窓）は、`{undated}` として表示されます。
- `fields` — `array`、デフォルトでは `[]`。フィールドの説明（列 `sf-view`）：日付フィールド（`date` — 一日全体、`datetime` — 時刻；`timeZone` — データのタイムゾーン）、色のフィールド、 「簡潔」フィールド。
- `options` - `object`、前提に `{}`. `layouts.calendar` に `simai.view-config/1`: `date_field`、 `end_field`、 `all_day_field`、 `mode`、 `modes`、 `color_field`、 `event_fields`(三まで)、 `per_day`(3), `hours`(`["08:00", "20:00"]`)、 `slot`(30)、 `weekends` `show|hide`、 `undated` `button|panel|none`、 `span_days`(31)、366まで:ホストがスクリーンで始まった日まで、イベントを検索するほど遠く、 `rules`(転送規則は、設定 `rules`のように)。
- `rules` - `array`、条件 `[]`. ホストの転送規則 (`describe().rules` フィールド 日付と `layouts.calendar.rules` に `simai.view-config/1`): `[{code, reason}]` - `past`; `weekdays {days}` (ISO 1...7日目が始まる可能性があります); `locked {field, in}` (フィールドが意味の1つを保持する記録は、転送されません); `ability {ability}` (各記録に答える `can {update, code, reason}`); また `sunday`...`saturday`、 `min {date}`、 `max {date}`、 `dates {dates}`. イベントが保持するまで禁止された日、 ストックされ、原因を呼び出すルール; 理由なしで、 ホストのコードを拒否し、 `storage_calendar_update_*`(`past`、 `weekday`、 `locked`、 `denied`、 `end_before_start`、 `too_long`、 `patch_invalid`) 言語のコードは、 サーバーのコードの残り。
- `actions` – `array`、デフォルトで `[]`。リスト表示で選択されたホストに対して、"移動する…" 後の操作。
- `selected` - `array`、前提に `[]`. `id`、リストの状態で指定。

### メソッド

- `settleMove(args: object)` — 戻り値：`object`。移動に対するホストの応答です。`{answer: applied, record?}` は移動を確定し、`refused` または `conflict`（`{reason, message}`）はイベントを元の位置に戻して理由を知らせます。
- `setMode(args: object)` - 返す `boolean`. システムを示す (`month`、 `week`、 `day`、 `list`)。
- `goTo(args: object)` - 返す `boolean`. 日周期を示す (`yyyy-mm-dd`)。
- `focusRecord(args: object)` — 戻り値：`boolean`。対象レコードのカレンダーイベントにフォーカスを移します。レコードの詳細を閉じるとここに戻ります。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-view-calendar-move` — `detail`：`{ id: any, patch: object, from: object, revision: string|null, how: string }`。ドラッグ、タッチ、キー操作、メニュー、「移動先…」、「日付なし」列との間の移動などで、イベントの日付や期間が変更されたときに発生します。`patch` には元の形式の日付フィールドが入ります。変更は直ちに表示され、ホストが `settleMove` で応答するまでは薄く表示します。イベントをキャンセルすると移動も即座に拒否します。
- `sf-view-calendar-open` — `detail`：`{ id: any }`。イベントまたは「開く」を選ぶと発生します（設定上の操作名：`open`）。ホストは一覧の隣にレコードの詳細（`sf-view-properties`）を開きます。
- `sf-view-calendar-create` — `detail`: `{ date: string, time?: string, field: string }`。「日付と時刻で、ホストが新しい記録を作成します。」
- `sf-view-calendar-range` — `detail`：`{ from: string, to: string, mode: string, window: object, context: object }`。期間、表示モード、スマートフォンの表示幅によって画面内の日付が変わると、ホストは `window.range [from, to)` のレコードを返します。
- `sf-view-calendar-select` - `detail`: `{ ids: array }`. 選択が変更されました(スローガン: `select`)。
- `sf-view-calendar-save` — `detail`：`{ mode: string, undated_open: boolean }`。モードまたは「日付なし」列の表示が変わると、利用者の選択としてビューが設定を保持します（`layouts.calendar` 内の `mode`）。
- `sf-view-calendar-apply` — `detail`: `{ action: any, ids: array, scope: string }`。選択されたホスト、パネルでハイライト表示されたホストの動作。

### アクセシビリティ

- 役割:領域(`region`)
- 名称:内部
- キー: `Tab`、 `ArrowLeft`、 `ArrowRight`、 `ArrowUp`、 `ArrowDown`、 `Home`、 `End`、 `PageUp`、 `PageDown`、 `Enter`、 `Space`、 `Escape`。
- 焦点：`aria-label` で名付けられた領域（または「カレンダー」）；まずパネルの要素、次にW3Cのキーボードによる日付グリッド内の「タブ」要素、そしてそれぞれの操作と非操作を丁寧に表現された、活きたような領域。受け取られた操作後、フォーカスはイベントに留まる。

### ソース

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
