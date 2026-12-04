---
title: "テキストエリア"
description: "複数行にわたるコメント、説明、その他のテキストを入力できます。"
profile: reference
---

# テキストエリア

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

複数行のフィールドは、コメントや説明、またはその他の自由なテキストを入力できるもので、改行をサポートします。1行の値には[入力フィールド](/ja/components/forms/inputs/)を使用してください。

## サンプル

:::example {id="components/textarea/overview" label="コメントフィールド（ヒントあり）"}
:::

## マークアップ

最小の構成は上記の例に示されている。構成は次の通りです: `label.sf-textarea` → タイトル `sf-textarea-label`, ナイティブ `<textarea>` およびヒント `sf-textarea-hint-text-wrap`.

- エンベロープ — `<label class="sf-textarea">` でサイズクラスとタイプクラス（`sf-textarea--bordered` または `sf-textarea--filled`）およびユーティリティ `flex flex-col` を持つ。コンポーネントスクリプトは `label.sf-textarea` に基づいてフィールドを検出する。
- ラベルには `sf-textarea-label` 内の `sf-textarea-text` を使います。スクリプトは `aria-labelledby` でラベルを、`aria-describedby` でヒントを入力欄に関連付けます。入力欄に `id` がなければ自動で付けます。
- ネイティブ `<textarea>` は、値、`name`、`rows`、`maxlength`、`minlength`、`placeholder`、`autocomplete`、`inputmode`、`spellcheck`、`wrap` を保持します。ブラウザーはそれらを検証し、別なコードなしに送信します。表示される行数は `rows` で設定されます。
- ヒントは必須ではありません。Placeholderはラベルとは異なり、入力された際には消えます。

## バリエーション

### 種類

`sf-textarea--bordered`, `sf-textarea--filled` • [リファレンス](#クラス)

`sf-textarea--bordered` フォンの背景上でのフォームには、境界線で区切られます。 `sf-textarea--filled` カード内の濃密なフォームには、トーンの表面で区切られます。 フィールド内にフォーカスがあるとき、そのフィールドは表面の背景を取得します（境界線を持つフィールドと同じ）。 ビューの動作と状態は同じです。1つのビューを1つのフォームに保持してください。

:::example {id="components/textarea/variants" label="境界線と塗りつぶしを持つフィールド"}
:::

### 枠線なし

`sf-textarea--flush` • [リファレンス](#クラス)

`sf-textarea--flush` — コンポジット要素内のフィールド、たとえばメッセージ入力の行。枠、背景、陰影、フォーカスを一括して描くブロックが存在する。このフィールドは独自の境界、背景、陰影、カーブ、左右の余白、サイズ変更のハンドル、またはフォーカスリングを持たない。マウスオーバーまたはクリック時もそのような要素は存在しない。上部および下部の余白は、境界線と共にその線を含めたフィールドと同じになるため、テキストの高さは、同じサイズの入力フィールドやボタンと同じになる。テキストの高さ（`data-auto-grow`、`data-min-rows`、`data-max-rows`）は他のタイプと同様に動作する。

フォーカスはコンポーネントブロックを表示します。その境界を `:has(:focus-visible)` で設定してください。例のように設定することで、フォーカス自体は描画されません。フォーカスにはアクセス可能な名前が必要です：表示されるラベルまたは `aria-label` です。テキストの周囲のマージンはブロックが設定します。 `--sf-textarea-padding-block` および `--sf-textarea-padding-inline` は、フィールド自体のマージンを変更します。

:::example {id="components/textarea/flush" label="枠線なし"}
:::

### サイズ

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` • [リファレンス](#クラス)

五段階 — `sf-textarea--size-1/3`、`sf-textarea--size-1/2`、`sf-textarea--size-1`、`sf-textarea--size-2`、および`sf-textarea--size-3` で、入力フィールドとボタンに使用される。1行分のフィールドは、その段階（28px、32px、40px、48px、56px）のフィールドと同じサイズになります。サイズは、ラベル、テキスト、ヒント、およびマージンを一括で変更します。フィールドとボタンの段階は、同じフォームのものとします。

タッチ端末では、テキストフィールドの文字サイズは16px以上である必要があります。これにより、iOS Safariがフォーカス時にページを拡大しません。行高とフィールドの高さは、サイズのステップに従います。このルールは、Framework内のすべてのフィールドおよびその `input`、`textarea`、`select`に適用されます。

:::example {id="components/textarea/sizes" label="複数行フィールドのサイズ"}
:::

### 幅

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [リファレンス](#クラス)

フィールドの幅は、そのフィールドが対象とする値によって決定されます。 `short` — 20文字（日付、数字、コード）、 `medium` — 28文字（名前、電話番号）、 `long` — 44文字（パス、Eメール、住所）。フィールドにクラスをルートに設定します（`.sf-textarea`）：フィールドはこの段の幅を超えず、そのコンテナーの幅を超えません。文字のサイズ、密度、電話画面に応じて記号が決まります。文字サイズが16、140、196、308pxのとき、それぞれ160、224、352pxになります。密度がコンパクトで電話画面ではその値が適用されます。クラスがなければ、フィールドはコンテナー全体の幅を占めます。スマートコンポーネント `sf-input-textarea` は設定 `width="short | medium | long"` で同じクラスを適用するため、最初のフレームから幅が一致します。

:::example {id="components/textarea/width" label="複数行フィールドの幅"}
:::

### 構成

ラベルは必須です。ラベル内の星印 `sf-textarea-required` は必須項目を示し、補助技術から非表示です。必須性は属性 `required` を `<textarea>` に伝達します。ラベルに星印がある場合、スクリプトは自動的に `required` を設定します。フィールドの下部に常に表示される説明文は `sf-textarea-hint-text-wrap` です。

:::example {id="components/textarea/composition" label="構成"}
:::

### サイズ変更

`sf-textarea--resize` • [リファレンス](#クラス)

デフォルトではフィールドにはスライダーがありません。フォーム内では、フィールドはテキストと共に高さを増す（「テキストによる高さ」を参照）。 `sf-textarea--resize` は、高さが一定なフィールドにのみスライダーを追加します。スライダーは、ユーザーの要求に応じてのみ表示されます。センサー画面ではスライダーは一切表示されません。ピクセル数数ピクセルの角に指を触れることはできません。

:::example {id="components/textarea/resize" label="サイズ変更モード"}
:::

### テキストによる高さ

`sf-textarea--auto-grow` • [リファレンス](#クラス)

`data-auto-grow` に `<textarea>`（またはクラス `sf-textarea--auto-grow` がルートに存在する場合）は、フィールドの高さをテキストに合わせます。`data-min-rows`（デフォルトは1）および `data-max-rows`（その設定がなければ上限は存在しません）がその高さを制限します。最大値を超えると、フィールドは内部でスクロールされ、テキストが削除されると再び高さが減少します。1行は、同じサイズのインプットフィールドの高さに相当し、次の行はそのサイズのテキスト行の高さを追加します。このフィールドは手動で拡張されず、`Enter` が改行を処理します。スクリプトから同様の設定は `autoGrow`、`minRows`、`maxRows` に設定されます。

:::example {id="components/textarea/auto-grow" label="テキストによる高さ"}
:::

### 文字数カウンター

`sf-textarea--over` • [リファレンス](#クラス)

カウンターはフィールドの下の行の末尾に配置されます。その行は `sf-textarea-message` が取得し、その中には `sf-textarea-hint-text-wrap` の説明と、一桁幅の `sf-textarea-count` カウンターが表示されます。視覚的に表示されるカウンターはスクリーンリーダーには見えません。スクリーンリーダー用には、桁数を `sf-textarea-count-said`（非表示）に記入し、その直後に `aria-live="polite"` を設定します。テキストが制限を超える場合、 `sf-textarea--over` と `error` を同時に設定します。最初のものはエラー色でカウンターを塗り、2つ目はエラーの枠を付与します。スマートフィールドは、入力が制限の80％に達するとカウンターを自動で表示し、その際には両方のクラスを設定します。

:::example {id="components/textarea/counter" label="文字数カウンター"}
:::

### コード

`sf-textarea--code` • [リファレンス](#クラス)

`sf-textarea--code` はコードフォントで、改行なしにテキストを表示します。長い文字列はフィールド内では横にスクロールされます。スペルチェックの機能はこのクラスで無効になりません — `<textarea>` 属性に `spellcheck="false"` を設定してください。

:::example {id="components/textarea/code" label="コード用のフィールド"}
:::

### マスク

入力マスクは、複数行にまたがる決まった形式の入力で使います。`<textarea>` に `data-mask="true"` と `data-mask-pattern` を指定します。パターン内の `0` が数字の入力位置です。それ以外の文字は改行 `&#10;` も含めて自動挿入されます。自由に入力する文章には不要です。

:::example {id="components/textarea/mask" label="2行のマスク付きフィールド"}
:::

## 状態

状態は `<textarea>` のネイティブ属性で指定します。ラッパーにクラスを付けるのはエラー時だけです。ホバー状態はコンポーネントが自動で表示します。

### 無効

ネイティブ `disabled` はフィールドとテキストをぼやける。フィールドはフォーカスを取得せず、フォームから送信されない。

:::example {id="components/textarea/state-disabled" label="両方のタイプの非表示フィールド"}
:::

### 読み取り専用

ネイティブ `readonly` はフォーカスの状態を維持し、テキストをハイライトしてコピーできるようにし、フォームと共に値を送信します。このフィールドには、どちらのスタイルにおいても背景が存在せず、フレームはより明るい色（`--sf-outline-variant`）で表示され、マウスオーバーによる変更は行われません。

:::example {id="components/textarea/state-readonly" label="読み取り専用"}
:::

### エラー

フォームの外殻および `<textarea>` にクラス `error` を適用し、境界とヒントをエラーコードで塗りつぶします。エラーメッセージは `data-field-message="error"` にヒント要素に設定します。スクリプトはフィールド `aria-invalid="true"` をマークし、メッセージを `aria-errormessage` で関連付けます。

:::example {id="components/textarea/state-error" label="両方の種類のエラーを持つフィールド"}
:::

### フォーカス

マウスでクリックまたはTabキーで移動した後、フォーカスの枠は2pxの内側にフォーカス色で表示され、外側にはリングは表示されません。フォーカス時の背景が塗りつぶされたフィールドは、境界を持つフィールドと同じように背景を適用します。例のフィールドにクリックまたはTabキーで移動してください。

:::example {id="components/textarea/state-focus" label="フォーカスされているフィールド"}
:::

## アクセシビリティ

- 表示されるラベルは必須です：スクリプトはそのラベルをフィールドと関連付けます。ラベルが存在しない場合、 `aria-label` に `<textarea>` を設定してください。
- スクリプトは `aria-describedby` でフィールドとリンクします。エラーのメッセージは、値をどう修正すべきかを説明するように作成してください。
- 入力の長さはヒントに表示してください。ブラウザーが静かに入力の長さを切り捨てます。`maxlength`
- エラーをテキストでご連絡ください。単一の色では不十分です。強制色モードでは、フォーカスリングはシステム色で描かれます。
- エンターキーは行を改行するだけです。フォームを送信しません。

## JavaScript

`SF.Textarea.setState(target, state)` フィールドの状態を変更します: `target` — ウィンドウまたはその中の任意の要素。ステートフィールド: `value`, `disabled`, `error` (または `invalid`) および `errorMessage`。エラーメッセージはヒントに表示され、ヒントが存在しない場合はヒントを生成します。空文字列はヒントをクリアし、以前のヒントテキストはアプリケーションに復元されます。 `value` の変更後、フィールドは `input` イベントを受信します。

例では、ページが投稿される際にコメントの長さを検証し、テキストが十分な長さになるまでエラーを解除します。

:::example {id="components/textarea/set-state" label="エラーメッセージからコードを確認する" preview=sandbox}
:::

関数は、中身が `<textarea>` にない場合に `false` を返します。

コンポーネントはクラス `Textarea` を登録します。 `SF.Loader` はイベント `sf-loader-init` が `window` に発生した際に出現し、 `SF.Loader.ready('Textarea', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: 'コメント', name: 'comment', required: false, placeholder: '', hint: '500 文字以内', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

パラメータ: `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` または `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (または `invalid`) と `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap`, `mask` と `maskPattern` または `maskOptions`。パラメータがなければ、フィールドは必須ではありません。サブスクリプションや内部のヒントがなく、ラベルもなしです。 `label` を設定してください。 `required` および `placeholder` は必要に応じて設定してください。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-textarea` |
| 構成要素 | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| モディファイザー | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| サイズ | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-textarea`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-textarea-background-color` | フォーカスやナビゲーション、読み取り、エラー、非表示時の状態では、そのフィールドの値を更新しない。 | `var(--sf-transparent)`; タイプに応じて |
| `--sf-textarea-border-color` | 平静な状態でのフィールドの枠。 | `var(--sf-outline)`; タイプに応じて |
| `--sf-textarea-color` | 入力されたテキストの色。アクセス不可の場合、そのプロパティ。 | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | 領域の角の丸めです。 | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | テキストの前におよび後にフィールド内での余白。 | `calc(var(--sf-space-1) - var(--sf-px))`; サイズに応じて変化する |
| `--sf-textarea-padding-block` | テキストからフィールドの上と下に余白をつける。 | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; サイズに応じて変化する |
| `--sf-textarea-invalid-border-color` | エラー時のフィールドの枠（枠付きビュー） | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-textarea`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | 未設定。モディファイアによる設定例：`.sf-textarea textarea`: `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--auto-grow textarea[rows]`: `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | 未設定。モディファイアによる設定例：`.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-label`: `transparent` | `background-color` |
| `--sf-textarea-label--gap` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | 未設定。モディファイアによる設定例：`.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | 未設定。モディファイアによる設定例：`.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-required`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-text`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-textarea .sf-textarea-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | 未設定。モディファイアによる設定例：`.sf-textarea textarea`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | 未設定。モディファイアによる設定例：`.sf-textarea textarea:not(:disabled):not(.disabled):focus`: `none` | `box-shadow` |
| `--sf-textarea-textarea--color` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | 未設定。モディファイアによる設定例：`.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | 未設定。モディファイアによる設定例：`.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## 関連項目

- [入力フィールド](/ja/components/forms/inputs/)
- [マルチラインフィールド — スマートコンポーネント](/ja/smart/forms/textarea/)
