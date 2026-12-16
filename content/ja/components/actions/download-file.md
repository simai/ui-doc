---
title: "ファイルのダウンロード"
description: "ファイルのアイコン、名前、サイズを 1 行にまとめ、クリックでダウンロードできるようにします。"
profile: reference
---

# ファイルのダウンロード

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

コンポーネントは、ファイルへのリンクを個別の操作として表示します：ダウンロードアイコン、ファイル名、サイズを1行で表示します。添付ファイル、レポート、読者自身に保存するドキュメントに使用してください。

## サンプル

:::example {id="components/download-file/overview" label="ファイルへのリンク"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです： `a.sf-download-file` → `sf-download-file__body` → `sf-download-file__main` で、アイコン `sf-download-file__icon` とテキスト `sf-download-file__text` が含まれます。テキスト内には、名称 `sf-download-file__name` と、タイプ `sf-download-file__type` およびサイズ `sf-download-file__size` を持つ行 `sf-download-file__meta` が含まれます。

- `sf-download-file__meta` の種類とサイズは画面に表示しますが、`aria-hidden="true"` により読み上げ対象から外します。スクリーンリーダーには、ファイル名内の `sf-download-file__said` で「、PDF、2.4 メガバイト」のように伝えます。
- 完了ファイル — リンク `<a>` と現在の `href`。属性 `download` は保存されるファイル名を指定します。
- アドレスがまだ存在せず、アプリケーションが準備中である場合、`<button type="button">`を取得してください：スクリプトがイベントを送信し、アプリケーションが自動的に準備を開始します（「JavaScript」を参照）。アドレスが既に存在する場合は、リンクをボタンに置き換えることなく、そのまま使用してください。
- サイズを即座に指定してください。 `sf-download-file__size` が空の場合は、スクリプトは `HEAD` で `content-length` のリクエストを `href` で行います。外部ドメインについては、CORSの設定により異なります。
- 装飾用アイコン: `aria-hidden="true"`.
- 手動で文字列を書くより、クラスを使って構築するのが簡単です（「JavaScript」を参照）。スクリーンリーダーアシスタントに必要なすべての部分と語を自動で設定します。`DownloadFile`

## バリエーション

### サイズ

サイズ `1/3`、`1/2`、`1`、`2`、`3` は、マージン、テキスト、間隔、およびアイコンの大きさを一貫して変更します。各サイズは、同じサイズのボタンと同じ高さを持ち、ワイドスクリーンでは28px、32px、40px、48px、56pxです。サイズクラスが指定されていない場合、デフォルトでサイズ `1` が適用されます。周囲のテキストに応じてサイズを選択します：添付ファイルの密集したリストでは `1/2`、ドキュメントカードでは `1` または `2`。

:::example {id="components/download-file/sizes" label="ダウンロード行のサイズ"}
:::

### 幅

ダウンロード用の文字列は、テキストの幅に合わせて表示されますが、コンテナーの幅を超えないようにします。 `sf-download-file--full-width` はその文字列をコンテナーの全幅に拡大します。ファイル名は切り捨てられず、スペースごとに改行されます。ファイルの種類とサイズは、スペースが不足した場合、ファイル名の下に表示されます。タブレットでは常にファイル名の下に表示されます。

:::example {id="components/download-file/width" label="行の幅"}
:::

進行円のファイル準備、「再実行」ボタンのエラーと、ボタンの側に完成ファイルが表示される — [スマートコンポーネント](/ja/smart/actions/download-file/)。

## 状態

ホバーとクリックイベントでは、そのコンポーネントが自動的に色を変更します。

### 無効状態

ネイティブの `disabled` を持つボタンで、リンクは `href` なしで `disabled` および `aria-disabled="true"` のクラスをもつ：行は灰色で、クリックしても何も起こらない。状態はスクリプトのロード前にマークアップに正しく設定されるため、非操作可能なリンクに `href` を残さないでください。

:::example {id="components/download-file/disabled" label="無効状態"}
:::

### フォーカス

Tabキーで遷移する際、行は `:focus-visible` でフォーカスリングを取得します。例ではフォーカスは `focus-visible` というクラスで示され、CSSは `:focus-visible` と同様にそのクラスを読み取ります。

:::example {id="components/download-file/state-focus" label="ダウンロード用文字列がフォーカスされている"}
:::

## アクセシビリティ

- 表示するファイル名がアクセシブルな名前になります。名前だけでは十分に伝わらない場合は、`aria-label` に「レポートをダウンロード、PDF、2.4 MB」のように名前と形式を指定します。
- リンクとボタンはネイティブ要素のままです：リンクはEnterキーで開き、ボタンはEnterキーおよびスペースキーで開きます。
- `href` が指定されていない場合、Tabの順序からリンクが離れる。ファイルがアクセスできない理由を通知するため、テキストの横に説明を表示してください。
- アプリケーションがボタンでファイルを準備する際には、進行状況および結果をステータス領域で通知します（`role="status"`）。
- テキストの揃え方は文字の書き方の方向に従います。

## JavaScript

スクリプトは、ページが読み込まれた際に存在する要素 `.sf-download-file` を接続します。以降に追加されたマークアップは `SF.DownloadFile.bind(element)` で接続されます。 `SF.DownloadFile.unbind(element)` は行を非表示にし、 `SF.DownloadFile.initAll(root)` は `root` 内のすべての行（デフォルトでは全体のドキュメント）を接続します。行をクリックした際に、 `sf-download-file:click` というポップアップイベントを発生させ、 `detail` を含みます。

| フィールド | 値 |
|:---|:---|
| `href` | ファイルのアドレスまたは空の文字列 |
| `fileName` | 属性 `download`、その後 `data-file-name`、その後 ナンバーの名前 |
| `download` | `download` 属性または `data-download="true"` が付いているかどうか |

リンクへのイベントは遷移を妨げません。アトリビュート `href` にURLが指定されたボタンではスクリプトが自動でダウンロードを実行します。URLが指定されていないボタンではイベントが唯一の動作であり、ファイルはアプリケーションに準備されます。アクセスできないイベントの行は送信しません。

:::example {id="components/download-file/action" label="ファイルの準備を開始するボタン"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('要求されたファイル', event.detail.fileName);
});
```

コンポーネントは `DownloadFile` クラスを登録し、パラメータから文字列を構成します。パラメータ: `fileName`, `fileSize`, `fileType`（視覚に向けたタイプとスクリーンリーダーよりのタイプ: `PDF`）, `href`, `download`, `disabled`, `size`, `icon`, `target`, `fullWidth`（全幅の文字列）。アドレスがある場合、リンクを作成し、アドレスがないか、または非表示の場合、ボタンを作成します。 `SF.Loader` は `sf-loader-init` イベントで `window` に表示されます。 `SF.Loader.ready('DownloadFile', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: '第3四半期レポート.pdf', fileType: 'PDF', fileSize: '2.4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-download-file` |
| 構成要素 | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| モディファイザー | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| サイズ | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

準備状態およびエラー状態（`--preparing`、`--offer`、`--ready`、`--error`、`--retry-icon`、`--narrow` および 部分 `__ring`、`__spinner`、`__stack`、`__status`、`__reason`、`__tip`、`__live`、`__end`）では、[スマートコンポーネント](/ja/smart/actions/download-file/) を描画し、それらを自動で設定します。手動で記述しません。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-download-file`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-file-download-background-color` | カードの非アクティブ状態では塗りつぶし。マウスオーバー、クリック、非利用状態では別々。 | `transparent` |
| `--sf-file-download-border-color` | カードの通常表示時。マウスオーバーまたは非表示時の状態では別。 | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | カルトゥードの角の丸め方 | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | カードのコンテンツがフレームから離れる：高さ方向にボタンのボタン領域と側面の幅を引いた値で、その結果、カードの高さはボタンの高さと等しくなります。 | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`; サイズに応じて変化する |
| `--sf-file-download-gap` | サインボタンのテキストとファイル名の間、ファイル名とサイズの間の間隔：サインボタンのテキストと同じサイズのマージン。 | `var(--sf-ui-1--text-space-x)`; サイズに応じて変化する |
| `--sf-file-download-icon-size` | ダウンロードアイコンのサイズ：そのボタンのアイコンと同じサイズ（テキストの高さ）。 | `var(--sf-text-height-1)`; サイズに応じて変化する |
| `--sf-file-download-icon-color` | ダウンロードアイコンの色。非利用状態時のプロパティ。 | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-download-file`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## 関連項目

- [ファイルの閲覧](/ja/components/content/file-preview/)
- [ファイルのダウンロード — スマートコンポーネント](/ja/smart/actions/download-file/)
