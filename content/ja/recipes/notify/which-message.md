---
title: "メッセージの使い分け"
description: "通知バー、ページ内の通知、トースト、通知センター、確認ダイアログから、発生した事象に適した表示先を選びます。"
---

# メッセージの使い分け

メッセージは「何が起きたか、どうすればよいか」に答えます。対象が製品全体か、現在のページか、直前の操作か、履歴か、利用者の判断かに応じて表示先を選びます。フォームの保存エラーを全画面共通のバーに出すと重大さを誤解させ、ディスク容量の枯渇をトーストで知らせると見逃されます。

## 使用例

選択してください。状況を提示します。例から適切な場所が分かります。「記録保存」と「接続エラー」が表示されると、そのメッセージがウィンドウの隅に表示されます。

:::example {id="recipes/which-message/overview" label="何が起こったのですか" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## 適した場面

| 何が起こったのですか | 場所 | コンポーネント | 出る |
|:---|:---|:---|:---|
| ディスク容量、ライセンス、サイト停止などの製品全体の状態 | ヘッダーの上 | [システム通知バー](/ja/smart/feedback/alert-bar/) | 原因が解消するまで表示。エラーは折りたたみのみ |
| 読み取り専用、絞り込み、アクセス制限などのページの状態 | ページまたはセクションの先頭 | [アラート](/ja/smart/feedback/alert/) | 原因が解消したら消える |
| 保存成功、送信成功、通信失敗などの操作結果 | 画面の隅に重ねて表示 | [`SF.notify`](/ja/guide/functions/actions/notify/) → [トースト](/ja/smart/feedback/toast/) | 成功は自動で消え、失敗は閉じるボタンで消す |
| 「保存」後の入力エラー | フォームの上に概要、各欄の横に詳細 | [アラート](/ja/smart/feedback/alert/)、[入力欄](/ja/smart/forms/inputs/) | エラーが修正されたとき |
| 誰が何をしたかを振り返る履歴 | 管理メニュー | Larena の通知センター | 履歴に残す |
| 削除、上書き、未保存での移動を確認 | ボタンの近く、またはダイアログ内 | [確認](/ja/smart/actions/confirm/) | 回答した後 |

使い分けの例を挙げます。

- 操作結果にはトーストを使います。「保存しました」を製品全体の通知バーに出すと、重大な問題が起きたかのように見えます。
- 入力欄でエラーが表示され、フォームの上部に概要が表示されます。ポップアップは、保存がサーバーに到達しない場合にのみ表示されます：接続エラー、権限がない場合。
- 取り消せる削除は確認を挟まずに実行し、「元に戻す」を用意します。[削除](/ja/recipes/remove/delete/)を参照してください。
- 記事中の補足には、枠線だけの `info` アラートを使い、ボタンは置きません。

## 構成要素

通知の種類が異なっても、状態、ボタン、リンクの表現は統一します。

| 要素 | 共通の動作・外観 | 設定 |
|:---|:---|:---|
| 状態 | 共通の言葉と色で示す | `status` に `neutral`、`info`、`success`、`warning`、`error` を指定 |
| 操作 | 主操作はグレーの背景付きボタン、副操作は控えめなボタン | `action-text`、`secondary-action-text` |
| ボタンの位置 | 広い画面では本文と同じ行、狭い画面では本文の下 | `actions-layout="auto"` または `"under"` |
| 本文中のリンク | 「詳しく見る」に統一 | `supporting-text` 内に配置 |
| ボタンの高さ | 原則として共通。通知バーでは低め | 自動調整 |

## 状態

各表示場所で実際のメッセージと状態を確認できます。

:::example {id="recipes/which-message/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

メッセージボタンがテキストの下に移動し、テキストの開始位置から始まります。画面全体で例をご確認いただき、携帯電話の幅に合わせて調整してください。

:::example {id="recipes/which-message/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面で、画面の表示密度に関する設定があります。「`data-sf-density="compact"`」という項目を、ルート設定で変更すると、テキスト、余白、ボタンなどが表示のレベルで調整されます。

:::example {id="recipes/which-message/density" label="表示密度" preview=sandbox}
:::

## 文言

- タイトル — 状況: 「記録は保存されました」「ディスクは98%容量です」。
- 説明：これは何を意味し、どうすればいいか：「ウェブサイトはファイルの保存を停止します」。
- ボタンは、動作を表す動詞です。「繰り返す」「キャンセル」「スペースを解放する」といった意味です。「OK」ではありません。
- タイトルに感嘆符やエラーコードは含まない。サポートが必要な場合は、説明にコードを記載してください。

## アクセシビリティ

- ページ内の共通通知領域で、エラーメッセージはすぐに表示され、その他のメッセージは丁寧な形で表示されます。タイマーは、メッセージ上でカーソルまたはフォーカスがある間、動作します。
- 「帯—「重要な通知」の領域です。ページ読み込み時に表示されず、新しいメッセージが表示されます。」
- ページ上の通知がフォーカスを奪いません。ボタンは通常の操作で、タブキーを押してもアクセスできます。
- フォームの入力エラーに関する情報を、失敗した「保存」操作後に強調表示します。「最初のエラー」の場合、エラーのある最初の入力欄にカーソルを移動します。
- 質問: セキュアな回答に焦点を当て、Esc はキャンセル、Enter は削除されません。

## 実装のポイント

- 一つの仕事、一つの場所。 「保存」のような表示は不要で、ポップアップやページ上の通知も不要です。
- フォームの誤りは、フィールドで発生します。「フォームが正しく入力されていません」という警告が、人がそれを発見するよりも早く表示されることがあります。
- ** フィールドは回答には使用されません。** 製品全体の状態に適用されます。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「メッセージの使い分け」。リリース ui-1ed6b6c9a040。
実装のルール：
1. 対応が必要な製品全体の状態はヘッダー上の sf-alert-bar に表示し、原因が続く間は残す。
2. ページやセクションの状態は先頭の sf-alert に表示し、原因が解消したら消す。
3. 操作への応答は SF.notify({status, title, text, action}) を使う。成功時は自動で閉じ、エラーなら duration: 0 とする。
4. フォームの検証エラーは上部の sf-alert status="error" に「保存できませんでした：エラー N 件」「最初のエラーへ」を表示し、各欄に invalid と error-message を付ける。保存要求が接続や権限の問題で届かなかった場合だけ SF.notify を使う。
5. 後から見返すイベントは製品の通知センターに残す。
6. 判断を求める場合は sf-confirm。破壊的操作には status="danger" destructive を設定して「キャンセル」にフォーカスを置く。本人だけに影響し元に戻せる操作は確認せず、「元に戻す」を用意する。
7. 見出しで出来事を伝え、ボタンには動作名を書く。感嘆符やエラーコードを見出しに入れない。 -->
<sf-alert status="warning" heading="読書のための「カタログ」のみ"
  supporting-text="商品が新倉庫に移動し、配送は約1回。 15:00."></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="削除セクション「アクション」?"
  consequence="彼と一緒に去る。 24 レコードは返せない." accept-text="セクション削除" decline-text="キャンセル"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: '記録保存'});
      else showSummary(await answer.json()); // フィールドの形状とエラーの概要
    } catch {
      SF.notify({status: 'error', title: '保存されていない: 接続なし', text: '変更は形に残る。.', duration: 0,
        action: {label: '再試行', onSelect: () => save(record)}});
    }
  }
</script>
```

## 使用箇所

あらゆる場所で：Larena管理画面、SIMAI Proサーバーパネル、メール、ポート、顧客サイト。

## 関連項目

- [システム通知バー](/ja/recipes/notify/system-bar/)
- [フォームの保存とエラー表示](/ja/recipes/edit/save-and-errors/)
- [削除](/ja/recipes/remove/delete/)
- [メッセージ `SF.notify`](/ja/guide/functions/actions/notify/)
