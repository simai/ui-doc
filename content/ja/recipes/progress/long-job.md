---
title: "時間のかかる処理"
description: "インポート、バックアップ、サイト作成、ビルドの進捗と残量、一時停止・中止を表示し、終了時にはエラーとレポートを含む結果を示します。"
---

# 時間のかかる処理

商品のインポート、バックアップ、サイト作成、ドキュメントのビルド、メール配信などのサーバー処理には数分から数時間かかることがあります。処理中であること、進捗、残り時間を示し、別のページから戻れるようにします。一時停止は実際に対応できる処理だけに用意します。一部失敗を成功扱いせず、最初のエラーと完全なレポートを提示します。

## 使用例

状態を選んで操作を試せます。デモはサーバーの応答を再現します。「一時停止」で処理が止まり、「折りたたむ」で画面隅のパネルに移動し、「キャンセル」で終了します。

:::example {id="recipes/long-job/overview" label="商品のインポート" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 秒単位から数時間のサーバー処理を、段階または件数で示す | 処理の詳細画面に[処理の進捗](/ja/smart/feedback/progress-run/)を表示 |
| 別のページに移動しても処理が続く | 「折りたたむ」で画面隅に移し（`look="notice"`）、終了時に処理名を含む通知を表示 |
| バックアップや配信など複数の処理を一覧表示 | セルに `look="row"` を指定し、細いバーと「62%・残り 3 分」を表示 |
| メンテナンスや更新が製品全体に影響する | 「詳細」ボタン付きの[通知バー](/ja/smart/feedback/alert-bar/)もヘッダーの上に表示 |
| 処理の総量がまだ分からない | `total` を省略し、不定のバーを表示。総量が分かったら同じバーで進捗率を表示 |

このレシピは、以下の場合には使用しないでください。
- 各ファイルのアップロード率が分かる場合は[ファイルアップロードの進捗](/ja/recipes/progress/file-upload-progress/)を使います。
- 利用者が決まった順序で操作する場合は[ステップ](/ja/smart/navigation/steps/)を使います。
- 利用者が好きな順序で作業できる場合は[初回利用時のチェックリスト](/ja/recipes/progress/onboarding-checklist/)を使います。
- 準備に数分かかっても中間結果が分からない場合は、[空の状態](/ja/recipes/progress/empty-state/)の「準備中」で案内します。
- ボタンの処理が 1～3 秒で終わる場合は、ボタン自身の `loading` で十分です。

件数が分かる場合は、パーセントだけでなく「全 M 件中 N 件」と示します。状態はカードに表示されるため、同じ情報を示すアイコンをその横に重ねる必要はありません。

## 状態

どの状態でも同じコンポーネントを使います。サーバーが最初からステップとボタンを含むカードを描画し、同じ場所で更新するため、別のローディング画面は不要です。

:::example {id="recipes/long-job/states" label="状態" preview=sandbox}
:::

オフラインでは一時停止やキャンセルの指示をサーバーに送れません。最後に取得した進捗を残し、接続を確認するよう上部に案内します。

## スマートフォンでの表示

カードは、カラムの全幅を占めます。ボタンは、一行に配置されます。携帯電話の「角」のパネルは、ほぼ全幅の画面下部にパネルとして表示されます。ファイル名はその単語の中央ではなく、完全に表示されます。例を全画面で開き、携帯電話の幅を選択してください。

:::example {id="recipes/long-job/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面ではルートに `data-sf-density="compact"` を指定し、文字、ステップ行、余白を一段小さくします。例の左が通常表示、右が同じコンポーネントのコンパクト表示です。

:::example {id="recipes/long-job/density" label="表示密度" preview=sandbox}
:::

## 文言

| 場面 | 適切な文言 | 避けたい文言 |
|:---|:---|:---|
| 見出し | 「11 月価格表.xlsx から商品をインポート」「shop.test のバックアップ」など、処理と対象を示す | 「処理」「タスク 4812」「お待ちください」 |
| 進捗 | 「12,000 商品中 4,812 件・40%」「残り約 6 分」 | 「40%」だけ、または「残り 5 分 47 秒」のような過度に細かい予測 |
| 一部に失敗 | 「18 行を読み込めませんでした。修正して失敗した行を再試行してください」 | 一部が成功しているのに「失敗」とだけ表示 |
| 失敗 | 「ディスク容量が不足しています。2 GB 空けてから再試行してください」 | 「エラー 500」「エラーが発生しました」 |
| 完了通知 | 「商品のインポートが完了しました（一部エラー）」 | 「完了」だけ |

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 見出しと補足 | [処理の進捗](/ja/smart/feedback/progress-run/) | `label` に処理名、`caption` に実行場所と時刻、`heading-level` に見出しレベルを指定 |
| バー、処理済み件数、残り時間 | [処理の進捗](/ja/smart/feedback/progress-run/) | `value`、`total`、`unit`（語形は `\|` で区切る）。`remaining` はミリ秒で指定するか、処理速度から算出 |
| 件数を一行で表示 | [処理の進捗](/ja/smart/feedback/progress-run/) | `counters` プロパティに `{id, label, value, status, zero}` を渡す |
| ステップとログ | [処理の進捗](/ja/smart/feedback/progress-run/) | `steps` を指定し、`step({id, state, value})` で状態を更新。ログ行は `chunk({text, step})` で追加 |
| 一時停止、キャンセル、折りたたみ | [処理の進捗](/ja/smart/feedback/progress-run/) | `pausable` は実際に停止できる場合だけ指定。`cancelable`、`minimizable` で他の操作を有効化 |
| 処理結果、最初のエラー、レポート | [処理の進捗](/ja/smart/feedback/progress-run/) | `run-state`、`result-text`、`errors`、`errors-total`、`retryable`、`hideable`、イベント `sf-progress-run-report` |
| 画面隅のパネル | ページ側の処理 | 端にコンテナを置いて `look="notice"` を使い、「折りたたむ」「展開」で表示を切り替える |
| 完了通知 | [`SF.notify`](/ja/guide/functions/actions/notify/) | 結果に応じた `status` を指定。成功は自動で消え、一部失敗と失敗は閉じるまで残る |

隅のパネルは、SIMAI Frameworkの一部ではなく、単にページの構成です。製品は、場所、影、そして複数のタスクをまとめることで完成します。

## アクセシビリティ

- カードは `label` を名前とする領域です。見出しは `heading-level` に対応するレベルで、ページの見出し一覧に含まれます。
- プログレスバーに処理名を付けます。一時停止中は「一時停止中」と読み上げ、総量不明の間は値を設定しません。
- 一時停止、完了、一部失敗、失敗への移行をページの `role="status"` 領域で穏やかに読み上げます。進捗率を更新のたびに読み上げる必要はありません。
- ステップのログは利用者が開いて読めるようにし、追記のたびに読み上げません。
- キーボードでは見出し→「一時停止」→「キャンセル」→「折りたたむ」→「出力」の順です。折りたたんだら、ページ側で画面隅の「展開」にフォーカスを移します。
- 状態を文字でも示します。一部失敗には警告色を使い、緑は全件成功した場合に限ります。

## 実装のポイント

:::example {id="recipes/long-job/do-dont" label="実装のポイント"}
:::

- 一部が失敗した場合は、エラー件数、最初のエラーと「失敗した項目を再試行」を表示します。緑の完了表示は使いません。
- 「一時停止」はサーバーが処理を本当に停止できるときだけ表示します。
- 処理中も他の作業に移れるようにし、パネルを隅に折りたたんだり、ページを離れて戻ったりできるようにします。

## AI 向けコピー

完全にブロックをコピーしてください。このブロックには、それを組み立てるための動きのルールと規則が含まれています。

```html
<!-- SIMAI Framework レシピ「時間のかかる処理」。リリース ui-1ed6b6c9a040。
実装のルール：
1. サーバー処理の画面には sf-progress-run を置く。label には利用者に伝わる処理名、caption には対象と実行時刻を記す。
2. value と total は処理単位の値。unit には語形を「|」で区切って指定する。remaining はミリ秒で指定するか、速度から算出する。総量が未確定なら total を省略し、確定後に同じバーで割合を示す。
3. steps は {id, title, state} の配列。state は waiting、running、done、failed、skipped のいずれか。個別更新には step({id, state, value}) を使う。
4. pausable はサーバーが一時停止に対応するときだけ指定する。必要に応じて cancelable、minimizable を指定する。sf-progress-run-pause、-resume、-cancel は要求を伝えるイベントで、run-state はページ側で変更する。
5. 終了状態には done、partial、failed、cancelled を使う。一部失敗は partial とし、errors に最初の 5 件、errors-total に総件数を渡し、retryable を設定する。
6. sf-progress-run-minimize を受けたら画面隅のパネルに look="notice" で表示する。sf-progress-run-expand で元に戻す。パネルの配置はページ側で行う。
7. 別のページに移動した後で終了したら、SF.notify で処理名と結果を伝える。成功通知は自動で閉じ、一部失敗とエラーは利用者が閉じるまで残す。
8. 状態の変化はページの role="status" で読み上げる。管理画面では data-sf-density="compact" を指定する。 -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="プラスからの輸入品_11月.xlsx」" caption="カタログ「電子」 · 発射された 14:02"
    value="4812" total="12000" unit="商品|商品|商品" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "ファイルの読み方", "state": "done", "duration": 8200},
        {"id": "write", "title": "商品記録", "state": "running"},
        {"id": "images", "title": "絵画", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "追加", "value": 3610},
        {"id": "updated", "label": "更新されました", "value": 1202},
        {"id": "errors", "label": "{n} ミス|{n} ミス|{n} ミス", "value": 0, "status": "error", "zero": "間違いなし"}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = '輸入休憩'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // ページは、そのパネルに角に移動します。
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| Larena 管理画面 | 輸入商品、バックアップ、更新 |
| Docara | ドキュメンタリーの収集 |
| メール シマイ Pro | 送信 |
| サーバーパネル | サイト作成 |

## 留意点

角のパネルは、SIMAI Frameworkの個別部分ではなく、ページの組み合わせです。

## 関連項目

- [処理の進捗](/ja/smart/feedback/progress-run/) — コンポーネントの設定一覧。
- [ファイルアップロードの進捗](/ja/recipes/progress/file-upload-progress/) — ファイルをアップロードする場合。
- [初回利用時のチェックリスト](/ja/recipes/progress/onboarding-checklist/) — 利用者が任意の順序で進める作業。
- [ヘッダー上の通知バー](/ja/smart/feedback/alert-bar/) — 処理が製品全体に影響する場合。
