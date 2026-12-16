---
title: "国番号"
description: "国番号と、その国に合った形式で電話番号を入力できます。"
profile: reference
---

# 国番号

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

国番号フィールドには国際電話番号を入力します。国旗が選択中の国を示し、リストから国を変更すると、入力マスクがその国の形式を適用します。対象の国があらかじめ決まっている場合は、マスク付きの[テキストフィールド](/ja/components/forms/inputs/)で十分です。

## サンプル

:::example {id="components/country-code/overview" label="国を選択する電話番号"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `label.sf-country-code` → タイトル `sf-country-code-label`、枠 `sf-country-code-field` に国選択ボタン `sf-country-code-left` および `<input type="tel">`、ヒント `sf-country-code-hint`。

- エンベロープ — `<label class="sf-country-code">` でサイズとユーティリティクラスを有し、 `flex flex-col`。その上に設定は属性内で定義される `data-*`。コンポーネントスクリプトは `.sf-country-code` に基づいてフィールドを検出する。
- `sf-country-code-left` 空の `sf-country-code-flag-icon` と矢印 `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>` — 国の選択ボタン。フラグスクリプトが自ら描画し、ボタンに `button` の役割と利用可能な名前を設定します。
- ネイティブの `<input type="tel">` には国番号を含む電話番号が入り、`name` と `required` を指定できます。通常の入力欄として `FormData`、検証、フォームのリセットに対応します。スクリプトは入力中も値の先頭に国番号を保持します。
- 国リスト `sf-country-code-list` スクリプトは243カ国を参照データから自動生成します。名称は、言語 `data-locale` またはページの言語で取得されます。
- `data-iso2` は初期の国を指定（ISO 3166-1 のコード、たとえば `RU`）、`data-max-items` は辞書から表示する国の数を指定します。

## バリエーション

### 国を選択

`sf-country-code--fixed-dial-code` • [リファレンス](#クラス)

`data-multi-country="true"`（デフォルト）は、国旗をクリックすると国リストが開きます。 `data-multi-country="false"` は `data-iso2` または `data-dial-code` の国を固定します。スクリプトは矢印を削除し、ラッパーに `sf-country-code--fixed-dial-code` クラスを設定し、フラグをボタンから外します。他の国の番号を採用できない場合に、固定された国を選択します。

:::example {id="components/country-code/modes" label="国を選択"}
:::

入力されたコードがどの国にも該当しない場合、スクリプトはフォームの外観に `sf-country-code--unknown` を設定します。フラグの場所には空の枠が残され、国を選択するボタンは不明なコードを表示します。

### サイズ

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` • [リファレンス](#クラス)

五段階 — `sf-country-code--size-1/3` から `sf-country-code--size-3` まで。テキストフィールドのように：フィールドの高さは、その段階のボタンと同じ高さです。サイズは、ラベル、枠、フラグ、およびリストを一括して変更します。

:::example {id="components/country-code/sizes" label="国コードフィールドのサイズ"}
:::

### マスク

マスクがなければ、番号は入力された状態のままです。 `data-use-mask="true"` は選択された国のマスクに従って番号をフォーマットします。国が変わるとマスクも変更されますが、入力された番号の部分は保持されます。 `data-mask-style="brackets"` はオペレーターまたは都市名を括弧で囲みます。すべての国の独自のマスクは `data-mask-pattern` で指定され、 `data-use-country-masks="false"` とともに設定されます。

:::example {id="components/country-code/masks" label="マスクなしとマスクありの国フィールド"}
:::

### 自国の国リスト

選択可能な国を限定するには、ラッパーに独自の一覧を入れます。`sf-country-code-list` の中に `sf-country-code-items` を置き、各 `sf-country-code-item` に `data-iso2`、`data-code`、任意の `data-mask-pattern` を指定します。項目の表示テキストがアクセシブルな名前になります。マスクの `0` は数字の入力位置です。国番号の桁もリファレンスと同じくゼロで記述してください。値の数字が先頭から順にゼロを置き換えます。一覧で制限できるのは選択肢だけです。国が許可されているかどうかはサーバーで検証します。

:::example {id="components/country-code/countries" label="2カ国リスト"}
:::

## 状態

アクセシビリティとフォーカスはネイティブフィールドを設定します。エラーは、ホルダーにクラス `error` を適用します。開いたリストは、スクリプトが自動で設定するクラス `open` を使用します。マウスオーバーでコンポーネントが表示されます。

### 開かれているリスト

国別のフラグ、Enter、スペース、または国ボタンの矢印キーを押すとリストが開きます。ラップ要素にクラス `open` が適用されます。国を選択する、Escapeキー、フィールドの外にクリック、またはフォーカスの離脱でリストが閉じられます。例では、国ボタンをクリックしてスクリプトがリストを開くように実装されています。これは人間がその操作を行う様子を再現しています。

:::example {id="components/country-code/state-open" label="公開された国リスト"}
:::

### 無効

ネイティブ `disabled` がフィールドに適用されると、フレーム、フラグ、テキストが暗く表示されます。スクリプトは、ラッパーにクラス `disabled` を設定し、国ボタンを無効にします。

:::example {id="components/country-code/state-disabled" label="アクセスできないフィールド"}
:::

### エラー

ラッパーに `error` クラスを付けると、入力欄の枠とその下の `sf-country-code-hint` がエラー色になり、ヒントがエラーメッセージになります。`aria-describedby` で入力欄と関連付け、入力欄に `aria-invalid="true"` を指定します。

:::example {id="components/country-code/state-error" label="不正な番号です"}
:::

### フォーカス

マウスでクリックまたはTabキーで移動した際に、フォーカスはテキストフィールドと同じように動作します。フィールドの境界がフォーカスカラーに変更され、内側に2pxの線幅で表示されます。国選択ボタンおよびリスト内の項目は、キーボード操作で選択された際に、フォーカスの境界線を表示します。例フィールドにクリックまたはTabキーで移動してください。

:::example {id="components/country-code/state-focus" label="フォーカスされているフィールド"}
:::

## アクセシビリティ

- 国選択ボタン — `role="button"` で `aria-haspopup="listbox"`、 `aria-expanded` と名前「国: 選択された国」。リスト — `role="listbox"`、項目 — `role="option"` で `aria-selected`。
- 矢印キー、Home、Endはリスト内のフォーカスを移動させます。文字列は国名で検索し、Enterまたはスペースキーで選択します。Escapeキーでリストを閉じ、フォーカスをボタンに戻します。
- 表示されるサインはフィールドを指定します。スクリプトはそのサインとヒントを関連付けます。
- ブラウザーは、1つの国コードを持つ必須フィールドを未入力と見なします。スクリプトは、国コードの後に数字が存在しない限り、チェックメッセージを表示します。
- スターと矢印は補助技術から隠されています。

## JavaScript

国を選択すると、フィールドの値が変更され、その上にポップアップイベント `input` および `change` が発生します。フォームのリセットにより、元の番号と国が復元され、リストが閉じられ、追加のイベントは発生しません。

:::example {id="components/country-code/form" label="フォームで" preview=sandbox log="input change" log_console=true log_open=false}
:::

`SF.CountryCode.setState(target, state)` はフィールドを変更します：`target` — エレメントまたはその中にある要素です。ステートフィールド：`value`、`disabled`、`open`、`iso2`、または`dialCode`（国を選択）。`value` および国を変更すると、`input` および `change` が生成されます。

:::example {id="components/country-code/set-state" label="コードから国" preview=sandbox log="change" log_open=true}
:::

コンポーネントはクラス `CountryCode` を登録します。 `SF.Loader` はイベント `sf-loader-init` が `window` に発生した際に出現し、 `SF.Loader.ready('CountryCode', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: '電話番号', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

パラメーターは `label`、`name`、`value`、`placeholder`、`hint`、`size`（`1/2`、`1`、`2`）、`required`、`disabled`、`open`、`locale`、`iso2`、`dialCode`、`multiCountry`、`useMask`、`useCountryMasks`、`maskPattern`、`maskStyle`（`native` または `brackets`）、`showCode`、`maxItems`、`countries`（独自一覧の項目は `iso2`、`dialCode`、`maskPattern`、`label`）、`flagBase` です。既定のラベルは `Label`、プレースホルダーはロシアの電話番号形式です。対象に合わせて明示的に指定してください。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-country-code` |
| 構成要素 | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| モディファイザー | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| サイズ | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-country-code`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-country-code-background-color` | 空の状態でフィールドの埋め込み。 | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | 静止時におけるフィールドの境界。ナビゲーション、フォーカス、エラー、オフ状態においてそれぞれ異なる。 | `var(--sf-outline)` |
| `--sf-country-code-radius` | 領域の角の丸めです。 | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | オフ状態時の番号の色。オフ状態時のプロパティ。 | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | オープンリスト国の埋め込み。 | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-country-code`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field`: `var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field`: `var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-flag`: `transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-flag-icon`: `transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | 未設定。モディファイアによる設定例：`.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`: `var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-hint`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-hint`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-hint`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field input`: `transparent` | `background-color` |
| `--sf-country-code-input--color` | 未設定。モディファイアによる設定例：`.sf-country-code input`: `var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 input`: `calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 input`: `var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-item`: `transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-item`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-label`: `transparent` | `background-color` |
| `--sf-country-code-label--gap` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-left`: `transparent` | `background-color` |
| `--sf-country-code-list--background-color` | 未設定。モディファイアによる設定例：`.sf-country-code.open .sf-country-code-list`: `var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | 未設定。モディファイアによる設定例：`.sf-country-code.open .sf-country-code-list`: `var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | 未設定。モディファイアによる設定例：`.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | 未設定。モディファイアによる設定例：`.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-required`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-text`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-country-code .sf-country-code-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | 未設定。モディファイアによる設定例：`.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-height-1/2)` | `line-height` |

## 関連項目

- [テキストフィールド](/ja/components/forms/inputs/)
- [国旗](/ja/components/content/flag/)
- [国コード — スマートコンポーネント](/ja/smart/forms/country-code/)
