---
title: "スイッチ"
description: "フォームを送信せずに、設定のオンとオフを切り替えます。"
profile: reference
---

# スイッチ

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

スイッチはタップした瞬間に設定をオンまたはオフします。フォームの確認後に値がフォームと共に削除される場合、[フラグ](/ja/components/forms/checkbox/)を使用します。

## サンプル

:::example {id="components/switch/overview" label="サブテキスト付きスイッチ"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです： `label.sf-switch` → `sf-switch-toggler` に `<input type="checkbox">` と `sf-switch-inner` が含まれ、 `sf-switch-container-wrap` にはサブタイトルと説明が付与されます。

- エントリ — `<label class="sf-switch">` でクラス名を指定：アクセシブルな名前とクリック可能な領域を提供します。コンポーネントスクリプトは `label.sf-switch` でスイッチを検出します。
- ネイティブ `<input type="checkbox" role="switch">` 内部 `sf-switch-toggler` — インプット `name`、 `value`、 `checked`、 `disabled`、 フォーカス、およびフォームの送信元。CSS で透過的かつ全体のパスに拡大される。
- `sf-switch-inner` — ベルト。装飾的であり、 `aria-hidden="true"` を得る。
- テキスト — `sf-switch-container-wrap`: サイン `sf-switch-text` が `sf-switch-container` および `sf-switch-top` 内にあり、説明 — `sf-switch-description`.
- クラスで構成したスイッチはテキスト 1 行分を占めます。設定一覧の行間隔はコンテナーが決めます。[スマートスイッチ](/ja/smart/forms/switch/) `sf-switch` を隙間なく縦に並べると、標準でサイズ `1` は 40 px、補足説明付きは 60 px、コンパクト表示は 32 px の行になります。

:::example {id="components/switch/settings-list" label="設定リスト"}
:::

## バリエーション

### サイズ

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` • [リファレンス](#クラス)

3ステップ — `sf-switch--size-1/2`、`sf-switch--size-1`、`sf-switch--size-2` で、フォームのフィールドやチェックボックス、ラジオボタンと同様です。ドロップゾーンの高さは、そのサイズのラベル行の高さと等しくなります。フィールドおよびボタンのステップは、同じフォームのものとします。

:::example {id="components/switch/sizes" label="スイッチのサイズ"}
:::

### ルートの長さ

`sf-switch--short` • [リファレンス](#クラス)

通常のルートは高さの2倍の長さです。 `sf-switch--short` を適用すると高さの1.5倍に短縮されます — 設定リストが密集している場合に使用します。

:::example {id="components/switch/track" label="通常で短いルート"}
:::

### スライダー内のアイコン

`sf-switch-icon--off`, `sf-switch-icon--on` • [リファレンス](#クラス)

マークを `sf-switch-inner` に配置し、モディファイザーは不要です。1つの `sf-icon` は、両方の位置で表示されます。クラス `sf-switch-icon--off` と `sf-switch-icon--on` の2つのマークは、スイッチがオンになると互いに切り替わります。デコレーションマーク：設定は「サブタイル」と呼ばれます。

:::example {id="components/switch/icons" label="スライダー内のアイコン"}
:::

### 構成

ラベルは必須です：これはスイッチにアクセス可能な名前を提供します。説明は `sf-switch-description` で追加されます。ヒントは [「?」](/ja/smart/feedback/help-mark/) `sf-help-mark` で `sf-switch-top` にラベルの側に配置され、別々のボタンです。このボタンをクリックするとヒントが表示され、設定の切り替えは行われません。コンポーネントのスクリプトはラベルと説明をinputと自動的に関連付けます。ラッパーの属性 `data-sf-switch-on-text` と `data-sf-switch-off-text` は説明の2つのテキストを定義します。スクリプトは各スイッチの変更時に適切なテキストを代入します。両方の属性が同時に必要です。

:::example {id="components/switch/composition" label="構成"}
:::

### 位置

スイッチの位置は、 `<label>` 内のパーツの順序を決します。行の最初では通常の形式に適用され、最後では設定行に適用されます。終端に位置を設定するには、 `sf-switch-container-wrap` を最初に設定し、 `content-main-between` をラッパーに追加してください。

:::example {id="components/switch/position" label="位置"}
:::

## 状態

状態はネイティブな input によって定義されます。コンポーネントのスクリプトは、その状態とラッパー上のクラス `active` および `disabled` を同期させます。 `active` でスライダーが移動し、アイコンが変更されます。コンポーネントへのマウスオーバーまたはクリックにより、そのコンポーネントが表示されます。

### オンです

ネイティブ `checked` は、メインカラーでドロップを塗り、スライダーを論理的な終点にずらします。

:::example {id="components/switch/state-checked" label="オフとオン"}
:::

### 無効状態

ネイティブ `disabled` は、どの位置でもルート、スライダー、テキストを暗黒にし、スイッチはフォーカスを得ず、フォームから送信されません。

:::example {id="components/switch/state-disabled" label="アクセス不可能なスイッチ"}
:::

### フォーカス

Tabキーで移動する際に、ドロップは `:focus-visible` でフォーカスリングを取得します。例では、input要素にクラス `focus-visible` を適用してフォーカスを表示しており、CSSコンポーネントはこのクラスと `:focus-visible` を同等に読み取ります。

:::example {id="components/switch/state-focus" label="フォーカススイッチ"}
:::

## アクセシビリティ

- `role="switch"` input に、これはスイッチである、という情報が伝えられる：スクリーンリーダーはその状態を「オン」または「オフ」と呼ぶ。
- サインは設定を表すものであり、行動を表さない。「通知」ではなく「通知を有効にする」。inputと同じ `<label>` 内に存在する。
- スイッチは設定を即座に変更します。変更を確認またはフォームで送信する必要がある場合は、チェックボックスを使用します。
- スペースキーで切り替えます。フォーカスが表示されると、コンポーネントが描画されます。強制色モードでは、トラックとスライダーはシステムカラーで描画されます。
- ランナーとサインは補助技術から非表示です：状態は input を伝送します。
- `prefers-reduced-motion`でランナーはアニメーションなしで移動します。右から左へ書かれた場合、そのランナーは逆方向に移動します。

## JavaScript

`SF.Switch.setState(input, state)` ナイティブのスイッチの状態を変更し、ラッパーを再描画します。

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

関数は、のみ `<input type="checkbox">` および `checked`、 `disabled` を受け取り、他の要素に対しては `false` を返します。イベント `change` は生成しません。フォームのリセットはスクリプトが自ら監視します。

コンポーネントはパラメータからスイッチを収集するクラス `Switch` を登録します。 `SF.Loader` は `sf-loader-init` イベントに `window` で出現します。 `SF.Loader.ready('Switch', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: '自動保存', on: 'オン', off: 'オフ', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

パラメータ: `title`（または `label`）、`description`、`help`（ヒントアイコンの名前）、`size`（`1/2`、`1`、`2`）、`name`、`value`、`checked`、`disabled`、`on` および `off`（2つの位置用の説明文、併せて指定）。`attrs`はinputに移される、クラスは`attrs.class`に適用される。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-switch` |
| 構成要素 | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| モディファイザー | `sf-switch--short` |
| サイズ | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-switch`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-switch-background-color` | 道幅の塗りつぶしは、オフの状態で実行。オン、押された、またはアクセスできない状態では別途設定。 | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | ナビゲーション時の状態では別々です。 | `var(--sf-outline)` |
| `--sf-switch-border-width` | トラックのフレームの厚さ。スライダーの位置は外部の端から測定されるため、その位置は変更されません。 | `var(--sf-px)` |
| `--sf-switch-radius` | ルートの角を丸める。 | `var(--sf-radius-circle)` |
| `--sf-switch-color` | ラベルの色。非表示時にはそのプロパティを使用します。 | `var(--sf-on-surface)` |
| `--sf-switch-gap` | トラックとラベルの間のスペース：行内のスペース、任意のサイズで--sf-space-1/2（12。コンパクトモードおよびタブレットでは8）。 | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-switch`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | 未設定。モディファイアによる設定例：`.sf-switch--size-1/2`: `var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | 未設定。モディファイアによる設定例：`.sf-switch.sf-switch--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-container`: `transparent` | `background-color` |
| `--sf-switch-container--color` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-container`: `var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | 未設定。モディファイアによる設定例：`.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-container`: `var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | 未設定。モディファイアによる設定例：`.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-container-wrap`: `transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-container-wrap`: `var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | 未設定。モディファイアによる設定例：`.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | 未設定。モディファイアによる設定例：`.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-inner`: `var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-inner`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | 未設定。モディファイアによる設定例：`[dir=rtl] .sf-switch .sf-switch-inner`: `-1` | `transform` |
| `--sf-switch-inner--height` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-inner`: `0px` | `transform` |
| `--sf-switch-inner--width` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `solid` | `border-style` |
| `--sf-switch-toggler--border-width` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | 未設定。モディファイアによる設定例：`.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`: `none` | `box-shadow` |
| `--sf-switch-toggler--height` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | 未設定。モディファイアによる設定例：`.sf-switch .sf-switch-top`: `transparent` | `background-color` |
| `--sf-switch-top--gap` | 未設定。モディファイアによる設定例：`.sf-switch.sf-switch--size-1/2 .sf-switch-top`: `var(--sf-space-1/4)` | `gap` |

## 関連項目

- [チェックボックス](/ja/components/forms/checkbox/)
- [スイッチ — スマートコンポーネント](/ja/smart/forms/switch/)
