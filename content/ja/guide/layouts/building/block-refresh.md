---
title: "ブロックの更新"
description: "SF.FragmentRefresh は、グラフ、表、カウンターなどのブロックを、その中のリンクやフォームから更新します。ページの他の部分はそのままです。JavaScript が使えない環境でもリンクは通常どおり機能します。"
---

# ブロックの更新

グラフの週・月切り替え、表の絞り込み、カウンターなどを操作したときは、そのブロックだけを再描画すれば十分です。Framework の Core にある `SF.FragmentRefresh` が、[インターフェースフラグメント](/ja/guide/layouts/building/interface-fragments/)標準（`simai.interface-fragment` 1.1.1、契約 1）に従って更新します。

ブロックはマークアップで宣言されます。ブロックのコードは作成されません。リンクやフォームは通常通りです `<a href>` および `<form method="get">`：JavaScriptなしで、各ページは必要なパラメータ付きのアドレスでロードされます。

## 有効にする

ページのラッパーは1回だけ更新されます。

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| 設定 | 用途 | デフォルトで |
|:---|:---|:---|
| `scope` | 更新が動作する開始点 | `/` |
| `onFullLoad` | 関数 `(url, reason)` でページの完全なロードを代わりに実行 | — |
| `timeoutMs` | 応答を待つ時間は、ミリ秒（ms）で表されます。 | `10000` |

| メンバー | 効果 |
|:---|:---|
| `enable(options)` | ページのブロックを更新します。再呼び出しでは設定が上書きされます。 |
| `disable()` | それを停止し、まだ進行中のリクエストを中断します。 |
| `refresh(element, url, {history})` | スクリプトからアドレスを指定してブロックを更新します。 `history` — `push`（デフォルト）、 `replace` または `none`。 |
| `contract` | `1` — コアが理解する契約のバージョン。 |
| `enabled` | `true`、更新が有効の間は。 |

オブジェクトは `core.js` の実行後にすぐに利用可能になり、 `core.runtime` 1.69.0 から利用可能になります。 `enable()` まで何も実行しません。

## ブロックのマークアップ

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="期間">
    <a href="?period=7d">週</a>
    <a href="?period=30d">月</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="目盛り">
    <a href="?scale=linear">線形</a>
    <a href="?scale=log">対数</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| 属性 | 用途 |
|:---|:---|
| `data-sf-fragment` | ページ内で一意のブロック名、（ピリオドを含む形式）： `env.load-history`. |
| `data-sf-fragment-keys` | ブロックに属するアドレスのパラメータは、スペースで区切って最大16つまで指定します。 |
| `data-sf-fragment-mode` | `data` — サーバーはブロックの部分に対してデータを返す。 `html` — ブロック全体に対してマークアップを返す。 |
| `data-sf-fragment-contract` | `1` — 合同のバージョン。 |
| `data-sf-fragment-reads` | このブロックが依存する他のブロックのパラメータ。必須ではありません。 |
| `data-sf-fragment-port` | ブロックのデータポート。形式は `<標準名>@<メジャーバージョン>` です。省略できます。 |
| `data-sf-fragment-part` | モード `data` でのブロックの一部で、サーバーがフィールドを送信する部分です。 |
| `<script type="application/json" data-sf-fragment-data>` | モード `data` でのブロックの最初のデータは、サーバーの応答と同じ形です。 |
| `data-sf-fragment-history="replace"` | グループのリンクは履歴の記録を置き換えるのではなく、新しい記録を追加する。 |
| `data-sf-fragment-sets` | リンクまたはそのグループが示さない場合、グループのリンクが表示されないときのパラメータは何か。 |
| `data-full-load` | ブロック内にあるリンクまたはフォームは、ページ全体を再読み込みします。 |

アドレスのパラメータは1つの所有者を持ちます。2つのブロックが同じパラメータまたは同じ名前を宣言した場合、両方とも通常のパラメータになります。その参照はページ全体をロードし、コンソールに1つのエラーが表示され、ドキュメントにイベント `sf-fragment-conflict` が発生します。

## ブロックの更新対象になるリンク

Core がブロック内のリンクや `GET` フォームを処理する条件は、URL のオリジンとパスがページと同じで、差分が各ブロックの宣言したパラメーターに限られることです。アンカーは比較しません。どのブロックも宣言していないパラメーターはページのものです。その値の変更、別のパス、`POST`、`Ctrl`・`Cmd`・`Shift`・`Alt` キーを伴う操作、`target`、`download`、`data-full-load` はブラウザーまたは[ページ領域のナビゲーション](/ja/guide/layouts/building/region-navigation/)が処理します。

## サーバーへのリクエストと応答

Core は他のブロックのパラメーターを維持し、リンク先に `GET` を送ります。ヘッダーは `X-SIMAI-Fragment: <ブロック名>`、`X-SIMAI-Fragment-Mode: data` または `html`、`X-SIMAI-Fragment-Contract: 1` です。サーバーはリダイレクトせず 200 を返し、`X-SIMAI-Fragment` と `X-SIMAI-Fragment-Contract` を同じ値で応答に含めます。この二つのリクエストヘッダーを `Vary` に指定し、`Cache-Control: private, no-store` を設定します。

モード `data` での回答 — 256KB未満のJSON:

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` — `populated`、`empty`、または`no-access`。ブロックは`data-sf-fragment-state`を取得し、自らの状態を持たない部分は`data-state`です。
- `url` および `keys` — サーバーが使用したアドレス。コアはそのアドレスをアドレスバーに記録します。
- `parts` — このブロックの only パートおよびそのフィールドのみ：要素のプロパティまたは属性 `data-*`.

`html` モードの応答には、ブロックの外側の要素を含む HTML 全体を返します。ルート要素は一つで、ブロック名は元と同じです。

回答はまず全体で検証され、そのあと1ステップで描画される。その後、履歴への新しい記録が保存され、グループ `data-sf-fragment-history="replace"` の場合は現在の記録が置き換えられる。スクロールはシフトされず、フォーカスは押されたリンクに留まる。 `aria-current` は適用された値を持つリンクに移動する。

## 応答待ちとエラー時の動作

- 1ブロックごとに1つのリクエスト：新しいリクエストが古いものを打ち切ります。遅れた応答は無視されます。
- 150ms後、ブロック内にスケルトンが出現します。ブロックの高さは変化しません。
- ネットワークエラー、応答が10秒以上かかるか5xxの応答を受けた場合 — ブロック内ではエラーメッセージを表示し、再実行ボタンを提供（`sf-fragment-error`）。
- 4xxの応答、リダイレクト、または存在しない又は確認されるヘッダーがなければ、別の名前、ルート、部分、ポート、または契約、異なるタイプまたは不正なJSONの場合、このアドレスからページ全体が読み込まれます（`sf-fragment-fallback` による原因）。サーバーは自身でアクセス可能かどうかを示し、「アクセス不可」または「見つかりません」と表示します。半分だけ描かれたブロックは存在しません。
- 契約1のタイマー更新はありません。

## 関連するブロックと「戻る」「進む」

パラメータを変更したブロックは、そのイベント `sf-fragment-parameters` を通知します。これらのパラメータを読み取る各ブロック `data-sf-fragment-reads` は、その要求により更新されます。アドレスはパラメータの所有者を一度だけ記録します。

「戻る」と「進む」ボタンは、ブロックのパラメータのみが異なるレコード間で、ページの再読み込みなしでそのブロックを更新します。履歴の核心は、そのメタデータでレコードをマークします。製品が自ら記録するレコードについては、核心は操作を加えません。

## イベント

| イベント | 適用する場面 | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | リクエスト前に。キャンセル可能です | `{fragment, url, mode}` |
| `sf-fragment-load` | ブロックが描かれました | `{fragment, url, mode, state}` |
| `sf-fragment-error` | エラー状態の再実行 | `{fragment, url, reason}` |
| `sf-fragment-fallback` | ページ全体が再読み込みされます。 | `{fragment, url, reason}` |
| `sf-fragment-parameters` | ブロックは自らのパラメータを変更しました | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | パラメータまたは名前が2つの所有者を持つページ | `{kind, name, ids}` |

## 関連項目

- [ページ領域のナビゲーション](/ja/guide/layouts/building/region-navigation/)では、コンテンツ領域全体を置き換える方法を説明します。
- [インターフェイスのフレグメント](/ja/guide/layouts/building/interface-fragments/) — そのブロックが準拠する基準です。
