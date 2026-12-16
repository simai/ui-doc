---
title: "トースト"
description: "作業を中断せずに、画面に重ねた短いメッセージで操作結果を知らせます。"
---

# トースト

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

「変更を保存しました」「ファイルを削除しました — 元に戻す」のように、利用者の操作に対する短い結果を画面の隅に表示します。表示時間を指定すると自動で閉じます。

問題が解決するまでページやセクション内に残す場合は[アラート](/ja/smart/feedback/alert/)、製品全体の状態をヘッダーの上に出す場合は[通知バー](/ja/smart/feedback/alert-bar/)を使います。次に進むために判断が必要な場合は確認ダイアログが適しています。

[トーストの CSS クラス](/ja/components/feedback/toast/)では、Smart 要素を使わない表示とページの通知領域 `SF.notify` を説明しています。

## 使用例

:::example {id="smart-components/toast/overview" label="操作結果の通知"}
:::

## マークアップ

結果を示す見出しを付け、必要に応じて説明、アイコン、アクションを追加します。

```html
<sf-toast status="success" icon="check_circle" heading="変更を保存しました"
  supporting-text="プロジェクトのメンバーが新しいバージョンを利用できます。"></sf-toast>
```

`heading` は短い結果、`supporting-text` は通常の本文サイズの補足、`icon` は装飾アイコンです。

## バリエーション

### ステータス

`status` • 既定値は `neutral` • [属性の一覧](#属性)

`neutral`、`info`、`success`、`warning`、`error` の共通語彙から、通知の意味に合う状態を選びます。アイコンは自動で追加されないため、必要なら `icon` に指定します。

:::example {id="smart-components/toast/status" label="トーストのステータス"}
:::

## 動作

### 表示時間

既定では手動で閉じるまで表示します。`duration` にミリ秒を指定すると、ポインターまたはフォーカスが内部にある間はカウントダウンを一時停止します。アクション付きの通知では、利用者が操作する時間を確保できるよう `duration` を省略してください。

```html
<sf-toast status="success" heading="リンクをコピーしました" duration="5000" role="status"></sf-toast>
```

### アクションと閉じる操作

`action-text`、`action`、`actions-layout`、`closable` • [属性の一覧](#属性)

`action-text` は操作ボタンのラベル、`action` はイベントで受け取る識別子です。ボタンは状態色に合わせた淡い背景で表示します。削除など取り消しにくい操作はダイアログで確認し、トーストには「元に戻す」などの操作を置きます。

操作が一つなら、幅が 20rem を超えるとボタンをテキストと同じ行に置き、それより狭いと下に移します。`actions-layout="under"` は常に下に配置します。`secondary-action-text` で 2 個目を追加した場合も、両方を本文の下に置きます。

本文内のリンクは「詳しく見る」などのヘルプへのリンク一つにとどめ、ほかの操作にはボタンを使います。

:::example {id="smart-components/toast/actions" label="本文の横または下に置くアクション" log="sf-toast-action sf-toast-close" log_open=false}
:::

ボタンを押すと `sf-toast-action` の `detail.action` に操作名が入ります。閉じると `sf-toast-close` を発行して要素を取り除きます。実際の業務処理はアプリケーションが行います。

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('通知を閉じました'));
```

次の例は、通知が表示されている間に「元に戻す」を押すと削除したファイルを一覧へ戻します。

:::example {id="smart-components/toast/undo" label="ファイルの削除を取り消す" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"` は閉じるボタンを隠します。その場合はタイマーまたはメソッド `close()` で閉じられます。

### 配置

操作結果の表示には [`SF.notify`](/ja/guide/functions/actions/notify/) を使えます。ページには一つの通知領域があり、開いているモーダルの上に表示されます。位置や通知の一覧をアプリ側で管理する場合は、独自のコンテナに `<sf-toast>` を置きます。

トースト一つが扱うのはメッセージ一つです。位置、並び順、同時に表示する個数はコンテナが決めます。画面隅の固定列なら `fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2` を使えます。`append()` で通知を追加し、閉じる操作または `duration` の終了時に通知が取り除かれます。

次の例では高さ 12rem の枠を画面に見立てています。`contain: layout` により固定コンテナの基準をその枠にして、枠の隅に通知を置きます。通常のページでウィンドウの隅に置くなら、このラッパーは不要です。

:::example {id="smart-components/toast/container" label="通知コンテナの配置"}
:::

独自コンテナの `z-9` は開いているモーダルより下のレイヤーです。モーダル内の操作結果を独自コンテナで表示する場合は、モーダルの `close()` の後に通知します。`SF.notify` の領域はモーダルより上なので、開いたままでも通知できます。

## アクセシビリティ

- 動的に挿入する通知にはライブリージョンが必要です。初期表示からページに `role="status"` のコンテナを置き、そこへトーストを挿入する方法が確実です。この場合、個々の通知にロールは不要です。テキストと同時にライブリージョンを追加すると読み上げない環境があります。永続コンテナがない場合は通常の結果に `role="status"`、緊急のエラーに `role="alert"` を付けます。初期表示から見えているメッセージには必要ありません。
- 閉じるボタンはページ言語の名前を持ち、必要に応じて `close-label` で上書きできます。
- 必須の操作や見逃せない情報を自動で消える通知に置かないでください。フォーカスやポインターがある間はタイマーが止まりますが、利用者が通知に到達するまで待つわけではありません。
- 操作ボタンと閉じるボタンは通常の `Tab` 順序に従うネイティブボタンです。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `status` | 文字列 | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | 意味に応じた色。たとえば `success` または `error`。旧値 `default` は `neutral`、`primary` は `info` と同じです。 |
| `icon` | 文字列 | 空 | — | 任意の装飾アイコン名。 |
| `heading` | 文字列 | 空 | — | 結果を伝える見出し。 |
| `supporting-text` | 文字列 | 空 | — | 通常の本文サイズで表示する短い補足説明。 |
| `action-text` | 文字列 | 空 | — | 最初の任意アクションのラベル。通常はボタンです。2 個目の操作がなく `action-href` がある場合はリンクになります。 |
| `action` | 文字列 | `action` | — | `sf-toast-action` で通知する主要アクションの識別子。 |
| `action-href` | 文字列 | 空 | — | 「開く」「詳細を見る」など移動操作が一つだけの場合の URL。`<a>` がボタンのクラスで描画され、通常のリンクとして移動し、`sf-toast-action` でも通知します。 |
| `secondary-action-text` | 文字列 | 空 | — | 2 個目の操作のラベル。指定時は両方をテキストの下にボタンとして置き、`action-href` は無効になります。 |
| `secondary-action` | 文字列 | `secondary` | — | `sf-toast-action` で通知する副次アクションの識別子。 |
| `actions-layout` | 文字列 | `auto` | `auto`, `under` | `auto` は幅に余裕があれば本文の横、狭くなれば下に置きます。`under` は説明が長い場合などに常に下に配置します。不明な値は `auto` として扱います。 |
| `closable` | 真偽値 | 真 | — | アクセシブルな名前を持つ閉じるボタンを表示します。 |
| `close-label` | 文字列 | — | — | 閉じる操作のアクセシブルな名前。空ならページの言語の既定名を使います（英語では “Close message”）。 |
| `duration` | 数値 | `0` | 0 以上 | 表示時間をミリ秒で指定します。0 は手動で閉じるまで表示します。 |
| `role` | 文字列 | 空 | 空、`status`, `alert` | 動的に挿入されるフィードバック用のライブリージョンのロールです。 |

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
| `close()` | オブジェクト | `dismiss` と同じ閉じる操作です。`sf-toast-close` を発行して通知を取り除きます。 |
| `show(args?: object\|string)` | オブジェクト | トーストを表示するアクション。 |
| `setState(nextState: object)` | オブジェクト | 各キーを kebab-case 属性に変換します。`false`、`null`、`undefined`、空の値は削除、`true` は空属性、そのほかは文字列にして設定します。 |
| `onAction(handler: function, options?: object\|boolean)` | オブジェクト | `sf-toast-action` に `(action, detail, event)` を受け取るハンドラーを登録します。関数以外は無視します。 |
| `onClose(handler: function, options?: object\|boolean)` | オブジェクト | `sf-toast-close` に `(detail, event)` を受け取るハンドラーを登録します。関数以外は無視します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-toast-action` | `{ action: string }` | 任意の有効なアクションが実行されたときに一度発行します。 |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | コードからの要求で閉じる前に一度発行します。 |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | トーストが閉じたとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-toast>`、契約 `smart.toast`、バージョン `1.4.10` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ステータスメッセージとして読み上げられます。名前は自動で設定され、ボタンには `Tab` で移動できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/toast` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-toast` |

## 関連項目

- [トーストの CSS クラス](/ja/components/feedback/toast/) — Smart 要素を使わない表示。
- [アラート](/ja/smart/feedback/alert/) — ページの中に残るメッセージ。
- 実装例：[購入手続き](/ja/recipes/edit/checkout/)、[削除](/ja/recipes/remove/delete/)、[設定フォーム](/ja/recipes/edit/settings-form/)
