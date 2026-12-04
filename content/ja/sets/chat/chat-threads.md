---
title: "会話一覧"
description: "利用者の会話を新しい順に日別表示します。現在の会話の強調、名前変更、アーカイブ、追加読み込みに対応します。"
---

# 会話一覧

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-threads>` — 人間の会話、新しいものを追加：アシスタントとの会話、または人との会話。彼は、最終更新日ごとにグループ化し、会話を特定としてマークし、会話を移動し、アーカイブに保存するように指示し、リストの末尾が見えたら、次のページを要求します。このリスト自体は何もダウンロードしません。会話はアプリが伝えます。

**`chat` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Chat](/ja/sets/chat/)（リポジトリ `simai/ui-chat`、npm `@simai-studio/chat`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。このページのデモとリファレンスはサイトが読み込むセットのリリースに対応し、バッジにはそのリリースのコンポーネントバージョンを表示します。全コンポーネントのバージョンは [チャット](/ja/sets/chat/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/thread-list/overview" label="日別の会話一覧（二番目の会話を表示中）"}
:::

## マークアップ

タグはタグのみで、スクリプトは方法で話し合う。 `setThreads()`.

- 会話 – `{id, title, updated_at, archived, caption, unread, avatar}`: `caption` – (誰との会話、または最終メッセージ)という項目、 `unread` – 未読メッセージ数、 `avatar` – `{image_url, text}`。
- `selected`は開かれた会話を呼びます.リスト自体はそれを変更しません: `sf-chat-threads-open`の後、アプリケーションは会話を開き、 `selected`を指定します。
- スロット `footer` - リストの下の場所。

## バリエーション

### グループ分けしない表示

`group-by="none"`は「今日」、「昨日」、「以前」なしのリストを表示します - 最後のメッセージが重要な人々のチャットのために. `no-archive`はアーカイブを削除し、 `no-create`は新しい会話ボタンを削除し、 `no-manage`は行の行動です。

:::example {id="smart-components/thread-list/ungrouped" label="アーカイブを含まないグループなしの会話一覧"}
:::

## 状態

### 読み込み中

最初のページが読み込まれる間、`setLoading(true)`はリストの形式を表示し、それが占有されていることを示します。

:::example {id="smart-components/thread-list/state-loading" label="最初のページを読み込み中"}
:::

### 空の状態

会話がなければ、リストはそれを話し、新しい始めることを提案します。

:::example {id="smart-components/thread-list/state-empty" label="会話がまだない状態"}
:::

## 用途

### データとイベント

`setThreads()`、`appendThreads()`、`upsert()`、および `removeThread()` はリストを変更します。 `setStatus()` はリストの代わりに、例えばエラーを示すフレーズを表示します。 人がするすべてのことは、出来事として現れます。

- `sf-chat-threads-open` — `{id}`人が会話を開く。
- `sf-chat-threads-create` 新しい会話;
- `sf-chat-threads-rename` - `{id, title}`、会話は場所で改名されました。
- `sf-chat-threads-archive` で、 `sf-chat-threads-restore` — `{ids, id}`;
- `sf-chat-threads-apply` - `{action, id}`、その行為の1つは、特性 `actions`のアプリケーション;
- `sf-chat-threads-load-more` - リストの終了が表示されました `has-more`; ページがダウンロードされていない場合は `moreFailed()`を呼び出します。
- `sf-chat-threads-toggle` - `{archived}`、アーカイブへの移行と逆転。

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### 行のアバター

`avatar`: `shape` — `circle` (ひとつひとつ)または `square` (チャンネル、チャンネル) `icon` イニカル代わりにシグナル(チャンネル、エージェント、ボット、フレームワークの名前)、画像 `image-url` 標識より重要です。 `avatar` 左側の空き場所のAI会話のみがリストに残っていません。`sf-avatar` `hue="auto"`見る [イニシアチブの色](/ja/smart/content/avatar/#頭文字の色)色は常に一つある名前の `activity` (`running`, `waiting`, `done`, `stopped`, `failed`会話の場所:小さい `sf-badge` 名前の由来は、名前の由来(名前の由来)`pinned: true`最初のタイトルは「(`pinned`安静に「固定」を付けている(`pinned-text`グループなし(`group-by="none"`)固定された単に最初に行く。 アプリケーションを固定し、その行の行動によって固定します:それはそれらを提供します `actions` (`{id: "pin", text: "固定"}`) 受ける `sf-chat-threads-apply` 変更された記録を記録する。 `pinned`リストは、示されたタイプの会話のみを保持します: c `archived` 名称は、名称を変更する場合、120文字まで切り替えます。

## アクセシビリティ

- リスト— 片寄りによるナビゲーション `Tab`: `↑`, `↓`, `Home` および `End` は、会話の移行を `Enter` と `Space` で開始します。
- 開かれた会話が発表 `aria-current="page"`.
- `F2` 改名(`Enter` 保存、 `Escape` キャンセル)、 `Shift+F10` またはメニューキーが行の動作を開きます。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `chat` 放出 `chat-781e310b0302` フレームワークの発行について `ui-da57c86bfa12` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-chat-threads>` |
| 名称 | 人の会話、新しい順: 毎日、記録付き、名前変更を自動、アーカイブとメニューからの操作、一度のタップで、次のページ - 最終まで。 |
| 契約 | `smart.chat-threads`、バージョン `2.0.5` |
| 供給 | パッケージ `chat`(`SF_BOOT_CONFIG.packages.chat`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |
| コードの到着前 | サーバーは `data-sf-skeleton="rows"`を書くが、データを待つ間、その骨格を描く([コードの箱](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)) |

### 属性

- `template` – `string`、デフォルトでは `default`、値： `default`。描画テンプレートの名前； `default` – デフォルト。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `has-more` — `boolean`、デフォルトでは `false` です。 次のページ：終わりが見えても、そのリストを要求します。
- `archived` – `boolean`、デフォルトでは `false`。 アーカイブを表示します：元の状態に戻るため、「保存に戻す」と表示され、新しい会話は発生しません。
- `no-create` - `boolean`、前提に `false`. 「新しい会話」ボタンなし。
- `no-manage` - `boolean`、前提に `false`. 行の動作なし:メニューとF2はありません。
- `no-archive` – `boolean`、デフォルトでは `false`。 フォルダがない場合：フォルダへのアクセスがなく、「フォルダ」の操作も表示されません。
- `group-by` — `string`、デフォルトでは `day`、値： `day`、 `none`。 `day` – 「今日」、「昨日」、曜日、読者のタイムゾーンにおける `updated-at` での日付。 (例： `sf-list`)。 `none` – 1つのリスト。
- `label` — `string`. ページのデザインの言語における、ナビゲーションの利用可能な名前。空の場合は、「会話」または「アーカイブ」
- `loading` – `boolean`、デフォルトで `false`。 最初のページが読み込まれる間、リスト形式で表示されます。
- `status` — `string`、デフォルトでは空。リストの代わりに文字列を使用（エラー）; この文字列はリストを削除します。
- `selected` — `string`、デフォルトでは空です。オープンな会話です。Open {id} をクリックすると、その会話を要求し、アプリケーションはそれを記録します。
- `threads` - `array` から `object`、前提に `[]`。
- `create-commands` — `array` は `object` から、デフォルトでは `[]` です。 ヘッダーにあるコマンドを「新しい会話」の代わりに使う場合：[{id, text, icon?}], 属性。 コマンドを実行すると、create {kind: id} が生成されます。 リストが空の場合、以前と同様に「新しい会話」のみが残ります。 create とアーカイブのコマンドは削除されます。
- `actions` - `array`、前提に `[]`。

### メソッド

- `setThreads(args: object|list)` - 返す `object`. リストを置き換える; 表示されたタイプの会話だけが残ります (アーカイブにありますか否か)。
- `appendThreads(args: object|list)` - 返す `object`. 次のページは表示された後; すでにリストに含まれている会話は繰り返されません。
- `upsert(args: object)` - 返す `object`. 新しいまたは変更された会話; 彼の日付に立ち上がる。
- `removeThread(args: object|string)` - 返信 `object`. リストから1つの会話を削除します。
- `moreFailed()` - 返す `object`. 次のページをダウンロードすることはできません: 終了を達成するために再度要求されます。
- `rename(args: object|string)` - 返す `object`. 会話の代名をF2として現地で再名を開始します。
- `openMenu(args: object|string)` - 返す `object`. 行の「<」とShift+F10のような会話の行動を開きます。
- `setLoading(loading: boolean)` - 返す `null`. 最初のページがアップロードされるまで:リストの形式とリストの雇用。
- `setStatus(message: string)` - 返す `null`. 文字代わりに文句(誤り); 空白 - 削除します。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-chat-threads-create` - `detail`: `{ kind?: string }`. 「新しい会話」または創造のチーム(`kind` - 彼女の `id`)を押す。
- `sf-chat-threads-open` - `detail`: `{ id: any }`. 人は会話を開くよう求めます; 附属書は `selected`を返す。
- `sf-chat-threads-rename` — `detail`: `{ id: any, title: string }`。 会話のタイトルが変更されています。新しいタイトルはすぐに確認できます。保存できないアプリでは、upsertによって元のタイトルに戻ります。
- `sf-chat-threads-archive` - `detail`: `{ ids?: array, id: any }`. ファイルを保存する `{ids, id}` (IDは、バージョン 1.0 の聴衆に残ります)。
- `sf-chat-threads-restore` - `detail`: `{ ids?: array, id: any }`. `{ids, id}`を復元する。
- `sf-chat-threads-apply` - `detail`: `{ action: string, scope?: any, ids?: array, id: any }`. 行の上のアプリケーションの行為の一つ: `{action, scope: entry, ids, id}`。
- `sf-chat-threads-load-more` - `detail`: `{ direction: any }`. リストの終わりは画面に表示され、 `has-more`: `{direction: after}`。
- `sf-chat-threads-toggle` - `detail`: `{ archived: boolean }`. ファイルまたは戻る道。

### アクセシビリティ

- 役割: 航行(`navigation`)
- 名称:内部
- キー: `Tab`、 `ArrowUp`、 `ArrowDown`、 `Home`、 `End`、 `Enter`、 `Space`、 `F2`、 `Shift+F10`、 `ContextMenu`、 `Escape`。
- 焦点：Tab をリストに 1 回の移動 (動的な tabindex: 最後に移動した行、または新しい行、または最初の行)。新しい行は aria-current=page とフォントの太さを持ち、強制的な色のモードではシステムの色を適用します。F2 は場所でのリネーム (Enter で保存、Escape でキャンセル、および周囲のパネルには移動しません)。フォーカスは行に戻ります。Shift+F10 またはメニューキーは行の操作を開きます。「⋯」は Tab の移動ではありません。

### 最小構成のマークアップ

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### ソース

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-threads`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
