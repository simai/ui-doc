---
title: "チャットウィンドウ"
description: "ホストのポートを通じて、会話一覧、現在の会話、入力欄、会話相手の選択、マイファイルを一つのチャット画面にまとめます。"
---

# チャットウィンドウ

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.15.0]{variant=outline scheme=on-surface size=1/2}

チャットウィンドウには、会話一覧、開いている会話、入力欄、相手の選択欄、「マイファイル」が含まれます。ローダーは必要な部品を自動で読み込みます。[会話一覧](/ja/sets/chat/chat-threads/)、[フィード](/ja/smart/content/list-feed/)、[チャット入力欄](/ja/sets/chat/chat-composer/)、[相手の選択欄](/ja/sets/chat/chat-interlocutor/)、[チャットメッセージ](/ja/sets/chat/chat-message/)が読み込まれます。ひととおりの機能を備えたチャットが必要なときに使用してください。

ウィンドウはネットワークに接続できません。データはホストが提供し、ホストがウィンドウからの指示に応答します。権限、資金、メモリ、および配信はすべてホストに保持されます。ウィンドウは、1つのページで表示される情報のみを保持します。会話での入力されたテキスト、以前に再度質問された失敗した回答、フォーカスの移動など。

**`chat` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Chat](/ja/sets/chat/)（リポジトリ `simai/ui-chat`、npm `@simai-studio/chat`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。このページのデモとリファレンスはサイトが読み込むセットのリリースに対応し、バッジにはそのリリースのコンポーネントバージョンを表示します。全コンポーネントのバージョンは [チャット](/ja/sets/chat/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/chat-window/overview" label="会話、リスト、入力フィールド" preview=sandbox}
:::

## マークアップ

標識には、可能性リストを含むタグが表示されます: `<sf-chat-window capabilities="…">`. ポートとデータはページを送信します(参照 [ポートと操作の要求](#ポートと操作の要求))。

- `capabilities` — 港の構成要素のうち、ホスト（`assistant`、`people`、`files`、`edit`、`delete`、`feedback`、`proposals`、`conversation-create`、`conversation-manage`、`interlocutors`、`read`）をサポートするもの、およびウィンドウの機能について。ウィンドウが提供できないことは、ウィンドウ自身も「提供できない」と応答します。
- `landmark`と `heading-level`は、別のページに窓を置く: `section`とタイトルのレベル `2`。
- これらのポートの設定: `me`, `conversations`, `conversation`, `messages`, `history`, `feed-state`, `limits`, `interlocutors`, `notice`。まとめて設定: `set-data {data}`。

## バリエーション

### 埋め込みウィンドウ

`embedded` ページにウィンドウをインストール: 高度はコンテナから取られ、ウィンドウはそのフレームを持っています. 例では、ウィンドウはページのタイトルの下に立っています. `landmark="section"` ページの部分にウィンドウを作り、 `heading-level="2"` ページのタイトルの下のレベルにそのタイトルを置いて、スクリーンディクターが順序でそれらを読みます。

`embedded` なしでは、ウィンドウは画面のすべての高さを占めます:それは別のページに置かれます。 このページの例は、例のフレームがその高さをコンテンツに調整するため、内蔵されています。

:::example {id="smart-components/chat-window/embedded" label="ページに埋め込んだチャットウィンドウ" preview=sandbox}
:::

## 状態

### 会話を開いていない状態

会話が開始される前は、挨拶が表示され、入力欄が最初の質問を待っています。ホストが参加者を告知していない場合 (`interlocutors`)、誰を挨拶してもいないため、入力欄は消え、「左から会話を選択するか、新しい会話を開始」という文字列が表示されます。

:::example {id="smart-components/chat-window/greeting" label="会話を始める前のあいさつ" preview=sandbox}
:::

## 用途

### ポートと操作の要求

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

このポートは、基本操作 `connect-port {port}` によって割り当てられます。このポートは、`{port, version, capabilities, raise}` のオブジェクトであり、`raise` が `{answer, reason, text, data}` の意図に応答します。そして、適用された応答は、`answer`、`applied`、`conflict`、`refused`、または `unavailable` のデータを参照します。

各意図は、まず窓のイベント `sf-chat-window-<グラゴル>`、 `detail` `{request-id, intent, kind, payload}` によって発生します。 実行可能なイベントは、それを引き起こしたページが、意図を拒否し、ポートからの問い合わせをしない場合です。 ポートを持たないホストは、これらのイベントを監視し、 `settle {request-id, result}` のアクションで応答します。

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### ウィンドウで使用できる機能

超、ポートウィンドウには独自の機能があり、ホストは `capabilities` でこれを宣言します： `x-archive-view` – アーカイブを個別のリストとして、 `x-conversations-paging` – リストの次のページ、 `x-conversations-search` – タイトルによる検索、 `x-conversation-pin` – 「固定」、 `x-early-upload` – ファイルをすぐに選択時にダウンロード、 `x-my-files` – 会話の場所に「マイファイル」、 `x-brief` – 応答でタスクの確認、 `x-conversation-start` – 「新しい会話」と「新しいグループ」、 `x-members` – オープングループの参加者、 `x-members-manage` – 参加者の管理、 `x-reactions` – メッセージへの反応、 `x-reply` – メッセージへの返信。

### ページのレイアウトと周辺要素

SIMAI Framework: ウィンドウ - ワークスペース `.sf-workspace` コアから. どこに立っているかは、ブラウザのウィンドウではなくコンテナの幅を決定します. 幅 72rem リスト、コピーとソースの表示は列に立っています. すでに - 見る1つの領域を一度に: コピーの帽子で「会話」はリストに戻り、ソースの表示はコピーの上のパネルで移動し、暗闇を持っています. ウィンドウは、そのノードの外観をもたらします: リストの上の検索、タイトル、読書のコラムの下のフィールド、「私のファイル」の場所で会話。 ページの家具 - 欠点のリンク、ボタン、費用、ウィンドウのセッション - ページに残ります: ページのノードが追加されます `parts` ウィンドウを接続するまで、自分のレールスページが `parts.shell` 第一、クラス `.sf-workspace-rail`ページのリストを隠すことはアトリブ `data-sf-workspace-list="hidden"` クラス・クラス `chat-shell--side-hidden`, `chat-shell--side-open`, `chat-shell--preview` で、 `chat-shell--preview-sheet` 開放変数: `--sf-chat-window-side-width`, `--sf-chat-window-side-color`, `--sf-chat-window-width`, `--sf-chat-window-text-color`, `--sf-chat-window-muted-color` で、 `--sf-chat-window-border-color`.

### 人同士のチャット

`people`、この窓は人々の会話を可能にします。この機能に加え、`people`、反応、そして回答も、それぞれ独自の機能を持っています。

」と書かれた「作家は、そのメッセージを `author.kind`: `person` (沈黙の様子) `assistant`, `agent`, `bot`フィールドはポート 1.0 からではなく、読み取れます。 `people`, `kind: assistant` 無く、それは `assistant`人間は、真菌であり、 `sf-avatar` (`author.avatar_url` あるいは `author.avatar`他の - 全列に真菌のない文書、人々のテキストレベルのテキスト:中立の標識(顔ではなく)、名前、単語「II」、「エージェント」または「ボット」(色は唯一の違いではない)、「要求する」から... `asked_by: {name}` (名前は、そのように描かれています:ホストはそれを適切なパッケージで提供します「アンナ」)。文書には、すべての回答部分があります:ステップ、ソース、ファイル、期待;コピーと評価は常に表示され、評価は評価者だけが見られます。 長い約14行のテキストは「完全に表示する」に引き上げられています。 テーブルと提案は引き上げられません。 会話で見るのは、開示後にのみ引き上げられています。 個人的な会話では(`conversation.type: private`) タグと名前はテープにありません:それは帽子が言った。 文書の証明書はありません; 削除 - 時点で `can_delete`.

**フィールドは自由です。** 仕事のAIの回答はフィールドをブロックし、誰も順番に置き、終了時に焦点を取らない。 停止ボタンはメッセージ自体で、ホストが許可した場合(`can_stop`)と `assistant`があります: 離れる `wait.stop {conversation_id}`、ゲートには一つのメッセージのための言葉はありません。 送信が離れるまで、フィールドは以前のように待っていますが、停止ボタンなしです。

帽子(C) `people` タイトル(英名):Avatar from the line list`avatar`名称と下の列(`subtitle` リストまたは会話の行: 「12 人の参加者」、「ネットワーク上」)。 エージェントの選択が表示されない場合、エージェントの選択が表示されません。 `interlocutors`無し `people` 以前と同じ帽子。

#### リアクション

`message.reactions: [{emoji, count, mine}]`: 印刷状態と名称の錠剤ボタン(「反応 ↓、3、あなたの」)を送信する場合、または焦点がメッセージに3つのボタン以上: 「返信」(`x-reply`)、「反応」、「●」と「変更」と「削除」可能な限り; センサースクリーンでは、常に見えるし、44px未満です。 `x-reactions`と `x-reply`なしでは、人には前の2つのボタンが残ります。

`message.react {conversation_id, message_id, emoji, on}`、イベント `react`。事前に何も表示されません：ホストからの応答がない間、処理は待機状態（`aria-busy`）で、二度目の操作を受けない。 `applied` と `data: {message}`：メッセージは、同一のバージョン番号で送信され、同じバージョン番号のメッセージに適用されます（反応は変更されません）。古いメッセージが優先されます。 無効：フィールド上にある空白の行、カウンターが更新されない。リモートまたは自身の送信されていない場合にのみ。

#### メッセージへの返信

`message.reply_to: {id, author: {name}, text}` 図面は、ブリュームまたは文書の上の引用で描かれています:名前と一行、左のラインです。 「返信」は、フィールドの上に引用とクリスティックのラインを示し、フィールドの焦点を示します。 フィールドの脱出は、最初にラインを削除します。 `prefers-reduced-motion` 無線転換やアニメーション); ダウンロードされていない場合、何も動かない、ヒントは「メッセージはダウンロードされていない」と述べています。`reply_to.is_deleted` あるいは、オリジナルをテープに置く。

ポート 1.0 は、余分なフィールドを禁止します。 `message.send` (`additionalProperties: false`答えは意図から離れる。 `message.reply`同じイベント `submit` と `kind: reply` 同じフィールドと同様に `reply_to_id`: `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`引用なし:普通 `message.send`ホストはアダプターに1つのケースが必要です; 繰り返し - `message.retry` 同じように `client_key`.

送信時に、この帯は消えます（送信が失敗した場合は、テキストと一緒に残ります）。また、会話が変わる際にも消えます。このページでの会話内容に基づいて、入力されたテキストと同様に記憶されます。会話が戻ってきたら、再び表示されます。

### 新しい会話とグループ

`x-conversation-start`頭の中に、2種類のコマンドがあります。「新しい会話」と「新しいグループ」。この形式は会話の場所を占めるように動作し、携帯電話では画面全体を占めます。ユーザーは`sf-input-lookup`を検索します。ウィンドウは、ホストに目的`recipients.search {query}`（イベント`query`、`kind: recipients`）を尋ね、応答は`data: {items: [{id, name}]}`です。自分自身を選択することはできません。

個人的な対話は、人を選択するときにすぐに始まります: `conversation.start {kind: 'private', user_id}`. グループは「作成」に移動します: `conversation.start {kind: 'group', title, member_ids, client_key}`. 両方ともイベント `create`. ホストは `applied`と `data: {conversation}`を回答し、新しいリストを与えます `conversations`. ウィンドウはフォームを閉じ、会話を開き、フィールドに焦点を当てます。 グループの範囲 - `limits.group`: 既定の名称は120 文字まで、49 人まで、2 文字から検索、20 回答まで。

### グループのメンバー

と `x-members` オープングループ(`conversation.type` — `group` あるいは `channel`)帽子には「参加者」のチームがあります。 視点は、タイトルと「戻り」で会話の場所に立ち上がります; Escape はそれを閉じてチームに焦点を当てます。 `members.list {conversation_id}`イベント `open`, `kind: members`答えは - `data: {participants: [{id, name, role}]}`役割: 所有者、 指導者、 参加者、 監視者。 `x-members-manage` 読書のみの見た目。

と `x-members-manage` 会話の内容は「追加」で、会話の内容は「追加」です。 `can_manage`「出る」(出る) `can_leave`ラインは「─」と「役割」、「排除」と「所有権を譲渡する」が、ホストが許可したラインの旗だけ。 `canChangeRole`, `canRemove`, `canTransfer`旗がない - ボタンがない:誰ができるかホストが決定します. 「排除」、「所有権を変更する」と「出る」は、現地で確認を求めます; 役割はすぐに変更されます. 「追加する」は、新しいグループと同じ選択肢の人々を開き、新しい参加者がすべてのコピーを見ることを警告します。

意図は、`member.add`、`member.remove`、`member.role`、`member.transfer`および`member.leave`であり、すべては`apply`から`kind: member`というイベントによって引き起こされます。加えて、ホストの役割と情報伝達は、新しい構成`{participants}`によって行われ、逆に、`{removed_user_id}`によって抑制されます。ウィンドウが出現した後は、表示を閉じ、会話を再開します。`can_manage`と`can_leave`は、新しい構成における会話フラグが最も重要です。会話の構成によって、読者の役割が変化します。

## アクセシビリティ

- 入力フィールドとリストには、それぞれキーボードの操作を反映しています。リストではキーボードの移動、入力フィールドではEnterキーを使用します。
- 会話の終わり、相手が変わった後、そして最後の返信が消えた後に、焦点はフィールド（画面）に移行します。もし焦点が失われた場合、「フィールドに戻す」、つまりページではなく、フィールドに戻します。
- 「私のファイル」を開くと、タイトルバーに「戻る」と「閉じる」が表示され、それらをクリックすると元の場所に戻ります。「削除」を選択すると、削除の確認を促し、削除された場所に戻ります。
- フィールドの上のストレッチは、優しい生きている領域であり、指標または焦点の下から離れません; エラーは「繰り返す」と `role="alert"`です。
- 狭いコンテナは1回に1つの領域を表示します 焦点の領域が隠れると、焦点は:リストに - オープンライン(`aria-current`)に、コピーに - 「会話」に移動します。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `chat` 放出 `chat-1b76c55e12c8` フレームワークの発行について `ui-22467e65a6a9` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-chat-window>` |
| 名称 | チャットウィンドウは完全にアプリケーションポート `simai.chat-port` 1.0.0:会話(アーカイブ、後継ダウンロード、検索、固定)、メッセージ、提案、評価、タスクの説明、ファイルと質問の入力フィールドは、回答を待つ間に順番に、会話の検索、対話者、および「私のファイル」です。サーバーは言わない:データはアプリケーションを与える、それはそれぞれの意図に答える - ポートまたはアクション `settle`を通じて。 |
| 契約 | `smart.chat-window`、バージョン `1.15.0` |
| 供給 | パッケージ `chat`(`SF_BOOT_CONFIG.packages.chat`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |

### 属性

- `template` - `string`、前提に `default`. ネイジングのサンプルの名前; `default` - 内蔵。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `capabilities` – `string`、デフォルトでは空です。このアプリケーションが提供するポートの機能（`assistant`、`people`、`files`、`edit`、`delete`、`feedback`、`proposals`、`conversation-create`、`conversation-manage`、`interlocutors`、`read`）に加え、ウィンドウの拡張機能（`x-archive-view`、`x-conversations-paging`、`x-conversations-search`、`x-conversation-pin`、`x-early-upload`、`x-my-files`、`x-brief`、`x-conversation-start`、`x-members`、`x-members-manage`、`x-reactions`、`x-reply`、`x-threads`、`x-blocks`）も存在します。 提示されていないものは、提供されません。 該当する要求に対しては、「利用できません」という応答が、イベントなしで返されます。 属性は配列を受け取ります。
- `landmark` — `string`、デフォルトでは `main`、値： `main`、 `section`。 `main`、ウィンドウがページの場合； `section` ページ内の、独自の `main`。
- `heading-level` – `integer`、デフォルトでは `1`、値：1～2。ウィンドウの独自の見出しレベル（会話、挨拶）： `2`、他者のページ内。
- `embedded` – `boolean`、デフォルトでは `false`。 アプリケーションのページに組み込まれており、ウィンドウはコンテナの高さを取得し、自身の枠を描画します。
- `no-queue` – `boolean`、デフォルトでは `false`。 待ち時間中に、送信を停止し、理由を説明します。
- `feed-state` - `string`、前提に `ready`、意味: `ready`、 `loading`、 `revoked`. ポートのデータ `feed_state`: `loading`は再び列を描き、 `revoked`はテープ、黒板、およびすべての未送信を清掃し、属性(`feedState`または `feed_state`ポート)を課す。
- `me` — `object`港のデータ `me {id, name}`誰が読むか。
- `conversations` – `array`、デフォルトで `[]`。 データのポートは `conversations` `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`、新しいものが上から追加されます。 `pinned` – `x-conversation-pin`。
- `conversation` - `object`. ポートのデータ `conversation`: 開かれた会話 `{id, title, interlocutor, can_send, archived, revoked}`、 `null`、 開かれたいない場合。
- `messages` – `array`。デフォルトでは `[]`。これらのポートは `messages` – オープンな会話のメッセージであり、古いものが上にある (`kind person|assistant`, `body`, `html`, `files`, `status`, `stage`, `wait`, `sources`, `verification`, `notices`, `proposal`, `feedback`, `summary`, `limit_resets_at`, `brief`, `local`)。
- `history` - `object`、条件 `{"has_older":false}`. ポートのデータ `history {has_older}`。
- `limits` – `object`、デフォルトでは `{}`。 以下のパラメータの制限: {body_chars, messages_per_message, file_bytes, file_types}; x-conversation-start 独自のグループウィンドウ: {title_chars, members_max, search_min, search_max, query_chars?}, デフォルト値は 120, 49, 2, 20, 80。 「limits.message_chars」というモジュール名ですが、これは body_chars の値を読み取るためです。 また、このフィールドとエディタは、どちらも設定されていない場合に、4000という一つの制限値を使用します。
- `interlocutors` - `array`、前提に `[]`. ポートのデータ `interlocutors` `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`: 最初は通常です。
- `notice` - `object`. ポートのデータ `notice {kind: info|error, text, retry}`:フィールドの上のライン、エラー「繰り返す」とき `retry` - 機能。
- `conversation-list` – `object`、デフォルトでは `{"archived":false,"has_more":false,"loading":false}`。 データの窓 (`x-archive-view`、`x-conversations-paging`、`x-conversations-search`) `{archived, has_more, loading, query}`：現在表示されているリスト、次のページがあるかどうか、データの読み込み状況、そして検索内容。
- `composer-files` — `array`、デフォルトで `[]`。 データウィンドウ (`x-early-upload`): ファイル形式のポート `{key, id, name, size, state: uploading|ready|failed, progress, reason}` 領域のチップ。
- `my-files` - `object`. ウィンドウデータ (`x-my-files`) `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`; `download_url` - アプリケーションのアドレス、ウィンドウは構成されません。

### レイアウト文書内のプロパティ

`smart.chat-window`のタイプのノードは [マケドの文書](/ja/guide/layouts/building/smart-component/)(`simai.composition.document.v1`)に以下を認めます。

- 属性: `template`、 `capabilities`、 `landmark`、 `heading-level`、 `embedded`、 `no-queue`、 `feed-state`。

属性の意味は、同じ名前の属性と同様に、属性のリストに記載されている類型:ラインの意味は行で書かれている(`"size": "1"`ではなく `1` - 数字は診断によって異なります `schema_enum`または `schema_type`)、論理的な - `true`または `false`。

### メソッド

- `setData(args: object)` - ポートのいくつかのデータを直ちに返す `object`、ポートの名前または設定の名前で; 未知の鍵が通過する (方法 0.3 `applyData(partial)`保存) (アクション `set-data`; 結果に答える)。
- `settle(args: object)` - 返却 `object`. ポートなしのアプリケーションは、意図に答える: `result {answer, reason, text, data, current}`; このコードの下で何も期待しない場合、 `unknown-request`を拒否する(方法 0.3 `answer(request_id, result)`保存) (行動 `settle`; 結果で答える)。
- `startConversation()` - 返す `object`. 「新しい会話」は、ページのボタン(ポート `conversation.create`); 応答したときにアプリケーション(アクション `start-conversation`; 結果で回答します)。
- `openConversation(args: object|string)` - 返す `object`. 会話を開く (ポート `conversation.open`) (行動 `open-conversation`; 結果で回答します)。
- `focusComposer()` - フィールド `object`(ページの欠陥のリンク)を返す; 「私のファイル」から - 返信の道(アクション `focus-composer`; 結果で回答します)。
- `openFiles()` - 返信 `object`. 「私のファイル」 会話場所(`x-my-files`); この可能性なしに - 拒否 `capability-not-provided` (行動 `open-files`; 結果を回答します)。
- `closeFiles(args?: object)` - 話し合いに戻る `object`; `focus` false は焦点を置く (行動 `close-files`; 結果で回答します)。
- `setListFooter(args: object)` - 返す `object`. ページが表示する会話リストの下で「私のファイル」(Mira24 - 費用); `null`はそれを削除します(アクション `set-list-footer`; 結果を回答します)。
- `openFind(args?: object)` - 返信 `object`. フィールドに焦点を当てた会話で検索を開く; すぐに検索を開始します (オープン検索のアクション; 結果で回答します)。
- `closeFind(args?: object)` 返す `object`会話で検索を閉じる; 焦点は検索が開いた場所に戻ります(近くの検索アクション; 結果で回答します)。
- `openPreview(args: object)` - 返す `object`. 会話の隣に源の事前検証を開く (行動 `open-preview`; 結果で回答します)。
- `closePreview(args?: object)` - 返す `object`. 源の事前検証を閉じる; 焦点は開いた場所に戻ります (行動 `close-preview`; 結果で回答します)。
- `openStart(args?: object|string)` 返す `object`会話の場所や会話の場所(`x-conversation-start`); kind `private`沈黙のせいで、または `group`無し、その機会は拒否。 `capability-not-provided` (行動 `open-start`結果を返す)。
- `closeStart(args?: object)` - 返す `object`. 形状を閉じる; `focus` false は焦点を置き、そうでなければ、それはそれを開いたコマンドに戻ります(行動 `close-start`; 結果を回答します)。
- `openMembers()` 返す `object`会場での会話(`x-members`(この機会がない場合、拒否) `capability-not-provided`, `no-members`開かれた会話がグループではない場合(行動) `open-members`結果を返す)。
- `closeMembers(args?: object)` - 返す `object`. 参加者を閉じる; `focus` false は焦点を置き、そうでなければ彼は開いたチームに戻ります (行動 `close-members`; 結果を回答します)。
- `focus(options?: object)` - 基礎要素の焦点を返す `null`。
- `applyData(partial: object)` - 返す `object`. すぐにいくつかのポートデータ(およびそのウィンドウデータ)を指定します; 未知の鍵が通過します. すべてのデータは、その名前の属性です. 0.3 から残ります; アクション `set-data` - マニフェストの形状です。
- `answer(request_id: string, result: object)` - 返却 `boolean`. 目的のためのアプリケーションの回答: `{answer, reason, text, data, current}`. 応用された回答のデータはデータとして適用されます. 未知の `request_id`のための `false`を返却します. ポートなしのアプリケーションのための 0.3 から残ります; 行動 `settle` - マニフェストの種類。
- `request(intent: string, payload?: object)` - 返す `object`. 港の名前の意図を提起する: イベント `sf-chat-window-<グラゴル>`、その後 `raise` 港または `settle` アプリケーション; 回答で実行されます. 未発表の可能性は、 `unavailable` イベントなしに答える、キャンセルされたイベント - `refused` 理由 `prevented`。
- `connectPort(port: object)` 返す `object`基本行動 `connect-port {port}` (同じことをする。 `setHostPort`■アダプター `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}`すべての意図に応える。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-chat-window-open` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`会話はリストから開かれています(ポート) `conversation.open {conversation_id}`, kind `conversation`記録または記録(`x-archive-view`, `conversations.view {archived}`, kind `list`ファイルを「ファイル」に送信する(`x-my-files`, `files.list`, kind `files`あるいは、会話の隣に、その前にオープンするソースのプレビュー (1.2.0: kind) `preview`, intent `preview.open`, payload `{source}`ウィンドウそのもの、アプリケーションに何も送信されないアクションです; イベントをキャンセルして、プレビューが開かないように - スロットはソースリストを開きます。 `x-members`, `members.list {conversation_id}`, kind `members`もしくは、この記事を参照する(`x-threads`, `thread.open`, kind `thread`同じパネルで、文書が開きます(1.12.0、 `x-blocks`): kind `document`, intent `document.open`, payload `{document}`.
- `sf-chat-window-load-more` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。 以前の記録（ポート `history.older {conversation_id, before_id}`、種類 `history`）や、リストの次のページ (`x-conversations-paging`、`conversations.more {archived}`、種類 `conversations`）。
- `sf-chat-window-submit` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。メッセージが送信されました (message.send {会話ID、本文、ファイル、クライアントキー、相手}: 質問への回答、またはリクエストへの返信。 (x-reply) で送信されたメッセージへの返信は、message.reply、種類: 返信。上記データに加え、返信元のID。) カードの保存またはキャンセル (1.11.0, x-blocks) は、block.submit、種類: カード {会話ID、メッセージID、カードID、アクション、修正、値}
- `sf-chat-window-retry` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。 同メッセージを、元の `client_key` (ポート `message.retry`、種類 `message`) または、送信失敗したメッセージファイル (ポート `file.retry {conversation_id, message_id, file_key}`、種類 `file`) で再度送信。
- `sf-chat-window-save` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。メッセージの変更は、リビジョンの考慮に基づき（ポートメッセージ編集）； 1.3.0：編集者によるメッセージから、競合発生後、再度現在のリビジョンに（「自分のリビジョンに置き換える」）変更。
- `sf-chat-window-delete` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。メッセージが、改訂に基づいて削除されました (メッセージ削除、種類: メッセージ削除、1.3.0: メッセージの場所での質問の後)。または、保存されたファイルが削除されました (ファイル削除、種類: ファイル削除、{file_id})。
- `sf-chat-window-read` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。 最後に読んだメッセージ (ポートメッセージの読み込み: message.read); 1.3.0: 会話の終了が確認できる場合、2倍の頻度で、そしてその後のメッセージに対してのみ。
- `sf-chat-window-rate` - `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 回答は評価されます(ポート `message.rate {message_id, value, reason, note}`)。
- `sf-chat-window-answer` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。 提案への返答：アプリケーションは、指定されたコマンドを正確に実行します（ポート `proposal.decide {message_id, code, decision: confirm|cancel}`）。
- `sf-chat-window-check` - `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 停止または拘束された回答が来たかどうか(ポート `wait.check {message_id}`)。
- `sf-chat-window-stop` - `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 回答の待つのを止める(ポート `wait.stop {conversation_id}`)。
- `sf-chat-window-create` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。新しい会話（記録 `conversation.create {interlocutor}`）または、個人またはグループとの新しい会話（1.4.0、 `x-conversation-start`、 `conversation.start`、 種類 `private` `{kind, user_id}` または `group` `{kind, title, member_ids, client_key}`）。
- `sf-chat-window-rename` - `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 会話の名称は変更されました (ポート `conversation.rename {conversation_id, title}`)。
- `sf-chat-window-archive` - `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 会話はアーカイブに送信されます(ポート `conversation.archive {conversation_id, archived: true}`)。
- `sf-chat-window-restore` - `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 会話はアーカイブから返還されます(ポート `conversation.archive {conversation_id, archived: false}`)。
- `sf-chat-window-select` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。別の相手を選択します。選択することで、新しい会話が開始されます。（ポート `interlocutor.choose {interlocutor}`）。
- `sf-chat-window-query` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。 該当項目は、「`x-conversations-search`」、「`conversations.search {query}`」というタイトルで検索できます。入力中に一時停止し、Enterキーを押すか、Escキーを押すことで検索できます。また、新しい会話のための人物が発見されました（1.4.0、`x-conversation-start`、`recipients.search {query}`、種類：`recipients`）。
- `sf-chat-window-pin` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。 チャットの動作から、会話が記録されるか解除される (`x-conversation-pin`, `conversation.pin {conversation_id, pinned}`); チャット自身の動詞、その言葉— `events.pin.label`。
- `sf-chat-window-attach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。 ファイルは、ドラッグ＆ドロップ、または挿入することで、すぐにアップロードできます (`x-early-upload`、`file.attach {files, conversation_id, interlocutor}`)。
- `sf-chat-window-detach` - `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. チップはフィールドから取り除かれました (`x-early-upload`、 `file.detach {key}`)。
- `sf-chat-window-settled` — `detail`: `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`。 アプリケーションからの応答の事実 – ポートからの、または `settle`: `{request-id, intent, payload, answer, reason}` から。 応答データが適用された後、そしてウィンドウがそれに反応する前に報告されます (フォーカス)。
- `sf-chat-window-toggle` — `detail`: `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`。 会話の検索、元のテキストのプレビュー、新しい会話の形式、またはグループの参加者: `{kind: find|preview|start|members, open, form?}`。 アプリケーションの状態 `data-find-open`、 `data-preview-open`、 `data-start-open`、および `data-members-open` も同様です。
- `sf-chat-window-react` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`。 反応 (x反応): 以下の情報を利用して、メッセージに反応する。{会話ID、メッセージID、絵文字、オン}。 応答は、{メッセージ} のデータを用いて、修正に基づいて適用される。
- `sf-chat-window-apply` - `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }` グループの参加者管理(`x-members-manage`): `member.add`、 `member.remove`、 `member.role`、 `member.transfer`、 `member.leave`、種類 `member`;ボタンは、附属書の旗(`canRemove`、 `canChangeRole`、 `canTransfer`、 `can_manage`、 `can_leave`)に従います。

### アクセシビリティ

- 役割:領域(`region`)
- 名称:内部
- キー: `Tab`、 `Enter`、 `Shift+Enter`、 `Escape`、 `ArrowUp`、 `ArrowDown`、 `Home`、 `End`、 `F2`、 `Shift+F10`、 `Mod+F`。
- 焦点：リストの項目は、キーボード内で位置を維持します（リストのフォーカス移動、Enterキーで）。新しい会話や別の相手との開始時に、焦点は入力欄に移動します。最後の会話の応答が終了したときに、スクロールなしで、再び入力欄に戻ります。焦点を保持していたものが消去された場合（行がアーカイブに移動した場合）、焦点は入力欄の横に移動しますが、ページは移動しません。行が、選択や焦点がない場合にのみ消去され、焦点は入力欄に戻ります。「変更」がキューに追加されると、焦点とともに質問が入力欄に戻ります。「削除」は、入力欄に戻る前に、入力欄の場所に焦点が移動します。会話の検索時に開くと、焦点が取得され、閉じるときには、元の場所に戻します。

### 最小構成のマークアップ

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window> with element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)}) and element.setData({me, conversations, conversation: null, messages: []})
```

### ソース

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## 関連項目

- [会話一覧](/ja/sets/chat/chat-threads/) 左側の窓の一部。
- [テープ](/ja/smart/content/list-feed/) 会話テープ。
- [メッセージ入力欄](/ja/sets/chat/chat-composer/) - 質問とファイルのフィールド。
