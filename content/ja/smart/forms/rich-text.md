---
title: "リッチテキスト入力"
description: "見出し、リスト、リンク、引用を含む文章を編集します。値には許可されたタグだけを使った HTML が入ります。"
---

# リッチテキスト入力

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

段落、レベル 2～4 の見出し、太字、斜体、リンク、リスト、引用を扱えるフォーム入力です。ツールバーで書式を適用し、取り消しややり直しもできます。値は対応するタグだけで表した HTML です。書式が不要なら[複数行入力](/ja/smart/forms/textarea/)を使います。

書式編集は Smart コンポーネントが提供します。CSS クラスだけで使える版はありません。

## 使用例

:::example {id="smart-components/rich-text/overview" label="ページ本文を編集"}
:::

## マークアップ

表示ラベルとフォーム送信用の名前を指定します。

```html
<sf-input-rich label="ページ本文" name="body"></sf-input-rich>
```

`label` は表示ラベルです。省略する場合は `aria-label` で名前を指定します。`hint` は下に表示する補足、`placeholder` は内容が空のときの案内です。`value` には許可されたタグの HTML が入ります。

### ラベルの横のヘルプ

`help` • [属性の一覧](#属性)

`help` はラベルの後ろに「?」ボタンを置き、必要なときだけ説明を開けるようにします。ラベル行の高さは変わりません。ボタンには「商品説明の詳細」のように対象を含む名前が付きます。`hint` は入力欄の下に常に表示されます。

:::example {id="smart-components/rich-text/help" label="ラベルに付けたヘルプ"}
:::

## バリエーション

### 外観

`appearance` は[複数行入力](/ja/smart/forms/textarea/)と同じく、`bordered` は枠線付き、`filled` は背景色付きです。

:::example {id="smart-components/rich-text/appearance" label="枠線付きと背景色付き"}
:::

### サイズ

`size` でフォーム内の他の欄とサイズを揃えられます。例は `1/2`、`1`、`2` です。ツールバーのボタンとアイコンは入力欄より 1 段階小さくなるので、入力欄を大きくするとツールバーも大きくなります。

:::example {id="smart-components/rich-text/sizes" label="サイズ段階"}
:::

### 高さ

`rows` は最小行数（既定は 6）です。入力に応じて領域が伸び、`max-rows` で指定した最大行数を超えると内部でスクロールします。

:::example {id="smart-components/rich-text/rows" label="入力欄の高さ"}
:::

### 文字数

`maxlength`、`counter` • [属性の一覧](#属性)

[複数行入力の文字数制限](/ja/smart/forms/textarea/#文字数制限)と同じく、上限の 80% からカウンターを表示します。超過するとカウンターと枠がエラー色になり、フォームを送信できません。テキストは切り捨てず、タグは文字数に含めません。`counter` を付けると常に表示します。

:::example {id="smart-components/rich-text/counter" label="文字数を表示する概要欄"}
:::

## 状態

### エラー

`required` は空でないテキストを必須にします。`invalid` と `error-message` で欄の下にエラーを表示できます。

:::example {id="smart-components/rich-text/state-error" label="入力エラー"}
:::

### 読み取り専用

`readonly` はテキストの読み取りと選択を許可し、ツールバーを無効にします。値はフォームで送信されます。

:::example {id="smart-components/rich-text/state-readonly" label="読み取り専用"}
:::

### 無効

`disabled` は入力欄全体を無効にし、送信対象から外します。

:::example {id="smart-components/rich-text/state-disabled" label="無効な入力欄"}
:::

## 動作

### 値

値は `p`、`h2`、`h3`、`h4`、`strong`、`em`、`a`、`ul`、`ol`、`li`、`blockquote`、`br` からなる HTML 文字列です。

- リンクは `href` だけを保持し、`https:`、`mailto:`、`tel:`、またはサイト内のパス（例：`/ja/guide/`）を許可します。他の宛先のリンクは通常のテキストになります。
- 対応していないタグは外し、文字だけ残します。`script`、`style` などは内容ごと取り除きます。`b` と `i` はそれぞれ `strong` と `em` に変換されます。
- ブロックに含まれない文字は `p` に入ります。空欄の値は空文字列です。
- サーバーから渡された値も同じ規則で処理し、許可されたマークアップだけを表示します。

サーバーでも保存時に値を検証してください。ブラウザーでの処理が保護する範囲は、利用者に表示する内容です。

:::example {id="smart-components/rich-text/cleaning" label="許可されたマークアップだけを残す"}
:::

### ツールバーとショートカット

本文の上に、段落と見出し 2～4、太字、斜体、リンク、箇条書き、番号付きリスト、引用、取り消し、やり直しの操作を 1 行で表示します。同じグループのボタンはまとめ、グループの間には細い区切り線を置きます。ボタンは入力欄より 1 段階小さいサイズです。

長い文章をスクロールしても、ツールバーは入力欄の見えている部分の上端に残ります。ページに固定ヘッダーがある場合は `--sf-rich-text-sticky-top` で上端の余白を指定できます。例の本文をスクロールして確認してください。

:::example {id="smart-components/rich-text/toolbar" label="スクロール中も使えるツールバー"}
:::

| 操作 | Mac | その他のシステム |
|:---|:---|:---|
| 太字 | ⌘ B | Ctrl B |
| 斜体 | ⌘ I | Ctrl I |
| リンク | ⌘ K | Ctrl K |
| 取り消し | ⌘ Z | Ctrl Z |
| やり直し | ⇧ ⌘ Z | Ctrl Shift Z または Ctrl Y |

リンクは小さなダイアログで編集します。URL 欄の後に適用、リンク解除の順にボタンが並びます。Enter で適用、Esc で閉じます。

貼り付けやドラッグ＆ドロップにも同じ規則を適用します。Word やウェブページからは対応する書式だけを残し、プレーンテキストは空行を段落の区切りにします。[使用例](#使用例)にこのページの段落を貼り付けると、リンクは残りますがフォントや色は引き継がれません。

### 狭いツールバー

`overflow` • 既定値 `more` • [属性の一覧](#属性)

`more` は幅に収まらないグループを区切り線ごと末尾のメニューに移し、1 行を保ちます。先に取り消しとやり直し、次にリストと引用を移し、段落・見出し、太字、斜体、リンクは行内に残ります。`overflow="wrap"` ではグループごとに折り返します。

:::example {id="smart-components/rich-text/overflow" label="狭い欄でのメニューと折り返し"}
:::

### フォームの値とイベント

通常の入力欄と同じく、`name` の名前で値を送信し、`form.reset()` で初期値に戻ります。

- `input` は入力、貼り付け、ツールバー、取り消し、やり直しなど、変更 1 回につき整形後に 1 回発行されます。
- `change` は値を変更してフィールド全体からフォーカスが離れたときだけ発行されます。ツールバー、リンク欄、本文の間の移動は対象外です。
- コードから設定した値、フォームのリセット、ブラウザーによる復元ではイベントを発行しません。

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## 利用場面

### ニュース記事

見出しにはテキスト入力、記事本文にはリッチテキスト入力を使います。本文を変更して公開ボタンを押すと、フォームで送る HTML が例の下のログに表示されます。

:::example {id="smart-components/rich-text/news" label="ニュース記事の編集" preview=sandbox log_console=true log_open=false}
:::

## アクセシビリティ

- `label` に表示ラベルを指定します。省略する場合は `aria-label` が必要です。
- ツールバーに Tab で 1 度入ると、矢印、Home、End でボタン間を移動できます。次の Tab は本文へ、本文での Tab は次の入力欄へ移動します。
- 書式ボタンは `aria-pressed` で状態を伝えます。一時的に使用できない操作（リスト内の見出しなど）にも移動できますが、`aria-disabled` が付きます。
- 明るいテーマでも暗いテーマでも、テキストとボタンは AA 以上のコントラストを保ちます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 入力欄のサイズ段階。枠、余白、文字を同じ段階に揃えます。ツールバーのボタンは 1 段階小さく、最小は 1/3 です。 |
| `appearance` | 文字列 | `bordered` | `bordered`, `filled` | 複数行入力と同じく、枠線付きまたは塗りのある外観を選べます。 |
| `overflow` | 文字列 | `more` | `more`, `wrap` | more は入りきらないツールをグループごと末尾のメニューに置きます。wrap はグループごとに折り返します。 |
| `label` | 文字列 | 空 | — | 入力欄の上に表示するラベル。 |
| `required` | 真偽値 | 偽 | — | 空でないテキストを必須にします。 |
| `placeholder` | 文字列 | 空 | — | 内容が空のときに入力の例や案内を表示します。 |
| `hint` | 文字列 | 空 | — | 入力欄の下に表示する補足。 |
| `help` | 文字列 | 空 | — | ラベルの横の「?」ボタンで開ける詳しい説明。 |
| `name` | 文字列 | 空 | — | フォームで送信するフィールド名。 |
| `rows` | 数値 | `6` | — | 表示する最小行数。内容に合わせて高さが伸びます。 |
| `max-rows` | 数値 | — | — | 表示する最大行数。超えた部分は入力欄内でスクロールします。 |
| `maxlength` | 数値 | — | — | マークアップを除いた文字数の上限。80% に達するとカウンターを表示し、超過するとカウンターと枠がエラー色になり、too-long として送信を防ぎます。入力済みのテキストは切り捨てません。省略すると上限もカウンターもありません。 |
| `counter` | 真偽値 | 偽 | — | maxlength がある場合に、80% 未満でも文字数を表示します。 |
| `disabled` | 真偽値 | 偽 | — | 編集、フォーカス、送信を無効にします。無効な fieldset に入れた場合も同じです。 |
| `readonly` | 真偽値 | 偽 | — | 内容を読んだり選択したりできますが編集はできません。ツールバーは無効で、値はフォームに含まれます。 |
| `invalid` | 真偽値 | 偽 | — | ページ側でエラー状態にします。aria-invalid を設定し、入力欄の下に error-message を表示します。 |
| `error-message` | 文字列 | 空 | — | エラー時に補足の代わりに表示するメッセージ。 |
| `value` | 文字列 | 空 | — | 許可された HTML（p、h2～h4、strong、em、a[href]、ul、ol、li、blockquote、br）。href は https:、mailto:、tel:、サイト内パスだけです。設定時と編集時に整形し、空なら空文字列になります。 |
| `aria-label` | 文字列 | 空 | — | 表示ラベルがない場合の編集領域のアクセシブルな名前。表示ラベルがあればそちらを優先します。 |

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
| `runCommand(command: string)` | 真偽値 | 選択範囲に paragraph、heading-2～heading-4、bold、italic、link（URL 欄を開く）、bulleted-list、numbered-list、quote、undo、redo のいずれかを実行します。結果は許可された HTML に整えて履歴に記録し、input を発行します。実行できた場合は true、無効または読み取り専用なら false です。 |
| `undo()` | 真偽値 | 一つ前の整形済みの状態に戻して input を発行します。戻せる履歴がないと false です。 |
| `redo()` | 真偽値 | 一つ先の整形済みの状態に進んで input を発行します。やり直せる履歴がないと false です。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `input` | `null` | 入力、貼り付け、ドラッグ＆ドロップ、ツールバーの操作、取り消し、やり直しによる変更ごとに 1 回。 |
| `change` | `null` | 編集後、フィールド全体からフォーカスが離れたとき。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-input-rich>`、契約 `smart.input-rich`、バージョン `1.11.1` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中にブロック状のプレースホルダーが表示されます。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ラベルまたは aria-label を持つテキスト入力として読み上げます。Tab でツールバー、本文、次のフィールドへ移動します。左右矢印と Home・End でボタンを選べます。太字、斜体、リンク、取り消し、やり直しには上記のショートカットを使えます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-rich` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-rich` |

## 関連項目

- [複数行入力](/ja/smart/forms/textarea/) — 書式のないテキスト。
