---
title: "メッセージ入力欄"
description: "Enter で質問を送信するチャット入力欄です。文字数と添付ファイルを表示し、ファイルごとにアップロードの進捗とエラーを示します。"
---

# メッセージ入力欄

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

チャットの入力欄では質問を書いたりファイルを添付したりできます。入力欄は最大8行まで広がります。Enterキーで送信し、Shift+Enterキーで改行します。コンポーネントはファイルを検証し、選択内容を通知します。アップロードと受け付けの判断はアプリケーションが行います。チャットを個別の部品から組み立てるときに使います。チャットウィンドウにはこの入力欄が含まれています。

**`chat` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Chat](/ja/sets/chat/)（リポジトリ `simai/ui-chat`、npm `@simai-studio/chat`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。このページのデモとリファレンスはサイトが読み込むセットのリリースに対応し、バッジにはそのリリースのコンポーネントバージョンを表示します。全コンポーネントのバージョンは [チャット](/ja/sets/chat/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/chat-composer/overview" label="ファイルを添付した未入力のメッセージ欄"}
:::

## マークアップ

マークには、範囲を示すタグがあります：`maxlength`、`attachments`、`accept`、`max-files`、および `max-bytes`。テキストとチップは、ホストからプロパティを受け取ります。

- `placeholder`は空のフィールドで、 `maxlength`は長さの範囲です。
- `attachments`はファイルを許可し、 `accept`は5号を介して拡張をリストし、 `max-files`と `max-bytes`は数とサイズを制限します。
- `value` — 以下のテキスト：属性は初期値を設定し、読み取りと書き込みを行い、まるでテキストが入力されたかのように動作します。
- `files` - チップ: `[{id, localId, name, bytes, progress, error}]`、そこ `progress` 0 から 1 ダウンロード時に、 `error` - サーバーの拒否。

## バリエーション

### ファイル

ファイルは、ボタン、ドラッグ＆ドロップ、または挿入によって追加できます。このフィールドは、`accept`の拡張、`max-bytes`のサイズ、および`max-files`の数字を、すでに追加されたものを差し引いて確認します。エラーは、フィールドの下にリストされ、承認されたものは`attach`のイベントに送信されます。チップには、ファイル名、サイズ、読み込み状況、サーバーのエラーを2行目に表示し、「ファイルを削除」ボタンを表示します。

:::example {id="smart-components/chat-composer/files" label="ファイルの状態：準備完了、アップロード中、拒否"}
:::

## 状態

### 回答待ち

回答を待つ間、`busy` 「送信」を「待機停止」に変更します。入力されたテキストを入力しても何も送信されず、入力欄のヒントがその理由を説明します。「待機停止」は、入力欄にフォーカスを戻します。

:::example {id="smart-components/chat-composer/busy" label="回答の生成中"}
:::

### 入力できない状態

`disabled` 入力を閉じる - たとえば、同意がない限り. 送信ボタンは静かであり、フィールドが空いているとき、ファイルがダウンロードされ、テキストが `maxlength` より長いとき。

:::example {id="smart-components/chat-composer/disabled" label="入力を無効にした状態"}
:::

## 用途

### 組み込み

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### 送信と入力欄のクリア

送信後、フィールドは何も更新せず、自動的にクリアされません。ホストはメッセージを受け取った際に、`clear()`を実行します。`setFiles(files)`で行われる操作は、`files`の機能と同じです。

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: '契約.pdf', bytes: 48213}];
```

例では、ホストは短い間隔の後、「送信」という操作を行い、メッセージを表示し、`clear()`を呼び出します。また、添付ファイルも「ダウンロード」し、チップに返します。

:::example {id="smart-components/chat-composer/send" label="送信と入力欄のクリア" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### 文字数カウンター

80% の `maxlength` の下に、文字数カウンターが表示されます。80% を超えると、枠とカウンターが赤くなり、送信が無効になります。

### 外観

オープン変数： `--sf-chat-composer-background-color`、`--sf-chat-composer-border-color`、`--sf-chat-composer-hint-color` および `--sf-chat-composer-height`。 ファイルチップは、`sf-chat-attachment…` 系のクラスで描画されます。

## アクセシビリティ

- 根は `form` です。この要素の名前は「文字数カウンター」で、文字数をカウントする機能を示しています。この要素は、キーが押されたことを示すのではなく、特定の閾値を超えた場合に反応します。
- ファイルおよびサーバーの拒否 – `role="alert"`; 該当箇所へのヒント – 丁寧で自然な表現。
- フォーカスリングは、キーボード専用の、境界線を描くものです。タッチ画面上のボタンは44px、そして「Enter」に関するヒントは非表示になっています。
- 日本語入力（IME）の変換中に Enter を押しても送信されません。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `chat` 放出 `chat-1b76c55e12c8` フレームワークの発行について `ui-22467e65a6a9` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-chat-composer>` |
| 名称 | 質問を入力し、ファイルを添付できる場所：Enterで送信、Shift+Enterで行を移動、IMEによる入力は途切れない。送信ボタンは、回答を待つ状態に変わり、「待機停止」になる。ファイルはのみ送信される—それらをアプリケーションに読み込む。それらの画像は、`files`を通由して返送される。 |
| 契約 | `smart.chat-composer`、バージョン `1.3.1` |
| 供給 | パッケージ `chat`(`SF_BOOT_CONFIG.packages.chat`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |

### 属性

- `template` – `string`、デフォルトでは `default`、値： `default`。描画テンプレートの名前； `default` – デフォルト。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `placeholder` — `string`空っぽのフィールドは「何かを尋ねる」という言葉を取ります。
- `maxlength` - `integer`、前提に `4000`、意味: 1 `bootstrap.limits.message_chars`。
- `max-files` - `integer`、前提に `5`、意味: 1から。
- `max-bytes` - `integer`、前提に `0`、値: 0 から 0 はサイズが確認されません。
- `accept` - `string`、默定的に空っぽです 拡張は、例えば `.pdf,.docx`を通して。
- `attachments` - `boolean`、既定 `false`. ファイルを追加することができます。
- `busy` — `boolean`、デフォルトで `false`。 応答を待つ: 「送信」は「待ち受けの停止」となります。
- `queue` – `boolean`、デフォルトでは `false` です。回答が来る間、テキスト内のメッセージは引き続き送信されます。ファイル付きのメッセージは、以前と同様に待ちます。
- `disabled` — `boolean`沈黙の為に `false`書くことはできない、例えば、まだ同意はありません。
- `no-stop` – `boolean`、デフォルトでは `false`。 作業中の間、停止ボタンは表示されません：別の場所で停止機能を持つアプリケーションの場合。
- `value` — `string`、デフォルトでは空です。このフィールドには、「（草案）」というテキストが入力されています。このテキストを入力すると、フィールドがそれに沿って伸びます。属性は最初のテキストを設定し、プロパティはフィールドを読み取ります。
- `files` - `array` `object`の規定に従って `[]`. チップは、それらをアプリケーションが知っている形:属性、行動 `set-files`またはJSON島。

### メソッド

- `setFiles(args: object)` - 返品 `object`. チップは、属性 `files` (行為 `set-files`) として。
- `clear()` - 返す `object`. フィールドと警告を浄化する(行動 `clear`)。
- `focus(options?: object)` - 返す `null`. フィールドに焦点を翻訳します(基礎要素の焦点はフィールドに渡されます)。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-chat-composer-submit` — `detail`: `{ text: string, attachmentIds: array }`。 送信: 空白やIDを含まない、および既存のファイルを含まないテキスト。 応答中: キューのみ、およびテキストからのメッセージのみを表示。 イベントのキャンセルは通知を保持します。
- `sf-chat-composer-stop` 何も言わないで「待つ」を止める。
- `sf-chat-composer-attach` – `detail`: `{ files: array, rejected: array }`。ファイルは、ボタン、ドラッグ＆ドロップ、または挿入によって提供されます。拒否されたファイルは、種類、サイズ、または個数に基づいて、それぞれ理由とともに提示されます。
- `sf-chat-composer-detach` - `detail`: `{ id: any, name?: string }`. チップで「ファイルを削除する」を押します。
- `sf-chat-composer-retry` — `detail`: `{ id: any, name?: string }`。 無効なチップに「再試行」ボタンが押された場合、ホストはファイルを再度送信する (`id` — `id` チップに、つまり、それが (`localId`) 失敗した場合)。

### アクセシビリティ

- 役割:形状(`form`)
- 名称:内部
- キー: `Enter`、 `Shift+Enter`、 `Tab`。
- 焦点：このフィールドは、80%の制限を超えた後に表示される文字カウンターによって名付けられ、説明されます。閾値を超えた場合にのみ、丁寧なメッセージが表示されます。拒否されたファイルは、アラートとして通知されます。Enterキーを押すことで、応答を待っている間、なぜ何も送信されなかったのかを説明し、「キュー」を使用すると、応答後にメッセージが送信されることを示します。「待機」は、フィールドのフォーカスを戻します。

### 最小構成のマークアップ

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### ソース

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## 関連項目

- [チャットメッセージ](/ja/sets/chat/chat-message/) テープのメッセージ
- [チャットウィンドウ](/ja/sets/chat/chat-window/) ホストの門の窓。
- [テープ](/ja/smart/content/list-feed/) メッセージが届くテープ。
