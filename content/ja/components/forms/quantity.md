---
title: "数量入力"
description: "数値を直接入力するか、増減ボタンで指定の刻み幅ずつ変更します。"
profile: reference
---

# 数量入力

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

数値のフィールドは、キーボードから数値を入力するか、または「−」と「+」のボタンを使って指定されたステップで値を変更できます。商品数、席数、参加者数などの制限された数値に適しています。任意のテキストの入力には、[テキストフィールド](/ja/components/forms/inputs/)を使用してください。ボタンのないシンプルな数値フィールドは、フィールド内に単位を表示し、クラス `sf-quantity--steppers-none`（行 `sf-quantity-row`、単位 `sf-quantity-unit`、数値の後に表示）を適用します。このようなフィールドは [スマート数値フィールド](/ja/smart/forms/quantity/)（`steppers="none"`）と呼ばれます。同様の設定で、カートモード（行 `removable`）が利用可能です。下限では「−」の代わりにカートが表示され、ページでは「戻す」のオプションが提供されます。

## サンプル

:::example {id="components/quantity/overview" label="席数のフィールド" preview=sandbox log="change" log_console=true log_open=false}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `label.sf-quantity` → タイトル `sf-quantity-label` および `sf-quantity-wrap` に、縮小ボタン、ネイティブの `<input>` および拡大ボタン。

- エンベロープ — `<label class="sf-quantity">` でサイズとユーティリティを持つ `flex flex-col`。コンポーネントのスクリプトは `.sf-quantity` にフィールドを検出する。
- ラベルには `sf-quantity-label` 内の `sf-quantity-text` を使います。`sf-quantity-required` のアスタリスクは必須入力を示します。スクリプトが `aria-labelledby` でラベルと入力欄を関連付けます。
- 2つのボタン `sf-quantity-count` — 1つ目は減らし、2つ目は増やす。静かな中立的なボタンで、アイコンは背景のないもの： `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant`、 `type="button"` および独自の `aria-label`。背景はマウスオーバー時にのみ表示される。ボタンのサイズは `sf-quantity` で指定される：どんなサイズクラスがマークアップに指定されても、フィールドより1段階小さい。
- `<input type="text">` は `inputmode="numeric"` または `"decimal"` に値を保持し、 `name` です。 `min`、 `max` および `step` は範囲とステップを定義します。タイプ `text` は、ページの言語設定による数値のフォーマットを表示するため選ばれました。

## バリエーション

### サイズ

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` • [リファレンス](#クラス)

5段階の高さは、テキストフィールドと同じ：コンピュータでは28px、32px、40px、48px、56px。フィールドの高さは、同じ段階のテキストフィールドと同じです。サイズは、サブテキスト、フィールド、ボタンを一緒に変更します。

:::example {id="components/quantity/sizes" label="数量フィールドのサイズ"}
:::

### 幅

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [リファレンス](#クラス)

フィールドの幅は、そのフィールドが対象とする値によって決定されます。 `short` — 20文字（日付、数字、コード）、 `medium` — 28文字（名前、電話番号）、 `long` — 44文字（パス、Eメール、住所）。フィールドにクラスをルートに設定します（`.sf-quantity`）：フィールドはこの段の幅を超えず、そのコンテナーの幅を超えません。文字のサイズ、密度、電話画面に応じて記号が決まります。文字サイズが16、140、196、308pxのとき、それぞれ160、224、352pxになります。密度がコンパクトで電話画面ではその値が適用されます。クラスがなければ、フィールドはコンテナー全体の幅を占めます。スマートコンポーネント `sf-input-quantity` は設定 `width="short | medium | long"` で同じクラスを適用するため、最初のフレームから幅が一致します。

:::example {id="components/quantity/width" label="数量フィールドの幅"}
:::

### 種類

`sf-quantity--filled` • [リファレンス](#クラス)

デフォルトでは、フィールドは細い境界線で区切られます。 `sf-quantity--filled` は枠線のないトーン表面で区切られ、下端に線をもつ — つまり `sf-input--filled` のように：密度の高いフォームやパネル用です。ポインタの下では、入力中は色が段階的に濃くなるため、通常の境界線が適用され、エラーまたはアクセスできないフィールドにはそれぞれの色が適用されます。1つのフォームでは1つのスタイルを維持してください。

:::example {id="components/quantity/variants" label="境界線と塗りつぶしを持つフィールド"}
:::

### 境界とステップ

`min`, `max` および `step` に指定された input はボタンの範囲とステップを設定します。値が境界に達すると、ボタンは操作不能になります。フォーカスを離した際に手動で入力された値は範囲内で制限されますが、ステップに丸められません。空のフィールドは空のままになります。小数点以下の桁数はデフォルトで `step` から取得されます。

:::example {id="components/quantity/bounds" label="整数部と小数部のステップ"}
:::

### 数値のフォーマット

フィールドはページの言語設定に従った形式で数値を表示します。 `data-locale` は別のロケールを `Intl.NumberFormat` の形式で指定し、 `data-precision` は区切り記号後の桁数を指定し、 `data-grouping="false"` は桁区切りを無効にします。

:::example {id="components/quantity/formatting" label="ロシア語および英語形式"}
:::

### 入力モード

デフォルトでは、入力から数値でないすべての文字を削除します。 `data-input-mode="strict"` では、不正な文字を打つことまたは挿入することはできません。 `data-allow-negative="true"` ではマイナスを許容し、 `data-allow-decimal="true"` では小数部分を許容します。小数部分が許容されるのは、精度がゼロより大きい場合です。 `data-mask="true"` では、Frameworkの数値マスクが有効になります。このマスクは値を `min` と `max` の範囲内で保持し、必要な桁数で保持しますが、桁はグループ化されません。

:::example {id="components/quantity/input-modes" label="厳格な入力と数値マスク"}
:::

## 状態

状態は input のネイティブ属性を定義します。エラー時には only ボーダークラスが必要です。ボタンのアクセシビリティは、input の状態と値に基づいてスクリプトが設定します。マウスオーバー時のコンポーネントは自動で表示されます。

### 境界で

値が `min` のとき、減らしボタンは使用不可です。値が `max` のとき、増らしボタンが有効です。

:::example {id="components/quantity/state-boundary" label="境界で"}
:::

### 読み取り専用

ネイティブ `readonly` はフォーカス順序とコピー可能に保持し、両方のボタンは非表示になります。

:::example {id="components/quantity/state-readonly" label="読み取り専用のフィールド"}
:::

### 無効

ネイティブ `disabled` はすべてのフィールドを暗黒にし、両方のボタンを無効にします。値はフォームから送信されません。

:::example {id="components/quantity/state-disabled" label="アクセスできないフィールド"}
:::

### エラー

ラッパーのクラス `error` は、フレームをエラーの色で塗りつぶします。「minus」および「plus」ボタンはその色を維持します。エラーのテキストは、フィールド `sf-quantity-hint-text-wrap` の下の行に `data-field-message="error"` で配置します。その行はエラーの色で塗られます。また、スクリプトは自動的に input `aria-invalid="true"` をマークし、それに関連付けるメッセージ（`aria-describedby` および `aria-errormessage`）を紐づけます。エラーがなければ、その行はフィールドの下に常に説明として表示されます。

:::example {id="components/quantity/state-error" label="エラーがあるフィールド"}
:::

### フォーカス

フォーカスされているフィールドまたはボタンは、Tabキーで移動したりマウスでクリックしたりした際に、フォーカスリングを表示します。例のフィールドにTabキーで移動またはマウスでクリックしてください。

:::example {id="components/quantity/state-focus" label="フォーカスされているフィールド"}
:::

## アクセシビリティ

- 表示されるサインはフィールドを指定し、各ボタンはそれぞれ `aria-label` を取得します。それはそのボタンが変更する内容を示します。「席数を減らす」。
- ボタンとフィールドはフォーカス順に配置されています。値はキーボード入力またはスペースキーまたはEnterキーの押下で変更されます。
- 境界で非表示のボタンは、画面読み上げ機がそのボタンを非表示と認識します。範囲の境界は、ナビゲーションまたはヒントに表示してください。
- エラーをテキストでご連絡ください。単一の色では不十分です。サーバー側での値の検証はアプリケーションの責任です。
- 強制色モードでは、フォーカスリングはシステム色で描かれます。

## JavaScript

ボタンをクリックすると、値がステップ分変更され、input要素にポップアップイベントが生成されます `change`。キーボード入力では通常の `input` と `change` が発生します。フォーム内のリセットはinputの初期値を元に戻します。reset処理でキャンセルされた値は変更されません。

:::example {id="components/quantity/reset" label="フォームのリセット"}
:::

ページはイベント `change` で注文の合計額を再計算します。

:::example {id="components/quantity/total" label="数量による合計" preview=sandbox log="change" log_open=false}
:::

コンポーネントはクラス `Quantity` を登録します。 `SF.Loader` はイベント `sf-loader-init` が `window` に発生した際に出現し、 `SF.Loader.ready('Quantity', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: '座席数', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: '座席数を減らす', incrementLabel: '座席数を増やす'},
  });
  document.querySelector('#order').append(field.render());
}));
```

パラメータ: `label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` または `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon`, `incrementIcon`。パラメータが指定されていない場合、フィールドは必須ではありません且つラベルは付与されません。 `label` を設定し、値が必須な場合に `required` を指定してください。ボタンの名前はページの言語で「値を減らす」および「値を増やす」となり、 `decrementLabel` および `incrementLabel` は変更される内容を明確にします。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-quantity` |
| 構成要素 | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| モディファイザー | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| サイズ | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-quantity`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-quantity-background-color` | 入力フィールドの非アクティブ時。エラー時には独自の処理です。 | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | フォーカス時、クリック時、エラー時、非表示時それぞれで異なる表示。 | `var(--sf-outline)` |
| `--sf-quantity-border-width` | すべての側面のフォームの枠の厚さです。 | `var(--sf-px)` |
| `--sf-quantity-radius` | 領域の角の丸めです。 | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | フィールド内の数字の色。非利用フィールドにはその性質があります。 | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | 「−」の前にと「+」の後に存在するフィールド内の余白は、デフォルトでボタンの上・下のギャップと等しく、そのためボタンはすべての境界から同じ距離に位置します。 | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`; サイズに応じて変化する |
| `--sf-quantity-padding-block` | コンテンツの上と下のパディングの内側間隔。 | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; サイズに応じて変化する |
| `--sf-quantity-gap` | ボタンと数値の間の間隔。クラスコンポーネントの値。sf-input-quantity では 0 で、ボタンは数値に隣接して表示されます。 | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | 「−」および「+」のボタンの角を丸める。 | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | エラー時のフィールドの枠。 | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-quantity`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-quantity--inset` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1`: `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`: `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap input`: `transparent` | `background-color` |
| `--sf-quantity-input--color` | 未設定。モディファイアによる設定例：`.sf-quantity input`: `var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-label`: `transparent` | `background-color` |
| `--sf-quantity-label--gap` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | 未設定。モディファイアによる設定例：`.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | 未設定。モディファイアによる設定例：`.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-required`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-text`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | 未設定。モディファイアによる設定例：`.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`: `none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | 未設定。モディファイアによる設定例：`.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | 未設定。モディファイアによる設定例：`.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## 関連項目

- [テキストフィールド](/ja/components/forms/inputs/)
- [アイコンボタン](/ja/components/actions/icon-buttons/)
