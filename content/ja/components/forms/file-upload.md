---
title: "ファイルのアップロード"
description: "1 つ以上のファイルを選択またはドラッグして追加し、アップロードの進捗を確認できます。"
profile: reference
---

# ファイルのアップロード

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

ファイルのアップロードは、システムウィンドウから1つ以上のファイルを選択またはドラッグアンドドロップで選択し、選択されたファイルの一覧と送信進捗を表示します。ファイル自体はコンポーネントが送信しません。アプリケーションが自らリクエストで送信します。

## サンプル

:::example {id="components/file-upload/overview" label="画像のロードゾーン" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです： `sf-file-upload` → サイドバー `sf-featured-icon` および `sf-file-upload-bottom` → `sf-file-upload-block` → `sf-file-upload-block-text` にリンク `sf-file-upload-link`、ヒント `sf-file-upload-text`。その直後に空のリスト `sf-file-upload-files` が続きます。

- ゾーン — `<div class="sf-file-upload">` クラスでサイズを指定。コンポーネントスクリプトは `.sf-file-upload` でゾーンを検出し、 `role="button"` と `tabindex="0"` を設定し、隠された `<input type="file">` を追加する。ゾーンをクリックすると、システムウィンドウが開く。
- `accept` および `multiple` は（または `data-accept` および `data-multiple`）システムウィンドウに転送されます。スクリプトは `accept` を確認し、ウィンドウから選択された場合やドラッグ中の場合、異なるタイプのファイルは選ばれません。
- 範囲はバイト単位でゾーンの属性を定義します。 `data-max-size` および `data-min-size` は1ファイルのサイズ、 `data-max-files` はリスト内のファイル数（ `multiple` を含む）、 `data-max-total-size` はリスト全体のサイズです。チェックに合格しなかったファイルはリストに含まれません。チェックに失敗した理由は、ゾーンごとのメッセージ `sf-file-upload-message`（ `role="status"` ）に記載され、イベント `sf-file-upload:reject` が送信されます。サーバー側でのチェックはこれで代替されません。
- ゾーンのテキストがそのアクセス可能名になります。テキストのないゾーンには `aria-label`が必要です。
- スクリプトは `sf-file-upload-files` の中に `sf-upload-progress` を生成します。各行にはファイル種別のアイコン、名前、サイズまたは状態、操作ボタンが入ります。行を手書きする代わりに `SF.FileUpload.setItems` で設定します（「JavaScript」を参照）。一覧はドロップ領域の直後または内側に置きます。ページ内の別の場所に置く場合は `data-target` にセレクターを指定します。

## バリエーション

### サイズ

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` • [リファレンス](#クラス)

3ステップ — `sf-file-upload--size-1/2`、`sf-file-upload--size-1`、`sf-file-upload--size-2`。リストの項目はゾーンのサイズを取得します: `sf-upload-progress--size-*`。フィールドの形状が同じステップを取得します。

:::example {id="components/file-upload/sizes" label="ゾーンおよびリスト項目のサイズ"}
:::

### ゾーンの構成

フルゾーン — ファイルの種類を示すヒント付きのリンクで、「またはここにドラッグしてね」という説明付き。フォームの主要な操作に適しています。緊密なレイアウトでは、単一のリンク `sf-file-upload-link` で十分です。ゾーンにドラッグして動作するので、追加の処理は不要です。

:::example {id="components/file-upload/composition" label="完全でコンパクトなゾーン"}
:::

### 1つまたは複数のファイル

`multiple` なしでは、ウィンドウが1つのファイルを選択します。ドラッグアンドドロップでファイルを落とすと、最初のファイルはドロップゾーンに渡され、他のファイルについてはそのゾーンに通知されます。`multiple` では、新しい選択はファイルリストに追加され、すでにリストに含まれているファイルは2回目には取り入れられません。システムウィンドウのキャンセルは、リストの内容を変更しません。

:::example {id="components/file-upload/selection" label="1 つと複数"}
:::

## 状態

リストアイテムの状態はJavaScriptのフィールド `state`（参照：JavaScript）で設定され、ゾーンはネイティブ属性 `disabled`またはクラスで指定されます。コンポーネントをマウスでオーバーすると表示されます。

### 選択状態

`sf-upload-progress--ready` • [リファレンス](#クラス)

選択されたファイルはまだ送信されていません。名前、サイズ、削除ボタン、進行バーは表示されていません。この状態で、アイテムは残り、アプリケーションが送信を開始し、 `process` を設定するまで表示されます。

:::example {id="components/file-upload/state-ready" label="選択されたファイル"}
:::

### 渡し

`sf-upload-progress--process` • [リファレンス](#クラス)

`sf-upload-progress--process` — ファイルが送信される際：進行バーの名前で、右側に削除ボタンを表示します。

:::example {id="components/file-upload/state-process" label="転送中です"}
:::

### 渡された

`sf-upload-progress--done` • [リファレンス](#クラス)

`sf-upload-progress--done` は送信完了を示します。ファイル名の下に「84 KB · アップロード済み」と表示し、横には成功色のチェックと削除ボタンが並びます。進捗バーは表示しません。進捗値 100 は成功を保証しないため、アプリはサーバーの応答を受けて `done` を設定します。

:::example {id="components/file-upload/state-done" label="送られたファイル"}
:::

### エラー

`sf-upload-progress--error` • [リファレンス](#クラス)

`sf-upload-progress--error` — 送信に失敗しました：タイプのサインの代わりに「読み込み失敗：原因」という名前のエラー記号が表示され、隣に削除ボタンと再試行ボタンがあります。 `sf-upload-progress-repeat`。再試行ボタンのラベルは `retryText`（デフォルトは「再試行」）です。原因を入力するフィールドは `errorMessage` です。

:::example {id="components/file-upload/state-error" label="送信エラー"}
:::

### 無効状態

ゾーンに `disabled` またはクラス `disabled` を適用すると、そのゾーンが非表示になり選択やドラッグ操作が不可になります。スクリプトはゾーンをフォーカス順序から削除し、リストのボタンを無効にします。既に選択されたファイルはアプリケーション内で失われません。

:::example {id="components/file-upload/state-disabled" label="アクセスできないゾーン"}
:::

### フォーカス

Tabキーで移動する際に、ゾーンは `:focus-visible` にフォーカスリングを付与します。例では、ゾーン上でのフォーカスは `focus-visible` クラスで表示されています。

:::example {id="components/file-upload/state-focus" label="フォーカスゾーン"}
:::

## アクセシビリティ

- ゾーン — ボタン：Enter およびスペースキーでシステムウィンドウが開きます。ゾーンのテキストは操作を表します。テキストのないゾーンについては `aria-label` を設定してください。
- ドラッグ-and-ドロップ — 追加の方法：すべてはセレクトウィンドウ経由で利用可能です。
- 削除ボタンは「削除」としてファイル名を表示し、進行バーはファイル名を指定されていない場合、そのファイル名を表示します。スクリーンリーダーはファイルを区別できます。
- ファイルの種類およびサイズについては、ゾーンのヒントに記載します。検証結果は、リストの項目にテキストで表示します。
- 選択またはエラーの通知は、例のように `aria-live="polite"` の領域に複製できます。

## JavaScript

コンポーネントはゾーン上で選択や操作についてイベントを通知します。すべてのイベントがバブルアップします。

| イベント | 適用する場面 | `detail` |
|:---|:---|:---|
| `sf-file-upload:select` | 選択または削除されたファイル | `files` — リスト内の項目、`source` (`input` または `drop`)、`multiple` |
| `sf-file-upload:file-add` | 選択された各ファイルに対して | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | 削除ボタンが押された | `item`, `index`, `items` |
| `sf-file-upload:retry` | 繰り返しボタンが押された | `item`, `index`, `items` |
| `sf-file-upload:file-error` | ポイントが `error` に移りました | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | ポイントが `done` に移りました | `item`, `index`, `items` |
| `sf-file-upload:complete` | `done` のすべての項目 | `items` |
| `sf-file-upload:reject` | ファイルが検証されず、追加されませんでした | `files` —却下 `File`, `rejected` — ファイルへの記録（`file`, `name`, `reason`: `type`, `empty`, `size`, `min-size`, `count`, `total` または `duplicate`, `message` — ゾーン下のテキスト）, `accept`, `source` |

リスト項目は、フィールド `name`、 `fileSize`（サイズテキスト）、 `progress`（0 から 100 まで）、 `state`（`ready`、`process`、`done`、`error`）、 `errorMessage`（2行目のエラーメッセージの原因）、 `retryText`（再実行ボタンのラベル）および `file`（選択された `File`）を持つオブジェクトです。削除は項目をリストから削除し、再実行はその項目を `process` に戻し、進行度を0に設定します。問い合わせはアプリケーションのキャンセルまたは再実行を実行します。

各項目ごとに `state` および `progress` を指定してください。これらがないと、マークアップは渡された値（`done`、進行度100）を前に示し、イベントはその項目を渡されたもの（`process`）と認識します。このような項目はいつでも `sf-file-upload:file-complete` を提供しません。進行度が0–100の範囲外の場合、端に切り捨てられます。非数値は0と解釈されます。

:::example {id="components/file-upload/actions" label="削除"}
:::

`SF.FileUpload` リストを管理します。`target` — そのゾーンまたはその中にある要素：

| 関数 | 効果 |
|:---|:---|
| `SF.FileUpload.getItems(target)` | リストの項目を返します |
| `SF.FileUpload.setItems(target, items)` | 項目を置き換えますかつリストを再描画します |
| `SF.FileUpload.removeItem(target, index)` | 項目を削除し、 `sf-file-upload:remove` を作成します |
| `SF.FileUpload.clear(target)` | リストをクリアします |

選択したファイルはフォームのネイティブな `FormData` に追加されません。選択後に非表示のファイル入力がクリアされるため、通常のフォーム送信にはファイルが含まれません。アプリが項目の `file` から `File` を取り出して送信します。項目は `sf-file-upload:select`／`sf-file-upload:file-add` イベントの `detail` または `SF.FileUpload.getItems(target)` から取得できます。独自のリクエストで送信し、`setItems` で一覧を更新してください。

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: 'サーバーからの応答がありません'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## クラス

**`sf-file-upload`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-file-upload` |
| 構成要素 | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| サイズ | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-upload-progress` |
| 構成要素 | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| モディファイザー | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| サイズ | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-file-upload`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-file-upload-background-color` | ホバー、フォーカス、その上にドラッグ、非アクティブ状態時の領域の塗りつぶし。 | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | 静止時の領域の境界。 | `var(--sf-outline)` |
| `--sf-file-upload-radius` | 領域の角を丸める。個々の角のハックは依然として重要です。 | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | ファイル選択ダイアログを開始する際の文字の色です。 | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | リンク後の文字の色。 | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | ファイルを保持しながらその領域に塗りつぶします。 | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | その領域の境界は、その上にファイルが保持されている間です。 | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### 内部構造

その他の変数はコンポーネントの内部接続回路です。モディファイアが値を設定し、その一部は値を読み取ります。その名前や構成は各バージョンで変更される可能性があるため、プロジェクトでは定義していません。デフォルト値はブロックの基本ルールから（`.sf-file-upload`, `.sf-upload-progress`）。その変数にはモディファイアが独自に値を設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1`: `var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-block`: `transparent` | `background-color` |
| `--sf-file-upload-block--gap` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-block`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-block-text`: `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-block-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-block-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-bottom`: `transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-bottom`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | 未設定。モディファイアによる設定例：`.sf-file-upload-label--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | 未設定。モディファイアによる設定例：`.sf-file-upload-label--size-1/3`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-link`: `var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-link`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-link`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-link`: `var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | 未設定。モディファイアによる設定例：`.sf-file-upload-message`: `var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | 未設定。モディファイアによる設定例：`.sf-file-upload-message`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | 未設定。モディファイアによる設定例：`.sf-file-upload-message`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-file-upload .sf-file-upload-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | 未設定。モディファイアによる設定例：`.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | 未設定。モディファイアによる設定例：`.sf-upload-progress--size-1`: `var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-content`: `transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | 未設定。モディファイアによる設定例：`.sf-upload-progress--size-1 .sf-upload-progress-content`: `var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-left`: `transparent` | `background-color` |
| `--sf-upload-progress-name--color` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-name`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | 未設定。モディファイアによる設定例：`.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-name`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | 未設定。モディファイアによる設定例：`.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | 未設定。モディファイアによる設定例：`.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | 未設定。モディファイアによる設定例：`.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | 未設定。モディファイアによる設定例：`.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | 未設定。モディファイアによる設定例：`.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-repeat`: `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | 未設定。モディファイアによる設定例：`.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | 未設定。モディファイアによる設定例：`.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | 未設定。モディファイアによる設定例：`.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-repeat`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | 未設定。モディファイアによる設定例：`.sf-upload-progress--ready .sf-upload-progress-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | 未設定。モディファイアによる設定例：`.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | 未設定。モディファイアによる設定例：`.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | 未設定。モディファイアによる設定例：`.sf-upload-progress .sf-upload-progress-top`: `transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | 未設定。モディファイアによる設定例：`.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`: `var(--sf-space-1/3)` | `gap` |

## 関連項目

- [プログレスバー](/ja/components/feedback/progress-bar/)
- [ファイルのアップロード — スマートコンポーネント](/ja/smart/forms/file-upload/)
