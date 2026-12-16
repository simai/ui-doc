---
title: "ボタン"
description: "保存、フォームの送信、選択の確定など、ページ上の操作を実行します。"
profile: reference
---

# ボタン

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

実行ボタンは、現在のページで操作を実行します：変更を保存したり、フォームを送信したり、選択を確認します。別のページに移動する場合はリンクを使用し、ラベルのない操作は[アイコン付きのボタン](/ja/components/actions/icon-buttons/)を使用します。

## サンプル

:::example {id="components/buttons/basic" label="基本ボタン"}
:::

## マークアップ

最小の構成は上記の例に示されているです。必須な2つの部分があります：

1. ネイティブな `<button>` クラス付きブロック `sf-button`、形状 (`sf-button--default`)、スケマ (`sf-button--primary`)、サイズ (`sf-button--size-1`)。
2. 表示するラベルを `<span class="sf-button-text-container">` に入れます。

- `type="button"` はフォームのボタンを誤って送信されるのを防ぎます。メインのボタンに対しては `type="submit"`、リセットボタンに対しては `type="reset"` を使用します。
- サインのコンテナーの前にまたは後に `<i class="sf-icon" aria-hidden="true">` を配置します。
- クラス `sf-button` — ローダー用のマーカーです。このマーカーに基づいて、CSSおよびJavaScriptコンポーネントが読み込まれます。

### ボタンまたはその他の要素

| 役割 | 要素 |
|:---|:---|
| 現在のページでアクションを実行します | `<button>` で `sf-button` |
| 別のページまたはセクションに移動します | リンク `<a href>`。遷移がボタンのように見える場合 — 同じリンクにクラスと部分 `sf-button` ([例](/ja/guide/components/surfaces-and-accessibility/#コンポーネントとページ作成者が担うアクセシビリティ)) |
| アクションをアイコンのみで表示します | アクセシブルな名前を付けた[アイコンボタン](/ja/components/actions/icon-buttons/) |
| 1つのパラメータのオン/オフ | スイッチボタン `aria-pressed` |

ボタンにリンクを置き換えるべきではありません。正しい要素は、キーボード、ブラウザー、および補助技術の動作を期待される通りに維持します。

## バリエーション

ボタンは独立した軸で説明されます：ビュー、スケマ、サイズ、アイコン、密度、半径、セグメント。各軸ではボタンは1つの値を取ます。

### 種類

アクションの強調度は `sf-button--{種類}` で指定します。`default` は画面の主操作用で、通常は 1 つです。`tonal` は柔らかな塗りで、主操作に次ぐ重要な操作を示します。`outline` は「エクスポート」「フィルター」「戻る」など、もう 1 つの重要な操作に中立配色 `on-surface` で使います。`ghost` は最も控えめで、表の行、カード、テキストの横に適しています。「キャンセル」には常に `ghost on-surface` を使い、`outline` は使いません。`outline primary` はサイトのファーストビューに 2 つ目の行動喚起を置く場合だけに使います。`surface` は色付き背景や画像の上で使用します。背景と枠線には[ニュートラルスケール](/ja/guide/colour/palettes/)の半透明色を使うので、どちらのテーマでも背景に合わせて同じ指定が使えます。

:::example {id="components/buttons/variants" label="ボタンの種類"}
:::

### 配色

スキーマはクラス `sf-button--{スキーマ}` で色を定義します： `primary` — アクセントアクション、 `on-surface` — ネイチュラル、 `danger` — リバースまたは危険な行動、たとえば「削除」。これはエラーの赤色で描かれます。フレームは、 `outline danger` にのみカラーフレームが適用され、他のスキーマは一般的に灰色のフレームです。スキーマ `secondary` はすべてのビジュアルタイプに存在します。

:::example {id="components/buttons/schemes" label="パターンとスケマの組み合わせ"}
:::

パネルのフィールドの横に配置された静かなボタンには、2つのクラスを設定します。 `sf-button--on-surface sf-button--on-surface-variant`。 背景色、端、および状態は `on-surface` で指定され、テキストおよびアイコンは `--sf-on-surface-variant` で塗られます。 ビュー `default` では、色は逆に残ります。

セカンダリーパレットはほぼ中性で、 `tonal on-surface` ボタン `tonal secondary` はそれと同じ灰色に見えます。ソフトな色のボタンは `tonal primary` を選んでください。

### メニュー付きボタン

分割ボタン — 主な操作と、その他の方法を表示するための矢印。外枠 `<span class="sf-button-split">` は `.sf-button`（操作）と、同じサイズの四角形 `.sf-icon-button`（アイコン `expand_more`）を含む。矢印には `aria-haspopup="menu"`、 `aria-expanded` およびラベル `aria-label` が必要です。各要素は隣接して配置され、内角は直角で、間隔は1pxの線で結ばれます。2つのスタイルがあります：メイン `default primary` と通常 `outline on-surface`。 `sf-button-split--full-width` がボタンの幅を全幅に拡張させます。スマートコンポーネントではこれは `<sf-button menu split>` です。

:::example {id="components/buttons/split" label="分割ボタン"}
:::

### サイズ

サイズ `1/3`、`1/2`、`1`、`2`、`3`は高さ、内側のマージン、テキスト、およびアイコンを一貫して変更します。サイズ `1`はフォームおよびパネル用のメインサイズです。ボタンのサイズは、その行のフィールドと同じサイズになります。

:::example {id="components/buttons/sizes" label="ボタンのサイズ"}
:::

### アイコン

アイコンは、ラベルの前に、その後、または両側に配置されます。配置はHTMLで定義されます。アイコンのサイズはボタンのサイズに従います。デコレーション用のアイコンには `aria-hidden="true"` を設定してください。

:::example {id="components/buttons/icons" label="ボタン内のアイコン"}
:::

### 高さ

高さはボタンの高さだけを変更し、テキストやアイコンのサイズはサイズクラスで指定されたものに保持されます。隣接する高さの異なる要素と並ぶ場合や、大きなテキストを避けたい場合に使用します。高さクラスはサイズクラスのすぐ近くに設定します `sf-button--size-*`。高さクラスが指定されていない場合、ボタンは標準の高さでサイズクラスの高さになります。

:::example {id="components/buttons/height" label="ボタンの高さ"}
:::

| クラス | `sf-button--size-1`での高さ | いつ取りますか |
|:---|:---|:---|
| `sf-button--height-low` | 32 | 緻密なテーブルとパネル |
| クラスなし | 40 | ほぼどこでも |
| `sf-button--height-high` | 48 | 大きな単一の操作 |
| `sf-button--height-highest` | 56 | 最も大きな単一の操作 |

各段階はボタンサイズに対応する[高さのスケール](/ja/guide/size-and-type/size-ladder/)の段階です。高さに応じて左右の余白も増えるため、端からアイコンまでの間隔が揃います。コンパクト表示（`data-sf-density="compact"`）では、すべてのサイズが 1 段階下がります。`--sf-button-padding-block` と `--sf-button-padding-inline` の指定は高さクラスより優先されます。

### 角丸の半径

ボタンはコントロールの意味的半径を取得します（`radius-ui`）。 `radius-square` は丸みを削除し、 `radius-rounded` は端を完全に丸くします。 `radius-default` は互換性のため残されており、コントロールの半径を同じように保持します（`--sf-radius--ui`）。 他のクラス `radius-*` はボタンに影響しません。 「変数」セクションの変数 `--sf-button-radius` は、アイコン付きボタンに対して効果を発揮しません（`sf-icon-button`）：アイコン付きの四角ボタンは、各ボタンにクラス `radius-square` を適用して設定します。

:::example {id="components/buttons/radius" label="ボタンの半径"}
:::

### セグメント

`segment-start`, `segment-middle` および `segment-end` は隣接するボタンを1つのコンポーネントに結合します。内部の角は直角になり、共通の境界は1回だけ描かれます。グループにはセマンティクスが必要です：`role="group"` および総合的なアクセシビリティ名です。セグメントはスイッチとして使用できます：`outline` は `on-surface` のスケジュールで `aria-pressed` に設定され、それぞれ独立してオンになります。複数の中から1つを選択する（例：ビュー、期間、テーマ）は [`sf-segmented`](/ja/smart/actions/segmented/) であり、ボタンとセグメントの組み合わせではありません。

:::example {id="components/buttons/segments" label="セグメントボタン"}
:::

## 状態

マウスオーバーとクリックは自動で表示されます。他の状態はマーキングによって定義されます。クラスは状態を示すもので、操作を制御しません。アプリケーションは操作前にクラスを設定し、操作後に削除し、結果を通知します。

### フォーカス

Tabキーで移動する際にボタンは `:focus-visible` でフォーカスリングを取得します。マウスでクリックしてもリングは表示されません。例ではフォーカスは `focus-visible` というクラスで示され、そのCSSコンポーネントは `:focus-visible` と同様にこれを読み取ります。

:::example {id="components/buttons/state-focus" label="フォーカス時のボタン"}
:::

### 押下状態

トグルボタンはラベルを変えずに、`aria-pressed="true"` または `"false"` で状態を伝えます。「お気に入りに追加」から「お気に入り登録済み」のようにラベル自体が変わる場合は、`aria-pressed` の代わりに `sf-button--pressed` クラスで押下状態を表示します。この属性とクラスは、中立配色 `on-surface` の `outline` または `ghost` を使うトグル専用です（決定 C211）。塗りつぶし、トーナル、主操作の各ボタンはアクション用です。`active` クラスは押している瞬間や現在の項目を示し、トグル状態には使いません。

:::example {id="components/buttons/state-active" label="スイッチボタン"}
:::

### 利用不可

ネイティブ `disabled` は、すべての要素に対して灰の非操作可能なボタンの外観を提供します。フォーカスを受けず、動作を実行しません。クラス `disabled` は、マウスオーバー、クリック、フォーカス効果をのみ無効にします。非操作可能な外観は、選択肢 `sf-button--surface` のみに提供されます。スタイル属性 `aria-disabled="true"` は外観を変更せず、動作をブロッキングしません。

:::example {id="components/buttons/state-disabled" label="アクセスできないボタン"}
:::

### 読み込み中

クラス `loading sf-button-state-loading` は、ネイティブの `disabled` および `aria-busy="true"` とともに、再起動をブロッキングします。ロード中のボタンは非表示であるため、どのビューも非表示のボタンに見え、自らのアイコンと同じサイズの[スピナー](/ja/components/feedback/spinner/)を表示します。

- アイコン付きボタンでは、先頭のアイコンがスピナーに置き換わります。先頭になければ末尾のアイコンを置き換えます。
- アイコンのないボタンにスピナーが重なっている。ラベルは場所を変えず透過状態になるため、ボタンの幅は変化しない。
- 1つのアイコンを持つボタン（[アイコン付きボタン](/ja/components/actions/icon-buttons/)）において、スピナーがアイコンの場所に表示されます。

ラベルはマークアップに残され、ボタンのアクセス可能名としても利用されます。 `aria-busy="true"` は動作を通知します。スピナーは、非表示ボタンのラベル色で塗られます。別の色はボタンまたはその親要素の `--sf-loader--color` で指定されます。[スピナー](/ja/components/feedback/spinner/) の外観は1つだけ——弧です。システム設定による移動速度の減少設定では、その代わりに全体の円は32％の濃度で塗られます。

:::example {id="components/buttons/state-loading" label="アップロード時のボタン"}
:::

サイズの各段階でのロード: イコン付きボタン、イコンなしボタン（休止時には同じボタンを並べ、幅は同じ）および1つのイコン付きボタン。

:::example {id="components/buttons/loading-sizes" label="すべてのサイズでロード"}
:::

コンストラクター `Buttons` はスピナーを自動で描画します。レイアウトにおいて、アイコンの場所にスピナーを配置し、アイコンのないボタンではクラス `sf-button-spinner--overlay` を持つテキストの前に配置してください。

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">保存</span>
</button>
```

クラスリストから選択されたモジュラ `sf-button--loading` はロード状態ではありません。このモジュラは、 `sf-button--default` と `sf-button--primary` および `sf-button--danger` の組み合わせに対して塗りつぶしを削除し、スピナーを描画しないだけです。ロード状態はクラス `loading sf-button-state-loading` で設定されます。

## アクセシビリティ

- ラベルは操作の結果を「保存」というもので表します。
- テキストのないボタンは `aria-label` を通じてアクセス可能な名前を取得します。そのボタンには [アイコン付きボタン](/ja/components/actions/icon-buttons/) があります。
- スイッチには `aria-pressed` を、遷移には `<a>` を使用してください。
- アクセシビリティは、ネイティブ `disabled` を使用してください。色またはクラスではなく。
- 読み込み中は `aria-busy="true"` を指定し、ラベルを保持します。処理中であることをスピナーだけで伝えないようにしてください。スピナーの下のラベルはボタンの名前として利用できます。
- 非同期操作の結果は、ボタンの側に表示するか、ステータス領域を通じて通知します。
- ハイコンストラストモードでは、Windowsはすべてのボタンを同じように塗りつぶします。そのため、塗られたボタンとトーンボタンは1pxの枠線を描き、輪郭ボタンとは異なります。この枠線はボタンの高さに収められます。
- 右から左へ書く場合、論理的な余白とセグメントの境界が鏡像対称になります（`dir="rtl"`）。狭い画面でボタンの改行と拡大はコンテナーのユーティリティを定義します。このコンポーネント自体には画面幅のモディファイカはありません。

## JavaScript

コンポーネントはパラメータからボタンを構成するクラス `Buttons` を登録します。 `SF.Loader` は `sf-loader-init` イベントに `window` で発生します。 `SF.Loader.ready('Buttons', callback)` はすでに登録されている場合、そのクラスを即座に渡し、そうでない場合、登録後に渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: '保存', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| パラメータ `param` | 既定値 | 用途 |
|:---|:---|:---|
| `text` | 空です | ラベル |
| `type` | `default` | ビュー: `default`, `tonal`, `outline`, `surface`, `ghost` |
| `scheme` | `primary` | 構成 |
| `size` | `1` | サイズ |
| `icon`, `iconPosition` | —, `start` | アイコンとその位置： `start` または `end` |
| `iconLeft`, `iconRight` | — | ラベル前後でアイコンを明確に |
| `height` | `default` | 高さ: `low`, `default`, `high`, `highest`; クラス `sf-button--height-{値}` を設定します |
| `radius` | — | クラス `radius-{値}` を追加します |
| `loading` | `false` | `loading`、`aria-busy="true"`、`disabled`を設定し、スピナーを描きます |
| `disabled` | `false` | ネイティブに `disabled` |

`attrs` は `<button>` に属性として転送される。 `type` がなければ `attrs` ボタンは `type="button"` を取得する。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-button` |
| 構成要素 | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| モディファイザー | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| サイズ | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-button`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-button-background-color` | 静的状態では塗りつぶし。マウスオーバー、クリック、非表示時にそれぞれ異なる。 | `var(--sf-primary)`; サイズや構成により異なります |
| `--sf-button-color` | 静的状態時のラベルの色です。 | `var(--sf-on-primary)`; デザイン、スケマに応じて |
| `--sf-button-border-color` | フレームの通常状態時の色。フレームの幅が0でない場合に表示されます。 | `transparent`; サイズや構成により異なる |
| `--sf-button-border-width` | すべての側面にフレームの幅（outline のスタイルでは var(--sf-px)）。 | `0`; タイプに応じて |
| `--sf-button-radius` | 角の丸め方 | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | 行方向の軸で、内容の前におよび後にスペースを設定します。 | `var(--sf-ui-1--space-x)`; サイズに応じて変化する |
| `--sf-button-padding-block` | コンテンツの上と下に余白をつける。 | `var(--sf-ui-1--space-y-tightness-default)`; サイズに応じて変化します、スペースも影響します |
| `--sf-button-max-width` | `overflow="truncate"` — ボタンの最大幅で、その以降は…と表示されます。`max-width` 属性はこの値を上回りますが、上限はコンテナーの幅に設定されます。 | `100%` |
| `--sf-button-pressed-background-color` | オンボタン（`pressed`、`aria-pressed="true"`）の塗りつぶし。マウスオーバー、クリック、オフ状態はそれぞれの色の上に描かれます。 | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | オンボタンスイッチのサインとアイコンの色です。 | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-button`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-button--background-color` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-button--border-bottom-left-radius` | 未設定。モディファイアによる設定例：`.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | 未設定。モディファイアによる設定例：`.sf-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--outline.sf-button--primary`: `var(--sf-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | 未設定。モディファイアによる設定例：`.sf-button--outline`: `solid` | `border-style` |
| `--sf-button--border-top-left-radius` | 未設定。モディファイアによる設定例：`.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | 未設定。モディファイアによる設定例：`.sf-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | 未設定。モディファイアによる設定例：`.sf-button--outline`: `var(--sf-px)` | `border-width` |
| `--sf-button--focus-ink` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--default.sf-button--primary`: `var(--sf-on-primary)` | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | 未設定。モディファイアによる設定例：`.sf-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-button--join-ink` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-button--on-place-ink` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | 未設定。モディファイアによる設定例：`.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | 未設定。モディファイアによる設定例：`.sf-button .sf-button-text-container`: `transparent` | `background-color` |
| `--sf-button-text-container--color` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`: `var(--sf-button-color, var(--sf-on-primary))` | `color` |
| `--sf-button-text-container--font-family` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-button-text-container--font-size` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-button-text-container--font-weight` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-button-text-container--line-height` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-text-container--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |

## 関連項目

- [アイコンボタン](/ja/components/actions/icon-buttons/)
- [ボタングループ](/ja/components/actions/button-group/)
- [ボタン — スマートコンポーネント/ru/smart/actions/buttons/](/ja/smart/actions/buttons/)
