---
title: "外部コンテンツの挿入"
description: "サイトの URL からページの一部を読み込みます。即時読み込みと遅延読み込みに対応し、読み込み中はプレースホルダーを、失敗時には再試行ボタンを表示します。"
---

# 外部コンテンツの挿入

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

`sf-include` は、サイトのサーバーが個別に返す HTML をページに組み込みます。ニュース欄、サーバーで生成するリスト、ユーザーがスクロールして近づいたときにだけ読み込みたいページ下部のセクションなどに使えます。

## サンプル

:::example {id="smart-components/include/overview" label="ニュース"}
:::

上のブロックは指定した URL から取得したニュースです。下のブロックでは、取得した HTML に含まれるコンポーネントも自動的に起動します。

## マークアップ

読み込む部分の URL を指定します。

```html
<sf-include src="/parts/news/"></sf-include>
```

`src` の相対 URL はリンクと同じく、現在のページを基準に解決されます。`src` を変更すると、新しい内容が以前の内容に置き換わります。空の場合はリクエストを送信せず、プレースホルダーを表示し続けます。独自のプレースホルダーは `placeholder` スロットに配置します。

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>ニュースを読み込んでいます…</p></div>
</sf-include>
```

## 状態

### 読み込み中

`lines` • 既定値 `3` • [属性](#属性)

既定では `lines` 行の[スケルトン](/ja/smart/feedback/skeleton/)を表示します。行数は 1～20 で、最後の行だけ短くなります。URL が空の場合もこの表示が続きます。`placeholder` スロットに内容を入れると、スケルトンの代わりに表示されます。

再読み込み時もプレースホルダーに戻ります。取得する部分の高さが分かる場合は `--sf-include-min-block-size` を設定すると、表示時のレイアウトのずれを防げます。

:::example {id="smart-components/include/state-loading" label="4 行のプレースホルダー"}
:::

### エラー

通信エラー、CORS による拒否、HTTP ステータスが 200～299 の範囲外の場合は、アイコン、読み込み失敗のメッセージ、再試行ボタンが一行に表示されます。再試行ボタンは `refresh()` を呼び出します。

:::example {id="smart-components/include/state-error" label="リクエストに失敗した場合"}
:::

## 動作

### 読み込みのタイミング

リクエストの開始時点を `load` で指定します。

- `now`（既定値）は、要素がページに追加されるとすぐに取得します。
- `view` は、ブロックが表示領域から 200 px 以内に近づいたときに一度だけ取得します。可視性の監視に対応しないブラウザーでは、すぐに取得します。

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### 挿入する内容

レスポンスはテキストとして読み取り、HTML として挿入します。HTML 文書全体が返った場合は `<body>` の内容を使います。

- **スクリプトは実行しません。** `<script>` 内のコード、`onclick` などのイベントハンドラー、`javascript:` URL は除去します。設定用 JSON（`<script type="application/json" data-sf-settings>`）は残り、挿入されたコンポーネントが読み取れます。画面の動作はコンポーネント側に実装してください。
- **コンポーネントは起動します。** スマートコンポーネント、クラスベースのコンポーネント、ユーティリティーは、ページ内の他の要素と同様に読み込まれ、描画されます。
- **HTML を安全化する機能ではありません。** サイト自身が提供する HTML を想定しています。信頼できない HTML は [`SF.sanitizeHtml`](/ja/guide/functions/text/sanitize-html/) で処理してください。

### リクエスト

`fetch(src)` を `credentials: 'same-origin'`、`Accept: text/html` で実行します。同一オリジンにはページの Cookie を送ります。別のオリジンでは相手のサーバーによる CORS の許可が必要で、Cookie は送りません。同時に有効なリクエストは一つです。`src` の変更、`refresh()` の呼び出し、要素の削除によって前のリクエストは取り消されます。閲覧権限はサーバー側で判断し、HTML または拒否を示すステータスを返します。

### 再読み込み

`refresh()` は内容を再取得し、結果を Promise で返します。成功時は `{outcome: 'applied'}`、失敗時は `{outcome: 'refused', reason}`（理由は `no-src`、`network`、`http` のいずれか）です。別の読み込みで置き換えられた場合や要素が削除された場合は `{outcome: 'cancelled'}` を返します。ページのボタンに `data-sf-action="<id>.refresh"` を指定すれば、JavaScript を書かずに呼び出せます。

### イベント

- `sf-include-loaded` は `{src, status}` を渡します。HTML の挿入後に発生するため、リスナーから要素内の内容を参照できます。
- `sf-include-load-failed` は `{src, status, reason}` を渡します。`reason` が `network` の場合は `status` が `null`、`http` の場合はサーバーの HTTP ステータスが入ります。

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('ニュースを読み込めませんでした', event.detail.status);
});
```

## アクセシビリティ

- 読み込み中の領域には `aria-busy="true"` が付きます。
- エラーメッセージは穏やかに通知するステータス領域に表示され、スクリーンリーダーが読み上げます。
- 再試行ボタンにフォーカスがあった場合、再読み込み中もフォーカスはコンポーネントの領域内に残ります。
- 内容は通常のマークアップとして挿入されます。見出しの階層やランドマークをページ全体の構造に合わせてください。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `src` | 文字列 | 空 | — | HTML を返す URL。同一オリジンが基本です。別オリジンには CORS の許可が必要です。変更すると新しい内容を取得し、空の場合はリクエストせずプレースホルダーを表示します。 |
| `load` | 文字列 | `now` | `now`、`view` | 即時に読み込むか、IntersectionObserver で表示領域まで 200 px 以内に近づいたときに一度読み込むかを指定します。監視に対応しない場合は即時に読み込みます。 |
| `lines` | 整数 | `3` | 1～20 | 独自のプレースホルダーがない場合にスケルトンに表示する行数。 |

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
| `refresh()` | オブジェクトを返す Promise | `load` の設定にかかわらずすぐに再取得します。結果は成功（`applied`）、URL 未指定・通信失敗・HTTP エラー（`refused` と理由）、別の読み込みまたは要素削除による取り消し（`cancelled`）です。エラー表示の再試行ボタンもこのメソッドを呼びます。 |

### イベント

イベントは要素自身から発生し、バブリングします。名前に使う動詞は[共通の用語集](/ja/guide/smart-components/names/)を参照してください。基本要素の共通イベントについては、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発生するタイミング |
|:---|:---|:---|
| `sf-include-loaded` | `{ src: string, status: number }` | 指定の HTML を挿入した後。`src` は指定された URL、`status` は HTTP ステータスです。 |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | 通信や CORS のエラーでは `network` と `null`、200～299 以外の応答では `http` とそのステータスコードを返します。再試行ボタンを表示します。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-include>`、契約 `smart.include`、バージョン `1.2.4` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。以降のリリースで変更される場合があります。 |
| コードの読み込み前 | サーバーは `data-sf-skeleton="block"` を出力し、コードの読み込み中はブロック型のプレースホルダーが表示されます。データの待機中はコンポーネント自身がプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 固有のロールは持たず、名前はコンポーネントが設定します。エラー時は Tab で再試行ボタンに移動し、Enter またはスペースキーで押せます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/include` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-include` |

## 関連項目

- [スケルトン](/ja/smart/feedback/skeleton/) — 既定のプレースホルダー。
- [アニメーションの種類](/ja/utilities/animation/animation-type/) — ブロックが画面に入ったときの表示効果。
