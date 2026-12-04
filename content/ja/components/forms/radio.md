---
title: "ラジオボタン"
description: "互いに排他的な選択肢から 1 つを選びます。"
profile: reference
---

# ラジオボタン

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

ラジオボタンは、グループ内の正確に1つのオプションを選択するときに使用します。独立したパラメータの場合は[チェックボックス](/ja/components/forms/checkbox/)、長いリストの場合はドロップダウンリストを使用してください。

## サンプル

:::example {id="components/radio/overview" label="ラジオボタングループ"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `label.sf-radio-button` → `sf-radio-button-box` に `<input type="radio">` および `sf-radio-button-mark` が含まれ、 `sf-radio-button-container` にサブタイトルが付与されます。

- エントリ — `<label class="sf-radio-button">` でクラス名: クリック可能な領域とアクセス可能な名前を提供します。コンポーネントスクリプトは `label.sf-radio-button` でラジオボタンを検出します。
- ネイティブ `<input type="radio">` — インプット、ソース `name`、 `value`、 `checked`、 `disabled`、 フォーカス、フォームの送信に使用。グループ内のすべてのボタンは同じ `name` を共有。Input は `sf-radio-button-box` の直接の子要素として存在：CSS はその Input をのみ非表示にできる。
- `sf-radio-button-mark` 選択されたボタンのポイントを描く。それは装飾的であり、`aria-hidden="true"` を取得する。
- テキスト — `sf-radio-button-container`: サイン `sf-radio-button-text` 内部 `sf-radio-button-top` または直接コンテナー内で、説明 — `sf-radio-button-description`.
- クラス付きラジオボタン — テキスト行：グループ内の行数はコンテナーを定義します。標準的な行間（サイズ40で `1`、説明付きでは60、コンパクト領域では32）の準備済みグループは [選択肢から](/ja/smart/forms/input-choice/) `sf-input-choice` で `appearance="list"` またはスマートラジオボタンを使用します。

## バリエーション

### サイズ

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` • [リファレンス](#クラス)

3ステップ — `sf-radio-button--size-1/2`、`sf-radio-button--size-1`、`sf-radio-button--size-2`。フォームのフィールド、チェックボックス、スイッチの構造と同様です。サイズはインジケーター、ラベル、説明を一括して変更します。フォーム内のフィールドおよびボタンのステップを同じものにします。

:::example {id="components/radio/sizes" label="ラジオボタンのサイズ"}
:::

### 構成

ラベルは必須です：ボタンに利用可能な名前を提供します。説明は `sf-radio-button-description` で追加されます。ヒントは [«?»](/ja/smart/feedback/help-mark/) `sf-help-mark` で `sf-radio-button-top` にラベルの側に配置され、これは別々のボタンで、ヒントを表示し選択を変更しません。コンポーネントのスクリプトは自動的にラベルと説明を input と関連付けます。

:::example {id="components/radio/composition" label="ラベル、説明およびマーク"}
:::

### インジケータの位置

インジケータの位置は、 `<label>` 内の部分の順序を決します。行の最初では通常の形式に一致し、最後では設定行に該当します。終端の位置にしたい場合は、 `sf-radio-button-container` を最初に設定し、 `content-main-between` のラッパーを追加してください。

:::example {id="components/radio/position" label="インジケータの位置"}
:::

## 状態

すべての状態はネイティブな input で扱われ、エラーの際だけラッパーにクラスが必要です。コンポーネントスクリプトは、ラッパーに `active` および `disabled` のクラスを同期させます。マウスオーバーでコンポーネントが表示されます。

### 選択状態

ネイティブ `checked` は、フレームをメインカラーで塗り、点を設置します。1つのボタンを選択すると、その `name` の他のボタンがその状態から解除されます。

:::example {id="components/radio/state-checked" label="選ばれていないと選ばれた"}
:::

### 無効状態

ネイティブ `disabled` は、選択状態に関わらずインジケータおよびテキストを暗黒にします。ボタンはフォーカスを取得せず、フォームから送信されません。

:::example {id="components/radio/state-disabled" label="アクセス不可なラジオボタン"}
:::

### エラー

ラッパーのクラス `error` でインジケータの枠をエラー色に塗りつぶします。エラーメッセージは説明に配置します。スクリプトがその要素を input と自動で関連付けます。input は `aria-invalid="true"` を取得します。

:::example {id="components/radio/state-error" label="エラーがあるラジオボタン"}
:::

### フォーカス

Tabキーで移動する際に、インジケータは `:focus-visible` でフォーカスリングを取得します。例では、input要素にクラス `focus-visible` を適用してフォーカスを表示しており、CSSコンポーネントはこのクラスと `:focus-visible` を同等に読み取ります。

:::example {id="components/radio/state-focus" label="フォーカス時のラジオボタン"}
:::

## アクセシビリティ

- グループを `<fieldset>` で `<legend>` で囲みます：legend は上の例のように総合的な質問を呼びます。
- 表示されるサインは、inputと同じ `<label>` 内にあります。
- Tabキーは、フォーカスを選択されたボタンにグループ内に移動させます。矢印キーはグループ内の選択を変更します — これは1つの `name` におけるブラウザーの動作です。
- 誤りをテキストでご連絡ください。一つの色だけでは不十分です。
- 文字の先頭に配置されたインジケータは、論理的な先頭に位置し、右から左へ書く場合に反転される。強制色モードでは、インジケータはシステム色で描かれる。

## JavaScript

`SF.Radio.setState(input, state)` は `checked` および `disabled` のネイティブラジオボタンのフィールドを変更し、そのグループ全体を再描画します。

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

関数は only `<input type="radio">` を受け取り、他の要素に対しては `false` を返します。イベント `change` は生成しません。フォームのリセットはスクリプトが自ら監視します。

コンポーネントはクラス `Radio` を登録します。 `SF.Loader` はイベント `sf-loader-init` が `window` に発生した際に出現し、 `SF.Loader.ready('Radio', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: '配達員', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

パラメータ: `title`, `description`, `help` (ヒントアイコンの名前), `size` (`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled`。 `type: 'font'` クラスはすべてのサンプルを収集します: `count` はタイルの数、 `text` はサンプル、 `value` および `description` は値と説明の配列、 `checked` は選択されたタイルの番号です。 `attrs` は input に転送され、 `attrs.class` のクラスはコンテナーに適用されます。

## クラス

**`sf-radio-button`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-radio-button` |
| 構成要素 | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| サイズ | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| 対象 | クラス |
|:---|:---|

**`sf-radio-group`**

| 対象 | クラス |
|:---|:---|

**`sf-radio-text`**

| 対象 | クラス |
|:---|:---|

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-radio-button`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-radio-button-background-color` | リングの塗装。焦点では独自の。 | `transparent` |
| `--sf-radio-button-border-color` | マーキングのないリングの色。マーキングがあるもの、ナビゲーション、エラー、およびアクセスできないものについては、それぞれの性質です。 | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | リングの厚さ。 | `var(--sf-px)` |
| `--sf-radio-button-color` | 休止時のお知らせの色。非表示時はそのプロパティを持つです。 | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | リングの幅と高さ | `var(--sf-text-height-1)`; サイズに応じて変化する |
| `--sf-radio-button-gap` | 円とラベルの間のスペース：行内でのスペース、--sf-space-1/2 で任意のサイズで（12。コンパクトモードおよびタブレットでは8）。 | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | 選択状態でのリングとラベル（リングの枠、ラベルの塗りつぶし）。オフ状態ではそれぞれ異なる。 | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | エラー時のラジオボタンのリング。 | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### 内部構造

その他の変数はコンポーネントの内部接続です。モディファイカが値を設定し、その一部は読み取ります。その名前や構成は各バージョンで変更される可能性があるため、プロジェクトでは定義していません。デフォルト値はブロックの基本ルールから（`.sf-radio-button`、`.sf-radio-wrap`、`.sf-radio-group`、`.sf-radio-text`）。その変数はモディファイカのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-radio-button--background-color` | 未設定。モディファイアによる設定例：`.sf-radio-wrap--type-font:hover`: `transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | 未設定。モディファイアによる設定例：`.sf-radio-button--size-1/2`: `var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `solid` | `border-style` |
| `--sf-radio-button-box--border-width` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | 未設定。モディファイアによる設定例：`.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`: `none` | `box-shadow` |
| `--sf-radio-button-box--gap` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-box`: `var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-container`: `transparent` | `background-color` |
| `--sf-radio-button-description--color` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | 未設定。モディファイアによる設定例：`.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`: `var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-mark`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-text`: `transparent` | `background-color` |
| `--sf-radio-button-text--color` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-text`: `var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | 未設定。モディファイアによる設定例：`.sf-radio-button .sf-radio-button-top`: `transparent` | `background-color` |
| `--sf-radio-button-top--gap` | 未設定。モディファイアによる設定例：`.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`: `var(--sf-space-1/4)` | `gap` |

## 関連項目

- [セグメント切り替え](/ja/smart/actions/segmented/) — 書体などの短い選択肢をボタンで選べます。
- [チェックボックス](/ja/components/forms/checkbox/)
- [スイッチ](/ja/components/forms/switch/)
- [ラジオボタン — スマートコンポーネント](/ja/smart/forms/radio/)
