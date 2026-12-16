---
title: "タイムライン"
description: "操作履歴、監査ログ、レコードの更新履歴を、縦の線に沿って日ごとに表示します。"
---

# タイムライン

:badge[sf-list-timeline]{value=1.7.0 variant=outline scheme=on-surface size=1/2}

サーバーの直近の操作、監査ログ、記録の変更、通知、ジョブの履歴など、上から読む短い履歴に使います。縦の線に沿って各イベントの状態、時刻、内容を表示します。

会話や出力ログのように、下端に追加された新着を読む用途には[フィード](/ja/smart/content/list-feed/)を使います。

## 使用例

:::example {id="smart-components/list-timeline/overview" label="操作履歴" preview=sandbox log_console=true log_open=false}
:::

## マークアップ

イベントは表示したい順に、サーバーが出力する JSON ブロックまたは items プロパティで渡します。

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+03:00", "status": "success",
       "title": "サイトのバックアップを作成しました", "actor": "スケジューラー",
       "text": "1.2 GB、保存期間 30 日"},
      {"id": "update", "time": "2026-10-27T09:05:00+03:00", "icon": "system_update_alt",
       "title": "管理画面を更新しました", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

イベントで使用するフィールドは次のとおりです。

| フィールド | 必須 | 内容 |
|:---|:---|:---|
| `id` | 必須 | イベント ID。同じ ID の項目は重複して表示しません。 |
| `title` | 必須 | 何が起きたかを示す見出し。 |
| `time` | | オフセット付き ISO 8601 の日時またはミリ秒。時刻がない場合は直前の項目と同じ日として扱います。 |
| `status` | | マーカーの状態。success、warning、error、info、既定は neutral。 |
| `icon` | | 点に代えて表示するアイコン（add_circle、system_update_alt など）。 |
| `actor` | | 実行者。名前または {name, avatar, hue, system}。行頭にアバターと太字の名前を表示します。 |
| `state` | | done、current、upcoming でイベントを[工程](#工程)として表示します。 |
| `text` | | 見出しの下の詳細。 |
| `href` | | 見出しをリンクとして表示する URL。 |

並び順はホストが決めます。新しい順でも古い順でも、連続した同じ日の項目を同じ見出しの下にまとめます。

## バリエーション

### 日付でまとめる

`group` • 既定値 `day` • [属性の一覧](#属性)

day は一覧のタイムゾーンの日付でまとめ、今日、昨日、直近の曜日、それ以前は日付を見出しにします。none は一つの一覧として表示し、label で読み上げ名を指定できます。heading-level で日付見出しのレベル（既定は 3）を指定します。静的なマークアップにも使える共通の CSS クラスは、[リストのグループ見出し](/ja/smart/content/list/#グループ見出し)を参照してください。

:::example {id="smart-components/list-timeline/group" label="日別の表示と単一の一覧" preview=sandbox}
:::

### 時刻

`time-format`、`now` • 既定値 `auto` • [属性の一覧](#属性)

relative は「2 分前」のような表記、exact は日付見出しの下で「11:58」、グループ化しない場合は日時を表示します。正確な日時は時刻のツールチップでも確認できます。

now は相対時刻や日付を計算する基準です。省略すると閲覧者の時計を参照し、相対時刻は毎分、日付見出しは深夜に更新します。以下の例では表示を再現できるよう基準時刻を固定しています。

:::example {id="smart-components/list-timeline/time-format" label="相対時刻と正確な時刻" preview=sandbox}
:::

### 工程

各イベントの `state` • [フィールドの一覧](#マークアップ)

注文処理、サイト移行、文書の承認などの工程も表示できます。done は完了、current は進行中、upcoming は予定です。マーカーの形が状態を伝えます。

- 完了：アクセント色で塗りつぶした点。
- 進行中：塗りつぶした点の外側に、隙間を空けたリング。
- 予定：控えめな色の輪郭だけの円。

アイコン付きも同じ規則です。状態が success、warning、error なら色が変わり、形は保たれます。警告のある進行中の工程は、リング付きの黄色い点です。スクリーンリーダーは aria-current="step" を現在の工程として伝えます。

:::example {id="smart-components/list-timeline/steps" label="注文処理とサイト移行の工程" preview=sandbox}
:::

### 表示密度

コンテナの `data-sf-density`（旧属性 `density`） • [属性の一覧](#属性)

通常表示ではイベントの本文を折り返して間に余白を取ります。コンパクト表示では同段階の入力欄に合う 1 行に収め、末尾を省略します。既存の density="compact" は互換用です。新しい画面ではコンテナの data-sf-density を使ってください。

:::example {id="smart-components/list-timeline/density" label="通常表示とコンパクト表示" preview=sandbox}
:::

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

1/2 はサイドバー、1 は標準、2 は大きい表示です。段階に応じて見出し、時刻、本文、マーカーが変わります。

:::example {id="smart-components/list-timeline/sizes" label="サイズ 1/2、1、2" preview=sandbox}
:::

## 状態

### 履歴が空の場合

`empty-text` • [属性の一覧](#属性)

イベントがないときは、控えめなメッセージを 1 行表示します。

:::example {id="smart-components/list-timeline/empty" label="空のタイムライン" preview=sandbox}
:::

### 次のページの読み込み中

`has-more`, `loading` • [属性の一覧](#属性)

has-more により末尾に「さらに表示」ボタンが現れます。loading の間は取得中を表示し、追加の要求を送りません。

:::example {id="smart-components/list-timeline/more" label="さらに表示するボタン" preview=sandbox}
:::

最初の使用例ではボタンを押すと次のイベントが末尾に追加され、最後のページでボタンが消えます。

## 動作

### 次のページを取得する

ボタンを押すと sf-list-timeline-load-more が {direction: "after", after} とともに発行されます。after は末尾のイベントの ID です。ホストが loading を有効にし、次のページを items の末尾に追加して loading を解除します。続きがなければ has-more も外します。

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### 見出しのリンク

リンクを選ぶと、まず {id, href} を持つ sf-list-timeline-navigate が発行されます。独自のルーターで遷移する場合はキャンセルし、それ以外は href に移動します。修飾キー付きのクリックや中央ボタンは通常のリンクとして開きます。

## アクセシビリティ

- 各日の heading-level の見出しが、その日の順序付きリストの名前になります。
- 状態は言葉で読み上げ、マーカーだけに依存しません。
- 正確な時刻を time 要素に入れます。
- 新たに追加したイベントは自動では読み上げません。必要ならホストから通知してください。
- フォーカスを奪いません。Tab でリンクと追加ボタンに移動し、リンクは Enter、ボタンは Enter またはスペースで操作します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `label` | 文字列 | 空 | — | 日別にグループ化せず、見出しもない場合の読み上げ名。 |
| `group` | 文字列 | `day` | `day`, `none` | day は time-zone（省略時は閲覧者のタイムゾーン）の日付で連続する項目をまとめ、今日、昨日、直近の曜日、それ以前の日付を表示します。none は単一の一覧です。 |
| `time-format` | 文字列 | `auto` | `auto`, `relative`, `exact` | auto は sf-time と同じ規則。日付見出しの下は最初の 1 時間でも時刻のみ、日付でまとめない場合は「5 分前」「昨日 19:40」など文脈に応じた表示です。relative は常に相対表記、exact は日別では時刻のみ、それ以外は日時です。ホバーやフォーカスで正確な日時を確認できます。 |
| `time-zone` | 文字列 | 空 | — | 日付を区切る IANA タイムゾーン（例：Asia/Tokyo）。各 sf-time、今日・昨日、日付を更新する深夜の時点に適用します。空またはブラウザーが認識できない場合は閲覧者のタイムゾーンを使います。 |
| `now` | 文字列 | 空 | — | 相対表示とグループの日付を計算する ISO 8601 の基準時刻。省略時は閲覧者の時計を使い、相対時刻と日付見出しを自動更新します。 |
| `collapse` | 整数 | `5` | 0 以上 | 同じ日、同じ作成者、同じ種類の連続するイベントを何件まで表示するか。超過分はその場で展開できる 1 行にまとめ、残りが 1 件だけならそのまま表示します。作成者のない項目と工程は対象外です。展開すると最初の項目にフォーカスを移します。0 は折りたたみなしです。 |
| `sticky-headings` | 真偽値 | 偽 | — | スクロール中に日ごとの見出しを上辺に固定し、その場所の背景色を使います。 |
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | 本文の文字と行高の段階。補足、コメントのラベル、マーカー、アバターは小さい段階を使います。1/2 はサイドバー向けです。 |
| `heading-level` | 整数 | `3` | 2～6 | 各日付見出しのレベル。 |
| `has-more` | 真偽値 | 偽 | — | 末尾に追加読み込みボタンを置き、押したときに sf-list-timeline-load-more を発行します。 |
| `loading` | 真偽値 | 偽 | — | 次のページを取得中。ボタンは処理中の表示になり、それ以上は要求しません。イベントがまだない間（最初のページ）は、空の行ではなく 3 行のプレースホルダーを表示し、「読み込んでいます…」と読み上げます（1.7）。 |
| `empty-text` | 文字列 | — | — | 空の場合のメッセージ。省略するとページの言語でイベントがないことを伝えます。 |
| `items` | リスト | `[]` | — | 表示順のイベント（履歴のように新しいものが先、またはログのように古いものが先）。各要素は `{id, title, time?, text?, note?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}` です。`time` はオフセット付きの ISO 8601 日時またはミリ秒で、sf-time で描画します。`actor` は名前または `{name, avatar?, hue?, system?}` で、sf-avatar の行と文頭の太字の名前になります（システムの作成者は名前のみ）。`status`（success、warning、error、info。既定はニュートラル）はマーカーに色を付けます。error、warning、success は色で、info は言葉で示します。`icon` はマーカー上のアイコン（`.sf-featured-icon`）で、なければ種類のアイコン（comment は chat_bubble、sms は phone_iphone）、それもなければ点です。種類 `comment` は `text` を詳細行の下の枠に入れます。`note`（1.7）は任意のイベントに付けるホストの文言（フィールドを変更した理由など）で、同じく詳細行の下の枠に表示します。`state`（done、current、upcoming）はイベントを段階として描画し、current には `aria-current=step` を付けます。`change {label, before, after}`（またはリスト `changes`）は sf-change で描画します。`href` は見出しをリンクにします。`items` は入れ子のイベントです（同じフィールド、id はリスト全体で一意、最大 3 階層）。`summary`、なければ「ほか N 件のイベント」という控えめな展開行の下に折りたたまれ、押すとその場に一段小さく描画されます。経路の停留所、荷物の移動、長いログの途中などに使います。`slot` は要素のスロット名で、イベントの詳細行の下にホストの内容（配達員のカード、ボタン）を置きます。プロパティまたはサーバーが出力する JSON アイランドで指定し、次のページはホストがそこに追加します。id や見出しのないイベント、または既出の id を持つイベントは除外されます。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

公開メソッドはありません。

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | イベントの見出しリンクを押したとき。ルーターで独自に処理する場合はキャンセルします。通常は href に移動し、修飾キー付きのクリックまたは中央ボタンは通常のリンクとして開きます。 |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | 追加ボタンを押したとき。direction は after、after は末尾の ID。ホストが loading を設定し、items に追記して、最後に has-more を外します。 |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | 折りたたまれたイベントを展開したとき。run は先頭 ID、ids は展開対象、count は件数。最初の展開項目にフォーカスが移ります。応答は不要ですが、追加読み込みの契機としても使えます。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-list-timeline>`、契約 `smart.list-timeline`、バージョン `1.7.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | リストとして読み上げます。ラベルまたは aria-label を指定してください。Tab で見出しリンク、各 sf-time のツールチップ、折りたたんだイベント、追加ボタンに順に移動します。リンクは Enter、ボタンは Enter またはスペースで実行し、時刻のツールチップは Escape で閉じます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-timeline` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-timeline` |

## 関連項目

- [フィード](/ja/smart/content/list-feed/) — 新着を下端で読む一覧。
- [リスト](/ja/smart/content/list/) — 操作対象になる行の一覧。
- レシピ（英語）：[レコード詳細](/ja/recipes/edit/record-card/)、[タイルを使った概要画面](/ja/recipes/notify/dashboard/)、[注文・申請の状況](/ja/recipes/progress/order-status/)。
