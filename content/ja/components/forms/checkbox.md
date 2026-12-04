---
title: "チェックボックス"
description: "他の項目とは独立して値をオンまたはオフにします。"
profile: reference
---

# チェックボックス

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

チェックボックスは独立したパラメータを設定するか、リストから複数の値を選択する場合に使用します。相互に排他的な選択肢のうち1つを選択する場合は、[ラジオボタン](/ja/components/forms/radio/)を使用し、設定の即時有効化には[スイッチ](/ja/components/forms/switch/)を使用します。

## サンプル

:::example {id="components/checkbox/overview" label="ラベル付きチェックボックス"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `label.sf-checkbox` → `sf-checkbox-box` に `<input type="checkbox">` と `sf-icon` が含まれ、 `sf-checkbox-container` にサブタイトルが付与されます。

- エントリーフレーム — `<label class="sf-checkbox">`: これにより、わかりやすい名前とクリック可能な領域が提供されます。コンポーネントのスクリプトは、フラグを `label.sf-checkbox` で検索します。
- ネイティブ `<input type="checkbox">` — インプット ソース `name`、 `value`、 `checked`、 `disabled`、 フォーカス、およびフォームの送信。直接の子要素として `sf-checkbox-box` に存在する。CSS ではその input だけが隠され、その他の場所ではブラウザーのフラグとして表示される。
- `sf-icon` input の後にマークを描く：スクリプトはその中に `check` を書き、選択された場合に `remove` を書き、混合状態ではその他の値を設定する。これがないとインジケータは空になる。
- テキスト — `sf-checkbox-container`: サイン `sf-checkbox-label` 内部 `sf-checkbox-top` または直接コンテナー内で、説明 — `sf-checkbox-description`.

## バリエーション

### サイズ

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` • [リファレンス](#クラス)

3ステップ — `sf-checkbox--size-1/2`、`sf-checkbox--size-1`、`sf-checkbox--size-2`。フォームのフィールド、ラジオボタン、スイッチに似た構成です。サイズはインジケーター、ラベル、説明を一括して変更します。フォーム内のフィールドやボタンのステップは、そのフォームと同じサイズを使用します。チェックボックスのリストでは、リストのサイズを採用します。

:::example {id="components/checkbox/sizes" label="フラグのサイズ"}
:::

### 構成

ラベルは必須です：ラベルはアクセス可能な名前を提供します。説明は `sf-checkbox-description` に追加されます。ヒントは [«?»](/ja/smart/feedback/help-mark/) `sf-help-mark` で `sf-checkbox-top` にラベルの側に配置されます。これは別々のボタンで、ヒントを表示し、チェックマークを設定しません。ラベル内のシンプルなアイコン `sf-icon` にはヒント機能は適用されません。コンポーネントのスクリプトは自動的にラベルと説明を入力（`aria-labelledby` および `aria-describedby`）に結びつけます。あなたが設定した `id` はスクリプトが保存します。

:::example {id="components/checkbox/composition" label="ラベル、説明およびマーク"}
:::

### インジケータの位置

インジケータの位置は `<label>` 内の2つの部分の順序を定義します。行の最初では通常の形式に一致し、最後では設定行で、すべてのインターフェイスで共通の構成になります。

:::example {id="components/checkbox/position" label="インジケータの位置"}
:::

## 状態

すべての状態はネイティブな input で扱います。エラーのときだけ、ラッパーにクラスを適用します。コンポーネントへのマウスオーバーおよびクリックは自動で表示されます。

### マークされました

ネイティブ `checked` はインジケータをメインカラーで塗り、マーカーを設定します。

:::example {id="components/checkbox/state-checked" label="チェックされていないおよびチェックされている" preview=sandbox}
:::

### 混合型

混合状態とは、子要素の一部が選択された状態を意味します。インジケータは線を表示し、マークではなく表示します。このような動作を持つHTML属性は存在せず、第三の送信値も生成しません。その状態は `input.indeterminate = true` または `data-indeterminate` のプロパティまたは属性で指定され、コンポーネントのスクリプトが接続時に一度だけプロパティに転送されます。以降はJavaScriptを通じて状態を変更します。

:::example {id="components/checkbox/state-indeterminate" label="混合型"}
:::

### 無効状態

ネイティブ `disabled` は、チェックボックスのどの状態でもインジケータおよびテキストを非表示にし、フラグはフォーカスを取得せず、フォームから送信されません。

:::example {id="components/checkbox/state-disabled" label="アクセス不可能なチェックボックス"}
:::

### エラー

ラッパーのクラス `error` でインジケータの枠をエラー色に塗りつぶします。エラーメッセージは説明に配置します。スクリプトがその要素を input と自動で関連付けます。input は `aria-invalid="true"` を取得します。

:::example {id="components/checkbox/state-error" label="エラーのフラグ"}
:::

### フォーカス

Tabキーで移動する際に、インジケータは `:focus-visible` でフォーカスリングを取得します。例では、input要素にクラス `focus-visible` を適用してフォーカスを表示しており、CSSコンポーネントはこのクラスと `:focus-visible` を同等に読み取ります。

:::example {id="components/checkbox/state-focus" label="フォーカス中のフラグ"}
:::

## アクセシビリティ

- 表示されるサインは、inputと同じ `<label>` 内にあります。
- フラググループは `<fieldset>` に `<legend>` で囲み、ラベルは全体の質問を示し、複数の選択が可能であることを伝えます。グループ内の各フラグは独自の値を送信します。
- 誤りをテキストでご連絡ください。一つの色だけでは不十分です。
- 事由なしに事前に選択しないでください。
- チェックボックスはスペースキーで切り替えます。フォーカスが表示されると、コンポーネントが描画されます。
- 文字の先頭に配置されるインジケータは、論理的な先頭に位置し、右から左へ書く場合に反転する。

:::example {id="components/checkbox/group" label="チェックボックスグループ"}
:::

クラスフラグ — テキスト行：ステップ行はグループのコンテナーを定義します。標準のステップ行（サイズ40で `1`、説明付きで60、コンパクト領域で32）を持つ準備されたグループは、[選択肢から](/ja/smart/forms/input-choice/) `sf-input-choice` で `appearance="list"` またはスマートフラグを使用します。

## JavaScript

`SF.Checkbox.setState(input, state)` ナイティブのチェックボックスの状態を変更し、インジケータをリレンダリングします。

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

関数は、のみ `<input type="checkbox">` およびフィールド `checked`、`indeterminate`、`disabled` を受け取り、その他の要素に対しては `false` を返します。イベント `change` は生成しません。値の変更後、アプリケーションは自動的に必要なイベントを送信し、自らのデータモデルを更新します。

コンポーネントはパラメータからフラグを集めるクラス `Checkbox` を登録します。 `SF.Loader` はイベント `sf-loader-init` が発生した際に `window` に表示されます。 `SF.Loader.ready('Checkbox', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: '更新情報を受け取る', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

パラメータ: `title`, `description`, `help` (ヒントアイコンの名前), `size` (`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled`, `indeterminate`。 `attrs` は input に、 `attrs.class` のクラスはラッパーに設定されます。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-checkbox` |
| 構成要素 | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| サイズ | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-checkbox`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-checkbox-background-color` | 四角の塗りつぶしはマーキングなし。マーキングありの場合は誤りおよびアクセス不可の状態で別々に処理します。 | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | 四角のフレーム（マーキングなし）。マーキングあり、マウスオーバー、エラー、アクセス不可についてはそれぞれ異なる。 | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | 四辺のフレームの厚さです。 | `var(--sf-px)` |
| `--sf-checkbox-radius` | 四角の角の丸め方 | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | 正方形の幅と高さ。 | `var(--sf-text-height-1)`; サイズに応じて変化する |
| `--sf-checkbox-gap` | 四角とラベルの間のスペース：行内でのスペース、--sf-space-1/2 で、どのサイズでも（12。コンパクトモードおよびタブレットでは8）。 | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | マークされた、未定義の状態または押されたときには四角の塗りつぶしと枠を表示し、エラーまたはオフ状態ではそれぞれ独自のスタイルを適用します。 | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | エラー時の四角形フレーム。 | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-checkbox`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | 未設定。モディファイアによる設定例：`.sf-checkbox--size-1/2`: `var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | 未設定。モディファイアによる設定例：`.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`: `none` | `box-shadow` |
| `--sf-checkbox-box--height` | 未設定。モディファイアによる設定例：`.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | 未設定。モディファイアによる設定例：`.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-container`: `transparent` | `background-color` |
| `--sf-checkbox-description--color` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | 未設定。モディファイアによる設定例：`.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | 未設定。モディファイアによる設定例：`.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-label`: `transparent` | `background-color` |
| `--sf-checkbox-label--color` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-label`: `var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-label`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | 未設定。モディファイアによる設定例：`.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-label`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | 未設定。モディファイアによる設定例：`.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-top`: `transparent` | `background-color` |
| `--sf-checkbox-top--gap` | 未設定。モディファイアによる設定例：`.sf-checkbox .sf-checkbox-top`: `var(--sf-space-1/4)` | `gap` |

## 関連項目

- [ラジオボタン](/ja/components/forms/radio/)
- [スイッチ](/ja/components/forms/switch/)
- [フラグ — スマートコンポーネント](/ja/smart/forms/checkbox/)
