---
title: "チャットメッセージ"
description: "アシスタントの書式付き回答と出典・評価、利用者からの添付ファイル付き質問、人同士の会話を一件ずつ表示します。"
---

# チャットメッセージ

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-message>` チャットのメッセージを生成します：アシスタントからの回答（マーク、情報源、確認と評価）、ユーザーからの質問（ファイル付き）、そして、指定されたテンプレート `person` に基づく、ユーザー間の会話メッセージ。このメッセージはサーバーに何も送信せず、何も解決しません。すべての操作はイベントであり、その意味はホストによって与えられます。

**`chat` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Chat](/ja/sets/chat/)（リポジトリ `simai/ui-chat`、npm `@simai-studio/chat`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。このページのデモとリファレンスはサイトが読み込むセットのリリースに対応し、バッジにはそのリリースのコンポーネントバージョンを表示します。全コンポーネントのバージョンは [チャット](/ja/sets/chat/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/chat-message/overview" label="書式、出典、評価付きの回答"}
:::

## マークアップ

マークには、`<sf-chat-message>`というタグ、メッセージ、`display`と`features`は、ホストプロパティまたはJSON設定島を伝えます。

- `message` — 単純にメッセージそのものを指します。これがないと、要素は無意味です。同じ種類の新しい装置は、このメッセージを再作成します。
- `display` — ホストが知っている情報、サーバーが知らない情報：待ち、稼働状況、評価、繰り返し、オープンソース、ドラフト; `person` の場合 — ホストが作成したメッセージ、グループ内での最初のメッセージと最後のメッセージ、修正、および削除に関する質問。
- `features` - 表面が提供するもの:評価、変更の提案、メモリ、課題の明確化。
- サーバーからの応答の要素を、ブラウザ上で再度クリアします。段落、リスト、引用、コード、表、3種類の見出し、およびルートリンクのみを `http`、`https`、`mailto` およびルートでクリアします。

## バリエーション

### 人同士の会話

テンプレート `person`は、人々の会話のメッセージを描く:著者、隣人とのグループ、右、時間、メモ「変更」、ファイル、パイプ、削除。

:::example {id="smart-components/chat-message/person" label="相手のメッセージと自分のメッセージ"}
:::

## 状態

### 回答の生成中

回答が作成される間、メッセージには進行状況を示す文字列が表示されます。「データベースを検索中」、「回答を作成中」といった内容です。ネットワークがない場合や、待機状態の場合、「更新」というメッセージが表示されます。

:::example {id="smart-components/chat-message/waiting" label="処理段階を示す行"}
:::

### 回答が返らない場合

拒否、閉鎖会話、エラー、およびリクエストの範囲はホストの言葉で表示されます. 最後の失敗した回答が繰り返されるまで「繰り返す」のみがあります: チャットウィンドウはその回答をクラス `sf-chat-message--last`で表示し、個々のメッセージにこのクラスはページを置きます. 更新時間の範囲では、サーバーがそれを `limit_resets_at`に送った場合、第2行となります。

:::example {id="smart-components/chat-message/failed" label="エラーとリクエスト上限"}
:::

## 用途

### 単独のメッセージ

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: 'ロシアの年次有給休暇 — 28暦日.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### フィード内のメッセージ

チャットウィンドウは、その [テント](/ja/smart/content/list-feed/)を通じてメッセージを置き、その `renderMessage`を通じて、チャットテープ自体は何も知らない。

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### 出典と評価

注釈 `[n]` は、情報源がある場所でボタンになり、コード内にはなりません。「情報源 · N」をアクションバーに表示すると、リストが表示され、注釈は自身の情報源に表示されます。160文字を超える部分は、2行に折り畳まれます。「役に立つ」と「役に立たない」の評価は、「回答のどこが問題か？」という質問と、理由とコメントを求め、イベント `rate`、`cancel`、`drafted` に移行します。

### 人同士のやり取り

すべては、ホストが提供するフィールドと `display`を含みます;それらなしでは、以前のメッセージ。

| フィールドまたは設定 | 用途 |
|:---|:---|
| `message.reactions` | `[{emoji, count, mine}]`。どちらのテンプレートでもメッセージの下にリアクションボタンを表示します。押すと `react {id, emoji, on}` を通知します。件数を更新するのはホストです。 |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}`。どちらのテンプレートでも上部に引用を表示し、押すと `open {id, kind: quote, target}` を通知します。 |
| `message.speaker` | `{kind: assistant\|agent\|bot, name}`。`default` テンプレートに発言者を表示します。 |
| `message.asked_by` | `{name}`。依頼者の名前を表示します。名前は渡されたとおりに使うため、格変化が必要な言語ではホスト側で調整します。 |
| `display.document` | 吹き出しを使わず、列幅いっぱいに文書を表示します。コピーと評価の操作は常に表示されます。一対一の会話では `display.showAuthor: false` で発言者のアイコンと名前を隠せます。 |
| `display.canReact`, `canReply` | リアクションと返信のボタンを表示します。`person` では編集と削除が「⋯」に移ります。どちらも無効なら従来の編集・削除ボタンを維持します。 |
| `display.reacting` | 絵文字の送信中はリアクションボタンを待機状態にし、二重送信を防ぎます。 |
| `display.picker` | 六つの絵文字から選ぶパネルの表示状態。開閉時に `toggle {kind: react, open, quiet?}` を通知します。 |
| `display.replyLoaded: false`, `replyDeleted` | 引用元がフィードにない場合は案内を表示し、スクロール位置を保ちます。削除済みなら「メッセージは削除されました」と表示します。 |
| `display.canStop` | 文書の応答待ちに「応答を停止」を表示します。押すと `stop {id}` を通知します。 |
| `display.fold_open` | 長文の展開状態。開閉時に `toggle {kind: fold, open}` を通知します。 |

長い文書のテキストは、それ以上に約14行(および2つのレポート)を計算し、列の高さを計算し、テーブルは計算されず、見た目に残ります、提案はテキストの外に立っています。 人のアバター - `sf-avatar`(`inert`、テープのタブレーションポイントではありません; 画像がダウンロードされていません - イニシアリは名前の色で暗号化されます); 人間のしるし - マーク `avatars`と `sf-icon`: マークの設定 `sf-avatar`はありません。 名前の隣の単語 - `sf-badge`. ラントなしのタイプ(ビジット、パイロット)は、以前の文字とマークを描く、それは `ctx.avatar`ありません。

### 外観

読み込まれた変数ですが、コンポーネントによって設定されません： `--sf-chat-message-width`（列の幅）、`--sf-chat-message-text-color`、`--sf-chat-message-muted-color`、`--sf-chat-message-bubble-color`、および `--sf-chat-message-border-color`。

## アクセシビリティ

- メッセージ - `article` 自分の名前で： 「アシスタント」、「あなた」、そしてテンプレート `person` の作者。 応答を待つ者は `aria-busy="true"` です。
- コピー、評価、出典、注釈のボタンが設定されています。コピーと評価の結果は、丁寧で自然な表現で示され、エラーや接続の切断は「`role="alert"`」で通知されます。
- 「何が悪いか」の質問では、Enter が送信され、Escape が削除され、Editor で `person` Enter が保存され、Shift+Enter が行を移動し、Escape がキャンセルされ、削除の質問は「キャンセル」に焦点を当てます。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `chat` 放出 `chat-781e310b0302` フレームワークの発行について `ui-da57c86bfa12` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-chat-message>` |
| 名称 | チャットの1つのメッセージ：アシスタントからの回答（情報、参照元、確認マーク、メモ、修正提案、評価、タスクの明確化を含む） – またはタスクの期待。人の質問と添付ファイル。そして、テンプレート `person` – 人々の会話メッセージ。このメッセージは、人が何をしたか、それが何を意味するのか、アプリケーションが判断します。 |
| 契約 | `smart.chat-message`、バージョン `1.8.2` |
| 供給 | パッケージ `chat`(`SF_BOOT_CONFIG.packages.chat`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |

### 属性

- `template` — `string`、デフォルトでは `default` です。 `default` — 助手の回答または人の質問 (API.md メッセージ); `person` — 人間の会話メッセージ。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `message` — `object`. 記述: プロパティまたはJSON島; テキストはテキストとして表示され、HTMLは削除されます。 Between Humans (1.4.0): 反応、reply_to; 著者用ドキュメントの場合、問い合わせられた者。
- `display` — `object`、デフォルトでは `{}`。 アプリケーションが知っているが、サーバーが知らないもの（バージョン 0.3）：待機、多忙、フィードバック、再試、メモ、コード、ソースが開く、手順が開く、簡潔、簡潔なドラフト；個人用：所有、最初の、最後の、名前を表示、編集、削除を尋ね、衝突（1.2.0）；区切り（1.2.0）；日、編集制限（1.3.0）。 人間同士（1.4.0）：反応可能、返信可能、反応、選択、返信読み込み、返信削除；ドキュメント、作成者を表示、停止可能、削除を尋ね、折り畳みを開く。
- `features` – `object`、デフォルトでは `{"feedback":true,"proposals":true,"memory":true,"brief":false}` です。この表面（またはインターフェース）は、評価、変更の提案、記憶の記録、タスクの明確化を提示します。

### メソッド

- `focus(options?: object)` - 基礎要素の焦点を返す `null`。
- `focusField(blockId: string, key?: string)` - 返信 `boolean`. カードのフィールドを表示し、その上に焦点を移す(`x-blocks`、1.7.0):文書が欠けているものは、カードのブロックとフィールドの鍵の `id`で呼びます。
- `settleBlock(blockId: string, result: object)` - 返信 `null`. カードの送信にアプリケーションの回答 (`x-blocks`、1.6.0): applied `{block}`、 conflict or refused with errors on fields, cause closed (カードはボタンを失う) or by sending the application. ウィンドウを引き起こし、カードは答えを示す。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-chat-message-retry` - `detail`: `{ id?: any, key?: string, kind?: string }`「繰り返す」:失敗した答え `{id}`;未送信の人のメッセージ `{key}`(彼のクライアントコード);失敗した人のファイル `{id, key, kind: file}`。
- `sf-chat-message-check` - `detail`: `{ id: any }`. 停止、延期または失われた待機時に「更新する」: 応答が来たかどうかを問う(チャットの独自の章 `check`)。
- `sf-chat-message-rate` - `detail`: `{ id: any, value: string, reason?: string|null, note?: string }`. 「有用」または「無用」 `{id, value: up|down}`; カード「何が悪い」 `{id, value: down, reason, note}`. ボタンはすぐに評価を表示し、アプリケーションはそれを `display.feedback`に保管します。
- `sf-chat-message-cancel` - `detail`: `{ id: any, kind: string }`. 「今は」または「何が悪いか」カードの「逃げる」 `{id, kind: rate}`:単純な「役に立たない」が残ります。
- `sf-chat-message-drafted` — `detail`: `{ id: any, reason: string|null, note: string }`。 「何か問題ありませんか」というカードで、選択またはコメントが `{id, reason, note}` (事実; プレビュー版で保持され、 `display.feedback.draft` にあります) が変更されました。
- `sf-chat-message-toggle` - `detail`: `{ id: any, kind: string, open: boolean, quiet?: boolean }`. 開かれたか閉じた場所部分: リソースリスト {kind: sources} (アプリケーションはそれを display.sources_openとして記憶し、ステップ {kind: steps} (display.steps_open、1.1.0) 回答のステップ; テンプレートで person 編集器 {kind: edit} と削除の質問 {kind: delete} アプリケーションは display.editing と display.askDelete として保持されます。
- `sf-chat-message-open` — `detail`: `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`。 応答のソースまたはファイルによるプレビューの要求: {id, kind: プレビュー, 来源}。それを表示するアプリケーションはイベントをキャンセルします。それ以外の場合は、注釈がソースのリストを開きます (ファイルは新しいタブ)。 引用へのクリック: {id, kind: 引用, ターゲット}。メッセージのディスカッションの要求: {id, kind: スレッド}。ドキュメントの「開く」: {id, kind: ドキュメント, ドキュメント}
- `sf-chat-message-copied` — `detail`: `{ id: any, done: boolean }`答えは、情報源リストと共にコピーされます。 `{id, done}`行動の順番は、それについて親切に言います。
- `sf-chat-message-submit` — `detail`: `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`。タスクに関する質問への回答は、API (API.md v1.2) を通じてメッセージで送信されます。個人の言葉で複数の回答を「;」と「—」で区切って提示し、欠落した場合は「はい」とカードに記載します。また、カードの保存またはキャンセル (1.6.0, `x-blocks`): `{id, kind: block, block_id, action, revision, values}`、 `values` — 数値のフィールドのみを修正して、文字列で入力します。システムは、 `settleBlock` で応答します。
- `sf-chat-message-save` — `detail`: `{ id: any, values: object }`。 テンプレート `person`: 修正されたメッセージ `{id, values: {body}}`（港 `message.edit`）。元のメッセージまたは空白の場合、代わりに `toggle {kind: edit, open: false}` が表示されます。
- `sf-chat-message-delete` - `detail`: `{ ids: array }`. サンプル `person`: 「取り除く」は、 `{ids: [id]}`(ポート `message.delete`)が確認されています。
- `sf-chat-message-react` — `detail`: `{ id: any, emoji: string, on: boolean }`。 反応の選択肢または反応の選択：{id, 絵文字, オン/オフ}. アプリケーションが反応のカウントを管理し、「反応中」と表示されます。
- `sf-chat-message-reply` - `detail`: `{ id: any }`. 「回答」 {id}. 附属書は、フィールドが何に答えるかを決定します。
- `sf-chat-message-stop` — `detail`: `{ id: any }`。 display.canStop: {id} の表示を待つ際に、一時停止を許可する場合。

### アクセシビリティ

- 役割:記事(`article`)
- 名称:内部
- キー: `Tab`、 `Enter`、 `Escape`、 `Shift+Enter`。
- メッセージ:メッセージ - `article` 「助手」または「あなた」の名前(テンプレートに) `person` 著者または「あなた」); 期待する答えは、 `aria-busy`コピー、評価、ソース、およびスロット - 通常の名前のボタン; スロットはソースのリストを開き、その焦点を翻訳します; コピーと評価の結果は行動ラインの優しい領域を報告します; エラーと接続の破損 - `role=alert`カード「何が悪いか」で、Enter が送信され、Escape が削除され、Enter のタスクを「自分の選択肢」で説明され、編集者 でテンプレートが表示されます。 `person` エンターは保存され、Shift+Enterはラインを移動し、Escapeはキャンセルされ、削除の問題は「キャンセル」に焦点を当てます。

### 最小構成のマークアップ

```html
<sf-chat-message></sf-chat-message> with element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: 'ロシアの年次有給休暇 — 28暦日.'}
```

### ソース

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-message`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## 関連項目

- [テープ](/ja/smart/content/list-feed/) メッセージが届くテープ。
- [メッセージ入力欄](/ja/sets/chat/chat-composer/) - 質問とファイルのフィールド。
- [変更の確認](/ja/smart/actions/confirm-change/) 答えの内側の提案カード。
