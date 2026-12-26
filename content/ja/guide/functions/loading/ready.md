---
title: "Loader の準備完了を待つ"
description: "SF.ready は Loader の起動を待つ Promise として使えます。関数を渡すと、Loader とドキュメントの準備が整った時点で呼び出します。"
---

# Loader の準備完了を待つ

`SF.ready` ローダーが起動され、それがもたらすすべての要素が準備されていることをページスクリプトに通知します：`SF.Loader`、`SF.create`、`SF.whenDefined`、`SF.loadSmartBase` およびその他のローダーのレベル名。これを受け取るスクリプトは、ローダーの起動タイミング（そのスクリプトの前にか、後にか）を知らなくてもよいです。ローダーを「約束」として待つか、関数を渡すか、いずれにせよ結果は同じです。

## 呼び出し

```js
const SF = await window.SF.ready;      // Loader の起動後に window.SF を取得
window.SF.ready((SF) => { /* … */ });  // 準備ができたら関数を呼ぶ
```

| 形式 | 動作 |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | `window.SF` に設定され、Loader が `sf-loader-init` を送信したときに実行される。 Promise は一切拒否されない。 |
| `SF.ready(fn)` | Loader が起動し、ドキュメントの解析が完了した時点で `fn(window.SF)` を一度だけ呼びます。どちらの条件も満たしていれば、その場で同期的に呼び出します。 |
| `window.SF_ON_READY.push(fn)` | `core.js`より上のスクリプトでは、関数はキューに待機し、`SF.ready`と同時に呼び出されます。 |

## 利用可能になるタイミング

核心： `SF.ready` は `window.SF` で `core.js` の実行直後に存在し、ページの次のスクリプトまで存在する。ページには1つだけ存在する。2つ目の `core.js` またはコンポーネントのビルドはそれを置き換えない。

## 使用例

例では、ロード時の準備確認と、ボタンを押すことで再び確認を求めます。2回目の回答はすぐに届きます：ローダーはすでに開始されています。

:::example {id="guide/functions/ready" label="Loader の準備完了を待つ" preview=sandbox log_console=true}
:::

上の `core.js` に接続されるスクリプトは、関数をキューに追加します。

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## 個別のケース

- イベント `sf-loader-init` がイベント後に追加された場合、それは決して実行されません。 `SF.ready` そのようなエラーは許容しません：そのイベントを待ち、イベントを待ちます。
- `SF.ready` スマートコンポーネントのコンポーネントやベースを待たない。要素は [要素の待ち](/ja/guide/functions/loading/when-defined/) を使って待ち、ベースは [`SF.loadSmartBase()`](/ja/guide/functions/loading/smart-base/) を使って待ちます。

## 関連項目

- [Loader の仕組み](/ja/guide/connection/loader/#loader-のイベント)：Loader のイベントと API が利用可能になる順序。
- [必要に応じた読み込み](/ja/guide/functions/loading/loader/)：`SF.Loader` の機能。
