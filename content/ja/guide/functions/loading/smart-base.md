---
title: "スマートコンポーネントの基盤を読み込む"
description: "スマート要素がまだ一つもないページで、SF.loadSmartBase と SF.smartBaseReady を使ってスマートコンポーネント基盤を取得します。"
---

# スマートコンポーネントの基盤を読み込む

ページ内のすべてのスマートコンポーネントは、共通の基盤に依存しています。その基盤には、基本クラス、テンプレート、およびページの言語が含まれます。通常、最初のスマートエレメントがその基盤を提供します。プロジェクトのスマートコンポーネントがその基盤をより早く必要とする場合、 `SF.loadSmartBase()` は自らその基盤をロードし、 `SF.smartBaseReady` はその基盤が到着した際、どのような手段をもって到着したかにかかわらず、それに応じて対応します。

## 呼び出し

```js
const smart = await SF.loadSmartBase();   // SF.smart と同じ値
const same = await SF.smartBaseReady;      // 読み込み方法にかかわらず基盤を取得
```

| 名前 | 動作 |
|:---|:---|
| `SF.loadSmartBase()` | 存在しない場合は基礎を読み込み、 `SF.smart` で実行されます。再呼び出しは新たに読み込みを実行しません。 |
| `SF.smartBaseReady` | 基盤の準備完了を表す Promise です。スマート要素または `SF.loadSmartBase()` が基盤を読み込むと、`SF.smart` を返します。この Promise 自体は読み込みを開始しません。 |

## 利用可能になるタイミング

ローダー：両方の関数はイベント `sf-loader-init` 以降に出現し、基本的な処理は呼び出し後に発生します。[`await SF.ready`](/ja/guide/functions/loading/ready/) を介してローダーを待機してください。

## 使用例

ボタンはベースをロードし、その中身があることを表示します。両方の呼び出しは同じオブジェクトを使用します `SF.smart`。

:::example {id="guide/functions/smart-base" label="共通基盤の読み込み" preview=sandbox log_console=true}
:::

## 個別のケース

- スマート要素のないページでは、ベースが読み込まれません： `SF.loadSmartBase()` の呼び出しのない場合、義務 `SF.smartBaseReady` が待ち続けます。
- もしベースがロードされない場合、`SF.loadSmartBase()`は拒否されません： `null`で実行され、コンソールに `smart base load failed`という警告が表示されます。 `extends`前に結果を確認してください。
- ベースが到着したとき、 `window` に `sf-smart-base-ready` というイベントが発生する — 1ページあたり1回。 Promiseはより信頼性がある：その後に要求したスクリプトにも実行される。

## 関連項目

- [独自のスマートコンポーネント](/ja/guide/functions/loading/smart/)：`SF.smart` の構成とコンポーネントの実装。
- [読み込みと共通の実行環境](/ja/guide/smart-components/runtime/)：同じページ内で基盤を共有する仕組み。
