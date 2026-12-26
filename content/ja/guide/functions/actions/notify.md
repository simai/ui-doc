---
title: "通知"
description: "SF.notify と SF.notifications を使って、ページ共通の通知領域にステータス、見出し、本文、操作、有効期間を指定した通知を表示します。"
---

# 通知

何かが起こったことを通知する際には、スクリプトが `SF.notify` を呼び出します。メッセージはページ全体の端部の領域に表示され、そのメッセージを発生させたコンポーネントの近くではなく、画面の端に表示されます。複数のメッセージは相互に重ならないよう、順に並べられます。 `SF.notifications` はこの領域を設定し、表示されるメッセージを管理します。

## 呼び出し

```js
const handle = SF.notify({status: 'success', title: '保存しました', text: '変更内容は全員に表示されます。'});
SF.notify('リンクをコピーしました');      // 文字列は通知本文
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history();          // 直近 50 件を新しい順に取得
```

| パラメーター | 動作 |
|:---|:---|
| `status` | `neutral`（デフォルト値）、`info`、`success`、`warning`、`error`。不明な値は `neutral` です。 |
| `title`, `text` | ヘッダーおよびテキスト。少なくとも1つは必要です。 |
| `action` | メッセージ内のボタン：`{label, onSelect(record)}`。クリックするとメッセージが閉じられます。 |
| `actions` | 1つのボタンではなく2つのボタンに：リスト `[{label, onSelect}, …]`. |
| `duration` | メッセージが表示されるミリ秒数。 `0` — 閉じるまで。値が指定されていない場合、5秒。警告およびエラーは閉じるまで表示されます。 |
| `icon` | ステータスアイコンの代わりに、自分のアイコンを表示します。 |
| `key` | 1つのキーを持つメッセージは1つとみなされます。再表示はすでに表示されたものに対してカウンターを増加させます。キーがなければ、同じステータス、タイトル、およびテキストを持つメッセージは1つとみなされます。 |
| `source` | メッセージを送った人物。記録に反映されます。 |
| `silent` | `true` メッセージを記録しイベントとして宣言するが、表示しない。 |

`SF.notify` は `{id, close()}` を返します。 `SF.notifications`: `configure({placement, max})` — 角度（`top-start`, `top-end`, `bottom-start`, `bottom-end`。デフォルト値 `bottom-end`）および一度に表示されるメッセージの数（デフォルト値 4）。 `close(id)` — メッセージを閉じる。 `history()` — 記録 `{id, status, title, text, source, time}`。

## 利用可能になるタイミング

コア: `core.js` の実行直後。メッセージ コンポーネントは最初の呼び出し時にロードされます。

## 使用例

ボタンは3つのステータスの通知を表示し、3つ目はアクション付きです。ログは各表示前に到達するイベント `sf-notification`およびアクションのクリックを記録します。

:::example {id="guide/functions/notify" label="通知" preview=sandbox log_console=true}
:::

## 個別のケース

- タイトルやテキストがなければ何も表示されません: `SF.notify` は `null` を返し、コンソールに警告を出します。
- ドキュメントの表示前に、 `sf-notification` が `detail` に記録されます。通知センターはその記録を記録し、イベントをキャンセル（`preventDefault()`）できます。その場合、メッセージは保存されますが表示されません。
- エラーはすぐにスクリーンリーダーに発声されます。その他のステータスは丁寧に発声されます。
- メッセージのタイマーは、ポインタまたはフォーカスがその上にある間は停止します。

## 関連項目

- [トースト通知](/ja/components/feedback/toast/#ページの通知)：通知の外観とパラメーター。
- [ウィンドウとパネル](/ja/guide/smart-components/layers/)：通知領域をウィンドウより手前に配置する仕組み。
