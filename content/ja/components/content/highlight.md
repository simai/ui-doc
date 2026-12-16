---
title: "コードハイライト"
description: "コードブロックの構文を色分けし、言語名とコピーボタンを表示します。"
profile: reference
---

# コードハイライト

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

コードハイライトは、ブロック `pre code` でシンタクスを色分けし、言語名とコピーボタンを含むパネルで表面を装飾します。ドキュメントや開発者インターフェイス内のコード例に使用してください。テキスト内の短い識別子は、通常の要素 `code` として残します。

## サンプル

:::example {id="components/highlight/overview" label="コードハイライトブロック"}
:::

## マークアップ

最小の構成は上記の例のように示されています： `<pre><code data-lang="html">` でコードテキスト。スクリプトはその周りにラッパを自動で構築します `sf-highlight sf-code-surface`、パネルおよびスクロール機能を提供します。手動で記述する必要はありません。

- 言語は `data-lang` またはクラス `language-*` を `code` に設定します。セット内には `xml`（同じく `html`）, `css`, `scss`, `javascript`（`js`）, `typescript`（`ts`）, `json`, `bash`（`sh`, `shell`）, `php`, `python`, `sql`, `yaml`（`yml`）, `markdown`（`md`）, `blade`, `dotenv`（`env`）, `1c` および `plaintext`（`text`）があります。
- コードの開始および終了部分にスペースや改行が含まれても、スクリプトはそれらを削除します。
- `code` 内のコードはエスケープします。`<` は `&lt;` と記述してください。
- ブロックは水平方向にスクロールされ、長文の行はボタンをパネルで有効にしない限り改行されません。コードは常に左から右へ表示され、右から左へ表示されるページでもその通りです。

## バリエーション

### パネル

`data-chrome` に `code` またはフォームにコードの上にパネルを表示: `auto` (デフォルト) — ランゲージ名とコピーボタン; `none` — コードのみ、テキスト内の短いフラグメント用; `static` — パネルおよびスクロールバーなし、ページが自らそれらを構築する場合。ブロック `static` に対してフレームワークはスクロールもフォーカスも提供しない: キーボードで長い文字列を読むには、ページがブロック `tabindex="0"` にスクロールを提供する必要がある。

:::example {id="components/highlight/chrome" label="パネル付きブロックとパネルなしブロック"}
:::

### ファイル名

`data-title` に `code`、 `pre`、またはボーダー上でファイル名をパネルに表示し、言語名の代わりにします。ハイライトは依然として `data-lang` に従います。ターミナルブロック（`sf-highlight--terminal`）では、ファイル名がそのサブスクリプトの場所に表示され、アイコンはそのまま残します。

:::example {id="components/highlight/title" label="パネル上のファイル名"}
:::

### 長い行の改行

コピーボタンの側に、移動ボタンが表示されます。このボタンは、ブロックを横スクロール（デフォルト）と、長い行の改行の間で切り替えます。ページ上のブロックにそのスイッチを設置する必要はありません。

`data-wrap="true"` ブロックのボタンには改行を即座に適用します。 `data-wrap-control="none"` ボタンを完全に削除します — 改行が不適切なブロックに使用します。押されたボタンは `aria-pressed` で自らの状態を通知します。そのボタンの名前は `data-wrap-label` でカスタムできます。

:::example {id="components/highlight/wrap" label="長い行の改行"}
:::

### 行番号

`data-lines` に `code` で行を番号付け：各行は隣接した場所に配置され、番号はその列に、コードはその隣に配置される。 `data-lines="false"` で番号付けを無効にする。番号は1から始まる。 `data-start` で最初の行の番号を設定し、長いファイルからの抜き出しで実際の行番号を表示できるようにする。番号はコードと共にハイライトされない：ハイライトされコピーされた部分にはコードのみが含まれる。

:::example {id="components/highlight/line-numbers" label="行番号"}
:::

### 言語

言語はその文法でハイライトされます。言語がセットに含まれていないか、指定されていない場合、コードは通常のテキストとして表示され、パネルは `data-lang` に記載された名前を表示します。ラッパーの属性 `data-highlight-state` は値 `ready` および `unsupported` を取ります。

:::example {id="components/highlight/fallback" label="有名でない言語"}
:::

## アクセシビリティ

- コピー機能のボタンは、ページの言語に従って「コードをコピー」になります。結果はステータス領域の非表示領域に読み込まれます。自身の言葉は `data-copy-label` および `data-copy-success` に `code` またはそのラッパーに設定されます。
- スクロール領域はキーボードでフォーカスを取得します。矢印キーで長い行を読み進められます。
- 行番号は補助技術から隠されています：そのコードは補助技術なしで読み取られます。
- 色のハイライトだけでは意味を伝えるべきではありません。ハイライトなしでコードも読み取れます。
- ハイコンストラストモードでは、表面にシステムテキストカラーのフレームが表示されます。

## JavaScript

スクリプトはページの読み込み時と、その後に追加された `pre code` ブロックを強調表示します。`SF.Highlight` には次の 2 つの関数があります。

- `SF.Highlight.highlight(code)` — 1つの要素をハイライトします。その要素がまだハイライトされていない場合に実行されます。`code` に、`true` を含む約束を返します。
- `SF.Highlight.refresh(target, source)` — `target` 内のすべてのブロックを再検証します。もし `source` が文字列の場合、その文字列が新しいコードテキストになります。ブロックのリストを含む Promise を返します。

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

イベントコンポーネントは送信しません。ハイライトエンジンは `window.hljs` として利用可能です。コンポーネントはその名前を `hljs` で登録し、 `SF.Loader.ready('hljs', callback)` が登録された際に関数を呼び出します。 `SF.Loader` は `sf-loader-init` イベントに `window` で出現します。

## クラス

**`sf-highlight`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-highlight` |
| 構成要素 | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| モディファイザー | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-code-surface` |
| 構成要素 | `sf-code-surface__scroll` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-code-surface`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-highlight-radius` | コードブロックのカーネル。そのブロックを含む親要素——たとえば、チャットメッセージ内のコードブロック——は、その親要素が持つカーネルを定義します。 | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | ヘッダーとコードブロックの間にコードブロックを埋め込む。 | `var(--sf-surface-container)` |
| `--sf-highlight-color` | コードブロック内のテキストの色は、その部分のコードに独自の色が指定されていない場合に設定されます。 | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | ブロックの枠の色およびそのヘッダーの下の線の色。 | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | ブロックのフレームの厚さおよびそのヘッダーの下の線の厚さ。 | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## 関連項目

- [クリップボードへのコピー](/ja/components/actions/clipboard/)
- [ドキュメント](/ja/components/content/doc/)
- レシピ: [「コピー」](/ja/recipes/notify/copy/)
