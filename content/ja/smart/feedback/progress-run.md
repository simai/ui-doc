---
title: "タスクの進行状況"
description: "時間のかかる処理について、ステップごとの状態と時間、ログ、結果を表示します。中止・再試行・非表示の操作にも対応します。"
---

# タスクの進行状況

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

サイトの作成、更新、バックアップと復元、インポート、公開、パッケージのインストールなど、時間のかかるタスクの状況を伝えます。ステップの状態と所要時間、折りたたみ可能な出力、完了結果、中止・再試行・非表示の操作をまとめて表示します。

ステップのない単一のバーは[プログレスバー](/ja/smart/feedback/progress-bar/)、利用者自身が進める手順には[ステップ](/ja/smart/navigation/steps/)を使います。

## 使用例

例のタスクは自動で進みます。一度中止して再試行し、完了したら非表示にしてください。下のログでイベントを確認できます。

:::example {id="smart-components/progress-run/overview" label="サイトの作成" preview=sandbox log_console=true log_open=false}
:::

## マークアップ

サーバーから出力する JSON または `steps` プロパティでステップを渡します。

```html
<sf-progress-run label="暮らしの器サイトを作成" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "アドレス", "state": "done", "duration": 1200},
      {"id": "files", "title": "サイトのファイル", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "証明書", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

各ステップのフィールドは次のとおりです。

| フィールド | 必須 | 意味 |
|:---|:---|:---|
| `id` | 必須 | ホストが更新対象を特定する識別子。 |
| `title` | 必須 | 表示するステップ名。 |
| `state` | | waiting、running、done、failed、skipped。未知の値は waiting として扱います。 |
| `text` | | 見出しの下の補足。 |
| `started`, `finished` | | ステップの開始・終了時刻（ISO 8601）。 |
| `duration` | | 所要時間（ミリ秒）。未指定なら終了時刻から開始時刻を引きます。 |

所要時間は「分:秒」、1 時間以上は「時:分:秒」です。`started` を指定した実行中のステップは毎秒更新します。

`label` は見出しと領域の読み上げ名です。省略時はロシア語で「進行状況」に相当する語、それ以外では「Progress」が既定です。

ステップの更新、出力の追記、キャンセル・再試行・非表示の実行はホストが担当します。コンポーネントはサーバーのポーリングを行いません。外側のパネルや確認画面はページ側で組み立てます。

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## バリエーション

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

通常のページは `1`、狭いスライドパネルは `1/2` が適しています。ステップ名、本文、時刻、ログ、ボタンが同じ段階に揃います。

:::example {id="smart-components/progress-run/sizes" label="標準とコンパクト" preview=sandbox}
:::

## 状態

### 完了、失敗、中止

`run-state`, `result-text` • 既定値 `auto` • [属性の一覧](#属性)

既定の `run-state="auto"` では一つでも失敗したステップがあれば失敗、実行中のものがあれば実行中、すべて完了またはスキップなら完了、そのほかは待機です。`cancelled` は実際に処理を止めた後でホストが設定します。表示中の状態は `data-state` から取得できます。

`result-text` は「サイトを作成しました」や失敗理由などの最終メッセージです。指定しなければ完了・失敗・中止の状態名を使います。

:::example {id="smart-components/progress-run/states" label="完了、失敗、中止の表示" preview=sandbox}
:::

### 操作ボタン

`cancelable`, `retryable`, `hideable` • [属性の一覧](#属性)

`cancelable` は実行中に中止、`retryable` は失敗や中止の後に再試行、`hideable` は終了後に非表示のボタンを出します。冒頭の例で試せます。

:::example {id="smart-components/progress-run/buttons" label="中止・再試行・非表示" preview=sandbox}
:::

## 動作

### 出力

`output`, `output-open`, `output-label`, `file-name` • [属性の一覧](#属性)

`output` はプレーンテキストのログです。`chunk({text})` は追記、`clear()` は消去します。出力ボタンでパネルを開閉でき、失敗時などにページ側から `output-open` で開けます。末尾を見ている間は新しい行に追従し、前の行を読んでいる間は位置を保ちます。直近の 500,000 文字を保持し、超過分は先頭から行単位で取り除きます。

出力はコピーまたはダウンロードできます。ダウンロード時の `sf-progress-run-download` は `{fileName}` を含み、既定で `file-name` のテキストを保存します。完全なログを持つアプリはイベントをキャンセルして自分のファイルを渡せます。開閉は `sf-progress-run-toggle`（`{open}`）で通知します。

:::example {id="smart-components/progress-run/output" label="実行ログ" preview=sandbox log_console=true log_open=false}
:::

### スクリプトからのステップ更新

`step({id, state, text, started, finished, duration})` は指定ステップの渡した項目だけを置き換えます。ホストが一覧を再設定するまで有効です。未知の ID は `{reason: "missing"}` になります。冒頭の例もこの方法で更新します。

### イベント

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `sf-progress-run-cancel` | `{}` | 実行中に中止が要求されたとき。ホストが処理を止めて cancelled または失敗状態を設定します。 |
| `sf-progress-run-retry` | `{scope, from?}` | 再試行の要求。一部失敗は scope=failed、失敗・中止は scope=all。from は失敗したステップです。ホストが処理とステップを再設定します。 |
| `sf-progress-run-close` | `{reason: 'close'}` | 終了後に非表示操作を選んだとき。キャンセルされなければホストが項目またはパネルを閉じます。 |
| `sf-progress-run-download` | `{fileName}` | 出力のダウンロード要求。キャンセルしなければ file-name でテキストを保存します。 |
| `sf-progress-run-toggle` | `{open}` | 出力パネルを開閉したとき。open は変更後の状態です。 |

## アクセシビリティ

- タスクは label を名前に持つ領域です。
- 順序付きリストの各ステップは名前と状態を文字でも示し、実行中のステップを現在位置としてマークします。
- タスクの終了時に結果を読み上げます。ステップの更新を逐一読み上げることはありません。
- 出力ボタンは展開状態を伝えます。ログ領域はキーボードでスクロールできます。
- Tab で出力ボタン、ログ、コピー、ダウンロード、各操作を順に移動し、Enter またはスペースで実行します。自動でフォーカスは取りません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `look` | 文字列 | `full` | `full`, `row`, `notice` | full は状態・進捗・残り時間・件数・エラー・ステップ・ログと操作を備えたカードです。row は表のタスク名セルと併用する 1 行表示で、進行中は割合と残り時間、停止後は状態とアイコン操作を表示します。notice は画面隅のパネル向けで、進捗リング、名前、数値、展開ボタンを含みます。データは共通で、切り替えはアプリ側が行います。旧 compact は 2027-01-01 まで row として扱われ、SF.deprecations に記録されます。 |
| `label` | 文字列 | 空 | — | 利用者が理解できるタスク名。見出しと領域の読み上げ名に使います。省略時は進行状況を示す既定の名前です。 |
| `heading-level` | 文字列 | `3` | `1`, `2`, `3`, `4`, `5`, `6` | 見出しの意味上のレベル（h1～h6）。見た目はサイズ段階に合った太字です。 |
| `caption` | 文字列 | 空 | — | 開始場所や時刻など、タイトルの下に出すプレーンテキスト。 |
| `value` | 数値 | — | 0 以上 | total と同じ単位の完了量。全体量が分かれば件数と進捗率を表示します。 |
| `total` | 数値 | — | 0 以上 | 全体量。未指定または 0 なら、実行中・一時停止中は全体量不明として表示し、判明時に同じバーを割合表示に切り替えます。 |
| `unit` | 文字列 | 空 | — | 件数の単位。語形が変わる言語では縦棒で区切り、ページ言語の複数形カテゴリーの順に指定します。日本語では「件」のように一つの形で指定できます。 |
| `remaining` | 数値 | — | 0 以上 | 残り時間（ミリ秒）。未指定なら value の増加速度を約 5 秒観測して推定し、切り上げて表示します。 |
| `started-at` | 文字列 | 空 | — | ISO 8601 の開始日時。全体量が不明な間の経過時間と完了後の所要時間に使います。未指定なら最初に実行中と判定した時刻を使います。 |
| `finished-at` | 文字列 | 空 | — | ISO 8601 の完了日時。サーバーが出力する完了表示では開始時刻との差が所要時間になります。 |
| `run-state` | 文字列 | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | auto はステップから失敗、実行中、完了、待機を判定します。ステップなしで total があれば value の到達で完了です。エラー数が正なら完了は partial。paused は再開可能な一時停止、partial は一部エラーで完了した警告表示、cancelled は中止を示す中立色です。 |
| `result-text` | 文字列 | 空 | — | 完了後の説明。成功なら成果、失敗なら原因、一部失敗なら次の操作を具体的に伝えます。省略時は状態名です。 |
| `errors-total` | 数値 | — | 0 以上 | エラー総数。表示件数を超える分は report のリンクにまとめ、0 より大きければ自動判定の完了状態を partial にします。 |
| `output` | 文字列 | 空 | — | 等幅で表示するプレーンテキストの出力。サーバーが最初の値を指定し、chunk で追記します。マークアップとしては解釈しません。 |
| `output-label` | 文字列 | — | — | 出力パネルの開閉ボタンの名前。 |
| `file-name` | 文字列 | `output.txt` | — | ログをダウンロードするときのファイル名。 |
| `cancelable` | 真偽値 | 偽 | — | 実行中に中止ボタンを表示し、sf-progress-run-cancel を通知します。 |
| `pausable` | 真偽値 | 偽 | — | 実行中は一時停止、停止中は再開を表示し、pause または resume を通知します。実際に停止できる処理で使います。 |
| `retryable` | 真偽値 | 偽 | — | 失敗・中止・一部失敗の後に再試行を表示します。一部失敗なら scope=failed、失敗時は scope=all と失敗したステップの from を渡せます。 |
| `hideable` | 真偽値 | 偽 | — | 終了後に非表示ボタンを出し、sf-progress-run-close を送ります。 |
| `minimizable` | 真偽値 | 偽 | — | full の最小化ボタンで minimize を送り、アプリが画面隅の notice 表示に切り替えます。 |
| `size` | 文字列 | `1` | `1/2`, `1` | ステップ名、本文、時刻、出力、ステップの高さのサイズ段階。狭いパネルには 1/2 を使えます。 |
| `output-open` | 真偽値 | 偽 | — | 出力パネルを開きます。利用者が開閉でき、失敗時などにアプリからも開けます。末尾を見ているときだけ新しい行に追従します。 |
| `steps` | リスト | `[]` | — | 順番に並べたステップ。id、title、state と、必要に応じて text、value、total、unit、log、started、finished、duration を含みます。 |
| `counters` | リスト | `[]` | — | 集計値を {id, label, value, status?, zero?} で指定します。数値をラベル内に入れる場合は {n} を使い、複数形は縦棒で区切ります。0 の項目は通常非表示ですが、完了後のエラーなしは zero の文言を補助色で表示できます。エラーがある場合だけ強調し、数値から report を要求できます。 |
| `errors` | リスト | `[]` | — | エラーごとの場所、対象、説明を {where?, key?, text} で渡します。最初の 5 件を結果に表示し、総数は errors-total に設定します。 |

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
| `chunk(args: object\|string)` | オブジェクト | 出力へ追記します。chunk(text) は chunk({text}) の短縮形です。step を指定するとそのステップのログに追加します。 |
| `clear()` | オブジェクト | 再実行時などに全体の出力を空にします。 |
| `step(args: object)` | オブジェクト | id で指定したステップの state、text、value、total、started、finished、duration などを更新します。該当しなければ reason: missing を返します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生時点 |
|:---|:---|:---|
| `sf-progress-run-cancel` | 空のオブジェクト | 実行中に中止が要求されたとき。ホストが処理を止めて cancelled または失敗状態を設定します。 |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | 再試行の要求。一部失敗は scope=failed、失敗・中止は scope=all。from は失敗したステップです。ホストが処理とステップを再設定します。 |
| `sf-progress-run-close` | `{ reason: any }` | 終了後に非表示操作を選んだとき。キャンセルされなければホストが項目またはパネルを閉じます。 |
| `sf-progress-run-download` | `{ fileName: string }` | 出力のダウンロード要求。キャンセルしなければ file-name でテキストを保存します。 |
| `sf-progress-run-toggle` | `{ open: boolean }` | 出力パネルを開閉したとき。open は変更後の状態です。 |
| `sf-progress-run-pause` | 空のオブジェクト | 一時停止の要求。アプリが実行を一時停止し、paused を設定します。 |
| `sf-progress-run-resume` | 空のオブジェクト | 再開の要求。アプリが処理を再開して running を設定します。 |
| `sf-progress-run-minimize` | 空のオブジェクト | full の最小化要求。アプリが画面隅に通知形式を表示します。 |
| `sf-progress-run-expand` | 空のオブジェクト | 通知形式の展開要求。アプリが元の位置かパネルで full を表示します。 |
| `sf-progress-run-report` | 空のオブジェクト | エラー件数または残りのエラーのリンクを選んだとき。既定では結果のエラー一覧へ移動します。アプリがキャンセルして完全なレポートを渡せます。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-progress-run>`、契約 `smart.progress-run`、バージョン `1.6.1` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 名前付きの領域です。Tab でエラーへのリンク、ステップ別ログ、出力の開閉、ログ、コピー、ダウンロード、操作を移動します。Enter またはスペースでボタンを実行し、Enter でリンクを開きます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-run` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-run` |

## 関連項目

- [プログレスバー](/ja/smart/feedback/progress-bar/) — 単一の進捗バー。
- [ステップ](/ja/smart/navigation/steps/) — 利用者が進める手順。
- [コピーボタン](/ja/smart/actions/copy-button/) — 単体で使うコピー操作。
- レシピ（英語）：[長時間の処理](/ja/recipes/progress/long-job/)、[進捗付きファイルアップロード](/ja/recipes/progress/file-upload-progress/)。
