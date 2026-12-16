---
title: "テキストフィールド"
description: "名前、メールアドレス、パスワード、検索語など、短いテキストを 1 行で入力します。"
profile: reference
---

# テキストフィールド

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

テキストフィールドは1行で短い値を受け取ります。名前、メールアドレス、パスワード、または検索キーワードなどです。改行が含まれるテキストは、[多行フィールド](/ja/components/forms/textarea/)を使用してください。ステップ付きの数値は、[数値フィールド](/ja/components/forms/quantity/)を使用してください。

## サンプル

:::example {id="components/inputs/overview" label="メールアドレスのヒントフィールド"}
:::

## マークアップ

上記の例は最小限の構成を示しています。構成は次の通りです： `label.sf-input` → タイトル `sf-input-label`、フレーム `sf-input-field` にネイティブの `<input>` とヒント `sf-input-hint-text-wrap`。タイトル内の「？」記号のフィールドは別に構成されています — [タイトルの説明フィールド](#補足説明付きのラベル) を参照してください。

- エンベロープ — `<label class="sf-input">` にサイズクラス、タイプクラス（`sf-input--bordered` または `sf-input--filled`）およびユーティリティ `flex flex-col` を持つ。コンポーネントスクリプトは `label.sf-input` に基づいてフィールドを検出する。
- ラベル — `sf-input-text` 内部に `sf-input-label`。スクリプトはそれを `aria-labelledby` でフィールドにリンクし、ヒントは `aria-describedby` でリンクし、フィールドが存在しない場合に `id` を表示します。
- `sf-input-field` フォームの枠を描き、inputと同一行に配置された要素を保持：入力の前にアイコン、そのあとテキスト `sf-input-right`、ヒントのアイコンを末尾に配置。
- ネイティブ `<input>` は値、 `name`、タイプ、 `required`、 `readonly`、 `disabled`、 `autocomplete`、 `inputmode`、 `minlength`、 `maxlength` および `pattern` を保持します。ブラウザーはそれらを検証し、別なコードなしに送信します。
- Placeholder はフォーマットの例を表示しますが、ラベルを置き換えません。

## バリエーション

### 種類

`sf-input--bordered`, `sf-input--filled` • [リファレンス](#クラス)

`sf-input--bordered` フォンの背景上でのフォームには、境界線で区切られます。 `sf-input--filled` 密集したフォームやパネルには、トーンの表面で区切られます。 フィールド内にフォーカスがあるときは、そのフィールドは表面の背景を取得します（境界線を持つフィールドと同じ）。 ビューの動作と状態は同じです。 1つのビューを1つのフォームにのみ使用してください。

:::example {id="components/inputs/variants" label="境界線と塗りつぶしを持つフィールド"}
:::

### サイズ

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` • [リファレンス](#クラス)

五段階 — `sf-input--size-1/3`、`sf-input--size-1/2`、`sf-input--size-1`、`sf-input--size-2` および `sf-input--size-3`：コンピュータでは 28px、32px、40px、48px および 56px です。これは、同じ段階のボタンと同じサイズです。フィールドの高さは、同じ段階のボタンと同じです。サイズは、テキスト、サブテキスト、アイコン、ヒントを含めて一括で変更します。

タッチ端末では、テキストフィールドの文字サイズは16px以上である必要があります。これにより、iOS Safariがフォーカス時にページを拡大しません。行高とフィールドの高さは、サイズのステップに従います。このルールは、Framework内のすべてのフィールドおよびその `input`、`textarea`、`select`に適用されます。

:::example {id="components/inputs/sizes" label="テキストフィールドのサイズ"}
:::

### 幅

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [リファレンス](#クラス)

フィールドの幅は、そのフィールドが対象とする値によって決定されます。 `short` — 20文字（日付、数字、コード）、 `medium` — 28文字（名前、電話番号）、 `long` — 44文字（パス、Eメール、住所）。フィールドにクラスをルートに設定します（`.sf-input`）：フィールドはこの段の幅を超えず、そのコンテナーの幅を超えません。文字のサイズ、密度、電話画面に応じて記号が決まります。文字サイズが16、140、196、308pxのとき、それぞれ160、224、352pxになります。密度がコンパクトで電話画面ではその値が適用されます。クラスがなければ、フィールドはコンテナー全体の幅を占めます。スマートコンポーネント `sf-input` は設定 `width="short | medium | long"` で同じクラスを適用するため、最初のフレームから幅が一致します。

:::example {id="components/inputs/width" label="値のフィールドの幅"}
:::

### 値の型

タイプはネイティブ属性 `type`: `text`, `email`, `password`, `search`, `tel` または `url` を指定します。 `autocomplete` および `inputmode` と共に、スマートフォンでのキーボードと自動補完のヒントを決定します。フィールドの表示はタイプによって変更されません。

:::example {id="components/inputs/types" label="メール、パスワード、検索、電話"}
:::

### 構成

ラベルは必須です。必須入力の印 `sf-input-required` は支援技術から隠し、input の `required` で必須であることを伝えます。印があればスクリプトが属性を設定します。input の前の `sf-icon` は欄の用途を示します。国番号「+81」や「https://」など値の前に置くテキストは `sf-input-start` に、単位や通貨など値の後に置くテキストは `sf-input-right` 内の `sf-input-text` に入れます。どちらも値とは異なる補助テキスト色で表示します。末尾のキー表示は `sf-input-shortcut` を使います。枠の末尾のヒントアイコン `sf-icon sf-icon-hint` は `sf-input-hint` で囲みます。入力欄の下に常時表示する補足は `sf-input-hint-text-wrap` です。

フィールドのカーブを変更します `sf-input--radius-rounded`（完全に円形の端、アイコンはその位置を維持）および `sf-input--radius-square`（直角）。

:::example {id="components/inputs/composition" label="構成"}
:::

### 文字数カウンター

カウントはフィールドの下の行の末尾に配置されます。その行は `sf-input-message` が取得し、その中には `sf-input-hint-text-wrap` の説明と、一桁幅の数字を持つ `sf-input-count` カウントが表示されます。視覚的に表示されるカウントはスクリーンリーダーには見えません（`aria-hidden="true"`）。スクリーンリーダー用に、桁数は非表示の `sf-input-count-said` に記述され、そのすぐ後に `aria-live="polite"` が配置されます。スマートフィールドは自動で更新を行い、そのレイアウトではあなたのスクリプトがその処理を担当します。テキストが制限を超える場合、フィールドに `sf-input--over` と `error` を設定してください。最初のものはエラーの色でカウントを塗り、2つ目はエラーの枠を付与します。スマートフィールドは自動で両方のクラスを設定します。

:::example {id="components/inputs/counter" label="文字数カウンター"}
:::

### マスク

`data-mask="true"` に `label.sf-input` またはその input にマスクを適用し、シフトは `data-mask-pattern` を定義し、完全な設定は `data-mask-options`（`{"mask": "+{7}(000)000-00-00"}`）に記述される。input の設定はホルダーの設定よりも重要であり、 `data-mask-options` は `data-mask-pattern` より重要です。

テンプレートは次の通りです：

- `0` — 数字、`a` — 字母、`*` — 任意の文字記号。
- `{…}` — 値に含まれる定数部分： `+{7}` は `+7` を示し、マスクなしの値は `7` で始まる。
- `\` は次の文字をエスケープします。他の文字は定数部分で、表示には含まれますが値には含まれません。
- `[` および `]` は受け入れられ、考慮されません。マスクがラグぎみの間、すべての位置は必須ではありません。

`data-mask-lazy="false"` は全体のフォーマットを表示し、`data-mask-placeholder-char` は空の位置のシンボルを設定（`_`）。数値マスクは `{"mask": "Number"}` で、設定 `scale`（小数点後の桁数、デフォルトで 2 桁）、`radix`（デフォルトで `,`）、`thousandsSeparator`、`signed`、`min`、`max`、`padFractionalZeros` および `normalizeZeros` です。入力中はグループ化され、フィールドから離れた際には範囲内で制限され、必要な場合はゼロで補完されます。

入力マスクを使う場合も、適切な `type` を指定し、ブラウザーとサーバーの両方で値を検証してください。

:::example {id="components/inputs/mask" label="マスク付き電話"}
:::

### 補足説明付きのラベル

ラベルの隣に[「?」のヘルプマーク](/ja/smart/feedback/help-mark/)を置くと、クリックで補足説明を表示できます。マークを `<label>` の中に置くと、ラベルの操作対象がヘルプマークになり、ラベルを押したときに入力欄へ移らず説明が開いてしまいます。そのため、ラッパーは `<div class="sf-input">`、ラベルは `sf-input-text` クラスを持つ `<label for>` にし、`sf-input-label` 内でラベルとヘルプマークを隣に置きます。

スクリプトはフィールド自体でしか `label.sf-input` を検出しないため、 `div` を関連付けるために `SF.Input.setState(オーバーレイ, {})` を呼び出し、 `sf-loader-ready` の後に実行します。これにより、フィールド `aria-labelledby` と `aria-describedby` にヒントを提供し、それらと共にエラーを表示します。渡すオーバーレイをそのまま渡してください。 `div` 内の要素関数はオーバーレイに上げません。このフィールドはマスクを受け取りません。

:::example {id="components/inputs/help-mark" label="ラベルに「?」の記号が表示される場面"}
:::

### 操作ボタンを含むフィールド

入力欄の後ろの「コピー」「更新」「削除」などのボタンは同じ行に並べ、サイズ段階を揃えます。`sf-input--size-1` の欄にはサイズ 1 のボタンを使います。行に `flex flex-wrap items-cross-end gap-1`、入力欄に `grow basis-60` を付けると、入力欄が行の一部を起点に広がり、幅が足りなければ折り返します。ボタンを 1 つの `flex gap-1` にまとめると、一緒に欄の下へ移動します。`items-cross-end` はボタンをラベルではなく入力欄の下端に揃えます。

:::example {id="components/inputs/with-actions" label="ボタン付きAPIキー"}
:::

## 状態

状態は input のネイティブ属性を定義します。エラー時にはだけラッパーにクラスを設定します。コンポーネントへのマウスオーバーおよびクリックは自動で表示されます。

### 無効

ネイティブ `disabled` は、フレーム、テキスト、およびラベルを暗黒にします。フィールドはフォーカスを取得せず、フォームから送信されません。

:::example {id="components/inputs/state-disabled" label="両方のタイプの非表示フィールド"}
:::

### 読み取り専用

ネイティブ `readonly` はフォーカスの状態を維持し、値をハイライトしてコピーできるようにし、フォームとともに送信されます。このフィールドには、どちらのビューにおいても背景が存在しません。枠はより明るい（`--sf-outline-variant`）：入力場所としての印象を与えません。マウスオーバーまたはクリックによる変更はありません。

:::example {id="components/inputs/state-readonly" label="読み取り専用"}
:::

### エラー

ラッパーおよびinputにクラス `error` を適用すると、枠とヒントの色がエラーの色に変わります。エラーメッセージは `data-field-message="error"` のヒントに表示します。スクリプトはフィールド `aria-invalid="true"` をマークし、メッセージを `aria-errormessage` で関連付けます。

:::example {id="components/inputs/state-error" label="両方の種類のエラーを持つフィールド"}
:::

### フォーカス

マウスでクリックまたはTabキーで移動した際にフォーカスが付くと、フィールドの枠はフォーカスカラーで2pxの内側に設定され、外側にはリングが表示されません。そのため、スクロール可能なコンテナーが枠を切り捨てず、隣接要素もずれません。フィールドに塗りつぶしを適用した場合も、フォーカス時の背景は表面の色で表示されます。例のフィールドにクリックまたはTabキーで移動してください。

:::example {id="components/inputs/state-focus" label="フォーカスされているフィールド"}
:::

## アクセシビリティ

- 表示されるラベルは必須です：スクリプトはそのラベルをフィールドに結合します。コンパクトパネルで表示されないラベルの場合、input に `aria-label` を設定してください。
- フレーム内のアイコンは装飾的であり、 `aria-hidden="true"` を取得します。意味はラベルとヒントで伝えられます。
- 値を修正する方法を説明したテキストで誤りを報告してください。単一の色だけでは不十分です。
- `<label>` にボタンを配置しないでください。そのボタンをクリックしてもフォーカスがフィールドに移るような動作は行わないでください。
- 強制色モードでは、フォーカスリングはシステム色で描画されます。開始位置のアイコンと終了位置のテキストは、マークアップ順に配置され、右から左へ書く場合、その位置が入れ替わります。

## JavaScript

`SF.Input.setState(target, state)` はフィールドの状態を変更します。 `target` — エレメントの外殻 `label.sf-input` またはその中にある任意の要素、そして外殻自身については `div` です。状態フィールド: `value`, `disabled`, `error`（または `invalid`）および `errorMessage`。 `value` は `readonly` のフィールドも変更します。人間がそのフィールドを操作することはできませんが、コードは可能です。エラーのテキストはヒントに表示され、ヒントが存在しない場合はヒントを生成します。空文字列はヒントをクリアし、以前のヒントテキストはアプリケーションに戻されます。 `value` の変更後、フィールドはポップアップイベント `input` を受け取ります。

例では、ページがアドレスを検証し、フィールドのヒントにエラーを表示します。2つ目のボタンはコード内の値を変更します。

:::example {id="components/inputs/set-state" label="フィールドの状態をコードから取得する" preview=sandbox log="input" log_open=false}
:::

関数は、インプットがホルダー内にない場合に `false` を返します。

コンポーネントはクラス `Inputs` を登録します。 `SF.Loader` はイベント `sf-loader-init` が `window` に発生した際に出現し、 `SF.Loader.ready('Inputs', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: '勤務先のメールアドレス', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

パラメータ: `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` または `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (または `invalid`) と `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon`, `mask` と `maskPattern` または `maskOptions`。デフォルトのクラスはフィールドを必須とし、サブスクリプション `Label` と placeholder `placeholder` を設定します: `label`, `required` および `placeholder` を明示的に指定してください。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-input` |
| 構成要素 | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| モディファイザー | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| サイズ | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-input`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-input-background-color` | フォーカス時やエラー・非利用状態では、フィールドの色が変更されます。 | `var(--sf-transparent)`; タイプに応じて |
| `--sf-input-border-color` | 平静な状態でのフィールドの枠。 | `var(--sf-outline)`; タイプに応じて |
| `--sf-input-color` | 入力されたテキストの色です。 | `inherit` |
| `--sf-input-radius` | 領域の角の丸めです。 | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | 行方向のコンテンツの前におよび後に適用される内側のマージンです。 | `calc(var(--sf-space-1) - var(--sf-px))`; サイズに応じて変化する |
| `--sf-input-padding-block` | コンテンツの上と下のパディングの内側間隔。 | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; サイズに応じて変化する |
| `--sf-input-invalid-border-color` | エラー時のフィールドの枠（枠付きビュー） | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-input`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | 未設定。モディファイアによる設定例：`.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | 未設定。モディファイアによる設定例：`.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | 未設定。モディファイアによる設定例：`.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`: `none` | `box-shadow` |
| `--sf-input-field--line-color` | 未設定。モディファイアによる設定例：`.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`: `var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-hint`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--bordered .sf-input-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-field input`: `transparent` | `background-color` |
| `--sf-input-input--color` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--bordered input`: `var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 input`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 input`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-label`: `transparent` | `background-color` |
| `--sf-input-label--gap` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-label`: `var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-label`: `var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-left`: `transparent` | `background-color` |
| `--sf-input-placeholder--color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-required`: `var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-right`: `transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-input .sf-input-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | 未設定。モディファイアによる設定例：`.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-height-1/3)` | `line-height` |

## 関連項目

- [テキストエリア](/ja/components/forms/textarea/)
- [数量入力](/ja/components/forms/quantity/)
- [テキストフィールド — スマートコンポーネント](/ja/smart/forms/inputs/)
