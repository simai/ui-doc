---
title: "変更の確認"
description: "変更前と変更後を示し、承認または却下の回答を受け付けます。回答期限と結果も表示できます。"
---

# 変更の確認

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

準備済みの変更を確認するためのカードです。項目ごとに現在の値と変更後の値を並べ、承認は塗りつぶしの主ボタン、却下は控えめなボタンで示します。その下に回答期限を表示し、回答後は結果だけが残ります。アシスタントの提案、共同作業者の修正、インポート内容の保存前確認などに使えます。ボタンを押すとイベントが発生し、実際に変更を適用するのはアプリケーションです。

行内で削除の可否を問う場合など、変更前後の比較が要らないときは[確認](/ja/smart/actions/confirm/)を使います。

## サンプル

:::example {id="smart-components/change-confirm/overview" label="セクション名の変更前と変更後"}
:::

## マークアップ

- `heading` は変更内容を示す見出しです。省略時は変更内容を尋ねる既定の見出しが表示されます。`heading-level` はカードを置く位置に合わせて選びます。
- `changes` は `{label, before, after}` の一覧です。属性には JSON、プロパティには配列を渡します。両方ある場合はプロパティが優先されます。値は文字列として表示し、空であれば空であることを示す語を使います。
- `change-id` はアプリケーション内の変更識別子で、各イベントに含まれます。
- `description` スロットは見出しの下に説明を置く領域です。コードや提案者を表示できます。

## バリエーション

### 値を表示しない場合

削除などで比較する値がない場合は見出しと回答ボタンだけを表示します。`accept-text` と `decline-text` で回答の文言を変更できます。

:::example {id="smart-components/change-confirm/no-values" label="削除の見出しと二つの回答"}
:::

### 取り消せない変更

`status` • [属性](#属性)

承認を主ボタン、却下を控えめなボタンとして表示します。削除や元に戻せない変更には `status="danger"` を指定し、承認ボタンを赤の塗りつぶしにします。回答前はボタンの下に期限を、回答後は結果を表示します。

:::example {id="smart-components/change-confirm/danger" label="通常の変更と取り消せない変更"}
:::

## 状態

### 送信中と操作の無効化

回答を押すと `pending` に切り替わります。二重送信を防ぐため回答ボタンを隠し、ステータス行で進行状況を伝えます。`disabled` は別の送信が進行中などの理由で確定を一時的に無効にする設定で、ボタン自体は表示されます。

:::example {id="smart-components/change-confirm/state-pending" label="回答の送信中と操作の無効化"}
:::

### 結果

アプリケーションは回答に応じて `state` を `accepted` または `declined` に設定します。送信できなかったときは `open` に戻してください。`expires-at` を過ぎた開いたカードは `expired` として表示し、`sf-confirm-change-expired` を一度送信します。

:::example {id="smart-components/change-confirm/state-outcome" label="承認、却下、期限切れ"}
:::

## 用途

### 回答を受け取る

`sf-confirm-change-answer` は `{id, accepted}` を渡します。`id` は `change-id`、`accepted` は承認なら `true`、却下なら `false` です。アプリケーションが変更を適用または却下し、結果を設定します。`preventDefault()` でイベントをキャンセルするとカードは開いたままです。`answer({accepted: true})` と `answer({accepted: false})` はボタンと同じ回答をコードから送ります。

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## アクセシビリティ

- カードは見出しを名前とする領域です。変更は説明リストとして読み上げられ、たとえば「名前：変更前はニュース、変更後はイベント」のように前後を区別できます。
- 二つの回答はネイティブボタンで、Tab、Enter、スペースキーで操作できます。
- ステータス行は穏やかに読み上げるライブ領域です。回答ボタンが消えたときはそこへフォーカスを移し、アプリケーションがイベントをキャンセルした場合は最初の回答ボタンに戻します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `heading` | 文字列 | 空 | — | 何を変更するかを示す見出し。省略時は既定の見出しになります。 |
| `heading-level` | 文字列 | `3` | `2`、`3`、`4`、`5`、`6` | ページ内の見出しレベル。 |
| `state` | 文字列 | `open` | `open`、`pending`、`waiting`、`accepted`、`declined`、`expired` | `open` は回答受付中です。ボタンの操作で `pending` になり、回答を送信します。`waiting` は送信済みの回答が別の人の確認を待っている状態です。回答ボタンが非表示になり、時計アイコンの下に `waiting-text` が表示されます。アプリケーションが `waiting` を設定し、`accepted`、`declined`、`expired` のいずれかへ進めます。これら三つの状態には結果だけが表示されます。この画面で拒否するとコンポーネントは非表示（`hidden`）になり、フォーカスリングとともに呼び出し元の操作要素に戻ります。戻せない場合は近くのフォーカス可能な要素かページ上の次の要素に移ります。この画面で回答せずにアプリケーションが直接 `declined` を設定した場合は表示されたままです。 |
| `expires-at` | 文字列 | 空 | — | ISO 8601 の回答期限。期限前は sf-time が期限を表示し、ツールチップには正確な日時とタイムゾーンが表示されます。期限を過ぎた開いたカードは期限切れとして扱い、`sf-confirm-change-expired` を通知します。 |
| `change-id` | 文字列 | 空 | — | すべてのイベントで返す変更識別子。 |
| `disabled` | 真偽値 | 無効 | — | 確定操作を無効にして表示します。却下、Escape、ウィンドウを閉じる操作は利用でき、いつでも離脱できます。 |
| `status` | 文字列 | 空 | 空、`danger` | 承認が何を意味するかを示します。danger は削除などの不可逆な操作を赤い主ボタンで示し、既定では primary 色の主ボタンになります。却下ボタンはどちらも控えめな表示です。 |
| `accept-text` | 文字列 | — | — | 承認ボタンのラベル。空ならページの言語の既定ラベル。 |
| `decline-text` | 文字列 | — | — | 却下ボタンのラベル。空ならページの言語の既定ラベル。 |
| `waiting-text` | 文字列 | — | — | `waiting` のとき、変更内容に対する別の人の確認を待っていることを伝えるテキストです。空の場合はページの言語で「確認待ち」を表示します。 |
| `changes` | オブジェクト配列 | `[]` | — | マークアップからは JSON で渡します。スクリプトから設定したプロパティが優先されます。 |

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
| `open()` | オブジェクト | 再度回答できるようにします。組み合わせたコンポーネントが質問した場合は、回答または期限切れ時に `{accepted, reason, value}` を受け取ります。 |
| `answer(args: object)` | オブジェクト | ユーザーの回答と同様に処理します。`accepted` が true なら承認、false なら却下。カードが閉じている、無効、または回答イベントがキャンセルされた場合は受理されません。 |
| `confirm()` | オブジェクト | 承認ボタンと同じ操作です。マークアップでは `data-sf-action="<id>.confirm"` を使います。 |
| `cancel()` | オブジェクト | 却下ボタンと同じ操作です。 |

### イベント

イベントは要素自身から発生し、バブリングします。[共通の用語集](/ja/guide/smart-components/names/)と[コンポーネントモデルの基本インターフェース](/ja/guide/smart-components/model/#基本インターフェース)も参照してください。

| イベント | `detail` | 発生するタイミング |
|:---|:---|:---|
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | ユーザーが回答したとき。キャンセルするとカードを開いたままにできます。 |
| `sf-confirm-change-expired` | `{ id: any }` | 開いたカードが期限を過ぎたとき。設定した期限ごとに一度だけ発生します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-confirm-change>`、契約 `smart.confirm-change`、バージョン `1.11.0` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。ポートを通じてアプリケーションと接続すると動作します。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前が自動設定されたページの領域として読み上げられます。Tab、Enter、スペースキーで操作できます。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
