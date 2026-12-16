---
title: "対応が必要な項目"
description: "人による対応を必要とする問題を、状態、説明、操作とともに重大度順に表示します。"
---

# 対応が必要な項目

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

サーバーの稼働状況、サイトのチェック、インポートや移行の失敗、更新前の準備、ストレージの整合性、フォームエラーなどを概要画面にまとめます。見出しで件数を示し、各行に状態、名前、説明、対応のための操作を表示します。重大な問題を先頭に置きます。問題がないときに場所を空けたい場合は `empty="none"` を使います。

どのページでも直ちに知らせたい状態には[通知バー](/ja/smart/feedback/alert-bar/)、ページ内の単独のメッセージには[アラート](/ja/smart/feedback/alert/)を使います。

## 使用例

:::example {id="smart-components/list-attention/overview" label="サーバーの稼働状況" preview=sandbox log_console=true log_open=false}
:::

## マークアップ

サーバーが出力する JSON ブロックまたは `items` プロパティで一覧を渡します。コンポーネントには独自の枠があるため、さらにカードで包まず、ページに直接配置します。

```html
<sf-list-attention label="サーバーの稼働状況">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "店舗サイトが応答していません",
       "text": "12 分間、HTTP 502", "action": {"label": "再起動", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "証明書の有効期限まであと 6 日です",
       "action": {"label": "更新", "href": "/sites/posuda/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

各項目のフィールドは次のとおりです。

| フィールド | 必須 | 内容 |
|:---|:---|:---|
| `id` | 必須 | ホストが使う問題の識別子。イベントにも含まれます。 |
| `title` | 必須 | 起きたことを短く示す見出し。 |
| `status` | | error、warning、info、success。danger は error と同じで、それ以外の未知の値は info になります。 |
| `text` | | 見出しの下に置く 1 行の詳細。 |
| `action` | | {label, href} はリンク、{label, event} はイベントを送るボタン。 |

`id` または `title` のない項目は除外されます。並べ替え、集計、表示はコンポーネントが担当します。問題の検出、操作の実行、発生・解消後の一覧の再設定はホストの役割です。

## バリエーション

### 見出し

`label`、`heading-level` • 既定の見出しレベル `3` • [属性の一覧](#属性)

`label` は集計の横に置く見出しです。既定の名前はロシア語ページではロシア語、それ以外では「Needs attention」です。日本語の見出しを指定できます。`heading-level` はページの構造に合わせて 2～6 の範囲で指定します。

:::example {id="smart-components/list-attention/heading" label="既定と独自の見出し" preview=sandbox}
:::

### 表示密度

コンテナの `data-sf-density` • [表示密度](/ja/guide/size-and-type/density/)

一覧に専用のサイズ設定はありません。本文では通常の密度、サイドバーや概要パネルではコンテナに `data-sf-density="compact"` を指定すると、文字、アイコン、ボタン、行の高さが周囲のコンポーネントと一緒に小さくなります。

:::example {id="smart-components/list-attention/sizes" label="通常表示とコンパクト表示" preview=sandbox}
:::

## 状態

### 問題がない場合

`empty`、`empty-text` • 既定値 `line` • [属性の一覧](#属性)

`empty="none"` では空の一覧は表示されません。`empty="line"` ではチェックマークの横に正常を知らせるメッセージを表示し、`empty-text` で文章を変更できます。

:::example {id="smart-components/list-attention/empty" label="問題がない場合の表示" preview=sandbox}
:::

## 動作

### 表示順

エラー、警告、お知らせ、成功の順に表示します。同じ状態では `since` を指定した古い問題を先に、その後はホストの順序で並べます。ホストは要素の `data-status` から最も重大な状態を、`data-empty` から空かどうかを確認できます。

列幅が 360 px 未満のときは操作をテキストの下に置きます。

### 操作とイベント

操作リンクを押すと `sf-list-attention-navigate` が発行され、`{id, status, href}` を取得できます。独自のルーターで処理する場合はキャンセルし、それ以外はブラウザーが `href` に移動します。修飾キー付きのクリックや中央ボタンではイベントを挟まずリンクを開きます。

操作ボタンは `{action, scope, ids, id, status}` を持つ `sf-list-attention-apply` を発行します。`action` は操作の `event`、`scope` は `entry`、`ids` は `[id]` です。ホストが操作を実行した後、一覧を再設定します。最初の例では二つのリンクをキャンセルしてログに記録し、再起動を押すと該当の問題が消えます。

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## アクセシビリティ

- 一覧全体は見出しを名前とする領域で、各問題はリストの項目です。
- 状態は「エラー」などの言葉でも見出しの前に伝えます。アイコンだけで判断する必要はありません。
- Tab で操作に順に移動し、リンクは Enter、ボタンは Enter またはスペースで操作できます。
- 一覧はフォーカスを奪わず、新たな問題も自動では読み上げません。必要な場合はホストから通知します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `label` | 文字列 | — | — | 見出し。省略時はページの言語で「対応が必要」に相当する名前を使います。横に重大度ごとの集計が付きます。 |
| `heading-level` | 整数 | `3` | 2～6 | ページ内の見出しレベル。 |
| `frame` | 文字列 | `card` | `card`, `none` | card は細い枠線、角丸、見出しとフッターを持つカードを表示します。none はページ本文の位置に揃えて一覧だけを表示します。 |
| `triage` | 真偽値 | 偽 | — | 各項目にメニューを付け、1 日後・1 週間後の再通知と、権限があれば通知停止を選べます。snooze または dismiss が発行され、取り消し付きの通知が出ます。help のある項目には triage がなくても詳細リンクだけのメニューが付きます。 |
| `dismissible` | 真偽値 | 偽 | — | 通知停止を許可するページ側の権限。項目の dismissible: false で個別に無効化できますが、項目側の true だけで許可することはできません。 |
| `checked-at` | 文字列 | 空 | — | 前回の確認時刻（ISO 日時、またはミリ秒）。確認からの経過または日時と再確認ボタンをフッターに表示し、押すと recheck が発行されます。項目がない場合は正常であることと確認時刻を表示します。 |
| `limit` | 整数 | `5` | 0 以上 | 最大表示件数。残りは more-href の一覧ページへのリンク、またはその場で全件を表示するボタンから確認できます。0 なら全件表示。重大度別にグループ化した場合も全件表示します。 |
| `more-href` | 文字列 | 空 | — | すべての問題の一覧ページ。フッターのリンクから、キャンセル可能な all イベントを発行します。 |
| `group` | 文字列 | `none` | `none`, `severity` | severity は重大度ごとの開閉可能なグループで表示します。エラー・警告・推奨事項は展開、合格は折りたたみ、影響対象の件数を同じ列に揃えます。確認時刻は見出しに表示します。 |
| `empty` | 文字列 | `line` | `none`, `line` | line は見出しとチェックマーク付きの empty-text を表示し、checked-at があれば確認時刻と再確認ボタンも表示します。none は領域を占有しません。 |
| `empty-text` | 文字列 | — | — | empty="line" のときのメッセージ。既定値はページの言語に従い、英語は「All is well」です。 |
| `items` | リスト | `[]` | — | 要対応項目の一覧。必須の id と title、重大度 status、詳細 text、対象 object: {label, href?}、発生日時 since（ISO またはミリ秒）、確認元 source、影響件数 affected、ヘルプ URL の help、個別の通知停止を制限する dismissible、操作 action（{label, href} または {label, event}）を指定できます。サーバーの JSON またはプロパティで全件を渡し、変化したら一覧を再設定します。error、warning、info、success の順で、同じ重大度では since がある古いものから、残りはアプリの順です。id または title のない項目は除外し、未知の重大度は info とみなします。 |
| `passed` | リスト | `[]` | — | 合格した確認項目。文字列または {id?, title, text?} を渡すと、重大度別表示で問題の後の折りたたまれたグループに表示します。 |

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
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | 操作、対象、またはヘルプのリンクを選んだとき。part は action、object、help を示します。ルーターで独自に遷移する場合はキャンセルし、それ以外は href に移動します。修飾キー付きのクリックや中央ボタンでは通常のリンクとして開きます。 |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | URL のない操作ボタンを押したとき。action は操作の event、ids は対象 ID の配列です。ホストは処理後に一覧を再設定します。 |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | 1 日または 1 週間の延期を選んだとき。until は再通知時点の ISO 日時です。キャンセルしなければ項目が消え、取り消し付き通知が出ます。アプリは期限まで項目を除外します。 |
| `sf-list-attention-dismiss` | `{ id: string }` | 許可された項目で通知停止を選んだとき。キャンセルしなければ項目が消えて取り消し付き通知が出ます。選択はアプリが保存します。 |
| `sf-list-attention-undo` | `{ id: string, action: string }` | 延期または停止を取り消したとき。action は snooze または dismiss。項目が復帰し、アプリ側も保存した選択を解除します。 |
| `sf-list-attention-recheck` | 空のオブジェクト | 再確認を選んだとき。アプリがチェックを実行し、items と checked-at を再設定します。 |
| `sf-list-attention-all` | `{ href: string }` | 全件の表示を選んだとき。more-href があればリンクに先立つ要求をルーターで処理できます。なければ、イベントがキャンセルされない限りその場で全件を展開します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-list-attention>`、契約 `smart.list-attention`、バージョン `1.4.5` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 見出しで名前の付いた領域です。Tab で各項目のリンク、操作、その他メニューに移動し、続いてフッターの再確認と全件表示に移動します。リンクは Enter、ボタンは Enter またはスペースで実行します。メニューは矢印で選び、Enter で決定、Escape で閉じてフォーカスを戻します。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-attention` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-attention` |

## 関連項目

- [通知バー](/ja/smart/feedback/alert-bar/) — 今すぐ対応すべき状態をヘッダー上に表示。
- [アラート](/ja/smart/feedback/alert/) — ページの流れに沿った単独のメッセージ。
- [空の状態](/ja/smart/feedback/empty-state/) — データがないときの表示。
- レシピ「[タイルを使った概要画面](/ja/recipes/notify/dashboard/)」。
