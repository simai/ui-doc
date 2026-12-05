---
title: "操作の確認"
description: "操作する場所で結果を説明して確認を求め、処理中、結果、回答期限を表示します。"
---

# 操作の確認

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

ファイルの行で削除を確認したり、参加者の除外や表示のリセットを尋ねたりできます。質問と二つの回答、処理中の表示、操作結果を示します。実際の処理を実行するのはページ側です。

## 使用例

ファイルの行でごみ箱を押すと、その場所に質問が表示されます。削除を選ぶとページの処理を待って結果を表示し、行が消えます。キャンセルを選ぶと元の行に戻ります。ファイルを戻すボタンで最初から試せます。ログには各操作が表示されます。

:::example {id="smart-components/confirm/overview" label="ファイルの削除" preview=sandbox log_console=true log_open=false}
:::

ページ側から行に置く確認の例です。

```html
<sf-confirm question="見積書.xlsx を削除しますか？ すべての参加者がこのファイルを利用できなくなります。"
            confirm-id="f-18" accept-text="削除" status="danger"></sf-confirm>
```

`question` は何が起きるかを尋ねる一文、`confirm-id` は質問を識別する名前です。この ID はすべてのイベントに含まれます。

## 適している用途

- **行や近くの項目に関する確認。** ページを覆うことなく、その場で回答できます。
- **取り消せない操作。** 参加者全員に影響する削除、送信、アクセス権の取り消しなど。
- **結果が明確な回答。** 「はい」だけでなく「削除」のように操作そのものをボタン名にします。

## 他の操作を使う場合

- **取り消せる操作**は直ちに実行し、[トースト](/ja/smart/feedback/toast/)に取り消しボタンを付けます。不要な確認を繰り返すと質問を読まずに承認しがちです。
- ページ全体の操作を止める必要があれば[モーダル](/ja/smart/overlays/modal/)を使います。
- 項目ごとに変更前後の値を示すには[変更内容の確認](/ja/smart/actions/confirm-change/)を使います。

## よくある使い方

### サーバーの応答を待って削除する

回答すると処理待ちに移ります。ページ側で結果を設定し、失敗時は質問を開き直して理由を示します。例の二つの質問で削除を試してください。

:::example {id="smart-components/confirm/server" label="サーバーが操作を拒否した場合" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = '削除できませんでした。もう一度お試しください。';
    });
});
```

sf-confirm-answer をキャンセルすると質問は開いたままになります。

## 外観

### 表示形式

`appearance` • 既定値 `inline` • [属性の一覧](#属性)

行内、枠付きカード、確認ダイアログの三つの形式があります。

| 値 | 用途 |
|:---|:---|
| `inline` | 表や一覧の行内で、行の区切り線の上に独立した枠のない薄い背景を表示します。 |
| `card` | 説明とともに独立したカードとして確認する場合。 |
| `window` | モーダルの中で、ページ全体に関わる操作を確認する場合。 |

行内では surface-container の控えめな背景と --sf-radius-2 の角丸を使います。余白は上下 --sf-space-1/2、左右 --sf-space-1、モバイルは全辺 --sf-space-1/2 です。行の区切り線はその下に残ります。

:::example {id="smart-components/confirm/card" label="説明付きのカード" preview=inline}
:::

### 確認ダイアログ

危険な操作は[モーダル](/ja/smart/overlays/modal/)に `size="question"` を指定し、中に `sf-confirm appearance="window"` を置けます。質問文はモーダルの見出しで一度だけ表示し、sf-confirm のグループ名にも使います。description と consequence を薄い背景の上に置き、options に付随する選択肢を配置します。先頭から赤い実行ボタン、控えめなキャンセルボタンの順です。開いた時点のフォーカスはキャンセルにあり、キャンセル、Escape、閉じるボタン、背景クリックで取り消して閉じます。

require を指定すると、説明領域の下に確認用の名前と入力欄が現れます。実行ボタンは押せる状態のままです。正しい名前を入力する前に押すと、入力欄へフォーカスを移して必要な文字を示します。

```html
<sf-modal modal-id="site" heading="サイト shop-example を削除しますか？" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="サイト shop-example を削除しますか？" accept-text="サイトを削除"
      consequence="サイトは復元できません。" require="shop-example">
    <p slot="description">サイトとともに 1,240 ページ、3,200 ファイルと注文データが削除されます。</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="ダイアログでの確認" preview=sandbox log_console=true log_open=false}
:::

### 危険な操作

`status` • [属性の一覧](#属性)

実行は塗りのある主要ボタン、キャンセルは背景のないボタンです。行内でもダイアログでも同じです。削除や取り消せない操作には `status="danger"` を指定して実行ボタンを赤にします。通常の確認ではプライマリー色を使います。

:::example {id="smart-components/confirm/destructive" label="通常の操作と危険な操作" preview=inline}
:::

`accept-text` と `decline-text` で回答のラベルを設定します。省略時はページの言語で確認とキャンセルを表す既定値を使います。

## 状態

### 処理待ちと結果

`state` • 既定値 `open` • [属性の一覧](#属性)

状態に応じて、回答ボタン、処理待ち、または結果だけを表示します。

:::example {id="smart-components/confirm/states" label="状態の切り替え" preview=sandbox}
:::

| 値 | 表示 |
|:---|:---|
| `open` | 質問と回答ボタン。 |
| `pending` | 選んだ回答にスピナーが付き、もう一方は無効になります。 |
| `accepted`, `declined`, `expired` | 結果のみ。 |

### 無効

`disabled` • [属性の一覧](#属性)

既に送信中などで実行を許可しない場合に使用します。実行ボタンは画面に残り、キャンセルして戻ることはできます。

:::example {id="smart-components/confirm/disabled" label="回答可能と無効" preview=inline}
:::

### 回答期限

`expires-at` • [属性の一覧](#属性)

期限を過ぎると、開いた質問が期限切れの表示に変わります。例では 10 秒以内に回答します。やり直すと新しい期限で質問が開きます。

:::example {id="smart-components/confirm/expiry" label="回答期限" preview=sandbox log_console=true log_open=false}
:::

期限は ISO 8601 で設定します。期限切れになると sf-confirm-expired を 1 回だけ発行します。

## アクセシビリティ

質問は質問文を名前とするグループです。状態を通知する領域は最初から配置し、読み上げを遮らずに状態を伝えます。

操作で回答ボタンが消えるとフォーカスは状態表示へ移ります。質問を開き直した場合は最初の回答へ戻ります。

Tab で回答へ移り、Enter またはスペースで選択します。開いている質問内の Escape はキャンセルと同じです。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `question` | 文字列 | 空 | — | 何が起きるかを一文で尋ねます。例：「報告書.pdf を削除しますか？」。省略時の読み上げ名は確認を表す既定の名前です。 |
| `state` | 文字列 | `open` | `open`、`pending`、`waiting`、`accepted`、`declined`、`expired` | `open` は回答受付中です。ボタンの操作で `pending` になり、回答を送信します。`waiting` は送信済みの回答が別の人の確認を待っている状態です。回答ボタンが非表示になり、時計アイコンの下に `waiting-text` が表示されます。アプリケーションが `waiting` を設定し、`accepted`、`declined`、`expired` のいずれかへ進めます。これら三つの状態には結果だけが表示されます。この画面で拒否するとコンポーネントは非表示（`hidden`）になり、フォーカスリングとともに呼び出し元の操作要素に戻ります。戻せない場合は近くのフォーカス可能な要素かページ上の次の要素に移ります。この画面で回答せずにアプリケーションが直接 `declined` を設定した場合は表示されたままです。 |
| `expires-at` | 文字列 | 空 | — | 回答期限（ISO 8601、例：2026-12-01T18:00）。期限を過ぎると sf-confirm-expired を 1 回発行します。 |
| `confirm-id` | 文字列 | 空 | — | アプリ側の質問 ID。行やレコードの識別子を指定でき、各イベントに含まれます。 |
| `disabled` | 真偽値 | 偽 | — | 実行ボタンを無効にします。キャンセル、Escape、ダイアログを閉じる操作は使えるので、利用者はいつでも退出できます。 |
| `status` | 文字列 | 空 | 空、`danger` | danger は削除または取り消せない操作を表します。実行ボタンは赤い塗り、キャンセルは控えめな外観です。 |
| `appearance` | 文字列 | `inline` | `inline`, `card`, `window` | inline は行内に枠なしの薄い背景と角丸を置きます。card は枠と余白のある独立したカードです。window は sf-modal size="question" の中でモーダルの見出しを質問に使い、二重表示を避けます。単独では段階 4 の太字の質問を説明領域の上に表示します。説明、重要な結果、追加オプション、必要な文字列の入力、回答ボタンの順に配置し、危険な操作の実行ボタンを最初に置きます。 |
| `consequence` | 文字列 | 空 | — | window で、結果を端的に説明する一文（例：「サイトは復元できません」）を説明領域の最後にやや太めで表示します。危険性は本文とボタンで伝えます。 |
| `require` | 文字列 | 空 | — | window で入力を求める確認用の名前。名前はクリックで全体をコピーでき、貼り付けも可能です。一致前に実行するか入力欄で Enter を押すと、欄にフォーカスを移して必要な内容を示します。 |
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 両方のボタンに適用するサイズ段階。既定は入力欄と同じ 1 です。コンパクト密度では自動で 1 段階小さくなります。 |
| `accept-text` | 文字列 | — | — | 実行ボタンの名前。省略時はページの言語で確認を表すテキストです。 |
| `decline-text` | 文字列 | — | — | キャンセルボタンの名前。省略時はページの言語の既定値を使います。 |
| `waiting-text` | 文字列 | — | — | `waiting` のとき、質問に対する別の人の確認を待っていることを伝えるテキストです。空の場合はページの言語で「確認待ち」を表示します。 |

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
| `open()` | オブジェクト | 再度質問を開き、回答できるようにします。呼び出し元は回答または期限切れで {accepted, reason, value} を受け取ります。 |
| `answer(args: object)` | オブジェクト | answer({accepted: true}) は承認、false はキャンセル。質問が閉じている、利用できない、回答イベントが取り消されたときなどは適用されません。 |
| `confirm()` | オブジェクト | 実行ボタンと同じ承認操作。マークアップからは `data-sf-action="<id>.confirm"` を使います。 |
| `cancel()` | オブジェクト | キャンセルボタンや Escape と同じ取り消し操作。マークアップからは `data-sf-action="<id>.cancel"` を使います。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | 回答時。質問を開いたままにするにはイベントをキャンセルします。 |
| `sf-confirm-expired` | `{ id: any }` | 回答期限を過ぎたときに 1 回発行します。 |

### スロット

`<p slot="description">…</p>` のように、子要素の slot 属性で内容を指定します。

| スロット | 内容 |
|:---|:---|
| `description` | 質問の下に表示する説明。何が消え、何が残るかを示します。 |
| `options` | ダイアログで回答に伴う追加の選択肢を配置します。例：「ごみ箱を経由せず削除」。結果説明から --sf-space-2 の間隔を空けます。 |

### CSS カスタムプロパティ

以下の公開変数は名前が安定しており、要素自身または祖先に設定できます。

| 変数 | 対象 |
|:---|:---|
| `--sf-confirm-gap` | 質問、補足、回答の間隔。 |
| `--sf-confirm-inset` | カードの内側の余白。 |
| `--sf-confirm-radius` | カードの角丸。 |
| `--sf-confirm-background-color` | カードの背景色。 |
| `--sf-confirm-border-color` | カードの枠線の色。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-confirm>`、契約 `smart.confirm`、バージョン `1.6.0` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 質問文でグループに名前を付けます。Tab で回答を移動し、Enter・スペースで回答、Escape でキャンセルします。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |

## 関連項目

- [変更内容の確認](/ja/smart/actions/confirm-change/) — 各値の変更前後を表示。
- [モーダル](/ja/smart/overlays/modal/) — ページ全体の操作を止めて確認。
- レシピ（英語）：[行選択と一括操作](/ja/recipes/remove/bulk-actions/)、[削除](/ja/recipes/remove/delete/)。
