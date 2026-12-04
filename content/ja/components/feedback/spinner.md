---
title: "スピナー"
description: "完了時刻が分からない処理の実行中に、待機状態を示します。"
profile: reference
---

# スピナー

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

スピナーは、完了割合が不明な場合に操作が進行中であることを示します。完了割合がわかっている場合は、[進行インジケータ](/ja/components/feedback/progress-bar/)を使用してください。形式またはカードのような予測可能な幾何学を持つ要素には、[スケレトン](/ja/components/feedback/skeleton/)が適しています。

スピナーはSIMAI Frameworkにおける唯一のロードインジケータです。各段階では、その段階のボタンアイコンと同じサイズで表示され、そのアイコンの場所にそのまま配置されます。ロード中のボタンで表示されます。[ロード中のボタン](/ja/components/actions/buttons/#読み込み中)

## サンプル

:::example {id="components/spinner/basic" label="ラベル付きのスピナー"}
:::

## マークアップ

最小の構成は、属性を持つ空のブロック `sf-loader-container` 1つです。画像とラベルはコンポーネントスクリプトが自動で追加します：SVGの円弧を含む部分 `sf-loader--loading-indicator` とラベル `sf-loader--text`。

- `data-infinite="true"` ページ内のスピナーが存在する間、アニメーションを繰り返します。この機能がないとアニメーションは1回だけ実行され、停止します。不明な長さの待機時間を想定する場合、この属性は必須です。
- `data-label` — 画像の下に表示される可視的ラベル。 `data-label` が空または存在しない場合、スクリーンリーダーにスピナーが非表示になる。
- `data-label-hidden="true"` スクリーン上のラベルを削除し、スクリーンリーダーにのみラベルを表示させます — 参照: [スクリーンリーダー用のラベル](#スクリーンリーダー専用のラベル)
- `data-delay` — ミリ秒単位の表示遅延 — 参照: [表示遅延](#表示の遅延)
- ブロックは、自分の幅に対してコンテンツを中央に配置します。
- サイズは段階別クラス `sf-loader--size-…` で指定します。省略時は段階 `1` です。

スパインナーの表示は1つだけです — 定長の弧で、円の約1/3を占め、1秒間に1回均等に回転します。以前のタイプ `breathing`、`comet`、`dots` および `data-variant` における一部 `sf-loader--circles` およびページ上の属性 `data-sf-spinner` は、2027年1月1日まで有効で、同じ弧を描きます。新しいレイアウトではこれらの要素は記述されません。ページ読み込み時にFrameworkが表示するSIMAIロゴ付きのスライドは、スパインナーではありません。

## バリエーション

### サイズ

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` • [リファレンス](#クラス)

総合的なスケールの5段階 — `sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1`, `sf-loader--size-2`, `sf-loader--size-3`。各段階では、スピナーの直径は同じサイズのアイコン `sf-button` と一致し、線の太さはそのアイコンの線の太さと一致します。クラスはサブテキストの変更をもたらします。

| 段階 | 狭いスクリーンでの直径 | 画面上の直径は60rem以上です |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

スパインナーの隣にある要素（ボタン、フィールド、リストの行）のステップを取得します。全体の領域の待ちには `2` および `3` が適しています。

:::example {id="components/spinner/sizes" label="スパインナーのサイズ"}
:::

### 色

別々のスピナーは、場所の静かな色で描かれます — `on-surface-variant`、その周辺のテキストはさらに静かに。その下のラベルも同じ色です。親要素のテキスト色は変更されません。スピナーはボタン、アイコン付きボタン、バージョンマーク、またはモーダルウィンドウ内の要素に含まれる場合、その要素の色を採用します。別の色は、スピナー自体のユーティリティカラー（`color-primary`）または変数 `--sf-spinner-color` で指定されます。カラーピンクのテキスト色を設定してください、たとえば `color-on-primary`：その上に灰色の弧は見えません。

:::example {id="components/spinner/color" label="スパインナーの色"}
:::

## 状態

### 表示の遅延

`data-delay` — スパインナーが表示されるまでに何ミリ秒経過するか。0 から 60000 まで。遅延が終わるまでスパインナーは場所を保ちながら見えない。短い待機時間はちらつきを避けられる。 `data-delay` に数値がなければ1秒後に表示される。 `data-delay="0"` はすぐに表示される。属性がなければスパインナーはすぐに表示される。例のボタンをクリックしてください：2つのスパインナーは同時にマーカーに表示されます。

:::example {id="components/spinner/delay" label="表示の遅延"}
:::

### スクリーンリーダー専用のラベル

`data-label-hidden="true"` と `data-label` は画面からラベルを削除しますが、画面読み上げ機はそのラベルを依然として読み上げます。こうして、言葉のないスピナーも名前を失いません。

:::example {id="components/spinner/label-hidden" label="ラベルは表示され、非表示です"}
:::

## アクセシビリティ

- データを待つ領域は、ロード終了まで `aria-busy="true"` を受け取ります。
- ラベル付きスパインナーは通常のテキストとして読み取られます。ラベルが表示されるようにするには、 `data-announce="true"` を設定してください。スクリプトは `role="status"` と `aria-live="polite"` を設定します。
- サインなしのスピナーはスクリーンリーダーに表示されません。ロード中の通知は隣接するテキストまたは `aria-busy` で行われます。
- システム設定での動きの減少においては、何も回転せず、アーカーは存在しません。全体のリングはスパインナーの色で32％の濃度で塗られています。これにより、動かないアーカーを「完了した割合」として読み取られないようにしています。

## JavaScript

コンポーネントのスクリプトは、ページのロード時とそれ以降に追加されたマークアップ中にブロック `.sf-loader-container` を検出します。属性の変更後は、 `SF.Spinner.render(element)` を使用してスピナーを再描画してください。

コンポーネントはクラス `Spinner` を登録します。 `SF.Loader` はイベント `sf-loader-init` が `window` に発生した際に出現し、 `SF.Loader.ready('Spinner', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: '読み込み中', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

パラメータは属性: `label`, `infinite`, `announce`, `labelHidden`, `delay` を繰り返します。デフォルトでスパインナーは1秒後に表示されます（`delay: 1000`）。 `delay: 0` はすぐに表示します。デフォルトのラベルはページの言語で、ロシア語では「ロード中…」です。自作のラベルを設定してください。スパインナーの直径および線のスタイルは、そのステージのクラス `sf-loader--size-…` またはデフォルトのステージ `1` で指定されます。コンポーネントはイベントを送信しません。

## クラス

| 対象 | クラス |
|:---|:---|
| 構成要素 | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| モディファイザー | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| サイズ | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-loader-container`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-spinner-color` | アーカイブ：個別のスパインナーに対しては、場所の色が静かで、ボタンまたはその他の要素内の色がその色です。指定されていない場合。 | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | アーカイブのリング — カラーと透過性の組み合わせ：リングは自らの透過性を持ちません。 | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | 図のフレーム。デフォルトでは、同じサイズのボタンのアイコンです。 | `var(--sf-text-height-1)`; サイズに応じて変化する |
| `--sf-spinner-stroke-width` | マークのグリッド単位で24単位。 | `2` |
| `--sf-spinner-gap` | 図とその文章の間の距離。 | `var(--sf-space-1/2)`; サイズに応じて変化する |
| `--sf-spinner-text-color` | 図の下に表示される文字：インジケータの色（currentColor）は、個別のインジケータで「on-surface-variant」として指定され、ボタンまたはその他のコントロール内の要素の色になります。 | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-loader`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-loader--look-accent` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader--look-comet` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-dash` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-motion` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | 未設定。モディファイアによる設定例：`:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader-arc-duration` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | 未設定。モディファイアによる設定例：`.sf-loader-container`: `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## 関連項目

- [プログレスバー](/ja/components/feedback/progress-bar/)
- [スケルトン](/ja/components/feedback/skeleton/)
- [スピナー（スマートコンポーネント）](/ja/smart/feedback/spinner/)
