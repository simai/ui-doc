---
title: "ファイルのプレビュー"
description: "選択または添付したファイルを、名前、サイズ、サムネイル、ダウンロード・削除ボタン付きの行で表示します。"
---

# ファイルのプレビュー

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.6]{variant=outline scheme=on-surface size=1/2}

選択済みまたは添付済みのファイル 1 件を、アイコンまたはサムネイル、ファイル名、サイズ、ダウンロード・削除ボタンとともに表示します。ファイルの選択と送信には[ファイルアップロード](/ja/smart/forms/file-upload/)を使います。

この要素は[ファイルプレビューの CSS クラス](/ja/components/content/file-preview/)でマークアップを組み立てます。JavaScript を使わずに静的に表示する場合も同じクラスを使えます。

## 使用例

:::example {id="smart-components/file-preview/overview" label="ファイル一覧" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## マークアップ

行に表示するファイル名とサイズを渡します。

```html
<sf-file-preview file-name="四半期報告書.pdf" file-size="1.2 MB"></sf-file-preview>
```

`file-name` は表示名、`file-size` はサイズです。「1.2 MB」のような文字列はそのまま表示し、バイト数を渡すとコンポーネントが整形します。`href` にはダウンロード先を指定します。行頭には `icon` で指定したアイコン（判定できないときは `description`）、またはサムネイルが表示されます。

## バリエーション

### サムネイル

`kind`、`mime-type`、`image-url` • [属性の一覧](#属性)

`kind` で行頭の表示を選びます。

- `auto` — `mime-type` が `image/` で始まるか、URL またはファイル名（`image-url`、`href`、名前の順）が画像の拡張子で終わる場合はサムネイル、それ以外はアイコンを表示します。
- `image` — 常に `image-url` の画像を表示します。省略時は `href` を使います。
- `icon` — 常にアイコンを表示します。

`data:` URL やストレージの URL のように拡張子がない場合は、`kind="image"` を明示してください。

:::example {id="smart-components/file-preview/thumbnail" label="サムネイル"}
:::

### 背景

`surface` • [属性の一覧](#属性)

一覧の外にファイルを単独で置く場合は、`surface` で行に背景を付けられます。

:::example {id="smart-components/file-preview/surface" label="背景付きの行"}
:::

### 操作ボタン

`download-action`、`remove-action`、`actions` • [属性の一覧](#属性)

`download-action="false"` はダウンロード、`remove-action="false"` は削除のボタンを隠します。`actions="false"` なら両方とも隠れます。

:::example {id="smart-components/file-preview/actions" label="表示する操作を選ぶ"}
:::

### コンパクト表示

`compact` • [属性の一覧](#属性)

表のセルには `compact` が適しています。画像または拡張子を一覧の行高に収まるタイルに置き、行頭のプレビューだけを表示します。

:::example {id="smart-components/file-preview/compact" label="表のセル向けの表示"}
:::

## 状態

### 無効

`disabled` • [属性の一覧](#属性)

`disabled` は操作ボタンを無効にします。

:::example {id="smart-components/file-preview/state-disabled" label="無効なファイル"}
:::

## 動作

### ダウンロードと削除

ボタンを押すと、キャンセル可能な `sf-file-preview-download` または `sf-file-preview-detach` がバブリングします。`event.detail` の内容は次のとおりです。

| フィールド | 内容 |
|:---|:---|
| `action` | `download` または `remove`。保存済みファイルの削除では `delete`。 |
| `value` | ファイル情報。`fileName`、`fileSize`、`icon`、`href`、`type`、`mimeType`、`imageUrl`、`target` を含みます。 |

ダウンロードイベントをキャンセルせず、`href` がある場合、既定ではブラウザーが `file-name` の名前でファイルを保存します。`download="false"` の場合は `target` の指定先に開きます。省略時は同じタブです。削除イベントは要求を表します。実際の削除を確認してからアプリ側で行を取り除いてください。

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

次の例では、模擬サーバーが半秒後に削除を確認してから行を取り除きます。ダウンロードはページ側で処理し、ファイル名を表示します。

:::example {id="smart-components/file-preview/remove" label="サーバーの応答後に行を削除" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### ファイル情報

`getValue()` は `event.detail.value` と同じファイル情報を返します。

## アクセシビリティ

- ボタンがある行はファイル名を名前とするグループ（`role="group"`）です。`aria-label` でその名前を変更できます。
- 一覧では各操作がどのファイルに対するものか読み上げで区別できるようにします。`download-label` と `remove-label` には「四半期報告書.pdf をダウンロード」のように、その行のファイル名を含めてください。
- ファイルの名前は表示テキストで伝えるため、アイコンとサムネイルは装飾として扱います。
- 行の削除後は隣のファイルかファイル選択欄にフォーカスを戻してください。削除されたボタンにはフォーカスを保持できません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `file-name` | 文字列 | `File` | — | 行の見出し、アクセシブルな名前、ダウンロード時のファイル名に使います。 |
| `file-size` | 文字列 | 空 | — | サイズ。バイト数（例：2457600）はコアの書式でページの言語に合わせて表示し、読み上げ時は単位を省略しません。「12 KB」のような整形済みの文字列はそのまま表示します。 |
| `file-date` | 文字列 | 空 | — | ISO 8601 の日時、日付（例：2026-11-12）、またはタイムスタンプ。種類とサイズの後にページの言語で月日を表示し、今年以外は年も表示します。省略時は日付を表示しません。 |
| `icon` | 文字列 | `description` | — | 画像の代わりに使う Material Symbols のアイコン名。省略時は MIME タイプ、次に拡張子から PDF、表計算、プレゼンテーション、圧縮ファイルなどのアイコンを選び、判定できなければ `description` を使います。 |
| `href` | 文字列 | 空 | — | ファイルの URL。ファイル名がリンクになり、ダウンロード操作にも同じ URL を使います。省略すると名前はテキストのままで、ダウンロード先はありません。 |
| `kind` | 文字列 | `auto` | `auto`, `icon`, `image` | アイコン、画像、またはファイルに応じた自動選択。 |
| `mime-type` | 文字列 | 空 | — | MIME タイプ。`kind="auto"` の画像判定に使います。 |
| `image-url` | 文字列 | 空 | — | サーバーで生成した写真のサムネイル、PDF の先頭ページ、動画の静止画など、表示用画像の URL。PDF の描画はコンポーネントでは行いません。画像以外のファイルは画像の隅に種類を表示し、動画では再生マークと長さも表示します。画像ファイルで省略した場合は `href` を使います。 |
| `duration` | 文字列 | 空 | — | 動画の長さ。秒数の場合、84 は再生マークの横に「1:24」と表示します。整形済みテキストはそのまま表示します。 |
| `surface` | 真偽値 | 偽 | — | 行に背景を付けて単独のブロックにします。サイズ段階 3 の高さで、デスクトップは 56 px、モバイルは 52 px です。 |
| `appearance` | 文字列 | `row` | `row`, `chip`, `tile` | 表示形式。`row` は 48 px のプレビュー、最大 2 行の名前、種類・サイズ・日付、末尾の操作。`chip` はメッセージの添付用で、高さ 48 px、最大幅 `--sf-f8`（288 px）、32 px のプレビュー、1 行の名前、種類・サイズ、「×」ボタンを表示します。`tile` はメディア一覧用で、上に 4:3 の画像、下に 1 行の名前、詳細と操作を置きます。表のセルには `compact` を使います。 |
| `download` | 真偽値 | 真 | — | 既定の `true` は同じタブから `file-name` の名前で保存します。`false` は `target` にファイルを開きます。開く先を省略すると現在のタブです。 |
| `target` | 文字列 | 空 | — | ダウンロードを無効にしたときのファイルとファイル名リンクの開く先。空なら現在のタブ、`_blank` なら新しいタブになり、操作にも新規タブのアイコンが付きます。 |
| `actions` | 真偽値 | 真 | — | 行末の操作ボタン全体を表示します。個別の操作は `download-action` と `remove-action` で選びます。 |
| `download-action` | 真偽値 | 真 | — | ダウンロードボタンを表示します。 |
| `remove-action` | 真偽値 | 真 | — | ファイルを外す操作を表示します。下書きやフォームの添付は「×」で直ちに外し、アプリ側の通知に取り消し操作を用意します。`stored` のファイルはごみ箱ボタンで削除前に確認します。 |
| `stored` | 真偽値 | 偽 | — | 保存済みファイルとして扱います。ごみ箱ボタンを押すと行内の `sf-confirm` がファイル名付きで確認し、承認後に `action: delete` の `detach` でアプリに削除を依頼します。省略時は「×」で添付を直ちに外します。 |
| `disabled` | 真偽値 | 偽 | — | 行を無効な外観にし、操作を受け付けなくします。 |
| `state` | 文字列 | `ready` | `ready`, `uploading`, `error` | `ready` はファイル名リンク、サイズ、ダウンロードと削除を表示します。`uploading` は名前をテキストにし、下に進捗と末尾にパーセント（`value` 省略時は不定）、`aria-busy` を表示します。取り外しは可能で、送信の中止はホストが処理します。`error` は名前の下に失敗と `error-text` をエラー色で表示し、末尾に再試行と削除を置きます。コンテナが g2 未満の場合、再試行はファイル名付きのアクセシブルな名前とツールチップを持つアイコンのみになります。 |
| `value` | 数値 | — | 0～100 | 送信済みの割合（0～100%）。省略時は進捗が不定のバーになります。 |
| `error-text` | 文字列 | 空 | — | `state="error"` でアップロードに失敗した理由を表示します。 |
| `download-label` | 文字列 | — | — | ダウンロードボタンの名前。省略時はページの言語でファイル名を含む既定のラベルを使用します。 |
| `remove-label` | 文字列 | — | — | 取り外し・削除ボタンの名前。省略時はファイル名を含む既定のラベルを使い、保存済みかどうかで動詞が変わります。 |
| `compact` | 真偽値 | 偽 | — | 行頭のアイコンのみを一覧の行高で表示します。画像または拡張子を小さなタイルに置く、表のセル向けの形式です。 |
| `aria-label` | 文字列 | 空 | — | アクセシブルな名前。既定のファイル名がない場合はページの言語に応じた名前を使い、英語では「File」です。 |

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
| `getValue()` | オブジェクト | 現在のファイルを識別する情報と表示値を返します。 |
| `setOpen()` | オブジェクト | 値にかかわらず操作は表示されたままです。 |
| `toggleOpen()` | オブジェクト | 値にかかわらず操作は表示されたままです。 |
| `onDownload()` | オブジェクト | ダウンロードイベントのハンドラーを登録します。 |
| `onRemove()` | オブジェクト | 取り外し・削除イベントのハンドラーを登録します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | ダウンロードを要求したとき。 |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | 取り外しまたは削除を要求したとき。 |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | 失敗したアップロードで再試行を選んだとき。アプリ側で再送し、状態を更新します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-file-preview>`、契約 `smart.file-preview`、バージョン `1.5.6` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中にブロック状のプレースホルダーが表示されます。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | グループとして読み上げられます。ラベルまたは `aria-label` を指定します。キーボードでは Tab、Enter、スペースを使用します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-preview` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-preview` |

## 関連項目

- [ファイルプレビューの CSS クラス](/ja/components/content/file-preview/) — 同じ行の静的なマークアップ。
- [ファイルアップロード](/ja/smart/forms/file-upload/) — ファイルの選択と送信。
