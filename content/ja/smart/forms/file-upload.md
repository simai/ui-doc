---
title: "ファイルアップロード"
description: "ファイルを選択またはドラッグ＆ドロップし、一覧で転送の進捗とエラーを確認できます。"
---

# ファイルアップロード

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

システムのファイル選択またはドロップでファイルを受け取り、一覧にファイル名、進捗、転送状態を表示します。実際の転送とサーバーでの検証はアプリケーションが担当します。

[ファイルアップロードの CSS クラス](/ja/components/forms/file-upload/)と同じ構成です。`<sf-file-upload>` は属性からそのマークアップを生成します。

## 使用例

:::example {id="smart-components/file-upload/overview" label="ファイルの選択と転送" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## マークアップ

操作を表す読み上げ名を領域に付けます。

```html
<sf-file-upload aria-label="文書を選択"></sf-file-upload>
```

案内文だけでは操作の名前にならないため、`aria-label` を指定してください。テキスト属性を省略するとページ言語の既定の案内を表示します。

## バリエーション

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

`size` は領域とファイル行の両方を同じ段階で変えます。例では `1/2`、`1`、`2` を比較します。

:::example {id="components/file-upload/smart-sizes" label="三つのサイズ"}
:::

### 選択領域の構成

`link-text`, `text`, `supporting-text` • [属性の一覧](#属性)

`link-text` は「ファイルを選択」などのリンク、`text` は同じ行の**リンクの後**に置く「またはここにドロップ」などの文言です。text に全文を書くとリンクの文言と重複します。`supporting-text` は下の補足で、省略時は `formats`、さらに未指定なら `accept` を使います。すべて空なら形式の行は出ません。`icon` の既定は `upload_file` です。

:::example {id="smart-components/file-upload/composition" label="案内と受付形式"}
:::

### 単一・複数ファイル

`accept`, `multiple` • [属性の一覧](#属性)

`accept` は選択ダイアログとドロップの受付形式を指定します。条件外のファイルは `sf-file-upload-rejected` が通知します。サイズと内容はアプリとサーバーでも検証してください。`multiple` では選択したファイルを既存の一覧に追加します。単一選択では新しいファイルで置き換え、複数の単独ファイルをドロップした場合は先頭だけを受け付けます。

:::example {id="components/file-upload/smart-selection" label="PDF と Word 文書"}
:::

### 受付制限

`max-files`, `max-size`, `max-total-size`, `required` • [属性の一覧](#属性)

`max-files` は総ファイル数、`max-size` は単一ファイル、`max-total-size` は合計の上限です。サイズはバイト単位で 0 は制限なしです。拒否理由を領域の下で説明します。`required` なら空のまま送信できず、単一か複数かに応じてファイルを追加するよう案内します。

:::example {id="smart-components/file-upload/limits" label="各 5 MB まで、最大 3 件" log="sf-file-upload-rejected" log_open=false}
:::

### 外観の調整

`root-class` で背景、余白、角丸などの SIMAI Framework ユーティリティを指定できます。個別の CSS は不要です。

:::example {id="components/file-upload/smart-customization" label="領域のスタイル"}
:::

## 状態

各行の状態は、アプリが項目の `state` を指定して `setItems()` に渡します。

### 転送中

`state: "process"` は進捗バーを表示します。`progress` には 0～100 の値を指定できます。

:::example {id="smart-components/file-upload/state-process" label="転送中のファイル"}
:::

### 完了

`state: "done"` は完了を示す印を表示します。

:::example {id="smart-components/file-upload/state-done" label="転送完了"}
:::

### エラー

`state: "error"` は `errorMessage` による失敗理由を別の行にエラー色で表示し、ファイル名を含む再試行ボタンを出します。

:::example {id="smart-components/file-upload/state-error" label="転送エラー"}
:::

### 無効

`disabled` • [属性の一覧](#属性)

`disabled` はファイル選択・ドロップ・行のボタンを無効にし、領域を Tab の順序から外します。一覧はそのまま表示します。

:::example {id="components/file-upload/smart-disabled" label="無効な領域"}
:::

## 動作

### 転送とファイルごとの状態

利用者がファイルを選ぶと `sf-file-upload-attach` に項目配列 `event.detail.files` と取得元 `event.detail.source`（選択は input、ドロップは drop）が入ります。各項目の file は File、name と fileSize は表示用、progress は進捗率、state は ready・process・done・error です。現在の一覧は `getItems()` で取得できます。選択方法に関係なく同じ処理を行うには attach を購読します。

`setItems()` で進捗を更新します。失敗時は `state: "error"` と `errorMessage` を指定します。done への遷移で `sf-file-upload-completed`、error で `sf-file-upload-failed`、全件完了で `sf-file-upload-finished` を送ります。前回との差分を使うので、元のオブジェクトを書き換えず新しいオブジェクトを渡してください。

:::example {id="components/file-upload/smart-states" label="3 件の転送状態"}
:::

### 一覧の項目

`getItems()` が返し `setItems()` が受け取るのは通常のオブジェクトです。行単位のイベントは `detail.item`、インデックス、一覧を渡します。利用者が選んだファイルでは元の File も保持します。

| キー | 意味 |
|:---|:---|
| `id` | setItems() 間で状態変化を追跡する安定 ID。選択したファイルでは名前・サイズ・lastModified を連結します。ID がなければ File または名前と位置で識別します。 |
| `name` （または `fileName`） | 表示名。両方未指定なら File。 |
| `fileSize` （または `sizeText`） | File とバイト数 size がない場合の整形済みサイズ。バイト数が分かればページの言語と単位で表示します。 |
| `progress` | 0～100。小数は維持し、範囲外は端に調整します。null は進捗不明です。100 にしても done にはなりません。 |
| `state` （または `status`） | ready は選択済み・未送信、process は転送中、done は完了、error は失敗と再試行です。選択時は ready で、アプリまたは uploader が転送を開始します。 |
| `errorMessage` （または `error`） | 失敗の理由。行の下にエラーとして表示します。 |
| `retryText` | CSS クラスによる再試行ボタンのラベル。Smart 行はファイル名を含む再試行操作を表示します。 |
| `icon` | CSS クラスによる行アイコン。Smart は sf-file-preview の種類別アイコンを使います。 |
| `imageUrl` | 画像・動画のフレーム・PDF ページなどのサムネイル。画像ファイルは省略時もプレビューできます。 |
| `stored` | true は保存済みを示し、ごみ箱の操作はファイル名を示して削除を確認します。 |
| `href` | 転送済みファイルの URL。名前をリンクにしてダウンロードできるようにします。 |
| `file` | アプリが転送する実際の File。 |

`setItems()` では各項目に `state` と `progress` を指定してください。アプリが通信やサーバーでの検証の結果に合わせてこれらを更新します。

### 削除と再試行

各行のボタンで項目を外したり、失敗後に再試行したりできます。`sf-file-upload-detach` と `sf-file-upload-retry` には item、index、items が入ります。再試行では process に戻り、進捗が届くまでは不定表示です。アップローダーを使わない場合、実際の通信の取消・再試行はアプリが行います。`removeItem({index})` と `clear()` でも項目を外せます。

### 要素の登録前から購読する

`onFileAdd()` などのメソッドはカスタム要素の登録後に利用できます。登録前は「is not a function」になるため、次のどちらかを使います。

```js
// 1. イベントはメソッドを必要とせず、要素からバブリングします。
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. 登録が完了してからメソッドを呼びます。
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

`sf-file-upload-attached` は追加したファイルごと、`sf-file-upload-attach` は一度の選択全体につき 1 回です。各購読メソッドは attached、failed、completed、detach、retry、finished に対応します。

### ファイルの送信

フォーム内で `name` を指定したフィールドは、その名前でファイルごとに 1 件ずつ `FormData` に追加します。選択したローカルファイルは `File` オブジェクト、保存済みファイルは識別子として渡されます。無効なフィールドと名前のないフィールドは送信されません。選択直後にアップロードするには `uploader` 関数を指定します。次の例では、サーバーが `id` フィールドを含む JSON を返します。

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('サーバーがファイルを受け付けませんでした');
  const {id} = await response.json();
  return {value: id};
};
```

### サーバーを使わずブラウザー内で取り込む

IndexedDB に保存し、各行に選択、検証、保存、失敗後の再試行の状態を反映する例です。

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → 項目

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // 進捗を反映
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('ファイルが 5 MB を超えています');
    await put(item.id, item.file); // IndexedDB に保存
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

errorMessage はファイル名の下の独立した行に表示されます。再試行ボタンには対象ファイルの名前が付き、理由を確認して同じファイルを送れます。

このプレビューでは IndexedDB を使えないため、put() はメモリーに保存します。容量不足を模擬するスイッチをオンにして選択し、オフに戻して再試行してください。

:::example {id="smart-components/file-upload/browser-import" label="サーバーを使わない取り込み" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## アクセシビリティ

- 領域は Tab の停止点を一つ持つボタンです。Enter またはスペースでファイル選択を開きます。案内だけでは名前にならないため、「文書を選択」などの aria-label を付けます。
- 削除・再試行は個別の名前を持つ通常のボタンです。欄が無効ならこれらも無効です。
- ドロップの代わりにキーボードからシステムの選択ダイアログを使えます。
- アイコンの変化だけでは完了を読み上げないため、aria-live などで完了を文字でも通知してください。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `name` | 文字列 | 空 | — | フォーム送信の名前。選択した File または保存済み ID を 1 ファイルにつき 1 件ずつ送信します。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input と共通のサイズ段階。ドロップ領域とファイル行の文字・間隔が連動します。 |
| `label` | 文字列 | 空 | — | 領域の上に表示するラベル。値より一段小さい文字で表示します。 |
| `help` | 文字列 | 空 | — | ラベルの横の「?」から開く詳しい説明。ラベル行の高さは変わりません。 |
| `icon` | 文字列 | `upload_file` | — | ドロップ領域のアイコン。 |
| `link-text` | 文字列 | — | — | 操作リンクに表示する文言。省略時はページ言語の既定値です。 |
| `text` | 文字列 | — | — | リンクの直後に続ける案内。 |
| `formats` | 文字列 | 空 | — | 受付形式を示す行。省略時は accept から作り、どちらも空なら表示しません。 |
| `supporting-text` | 文字列 | 空 | — | 案内の下の補足。省略時は formats を使用します。 |
| `accept` | 文字列 | 空 | — | 選択ダイアログとドロップで受け付けるファイルの種類。 |
| `multiple` | 真偽値 | 偽 | — | 複数ファイルを受け付けます。 |
| `max-size` | 数値 | `0` | — | 1 ファイルの上限バイト数。0 は制限なし。超過すると理由を表示し追加しません。 |
| `min-size` | 数値 | `0` | — | 1 ファイルの最小バイト数。0 は制限なし。ただし空ファイルは常に拒否します。 |
| `max-files` | 数値 | `0` | — | 複数選択で保持できる総ファイル数。0 は制限なしです。超過分の理由は count。 |
| `max-total-size` | 数値 | `0` | — | 全ファイルの合計サイズ上限（バイト）。0 は制限なし。超過理由は total。 |
| `disabled` | 真偽値 | 偽 | — | 選択と行の操作を無効にします。 |
| `required` | 真偽値 | 偽 | — | 空の状態では送信できません（value-missing）。単一／複数に応じて選択を促します。 |
| `invalid` | 真偽値 | 偽 | — | ドロップ領域の破線をエラー色で表示します。 |
| `error-message` | 文字列 | 空 | — | エラー時に欄の下に出す説明。 |
| `aria-label` | 文字列 | 空 | — | 操作を示す読み上げ名。 |
| `items` | リスト | `[]` | — | ファイルと転送状態の配列。選択直後は ready、転送開始後は process、完了は done、失敗は error。アプリまたは uploader が行を更新します。 |
| `uploader` | オブジェクト | `null` | — | 非同期関数 (file, {signal, onProgress, item})。{value, href} または保存済み ID を返します。各項目の転送中は onProgress(done, total) で進捗を更新し、成功と失敗を表示します。削除時は signal で中止します。未指定ならアプリが items を更新し、retry を処理します。 |
| `value` | リスト | `[]` | — | フォームのファイル値。選択済みは {label, mime, size, file}、保存済みは {value, label, mime, size, href}。保存済みの項目は完了状態で表示します。属性に JSON 配列またはコンマ区切りの URL を渡せます。 |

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
| `removeItem(args: object)` | オブジェクト | インデックスで指定したファイルを外します。範囲外は何もせず、要素を返します。 |
| `clear()` | オブジェクト | 一覧を空にして要素を返します。 |
| `getItems()` | オブジェクトのリスト | 一覧の各項目のオブジェクトを返します。 |
| `setItems(items: array)` | オブジェクト | name、fileSize、state、progress、errorMessage などを持つ項目で一覧を置き換えます。 |
| `setState(state: object)` | オブジェクト | size、icon、linkText、text、formats、supportingText、accept、multiple、disabled、items を一度に設定します。 |
| `onFileAdd(handler: function, options?: object)` | オブジェクト | イベント sf-file-upload-attached を購読し、ハンドラーにイベントを渡して要素を返します。 |
| `onFileError(handler: function, options?: object)` | オブジェクト | イベント sf-file-upload-failed を購読し、ハンドラーにイベントを渡して要素を返します。 |
| `onFileComplete(handler: function, options?: object)` | オブジェクト | イベント sf-file-upload-completed を購読し、ハンドラーにイベントを渡して要素を返します。 |
| `onFileRemove(handler: function, options?: object)` | オブジェクト | イベント sf-file-upload-detach を購読し、ハンドラーにイベントを渡して要素を返します。 |
| `onFileRetry(handler: function, options?: object)` | オブジェクト | イベント sf-file-upload-retry を購読し、ハンドラーにイベントを渡して要素を返します。 |
| `onComplete(handler: function, options?: object)` | オブジェクト | イベント sf-file-upload-finished を購読し、ハンドラーにイベントを渡して要素を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `change` | `{ files: array, source: "input" \| "drop" }` | システムのファイル選択またはドロップで変更したとき。ドロップでは files と source=drop も渡します。 |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | 選択全体につき 1 回、転送対象を渡します。 |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | ファイルが一覧に追加されたとき。 |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | 一覧から外したとき。action は remove または delete。 |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | 種類・サイズ・件数・重複などの理由で受け付けなかったファイルと説明を通知します。旧名 sf-file-upload:reject の互換期限は 2026-12-01 です。 |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | 再試行。進捗は次の通知までは null。uploader があれば再送し、なければアプリが処理します。旧名 sf-file-upload:retry の互換期限は 2026-12-01 です。 |
| `sf-file-upload-begun` | `{ id: any, item: object }` | 行が process に入り転送を開始したとき。 |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | 転送中の進捗が変わったとき。total は 100。 |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | ファイルの転送完了。 |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | ファイルの転送失敗。理由と文言を含みます。 |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | 転送中の行が利用者またはアプリによって取り除かれたとき。 |
| `sf-file-upload-finished` | `{ items: array }` | 一覧のすべてのファイルが完了したとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-file-upload>`、契約 `smart.file-upload`、バージョン `1.6.5` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると初期領域を確保します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 操作を表す名前を付けたボタンです。Tab、Enter、スペースで使えます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-upload` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-upload` |

## 関連項目

- [画像入力](/ja/smart/forms/image-field/) — サムネイル付きの単一画像。
- [ファイルアップロードの CSS クラス](/ja/components/forms/file-upload/) — 静的なマークアップ。
- レシピ「[進捗付きファイルアップロード](/ja/recipes/progress/file-upload-progress/)」。
