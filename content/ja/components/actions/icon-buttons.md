---
title: "アイコンボタン"
description: "アイコンだけを表示するボタンで、限られたスペースに操作を配置します。"
profile: reference
---

# アイコンボタン

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

アイコン付きのボタンは、表示されないで動作を実行します。編集、削除、設定を開くなどの操作です。共通のアイコンが使われており、スペースが限られている場合に使用します。アイコンから動作を正確に判断できない場合は、[ボタン](/ja/components/actions/buttons/)にテキストを付与してください。

## サンプル

:::example {id="components/icon-buttons/overview" label="アイコン付きボタン"}
:::

## マークアップ

上記の例は、最小限の構成を示しています：ネイティブの `<button type="button">` で、ブロッククラス `sf-icon-button`、コンテンツ（`sf-icon-button--icon`）、スタイル（`sf-icon-button--default`）、スキーマ（`sf-icon-button--primary`）、サイズ（`sf-icon-button--size-1`）を含み、中身にはアイコン `<i class="sf-icon" aria-hidden="true">` があります。

- `aria-label` が必須です：これはボタンの唯一の利用可能な名前です。
- ビューおよびスキーマの色は、コンテンツクラスと併用してのみ有効です `sf-icon-button--icon` または `sf-icon-button--close`。
- アイコンのサイズはボタンのサイズに従います。アイコン用のサイズクラスは必要ありません。

## バリエーション

ボタンは独立した軸で説明されます：ビュー、スケマ、コンテンツ、サイズ、半径、セグメント。各軸ではボタンは1つの値を取ます。

### 種類

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` • [リファレンス](#クラス)

アクションの重みを指定します。[ボタン](/ja/components/actions/buttons/)のように： `default` — 主要な行動、 `tonal` — 重要ではあるが主要でない、 `outline` — 非重要、 `ghost` — 最も簡単で、背景がなくても表示される（マウスオーバー時にのみ表示）。

:::example {id="components/icon-buttons/variants" label="アイコン付きボタンの種類"}
:::

### フェンスのない状態

`sf-icon-button--plain` • [リファレンス](#クラス)

フォンを一切持たないボタン — 他の要素内のアイコン（パスワードの目印やフィールド内のクリア、ヘッダー内のヒント、コードブロック内のコピー）用。すべての状態で背景は存在せず、アイコンの色のみ変化する。静的時：薄い（`--sf-on-surface-variant`）、マウスオーバー時：通常（`--sf-on-surface`）、クリックまたはスイッチオン時：メインカラー（`--sf-primary`、アイコンが塗りつぶされた状態）。フォーカスリングとクリック領域は、同じサイズのアイコンボタンと同じ。常に中立的な外観であり、スケーマクラスは適用されない：危険または色付きの操作は `ghost` または `outline` のまま。パネルやツールパネルでは、背景を持つビューを使用します。スマートコンポーネントでは `appearance="plain"`。

:::example {id="components/icon-buttons/plain" label="背景のないボタン"}
:::

### スイッチ

`sf-icon-button--toggle` • [リファレンス](#クラス)

静かな「オン—オフ」スイッチボタン（制御バー内）：ビュー、パネル、お気に入りの種類を切り替え。状態は背景を示し、アイコンは両方で境界線付き。オフ時：塗りつぶしも境界線もなし、アイコン `--sf-on-surface-icon`、マウスオーバー時にコンテナーのステップが上に表示。オン時（`aria-pressed="true"`または`sf-icon-button--pressed`）：ソフトな塗りつぶし `--sf-primary-container` と細い境界線 `--sf-primary`（ボタン内1px）で、サイズは変化しない。1つの色ではなく2つの特徴：色の違いなしでオンが確認可能。ビューは常に中立的で、スケジュール・ステータスクラスは適用されない。スマートコンポーネントでは `appearance="toggle"` が [sf-button-icon](/ja/smart/actions/icon-buttons/) に適用される。

:::example {id="components/icon-buttons/toggle" label="スイッチ"}
:::

### 配色

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` • [リファレンス](#クラス)

スキーマは色を定義します: `primary` — アクセント動作、 `on-surface` — ネイチュラル動作、 `on-surface-variant` — 同様のネイチュラル動作だが、より静かに、 `danger` — 危険な動作で削除または逆転不可能な動作（例: 「削除」）。危険な動作のボタンは、確認を求める [モーダルウィンドウ](/ja/smart/overlays/modal/) で開始し、回答を得た後に動作を実行します。動作中のボタンにはクラス `loading` を設定し、 `disabled`（参照: [アクセス不可](#利用不可)）は使用しません。これにより、ウィンドウはボタンにフォーカスを戻します。

:::example {id="components/icon-buttons/schemes" label="パターンとスケマの組み合わせ"}
:::

`on-surface-variant` は `on-surface` と同じように背景と境界を提供し、アイコンは `--sf-on-surface-variant` の色で表示され、マウスオーバー時に暗く `on-surface` に変化します。このクラスは `sf-icon-button--on-surface` と共に設定されます。ビュー `default` では、アイコンは `on-surface` の状態を維持します。暗い背景では、より控えめに表示されます。

| 配置 | ビューとスケマ |
|:---|:---|
| 編集パネル、ツールバー | `ghost` + `on-surface` |
| テーブルの行、ウィンドウのヘッダー | `ghost` + `on-surface-variant` |
| ヘッダー内のフィールドにアイコンを表示する | `plain` |
| リストのヘッダーに「追加」を表示する | `default` + `primary` |
| レコードの削除 | `ghost` または `outline` + `danger` その後、確認 |

### コンテンツ

`sf-icon-button--icon`, `sf-icon-button--close` • [リファレンス](#クラス)

`sf-icon-button--icon` はアイコンフォント `sf-icon` を使うボタンです。`sf-icon-button--close` は[閉じる記号](/ja/components/actions/close/) `sf-close` を使い、選択した配色で記号を表示します。

:::example {id="components/icon-buttons/content" label="閉じるアイコンおよび記号"}
:::

### サイズ

サイズ `1/3`、`1/2`、`1`、`2`、および`3`は、ボタンとアイコンの領域を一貫して変更します。ボタンのサイズは、その行のフィールドおよびボタンと同じサイズになります。

:::example {id="components/icon-buttons/sizes" label="アイコン付きボタンのサイズ"}
:::

### 角丸の半径

ボタンはコントロールの意味的半径を取得します（`radius-ui`）。 `radius-square` は丸みを削除し、 `radius-rounded` はボタンを丸いものにします。共通の半径変数（ `--sf-button-radius` にボタンで使用）は、アイコン付きボタンでは存在しません：各ボタンにクラスで半径を指定します。

:::example {id="components/icon-buttons/radius" label="アイコン付きボタンの半径"}
:::

### セグメント

`segment-start`, `segment-middle` および `segment-end` は隣接するボタンを1つの複合要素に結合します。内部の角は直角になり、共通の境界は1回だけ描かれます。たとえば、太字、イタリック、下線などの独立したスイッチは、それぞれ独自にオンになります。グループにはセマンティクスが必要です：`role="group"` および総合的なアクセシビリティ名。通常、セグメントは [ボタングループ](/ja/components/actions/button-group/) で設定されます。手動で記述することは稀です。複数の選択肢のうち1つを選択（並べ方、リストのビュー）することは、セグメントではなく [セグメントスイッチ](/ja/smart/actions/segmented/) です。

:::example {id="components/icon-buttons/segments" label="セグメント"}
:::

## 状態

マウスオーバーとクリックで表示されます。

### 押下状態

クラス `active` と `aria-pressed="true"` はスイッチボタンを押された状態に残します。押された状態は、中立スイッチスケジュールのスイッチボタンのみに発生します： `outline` または `ghost` と `on-surface`（または `on-surface-variant`）および背景のないボタン。押された状態では、ソフトなメインの塗りつぶしと塗られたアイコン（`sf-icon--filled`）が表示され、その状態は色だけではなく視覚的に確認できます。 `aria-pressed` に従って、塗られた、ソフトな、危険なおよびメインのボタンは変化しません。Frameworkはそのような要素がスイッチでないことをコンソールに表示します。切り替え時に利用可能な名前は変化しません：状態は `aria-pressed` で報告されます。

:::example {id="components/icon-buttons/state-active" label="押下状態"}
:::

### 利用不可

ネイティブ `disabled` は、どんなボタンでもボタンのフォーカスを取得せず、反応しません。クラス `disabled` は、マウスオーバー、クリック、フォーカス効果をのみ無効にします。操作中の間、ボタンにクラス `loading`、`aria-busy="true"`、`aria-disabled="true"` を設定し、結果をテキストで通知します。`loading` はアイコンの場所にスピナーを表示し、マウスポインタをブロックしますが、フォーカスはボタンに残り、`Enter` はそのボタンをクリックするため、イベントハンドラは `aria-busy` が有効の間、クリックをスキップします。ネイティブ `disabled` はここでは不適切です：ボタンのフォーカスを解除し、フォーカスは `body` に移動し、確認ダイアログが閉じられてもそのフォーカスはどこにも帰らないためです。

:::example {id="components/icon-buttons/state-disabled" label="アイコン付き非表示ボタン"}
:::

### フォーカス

Tabキーで移動する際にボタンは `:focus-visible` でフォーカスリングを取得します。マウスでクリックしてもリングは表示されません。例ではフォーカスは `focus-visible` というクラスで示され、CSSは `:focus-visible` と同様にこれを読み取ります。

:::example {id="components/icon-buttons/state-focus" label="フォーカス時のアイコン付きボタン"}
:::

### 読み込み中

クラス `loading sf-icon-button-state-loading` は、アイコンの場所に[スピナー](/ja/components/feedback/spinner/)を表示し、各ステップごとにアイコンと同じサイズで表示し、ポインタを通過させません。コンストラクターはスピナーを自ら描画します。レイアウトでは、アイコンの場所にスピナーのブロックを配置します。 `aria-label` から利用可能な名前は維持され、 `aria-busy="true"` は動作を通知します。ネイティブな `disabled` スピナーは、非利用可能なボタンの色で塗装され、別の色は `--sf-loader--color` で指定されます。[スピナー](/ja/components/feedback/spinner/) の外観は1つで、円弧です。動きの減少時に、その代わりに全体の円を32％で塗装します。

:::example {id="components/icon-buttons/state-loading" label="読み込み中"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="更新">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

すべてのサイズでロードボタンと共に表示 — [ロード](/ja/components/actions/buttons/#読み込み中)ボタンセクション内。

## アクセシビリティ

- `aria-label` 行動と対象を指定する：「行を削除する」、ではなく「ゴミ箱」。
- 装飾用アイコン: `aria-hidden="true"`.
- ヒント `title` は `aria-label` を置き換えることはできません。キーボードでは見えず、タッチスクリーンでも表示されません。
- スイッチには `aria-pressed` を使用してください。状態は色だけでは伝えることなく、その他の情報も含めてください。
- アクセシビリティはネイティブの `disabled` で指定してください。
- 右から左へ書くとき、論理的な余白とセグメントの境界が鏡像対称になるです。

## JavaScript

スクリプトなしでマーキング `sf-icon-button` が動作します。コンポーネントはクラス `IconButtons` を登録し、パラメータからボタンを構成します: `icon`, `size`, `type` (タイプ: `default`, `tonal`, `outline`, `ghost`, `plain`), `scheme`, `height` (`low`, `high`, `highest`), `radius`, `disabled`, `loading` (アイコンの場所にスピナーを配置、`aria-busy` および `disabled`); `attrs` はボタンに移動します。コンポーネントはイベントを送信しません。 `SF.Loader` はイベント `sf-loader-init` に `window` で表示されます。 `SF.Loader.ready('IconButtons', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': '行を編集'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-icon-button` |
| 構成要素 | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| モディファイザー | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| サイズ | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-icon-button`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-icon-button-background-color` | 非アクティブ時。ナビゲーション、クリック、フォーカス、非表示時の動作はそれぞれ異なるです。 | `var(--sf-primary)`; サイズや構成により異なります |
| `--sf-icon-button-color` | 休止時：サインとクロスの色。アクセス不可時：そのものの色です。 | `var(--sf-on-primary)`; デザイン、スケマに応じて |
| `--sf-icon-button-border-color` | フレームの通常状態時の色。フレームの幅が0でない場合に表示されます。 | `transparent`; タイプに応じて |
| `--sf-icon-button-border-width` | すべての側面の枠の厚さ（種別 `outline` および `surface` の場合 — `var(--sf-px)`）。 | `0`; タイプに応じて |
| `--sf-icon-button-radius` | 角の丸め方 | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | サインの前におよび後に与える余白。 | `var(--sf-ui-1--space-y-tightness-default)`; サイズに応じて変化します、スペースも影響します |
| `--sf-icon-button-padding-block` | アイコンの上と下に余白をつける。 | `var(--sf-ui-1--space-y-tightness-default)`; サイズに応じて変化します、スペースも影響します |
| `--sf-icon-button-pressed-background-color` | オンボタン（`pressed`、`aria-pressed="true"`）の塗りつぶし。マウスオーバー、クリック、オフ状態はそれぞれの色の上に描かれます。 | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | オンボタンスイッチのアイコンの色です。 | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-icon-button`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-icon-button--anchor-radius` | 未設定。モディファイアによる設定例：`.sf-icon-button.radius-default`: `var(--sf-radius--ui)` | — |
| `--sf-icon-button--background-color` | 未設定。モディファイアによる設定例：`.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | 未設定。モディファイアによる設定例：`.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | 未設定。モディファイアによる設定例：`.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | 未設定。モディファイアによる設定例：`.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | 未設定。モディファイアによる設定例：`.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `solid` | `border-style` |
| `--sf-icon-button--border-top-left-radius` | 未設定。モディファイアによる設定例：`.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | 未設定。モディファイアによる設定例：`.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | 未設定。モディファイアによる設定例：`.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `var(--sf-icon-button-border-width, var(--sf-px))` | `border-width` |
| `--sf-icon-button--box-shadow` | 未設定。モディファイアによる設定例：`.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`: `inset 0 0 0 var(--sf-px) var(--sf-primary)` | `box-shadow` |
| `--sf-icon-button--focus-ink` | 未設定。モディファイアによる設定例：`.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`: `var(--sf-on-primary)` | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | 未設定。モディファイアによる設定例：`.sf-icon-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-icon-button--join-ink` | 未設定。モディファイアによる設定例：`.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`: `var(--sf-icon-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | 未設定。モディファイアによる設定例：`.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-start` |
| `--sf-icon-button--padding-top` | 未設定。モディファイアによる設定例：`.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## 関連項目

- [ボタン](/ja/components/actions/buttons/)
- [閉じるボタン](/ja/components/actions/close/)
- [ボタングループ](/ja/components/actions/button-group/)
- [アイコン付きボタン — スマートコンポーネント](/ja/smart/actions/icon-buttons/)
