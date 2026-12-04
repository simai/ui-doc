---
title: "ウィザード"
description: "一度だけ行う作業をいくつかのステップに分け、進捗、入力欄や処理内容、操作ボタンを一つの画面に表示します。"
---

# ウィザード

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

サーバーの初期設定、インストール、CSV の取り込み、パッケージ追加、サイト作成など、複数のステップ間でアプリが処理を行う作業に使います。sf-wizard は進捗、現在の見出しと説明、本文、ボタン列を表示します。子の sf-wizard-step に入力欄、画像、状態、変更予定などを入れます。

処理の状態はアプリが管理します。ステップの状態は各ステップの属性、回答は value で参照でき、移動や操作はイベントで通知されます。入力なしで進む処理には[タスクの進捗](/ja/smart/feedback/progress-run/)、本文のない段階表示には[ステップ](/ja/smart/navigation/steps/)を使います。

## 使用例

:::example {id="smart-components/wizard/overview" label="サイトを作成：入力、テンプレート、確認、結果" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## マークアップ

```html
<sf-wizard heading="新しいサイト">
  <sf-wizard-step name="name" label="名前" type="form"
    description="管理画面と各ページのタイトルに表示する名前です。">
    <form>
      <sf-input name="title" label="サイト名" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="テンプレート" type="info">
    <p>ストアテンプレートには商品カタログ、カート、決済画面が含まれます。</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="完了" type="result">
    <p>サイトを作成しました。</p>
  </sf-wizard-step>
</sf-wizard>
```

ステップで使う属性は次のとおりです。

| sf-wizard-step の属性 | 用途 |
|:---|:---|
| `name` | current・イベント・value に使うステップキー。空なら位置に基づく step-1、step-2 など。 |
| `label` | 進捗表示に使う短い名前。 |
| `heading` | 本文の見出し。省略時は label。 |
| `description` | 見出しの下に示す 1～2 文の説明。 |
| `type` | info は説明、form は入力、action は処理、review は確認、result は結果。 |
| `optional` | スキップを表示し、スキップ済みの状態を通知します。 |
| `href` | pages で戻るボタンや進捗表示が使う URL。 |
| `action-text` | 主要ボタンの文言。例：「証明書を発行」「インポート」。再試行と成功後の次へは通常の文言です。 |
| `message` | 結果を示す 1 文。done・error では sf-alert、処理中はインジケーターの横に表示します。 |
| `state` | 空は未着手。アプリが done、skipped、running、error を設定します。inline と modal は次への移動時に done または skipped を設定します。 |

見出し、説明、進捗、結果、ボタンはウィザードが属性から描画します。本文にはそのステップ固有の内容だけを置いてください。別のセクションが必要なときは上にダイアログを開くか、ここに戻れるリンクを用意します。

ステップの種類と主要ボタンの関係は次のとおりです。

| type | 動作 | 主要ボタン |
|:---|:---|:---|
| `info` | 説明や画像を表示 | 次へ |
| `form` | 各フィールドを検証し、次へで保存 | 次へ |
| `action` | 時間のかかる処理を実行 | 実行、処理中、成功後は次へ、失敗時は再試行 |
| `review` | 回答を一覧にし各項目を編集可能にする | 適用 |
| `result` | 結果と次の行き先を表示。戻るボタンなし | 完了 |

最終ステップでは種類にかかわらず主要ボタンが「完了」になります。action-text で「証明書を発行」や「インポート」など固有の操作名を指定できます。実行後の「再試行」と「次へ」は変わりません。

確認ステップは ul.sf-wizard-plan に変更を 1 行ずつ並べます。左に変更前後の値、右に data-wizard-step を付けた sf-button の編集ボタンを置き、細い線で区切ります。

## バリエーション

### 進捗表示

既定の progress="auto" は 7 ステップ以下が幅に収まれば上部に横一列で表示します。それ以外は「全 12 ステップのうち 4」、進捗バー、全ステップを開くボタンになります。ウィザードの幅が変わると再測定します。row と count で固定でき、row は収まらない場合に横スクロールします。column はウィザード幅 40rem 以上なら左列、それ未満なら現在のステップ名とバーを表示します。

:::example {id="smart-components/wizard/count" label="12 ステップの進捗と全ステップのリスト" preview=sandbox}
:::

navigation が進捗から直接開ける範囲を決めます。linear（既定）は最初の未完了かつ未スキップのステップまで、free はすべて、visited は訪問済みと現在のステップです。次へ・戻るは常に順番どおりに進みます。data-wizard-step に名前を指定した要素もこの規則に従います。

### 表示する場所

`place` • 既定値 `inline` • [属性の一覧](#属性)

- inline はページ内に埋め込みます。次へで検証して sf-wizard-submit を発行し、キャンセルされなければ完了を記録して進みます。
- modal は幅 36rem、左列付きは 48rem、スマートフォンでは全画面です。for のトリガーまたは open() で開き、最後に閉じて sf-wizard-completed を通知します。
- drawer は行末側に幅 30rem で開きます。レコード内の 2～4 ステップといった短い作業に適しています。
- pages は[ステップごとのページ](#ステップごとのページ)をサーバーで描画し、ブラウザーには進捗を保存しません。

:::example {id="smart-components/wizard/modal" label="ダイアログで CSV をインポート" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## 状態

### ステップの処理

各ステップは未着手、完了（done）、スキップ済み（skipped）、実行中（running）、エラー（error）などの状態を持ちます。current が状態とは独立して現在のステップを指します。inline・modal では次に進む際に done・skipped を設定します。処理ステップの state と message はアプリが設定します。

実行中は本文に aria-busy を付け、インジケーターと message または running-text を表示します。主要ボタンにも処理中の表示が付き、重ねて送信できません。終了後は成功またはエラーを通知します。例では初回は失敗し、再試行で成功します。

:::example {id="smart-components/wizard/action" label="インポートの失敗、再試行、結果" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // 処理はアプリが行う
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', '連絡先を 124 件追加しました。');
    step.setAttribute('state', 'done');  // 結果と「次へ」
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // 結果と「再試行」
  }
});
```

## 動作

### フィールドの検証

次へを押すと required、type、pattern、min、max と各フィールドの独自制約をブラウザーの標準検証で確認します。無効な Framework フィールドには invalid と、未入力または不正な値を知らせるメッセージがページの言語で付きます。最初の無効な欄にフォーカスして sf-wizard-invalid を送信し、そのステップに留まります。再入力するとウィザード自身が設定したエラーだけを消します。サーバーのエラーは保持します。入力欄での Enter は主要ボタンと同じです。

### ボタン

フッターには先頭に「戻る」（最初と結果のステップにはなし）、任意ステップの「スキップ」、末尾に主要ボタンを 1 個配置します。すべて sf-button です。タッチなどの粗いポインターではヘッダーとフッターのボタン、ステップ行、リスト行を高さ 44 px 以上にします。

幅 30rem 未満のダイアログ・ドロワーではボタン列を下端に固定し、本文をスクロールします。「戻る」と主要ボタンを行の両端に配置します。スマートフォンの全画面やデスクトップの狭い画面でも同じです。ウィザード自体が 30rem 以上なら通常配置です。

### 後で続ける・閉じる

later または later-href は「後で続ける」を表示します。押すと sf-wizard-close が reason: later、現在位置、全ステップの状態と回答を通知します。その後に閉じるか later-href に移動します。閉じるボタン、Esc、背景を押す操作でも確認を挟まず下書きを保存します。

inline・modal・drawer では移動後と編集から少し経った時点で、現在位置、各状態、回答を[個人設定](/ja/guide/smart-components/view-preferences/)の sf-wizard/&lt;key&gt; に保存します。remember または要素の id がキーです。どちらもなければそのページを開いている間だけ保持します。次回は同じステップを開き、ボタンの下に保存時刻を表示します。完了時は下書きを消します。

### 回答をまとめて読む

value は全ステップの回答をステップ名・フィールド名ごとにまとめます。

```json
{"address": {"host": "panel.example.jp"}, "backups": {"keep": "7", "daily": "1"}}
```

入力欄の name がキーです。同じ名前が複数なら配列になります。読み取り専用の value は change、submit、close、completed に含まれます。modal を開くとステップはダイアログに移るため、wizard.querySelector ではなくステップの id で取得してください。

## 利用場面

### ステップごとのページ

place="pages" はステップごとにサーバーでページを描画します。すべてのステップに name、label、href、state を設定し、本文は current で指定したステップだけに含めます。

```html
<sf-wizard place="pages" heading="サーバー設定" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="管理画面のアドレス" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="通知" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="セキュリティ" type="action" href="/setup/protection"
    action-text="証明書を発行" state="error"
    message="ドメインがこのサーバーを指していないため、Let’s Encrypt から応答がありません。">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="バックアップ" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- 主要ボタンはステップのフォームを送信する sf-button です。native-type="submit"、フォームを指す form、name="wizard-action"、value に next・run・retry・apply・done を設定します。ブラウザーが押したボタンの値を含めるため隠しフィールドは不要です。action-name でパラメーター名を変えられます。ID のないフォームには自動で ID が付きます。
- スキップは検証せず skip を送信します。
- 戻ると進捗内のリンクは各ステップの href を開きます。
- フォームのないステップは次の href、最後なら done-href に移動します。
- サーバーは同じウィザードに項目エラー（invalid、error-message）、処理結果（state、message）または次のステップを設定して返します。focus-title は見出しにフォーカスします。

ちらつきを防ぐには、サーバーが枠、進捗、ボタンを data-sf-static の静的マークアップで返します。ステップは枠内の data-sf-live コンテナに一度だけ配置します。ウィザードが同じ描画フレームで引き継ぐため、フォームの値とサーバーのエラーが保たれます。[初期表示の領域](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。

## アクセシビリティ

- role="region" の名前は heading、label、既定の「ステップ形式の設定」の順に決まります。
- 進捗の行とリストは現在の項目を aria-current="step" で示し、各項目の読み上げ名に状態を含みます。
- 移動後は見出しにフォーカスし、隠しステータスで「ステップ 3 / 6：通知」のように伝えます。
- 実行中は本文を aria-busy にします。
- 操作にはネイティブのボタンまたはリンクを持つ sf-button を使います。

## リファレンス

### `<sf-wizard>`

#### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `place` | 文字列 | `inline` | `inline`, `modal`, `drawer`, `pages` | inline はページ内、modal は幅 36rem のダイアログ（ステップ列付きは 48rem、スマートフォンでは全画面）、drawer は行末側の幅 30rem のドロワーです。ダイアログとドロワーはトリガーまたは open() で開きます。pages は各ステップをサーバーが描画し、進行状況もサーバーで保持します。 |
| `navigation` | 文字列 | `linear` | `linear`, `free`, `visited` | linear は未完了かつ未スキップの最初のステップまで、free はすべて、visited は完了・スキップ・エラーと現在のステップに移動できます。「次へ」は常に順番どおりです。 |
| `progress` | 文字列 | `auto` | `auto`, `row`, `count`, `column` | row は上部の sf-steps、count はステップ番号・進捗バー・全ステップのリスト、column はウィザード幅 40rem 以上で左側にステップを表示し、狭いとコンパクトな見出しとバーに切り替えます。auto は幅の変化に応じて測定し、7 ステップ以下が 1 行に収まれば row、それ以外は count です。 |
| `size` | 文字列 | `1` | `1/2`, `1` | 進捗・ボタン・文字・余白のサイズ段階。 |
| `heading` | 文字列 | 空 | — | 進捗の上に置くタイトル。省略時はタイトル行を非表示にします。 |
| `label` | 文字列 | — | — | 領域の読み上げ名。heading が優先され、省略時はステップ形式の設定であることを伝えます。 |
| `level` | 整数 | `2` | 1～6 | ステップ見出しの階層。heading ロールと aria-level に反映します。 |
| `for` | 文字列 | 空 | — | modal・drawer を開くページ内要素の ID。複数は空白で区切ります。 |
| `later` | 真偽値 | 偽 | — | 「後で続ける」を表示し、下書きを保存します。close が reason: later、現在位置と回答を通知し、閉じるか later-href へ移動します。 |
| `later-href` | 文字列 | 空 | — | 「後で続ける」の移動先。指定するだけでボタンも表示します。 |
| `remember` | 文字列 | 空 | — | inline・modal・drawer の下書きキー。SF.Preferences が移動直後と編集直後に現在位置・各状態・回答を保存します。localStorage のキーは sf-pref:sf-wizard/&lt;key&gt;。アプリの設定ストアがあればそこにも渡します。再開時は保存時刻を表示し、完了で削除します。既定は要素 ID、どちらもなければページを開いている間だけ保存します。pages の記録はサーバーが担当します。 |
| `done-href` | 文字列 | 空 | — | フォームのない最終ステップで「完了」を押したときの移動先。 |
| `action-name` | 文字列 | `wizard-action` | — | pages で押したボタンの動作（next、run、retry、apply、done、skip）を送信するパラメーター名。 |
| `running-text` | 文字列 | — | — | 実行中に message がない場合の文言。既定はページの言語の「処理中」です。 |
| `focus-title` | 真偽値 | 偽 | — | pages で描画後にステップの見出しへフォーカスします。サーバーがフォームに応答する際に指定します。 |
| `current` | 文字列 | 空 | — | 表示するステップ名。既定は完了・スキップしていない最初のステップ、なければ先頭です。ユーザーが移動すると値を更新して change を発行します。 |
| `open` | 真偽値 | 偽 | — | モーダルが開いている状態。 |
| `value` | オブジェクト | `{}` | — | 読み取り専用。ステップ名、フィールド名をキーとする回答オブジェクトです。入力時に更新し、change、submit、close、completed に含めます。 |

##### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

#### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `open()` | オブジェクト | modal の現在ステップを開きます。modal 以外、または sf-wizard-open がキャンセルされた場合は拒否します。 |
| `close()` | オブジェクト | 理由 api で閉じます。すでに閉じている場合や sf-wizard-close がキャンセルされた場合は拒否します。 |
| `goToStep(args: object\|string)` | オブジェクト | 移動制限を受けず指定ステップに移ります。不明なら missing、現在表示中なら current で拒否し、プログラムによる移動では change を送りません。 |
| `next()` | オブジェクト | 主要ボタンを操作して検証・送信・移動します。処理中は busy、不正な入力は invalid、キャンセルされた送信は prevented です。 |

#### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | detail | 発生時点 |
|:---|:---|:---|
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | 次へ・戻る・スキップ・進捗・確認からの編集で人が移動したとき。goToStep や current の代入では発行しません。 |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | 主要操作またはスキップ。values は現在、value は全ステップの回答。キャンセルしてアプリで処理し、action なら running の後に done または error と文言を設定します。既定は pages ではフォーム送信、inline・modal では完了またはスキップを記録し次へ進み、最後は completed です。 |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | 検証エラー。全エラーを表示し、最初の無効欄にフォーカスします。fields に名前を渡し、送信しません。 |
| `sf-wizard-navigate` | `{ id: string, href: string }` | pages で戻る・進捗、フォームなしで次へ・完了を押したとき。id と href を通知し、キャンセルしなければブラウザーが移動します。 |
| `sf-wizard-open` | 空オブジェクト | トリガーまたは open() が開こうとしたとき。キャンセルすれば閉じたままです。 |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | 後で続ける・閉じる・Esc・背景・close() で離れるとき。確認を挟まず保存します。steps は各名前と状態、value は全回答です。 |
| `sf-wizard-completed` | `{ steps: array, value: object }` | inline・modal で最後のステップが送信されたとき。modal はその後に閉じます。 |

#### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-wizard>`、契約 `smart.wizard`、バージョン `1.5.5` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | 読み込み中はサーバーが data-sf-skeleton="block" を出力して領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付き領域です。Tab は後で続ける、移動できるステップ、入力欄、戻る、スキップ、主要ボタンへ進みます。Enter はステップを送信し、ダイアログ・ドロワーの Esc は下書きを保存して閉じます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `name` | 文字列 | 空 | — | current・イベント・value に使うステップキー。空なら位置に基づく step-1、step-2 など。 |
| `label` | 文字列 | 空 | — | 進捗表示に使う短い名前。 |
| `heading` | 文字列 | 空 | — | 本文の見出し。省略時は label。 |
| `description` | 文字列 | 空 | — | 見出しの下に示す 1～2 文の説明。 |
| `type` | 文字列 | `info` | `info`, `form`, `action`, `review`, `result` | info は説明、form は入力、action は処理、review は確認、result は結果。 |
| `optional` | 真偽値 | 偽 | — | スキップを表示し、スキップ済みの状態を通知します。 |
| `href` | 文字列 | 空 | — | pages で戻るボタンや進捗表示が使う URL。 |
| `action-text` | 文字列 | 空 | — | 主要ボタンの文言。例：「証明書を発行」「インポート」。再試行と成功後の次へは通常の文言です。 |
| `message` | 文字列 | 空 | — | 結果を示す 1 文。done・error では sf-alert、処理中はインジケーターの横に表示します。 |
| `state` | 文字列 | 空 | 空, `done`, `skipped`, `running`, `error` | 空は未着手。アプリが done、skipped、running、error を設定します。inline と modal は次への移動時に done または skipped を設定します。 |

##### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

#### メソッド

公開メソッドはありません。

#### イベント

固有のイベントはありません。基底のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

#### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-wizard-step>`、契約 `smart.wizard-step`、バージョン `1.0.8` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | 読み込み中はサーバーが data-sf-skeleton="block" を出力して領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 独自の名前を使用し、専用の読み上げロールはありません。Tab で操作します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard-step` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard-step` |

## 関連項目

- [ステップ](/ja/smart/navigation/steps/)
- [タスクの進捗](/ja/smart/feedback/progress-run/)
- [モーダルダイアログ](/ja/smart/overlays/modal/)
