---
title: "フィード"
description: "最新の投稿を末尾に置く、縦スクロールの一覧です。会話、コメント、操作履歴、ログなどに使います。"
---

# フィード

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

会話、タスクのコメント、操作履歴、ログ、タスクの進捗など、最新の項目を下に置いて読む縦スクロール領域です。過去の履歴を上に追加しても、読んでいる位置はずれません。新しい項目の到着時は、利用者がすでに末尾にいるか、自分自身の投稿が追加された場合にだけ末尾へ移動します。

行を開く、名前を変える、操作を実行するなどの用途には[リスト](/ja/smart/content/list/)を使います。フィードはデータを取得せず、必要な処理をイベントで要求します。項目の内容や表示方法はホスト側で決めます。

## 使用例

:::example {id="smart-components/list-feed/overview" label="コメントのフィード" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## マークアップ

タグにアクセシブルな名前を付け、コンテナで高さを指定します。フィードはコンテナの高さを使い、その中でスクロールします。

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="コメント">
    <div slot="empty">コメントはまだありません</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

項目は通常のデータです。フィードは `id`（必須の固定キー）、`author`、`own`、`growing`、`revision`、`wait`（`delayed`、`stopped`、`network`、`none`）、`error`（`{reason, message}`）を読み取ります。既定の表示と読み上げには `author-name` と `text` を使い、そのほかのフィールドはホストの描画関数で利用できます。

項目がなければ列の代わりに `empty` スロットを表示します。

## 状態

### 空の状態

項目がない間は、一覧を `empty` スロットの内容に置き換えます。

:::example {id="smart-components/list-feed/state-empty" label="空のフィード"}
:::

### 投稿を受信中

少しずつ届く応答はストリームとして扱います。相手の投稿が続く間は `growing: true` とし、続きが届くたびに長くなったテキストを `upsert()` で渡します。受信中は `aria-busy` を付け、途中のテキストを自動通知しません。

:::example {id="smart-components/list-feed/state-growing" label="受信中の投稿"}
:::

## 動作

### データソースからのデータ

`data-sf-source` • `data-sf-fields`

属性 `data-sf-source` を指定すると、フィードはサーバー上のデータソースを自分で読み込みます。最初のページを取得している間は、空の状態の代わりにスピナー付きの行「レコードを読み込んでいます」が表示されます。読み込みに失敗すると、「レコードを読み込めませんでした」と「再試行」（イベント `sf-list-feed-retry`）、「アクセス権がありません」、またはサーバーのメッセージが表示されます。レコードのない応答は通常の空の状態になります。データソースがない場合は、設定 `loading` とメソッド `loadFailed()` で同じ表示ができます。詳しくは[ページのデータ](/ja/guide/smart-components/data/#ページのデータ-data-sf-source)を参照してください。

```html
<sf-list-feed label="注文履歴" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### 過去の履歴を読み込む

`has-more` があると先頭に「以前の投稿を表示」ボタンが出ます。先頭に到達すると一度だけ `sf-list-feed-load-more` で以前の履歴を要求します。`detail` は `{direction: 'before', before}` で、`before` に最初の表示項目の `id` が入ります。結果を `prependItems({items, options: {hasMore}})` で渡すと閲覧位置を保ったまま先頭に挿入します。取得に失敗したら `earlierFailed()` を呼ぶと再試行できます。

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### 項目の追加と更新

`upsert({item})` は新規項目を末尾に追加するか、既存項目をその場で描画し直します。項目の要素は保たれるため、更新中でも内部ボタンのフォーカスが失われません。`upsert({item: saved, options: {replaces: localKey}})` で、ローカルキーの項目を同じ位置でサーバーの結果に置き換えます。比較方法は `changes` が指定します。既定の `content` はフィールドと `view` を比較し、`revision` ではホストが変更ごとに版を増やします。

「最新の投稿へ」ボタンは末尾へ戻ってフォーカスを移します。`scrollToLatest({options: {instant, focus}})` からも同じ操作ができます。`isAtLatest()` で末尾が見えているかを調べられます。

### 項目を独自に描画する

`renderItem(entry, context)` はノード、文字列（テキストとして表示）、または `null` を返します。`context` には `view`、`previous`、`next`、`first`、`last`（同じ投稿者の連続した項目の先頭と末尾）、`own`、`growing`、`index`、`document`、`feed` があります。既定では連続した投稿の最初に投稿者名を出し、その後に本文をプレーンテキストとして表示します。HTML を扱うホストは自分でサニタイズして描画してください。

:::example {id="smart-components/list-feed/custom-render" label="投稿の描画"}
:::

描画では `.sf-list-feed__item` と修飾子 `--own`、`--first`、`--last`（同じ投稿者のまとまり）、`--end`（フィードの末尾）を利用できます。

### ストリームのイベント

更新中の投稿を受け取ると `sf-list-feed-begun`、内容が変わり再描画すると `sf-list-feed-chunk` が発行されます。最後に `sf-list-feed-completed`、`sf-list-feed-failed`（`{id, reason, message}`）、`sf-list-feed-cancelled` のいずれか一つが発行されます。`cancel(id)` は継続する描画を直ちに停止します。送信側にも停止を通知する場合はホストが処理します。

### メソッド

`isAtLatest()` を除き、メソッドは `{outcome: 'applied'}` または `{outcome: 'refused', reason}` を返します。

| メソッド | 動作 |
|:---|:---|
| `setItems({items, options: {hasMore}})` | フィードを置き換えて末尾を示します。既存の内容は読み上げません。 |
| `prependItems({items, options: {hasMore}})` | 以前の履歴を先頭に加えて要求を完了します。閲覧位置は移動しません。 |
| `upsert({item, view?, options: {replaces?}})` | 末尾に追加するか、同じ位置で再描画します。 |
| `setView({id, view})` | 表示済み項目の `view` を更新します。 |
| `detach(id)` | 1 件を取り除き、そのストリームを `cancelled` で終えます。 |
| `cancel(id)` | 進行中の項目の描画を止めます。 |
| `redraw(id?)` | 指定した 1 件または全項目を再描画します。 |
| `requestEarlier()` | ボタンと同じ履歴取得要求。拒否理由は `loading`、`no-more`、`prevented` です。 |
| `earlierFailed()` | ホストが取得に失敗したことを知らせ、再試行を可能にします。 |
| `scrollToLatest({options: {instant, focus}})` | 末尾に移動します。`focus` 指定時は最後の項目にフォーカスします。 |
| `announce(text)` | 穏やかなライブリージョンを通じて一度だけ通知します（最大 240 文字）。 |

## アクセシビリティ

- スクロール領域は `Tab` で移動できる一つの領域です。`label` を指定して「コメント」など具体的な名前を付けます。既定名はロシア語以外では “Feed” です。
- 内部は自動読み上げを無効にしたログ（`role="log"`）で、別の穏やかなライブリージョンから新着を知らせます。既定の `live="polite"` はほかの人の完成した投稿を一度だけ通知します。`live="off"` なら通知はホストの `announce()` に任せます。`announceItem(entry, context)` で読み上げる内容を決められます。
- 項目にフォーカスがあるとき、上下矢印キーで隣の項目、`Home` と `End` で読み込み済みの先頭と末尾に移動します。先頭で上矢印キーを押すと過去の履歴を要求します。項目内のボタン上ではボタン本来のキー操作を保ちます。
- スムーズスクロールは `prefers-reduced-motion` に従います。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `changes` | 文字列 | `content` | `content`, `revision` | 同じ `id` の 2 件を比較する方法。 |
| `has-more` | 真偽値 | 偽 | — | 過去の履歴があることを示します。先頭にボタンを表示し、先頭に到達すると履歴を要求します。 |
| `loading` | 真偽値 | 偽 | — | 最初のページを取得中。空の状態の代わりに sf-empty-state processing inline、スピナーと「レコードを読み込んでいます」（`loading-text`）を表示し、「まだレコードがありません」は表示しません。`set-items` と `load-failed` で終了します。 |
| `label` | 文字列 | — | — | 領域のアクセシブルな名前。空ならページの言語の既定名を使います。 |
| `live` | 文字列 | `polite` | `polite`, `off` | `polite` はほかの人の完了した投稿を一度だけ通知し、`off` は自動通知しません。アプリは `announce()` から通知できます。 |
| `items` | オブジェクトのリスト | `[]` | — | 表示順（古い順）のデータ。各項目に `id` が必要です。 |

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
| `setItems(args: object)` | オブジェクト | 全項目を置き換えて末尾を表示します。内容は自動通知しません。 |
| `prependItems(args: object)` | オブジェクト | 以前の履歴を先頭に追加し、読んでいる位置を保って要求を完了します。 |
| `upsert(args: object)` | オブジェクト | 新規項目を末尾に追加するか、既存項目をその場で更新します。表示する内容が変化した場合だけ再描画します。 |
| `setView(args: object)` | オブジェクト | 表示済み項目の `view` を更新します。 |
| `detach(args: object\|string)` | オブジェクト | 1 件を除去し、そのストリームをキャンセル扱いにします。`remove()` はブラウザー本来のメソッドです。 |
| `cancel(args: object\|string)` | オブジェクト | 進行中の項目の更新をすぐに止め、ストリームをキャンセル扱いにします。 |
| `redraw(args?: object\|string)` | オブジェクト | 描画関数の外部データが変わったとき、指定した 1 件または全件を描画し直します。 |
| `requestEarlier()` | オブジェクト | ボタンや先頭への到達と同様に以前の履歴を要求します。未完了の要求がある間は再要求しません。 |
| `earlierFailed()` | オブジェクト | 以前の履歴の取得失敗を知らせ、再びボタンを押せるようにします。 |
| `loadFailed(args: object)` | オブジェクト | 最初の読み込みに失敗し、表示するものがない場合。空の状態の代わりに sf-search と同じエラー（sf-empty-state）を表示します。`error`：データソースが利用できない。「再試行」が `retry` を送ります。`no-access`：アクセス権がない。`refused`：ホストのメッセージ（`text`）、押す操作はありません。次の `set-items` で消えます。sf.data のデータソース（`data-sf-source`）は自動で呼び出します。 |
| `scrollToLatest(args?: object)` | オブジェクト | 末尾に移動します。`focus` を指定すると最後の項目にフォーカスします。 |
| `announce(args: object\|string)` | オブジェクト | 穏やかなライブリージョンで一度だけ通知します。最大 240 文字です。 |
| `isAtLatest()` | 真偽値 | フィードの末尾が見えているかを返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | 以前の履歴を要求したとき。`direction` は `before` です。イベントのキャンセルは `earlierFailed()` と同じ扱いです。 |
| `sf-list-feed-retry` | 空のオブジェクト | エラー表示の「再試行」（`load-failed error`、辞書 §5、`retry`）。コンポーネントは読み込み表示を出し、ホストが同じリクエストを繰り返します（sf.data のデータソースは自動で行います）。イベントをキャンセルするとエラーのままになります。 |
| `sf-list-feed-begun` | `{ id: any }` | 更新中の項目を受け取ったとき。 |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | 更新中の項目が変わり、その場で再描画されたとき。 |
| `sf-list-feed-completed` | `{ id: any }` | メッセージを最後まで受け取ったとき。 |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | メッセージの受信がエラーで終了したとき。識別子、理由、説明を含みます。 |
| `sf-list-feed-cancelled` | `{ id: any }` | `cancel`、待機の停止、項目の除去、またはフィードの置き換えによってストリームが停止したとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-list-feed>`、契約 `smart.list-feed`、バージョン `1.6.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。ポートを通じてアプリケーションを接続した環境で動作し、今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ページ内の領域として読み上げられます。既定の名前があります。`Tab`、`Enter`、スペースキー、上下矢印キー、`Home`、`End` を使えます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## 関連項目

- [リスト](/ja/smart/content/list/) — 行ごとに操作できる一覧。
- [閲覧位置の保持](/ja/guide/functions/screen/reading-position/) — フィードの基礎となる `SF.readingPosition` の仕組み。
- 実装例：[メールと会話の一覧](/ja/recipes/find/mail-chat-list/)
