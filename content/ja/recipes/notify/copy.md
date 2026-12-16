---
title: "コピー"
description: "キー、コマンド、番号、リンクを省略せずコピーし、ボタン名で対象を示します。ブラウザーが書き込みを拒んだ場合はテキストを選択します。"
---

# コピー

キー、コマンド、注文番号、リンクを別の場所で使えるよう、値の隣にコピーボタンを置きます。表示が省略されていても値全体をコピーし、ボタンの名前で対象を示します。ブラウザーがクリップボードへの書き込みを許可しない場合は、テキストを選択して手動コピーの操作を案内します。

## 使用例

### API キーの入力欄

欄の末尾にあるボタンを押すと、表示幅を超える部分も含めてキー全体をコピーします。コピーされる値は欄の下に表示しています。

:::example {id="recipes/copy/key" label="API キー" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### コードブロック

「コピー」ボタンは、ブロックの上にあり、そのブロックのテキスト全体をコピーします。ブロックに行番号が設定されている場合、その行番号はコピーされません。

:::example {id="recipes/copy/code" label="コマンド" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 表の行

注文番号とリンクにはそれぞれ専用のコピーボタンを置きます。どちらのボタン名にも対象の注文番号を含めます。

:::example {id="recipes/copy/rows" label="注文" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 複数のボタンを並べる

例の下に、スクリーンリーダーが読み上げる各ボタンの名前を示します。

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 既存のボタンに属性を付ける

ボタンは、既存の操作の列やテーブルの行に配置され、周囲の要素と調和するように表示されます。 「`data-sf-copy`」でテキスト、「`data-sf-copy-target`」で要素を指定することで、コピーボタンとして機能します。反応は既存のものと同じで、個別のクラスは不要です。

:::example {id="smart-components/copy-button/attribute" label="コピー属性を付けたボタン" preview=sandbox log_console=true log_open=false}
:::

### ブラウザーがクリップボードへの書き込みを拒否した場合

埋め込みフレームやサイトのポリシーによって、書き込みが拒否されることがあります。この例でボタンを押すとキーが選択され、手動でコピーするためのキー操作がボタンの上に表示されます。

:::example {id="recipes/copy/denied" label="拒否" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## 適した場面

| 何をコピーする | どのように与えるか |
|:---|:---|
| 入力欄のキー、トークン、長い識別子 | `sf-input readonly` の `end` スロットに `sf-button-copy` を置き、`value` に値全体を渡します。 |
| コマンドやコードの抜粋 | 見出し付きコードブロックにはコピーボタンが付きます。`data-chrome="none"` で見出しを省く場合は、ブロックの上に `target` を指定したボタンを置きます。 |
| 表の行にある番号やリンク | 値の隣に小さなボタンを置き、`value` にその値を渡します。 |
| カード内の複数の値 | それぞれの値に、対象の分かる名前を持つボタンを置きます。 |
| 操作ボタンの列や行内のアイコン | 既存のボタン（`sf-button`、`sf-button-icon`、`<button>`）に `data-sf-copy="テキスト"` または `data-sf-copy-target="#id"` を指定します。 |
| 本文中のインラインコード | クリックでコピーできます。[インラインコードのコピー](/ja/guide/functions/actions/code-copy/)を参照してください。 |

本文中の短い数値、名前、単語は簡単に選択できるため、コピーボタンは不要です。

## 状態

コピーに成功すると、ボタンに「コピーしました」と表示します。書き込みが拒否された場合はテキストを選択し、手動コピーの操作をボタンの上に表示します。別途通知を出す必要はありません。頻繁にコピーする値は読み取り専用の欄に入れ、その末尾にコピーボタンを配置します。

:::example {id="recipes/copy/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは入力欄を横幅いっぱいに広げ、ボタンを欄の中に置きます。長い値は省略記号で表示しますが、コピーするのは値全体です。例を全画面にして、スマートフォンの幅で確認できます。

:::example {id="recipes/copy/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面ではコンパクト表示を使います。`data-sf-density="compact"` で入力欄とボタンのサイズが一段小さくなります。

:::example {id="recipes/copy/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 値の隣のボタン | [コピーボタン](/ja/smart/actions/copy-button/) | `target="#id"` で入力欄の値または要素のテキストを指定します。`value` には文字列を直接渡せます。 |
| ボタン名 | [コピーボタン](/ja/smart/actions/copy-button/) | `label` に「API キーをコピー」「注文 ORD-2026-0042 の番号をコピー」のように対象を明記します。 |
| アイコン | [コピーボタン](/ja/smart/actions/copy-button/) | リンクには `icon="link"`、キーには `icon="key"`。既定値は `content_copy` です。 |
| API キーの入力欄 | [テキスト入力](/ja/smart/forms/inputs/) | `readonly` と `default-value` を指定します。`end` スロットのボタンに `value` を渡すと、欄の末尾に背景なしで表示されます。 |
| コードブロック | [シンタックスハイライト](/ja/components/content/highlight/) | `<pre><code data-lang="bash" data-lines>`。見出しがある場合は組み込みボタンを使い、`data-chrome="none"` の場合はブロックの上に `target` 付きの `sf-button-copy` を置きます。 |
| 表 | [テーブル](/ja/utilities/tables/tables-default-parameters/) | `table` に `text-1/2` を付け、セル内の値の隣に同じサイズのボタン（`size="1/2"`）を置きます。 |
| 通常のボタン | [ボタン](/ja/smart/actions/buttons/)、[アイコンボタン](/ja/smart/actions/icon-buttons/) | `data-sf-copy="テキスト"` または `data-sf-copy-target="#id"` を使います。結果は `sf:copy-success` と `sf:copy-error` で受け取れます。 |
| 書き込み拒否時の案内 | [コピーボタン](/ja/smart/actions/copy-button/) | ボタンの上に「選択しました。Ctrl+C でコピー」（Mac は ⌘C）と一時的に表示します。 |

## アクセシビリティ

- ボタン名にコピー対象を含めます。例は「API キーをコピー」です。
- 成功時は「コピーしました」、失敗時はエラーメッセージを読み上げます。
- このフィールドのデータは読み取り専用で、通常のキーボード操作でコピーできます。
- 隠された値(キー)は「キーを表示する」というボタンで表示されます。

## 実装のポイント

:::example {id="recipes/copy/do-dont" label="実装のポイント"}
:::

- 名前が、コピーされることを示しています。３つの「コピー」ボタンを続けて、画面の音声が同じように読み上げ、どの項目がコピーされるのか分かりません。表の行に記載されている名前には、「ORD-2026-0042」という注文番号が記載されています。
- 完全に元の値のコピーです。元の値のソースは、テキストフィールドまたは全文であり、画面上の短縮された文字列ではありません。「sk_test_51Hq…TqA2」が別のシステムで機能しません。
- コードは行番号なしです。行番号は読みやすくするのに役立ちますが、バッファには含まれません。コードブロックのボタン、および「`target`」でコピーするボタンは、コードのテキストのみを取得します。
- ブラウザの機能は、決して終わりではありません。ボタンがテキストをハイライトし、どのボタンを押すべきかを表示し、同じ表現を、画面の音声アシスタントが丁寧な声で読み上げます。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「コピー」。リリース ui-1ed6b6c9a040。
実装のルール：
1. 値の隣に sf-button-copy を置く。コピー元は target="#id"（入力欄の値または要素のテキスト）か value（テキストそのもの）の一方だけを指定する。
2. 画面で省略表示していても、元の値を最後までコピーする。
3. label に対象を明記する。例：「API キーをコピー」。テーブルでは「注文番号 ORD-2026-0042 をコピー」のように行を区別する。
4. キーは sf-input readonly に default-value を設定し、sf-button-copy slot="end" の value に完全なキーを渡す。ボタンに独自の背景を加えない。
5. コマンドやコードは <pre><code data-lang="…" data-lines> を使う。ヘッダーの「コードをコピー」は組み込みなので追加不要。data-chrome="none" ならブロックの上に sf-button-copy target="#対象ID" を置く。行番号はコピーされない。
6. 表では値と同じセルに sf-button-copy を置き、文字が text-1/2 なら size="1/2"、text-1 なら size="1"。リンクには icon="link" を使う。
7. 独自ボタンは <button>、sf-button、sf-button-icon に data-sf-copy="文字列" または data-sf-copy-target="#id" を付ける。同じフィードバックと sf:copy-success {text, method}、sf:copy-error {code} を利用できる。
8. ブラウザーに拒否された場合（code: denied）、ボタンがテキストを選択し、「選択しました。Ctrl+C を押してください」（Mac は ⌘C）と案内する。別の案内を重ねない。 -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">アクセスキー API</h2>
    <sf-input label="API キー" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="スコピー API-鍵"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="Webhook のシークレットをコピーする"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="注文番号をコピー ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## 関連項目

- [コピーボタン](/ja/smart/actions/copy-button/) - ボタンのすべての設定
- [テキストのコピー](/ja/guide/functions/actions/copy-text/) コードからコピーする
- [レコードの詳細](/ja/recipes/edit/record-card/) コピーボタンとキーの道
