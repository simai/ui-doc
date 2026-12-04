---
title: "ファイルのダウンロード"
description: "ファイル名、形式、サイズを示し、既存のファイルを保存したり、操作時にファイルを生成したりできます。"
---

# ファイルのダウンロード

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

ダウンロードのアイコン、名前、形式、サイズを一つの行で表示します。URL があるとファイルへのリンク、URL がないとアプリに生成を依頼するボタンになります。

JavaScript を使わない静的なマークアップには[ファイルダウンロードの CSS クラス](/ja/components/actions/download-file/)を使います。

## 使用例

「見積もり.csv」または「カバー.svg」を押すと、ブラウザーがそのファイルを保存します。「取引明細.csv」はボタンを押した時点でアプリが作成し、準備後にブラウザーへ渡します。下のログでイベントを確認できます。

:::example {id="smart-components/download-file/overview" label="添付ファイル" preview=sandbox log_console=true log_open=false}
:::

既存のファイルでは URL、名前、サイズを指定します。

```html
<sf-file-download href="/files/estimate.csv"
  file-name="見積もり.csv" file-type="CSV" file-size="97 バイト"></sf-file-download>
```

## 適している用途

- **ファイルの URL が既にある場合**は `href` を指定します。ブラウザーがリンクからダウンロードします。
- **操作後にファイルを生成する場合**は `href` を省略します。ボタンのイベントで生成を開始します。[アプリでファイルを生成する](#アプリでファイルを生成する)を参照してください。

## 他のコンポーネントを使う場合

- ファイルを伴わない操作には通常の[ボタン](/ja/smart/actions/buttons/)。
- サムネイルや削除・差し替えも必要なら[ファイルのプレビュー](/ja/smart/content/file-preview/)。
- 利用者がファイルを選んで送信する場合は[ファイルアップロード](/ja/smart/forms/file-upload/)。

## よくある使い方

### ファイルへのリンク

`href`、`target` • [属性の一覧](#属性)

通常は現在のタブから `file-name` の名前で保存します。`target="_blank"` を指定すると新しいタブでファイルを閲覧できます。リンクのアイコンが変わり、スクリーンリーダーにも新しいタブで開くことが伝わります。

:::example {id="smart-components/download-file/link" label="ファイルへのリンク" preview=sandbox}
:::

`file-name` は表示名なので必ず指定してください。`file-type` は「PDF」「XLSX」のような形式で、サイズの前に「PDF · 2.4 MB」と表示します。`file-size` にはサイズだけを書きます。サイズを省略した場合、同一オリジンのファイルに限り、1 回だけ問い合わせます。サイズが既知なら指定して通信を省けます。

### アプリでファイルを生成する

`sf-file-download-request`、`state` • [イベント](#イベント)

`href` のないボタンを押すとイベントが発行されます。アプリ側でレポート、エクスポート、アーカイブなどの作成を開始し、`state="preparing"` にします。アイコンがスピナーに変わり、準備中のメッセージを表示して再操作を防ぎます。完成したら `file-size` と `href` を設定して `state="ready"` に戻します。短時間で完了し、ページが表示中なら、要求されたファイルを一度だけ自動で保存します。

:::example {id="smart-components/download-file/prepare" label="操作時にファイルを生成" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| `detail` のフィールド | 内容 |
|:---|:---|
| `href` | ファイルの URL。URL のないボタンでは空文字列。 |
| `fileName` | ファイル名。 |

#### 準備に時間がかかる場合

`value`、`cancelable`、`sf-file-download-cancel` • [属性の一覧](#属性)

`value` に 0～100 のパーセントを渡すと、アイコンが進捗リングに変わり「準備中… 45%」のように表示します。進捗を取得できない場合は省略し、スピナーと準備中のメッセージを表示します。

`cancelable` を付けると、準備中にキャンセルボタンが表示されます。押すと `sf-file-download-cancel` が発行されるので、アプリ側で生成を止めます。行は直ちに操作可能な状態へ戻ります。アプリがイベントを取り消す場合は、自分で `state="ready"` に戻してください。

:::example {id="smart-components/download-file/progress" label="進捗表示とキャンセル" preview=sandbox log_console=true log_open=false}
:::

## 外観

### サイズ

`size` • 既定値 `1` • [属性の一覧](#属性)

隣のボタンと同じサイズ段階を指定すると高さが揃います。広い画面では小さい順に 28、32、40、48、56 px です。例では各ファイルの横に同じ段階のアイコンボタンを置いています。

:::example {id="smart-components/download-file/sizes" label="サイズ段階" preview=inline}
:::

### 全幅

`full-width` • [属性の一覧](#属性)

通常は内容に合う幅になり、コンテナの幅を超えません。`full-width` でコンテナ全幅に広げると、複数の添付ファイルを同じ幅で縦に並べられます。

:::example {id="smart-components/download-file/full-width" label="全幅のファイル一覧" preview=sandbox}
:::

### ファイル形式

`file-type` • [属性の一覧](#属性)

サイズの前に形式を表示すると、何をダウンロードするかが分かります。ダウンロードのアイコンはそのままです。

:::example {id="smart-components/download-file/icons" label="ファイル形式の表示" preview=inline}
:::

## 状態

### 準備中とエラー

`state`、`error-text` • 既定値 `state="ready"` • [属性の一覧](#属性)

準備中は進捗を表示します。生成に失敗すると、ファイルの下にエラーメッセージと再試行ボタンが現れます。押すと `sf-file-download-retry` が発行され、アプリがもう一度ファイルを生成します。`error-text` には理由と次に取れる対応を記述します。

:::example {id="smart-components/download-file/states" label="準備中と失敗時の表示" preview=sandbox log_console=true log_open=false}
:::

### 無効

`disabled` • [属性の一覧](#属性)

無効なファイルは、`href` が指定されていてもリンク先を持たないボタンとして表示され、イベントを発行しません。

:::example {id="smart-components/download-file/state-disabled" label="無効なファイル"}
:::

## アクセシビリティ

リンクまたはボタンの名前にはファイル名とサイズが含まれます。`aria-label` はそれをすべて置き換えるので、「四半期報告書をダウンロード、PDF、2.4 メガバイト」のようにファイル名を含めます。

各リンクやボタンは Tab で 1 回だけ停止します。リンクは Enter、ボタンは Enter またはスペースで操作できます。装飾アイコンは読み上げから除外されます。

`target="_blank"` のリンクでは新しいタブで開くことも読み上げます。準備中は `aria-busy` が付き、失敗時はファイルの下に説明が表示されます。押した操作自体を重ねて読み上げることはありません。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | サイズ段階。数値が大きいほど大きく表示します。 |
| `full-width` | 真偽値 | 偽 | — | コンテナの幅いっぱいに行を広げます。省略時は内容に合わせ、コンテナ幅を上限とします。sf-button と同じ動作です。 |
| `file-name` | 文字列 | 空 | — | 表示名と保存時のファイル名。省略時は URL の末尾、URL もなければページの言語で「ファイル」に相当する名前を使います。 |
| `file-size` | 文字列 | 空 | — | ページの単位で整形したサイズ（例：2.4 MB）。読み上げでは単位を省略しません。未指定で同一オリジンの URL がある場合は HEAD を 1 回送り、ページの言語に合わせます。外部 URL、data:、blob: は問い合わせないため、サイズを指定してください。 |
| `file-type` | 文字列 | 空 | — | サイズの前に表示するファイル形式（PDF、XLSX など）。file-size に形式を重ねて書く必要はありません。 |
| `href` | 文字列 | 空 | — | ファイルの URL。 |
| `download` | 真偽値 | 偽 | — | 互換性のための属性です。指定の有無にかかわらず、リンクは現在のタブでファイルを保存します。新規タブで開くには target="_blank" を指定します。 |
| `disabled` | 真偽値 | 偽 | — | ボタンを無効にし、リンク先に移動できなくします。 |
| `state` | 文字列 | `ready` | `ready`, `preparing`, `error` | ready ではファイルを取得できます。preparing はスピナーまたは value の進捗リング、進捗テキスト、aria-busy、必要に応じてキャンセル操作を表示します。準備開始・終了を読み上げ、重複操作を防ぎます。要求から 10 秒以内にページが表示中のまま href と ready が揃えば自動保存し、それ以外は準備完了を表示してダウンロード操作を提示します。error ではエラーアイコン、理由、再試行ボタンを一つの枠にまとめます。 |
| `error-text` | 文字列 | 空 | — | 失敗した理由と次の対応をエラー行の最後に小さめのテキストで表示します。 |
| `target` | 文字列 | 空 | — | 開く先。空なら現在のタブでダウンロードし、_blank は新しいタブで表示します。アイコンと読み上げでも新規タブであることを伝えます。 |
| `value` | 数値 | — | 0～100 | 準備できた割合（0～100%）。リングとパーセントを表示します。省略時はスピナーと準備中のメッセージです。 |
| `cancelable` | 真偽値 | 偽 | — | 準備中にキャンセルボタンを表示します。キャンセルイベントが取り消されなければ直ちに ready に戻ります。 |
| `aria-label` | 文字列 | 空 | — | ファイル名とサイズから成る既定の名前を置き換えます。対象のファイル名を含めてください。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

公開メソッドはありません。

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | 取得要求。ページがキャンセルして処理する場合は、preparing と進捗 value を設定し、成功時は href と ready、失敗時は error にします。旧名 sf-file-download-download は 2027-01-01 まで有効です。 |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | 失敗した行で再試行を選んだとき。アプリがファイルを作り直して状態を設定し、最初の要求と同じ手順でダウンロードします。 |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | 準備のキャンセルを選んだとき。アプリ側で生成を停止します。イベントを取り消す場合は自分で ready に戻し、それ以外は自動で戻ります。どちらの場合もキャンセルが読み上げられます。 |

### CSS カスタムプロパティ

以下の公開変数の名前は安定しています。要素自体または祖先要素に指定できます。

| 変数 | 対象 |
|:---|:---|
| `--sf-file-download-background-color` | 通常時の背景色。ホバー・押下・無効時はそれぞれの色を使います。 |
| `--sf-file-download-border-color` | 通常時の枠線の色。 |
| `--sf-file-download-radius` | 角丸。 |
| `--sf-file-download-padding` | 内側の余白。 |
| `--sf-file-download-gap` | アイコン、名前、サイズの間隔。 |
| `--sf-file-download-icon-size` | アイコンのサイズ。 |
| `--sf-file-download-icon-color` | アイコンの色。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-file-download>`、契約 `smart.file-download`、バージョン `1.6.3` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ファイルへのリンクとして読み上げられます。ラベルまたは aria-label を推奨します。Tab で移動し、リンクは Enter、ボタンは Enter またはスペースで操作します。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-download` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-download` |

## 関連項目

- [ボタン](/ja/smart/actions/buttons/) — ファイルを伴わない操作。
- [ファイルダウンロードの CSS クラス](/ja/components/actions/download-file/) — 静的なマークアップによる実装。
