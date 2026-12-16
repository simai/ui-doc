---
title: "バッジ"
description: "項目のそばに短いステータス、カテゴリ、件数を表示します。"
profile: reference
---

# バッジ

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

バッジは、項目の横にステータス、カテゴリ、件数を短く示します。操作にはボタンやフィルターを、詳しい説明には[アラート](/ja/components/feedback/alerts/)を使います。文字を添えずに状態を示すには[ステータスドット](/ja/components/feedback/dot/)を使います。

## サンプル

:::example {id="components/badges/basic" label="ステータスを示すバッジ"}
:::

## マークアップ

上の例は最小構成です。`sf-badge` の中に `sf-badge-text-container` を置き、その中に `sf-badge-text` を置きます。アイコンを付ける場合は `sf-badge-icon-container` に `sf-icon` を入れます。

- `sf-badge` に外観、色、サイズのクラスを一つずつ指定します。外観と色を省略すると補助テキストの色に基づく背景になり、サイズを省略すると `1/3` が適用されます。
- `sf-badge-text` のテキストは改行しません。幅が足りない場合は末尾を省略記号で示します。
- アイコンは任意です。テキストの前後どちらにも置けます。

用途に応じて次のクラスを追加します。

- `sf-badge--line-text` は隣のテキストに合わせてバッジの高さを行高に、数字の大きさをフォントサイズにそろえます。数字が一桁なら行高と同じ直径の円になります。
- `sf-badge--disabled` は、選択カードやメニュー項目が無効なとき、その中のバッジに外観の種類を問わず無効状態の色を適用します。
- `sf-badge--dot` はアンカーのサイズに合わせて数字のないドットを表示します。
- `sf-badge-spinner` は処理中にアイコンをスピナーに置き換えます。バッジのサイズは変わりません。

## バリエーション

### 種類

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [リファレンス](#クラス)

既定は `neutral` の落ち着いたグレーで塗るトーナルバッジです。外観クラスを省略しても同じ表示です。`sf-badge--tonal` にロールまたは状態を指定すると、その色で塗りつぶします。`sf-badge--outline` は枠線だけで、見出しの隣のバージョンや種類の表示に使います。`sf-badge--main` は注意を引くエラー件数専用の塗りつぶしです（`sf-badge--main sf-badge--error`）。他の色で `main` を指定するとトーナル表示になります。

:::example {id="components/badges/types" label="バッジの種類"}
:::

### 色

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [リファレンス](#クラス)

色にはテーマのロール（`sf-badge--neutral`、`sf-badge--primary`、`sf-badge--secondary`、`sf-badge--tertiary`、`sf-badge--on-surface`）と、状態を表すクラス（`sf-badge--info`、`sf-badge--success`、`sf-badge--warning`、`sf-badge--error`）があります。状態を示す場合は意味に合うクラスを選びます。`on-surface` にはトーナル表示がありません。

:::example {id="components/badges/overview" label="バッジの色（各タイプごと）"}
:::

### パレットの色

`sf-badge--<色名>` • [参照](#クラス)

カタログの分類やプロジェクトのラベルなど、データで色が決まる場合は、[静的パレット](/ja/guide/colour/palettes/#固定パレット)の色を色名のクラスで指定します。`sf-badge--teal`、`sf-badge--pink`、`sf-badge--violet` のように、`red` から `gray` までの十六の色名すべてに使えます。クラスが背景（トーン 50、塗りの段階 24：`--sf-teal-50--alfa-24`）と文字色 `--sf-on-surface` を設定するため、バッジはライトテーマでもダークテーマでも同じように読めます。`#00838f` のような色コードを直接指定せず、成功やエラーなどの状態には状態クラスを使います。状態クラスがあるとき、色名のクラスは効きません。マークアップは HTML タブで確認できます。

:::example {id="components/badges/palette" label="パレットの色を使ったバッジ"}
:::

### サイズ

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [リファレンス](#クラス)

`sf-badge--size-1/3`、`sf-badge--size-1/2`、`sf-badge--size-1` の高さは、デスクトップでもスマートフォンでも順に 24、28、32 px です。文字サイズ、内側の余白、アイコンも一緒に変わります。同じサイズなら `tonal`、`outline`、`main` を並べても高さがそろいます。周囲の操作部品に合わせてサイズを選びます。一桁の数字には `sf-badge--figure` を追加すると幅と高さが等しくなり、円形に表示できます。

:::example {id="components/badges/sizes" label="バッジのサイズ"}
:::

テキストと端の間隔は `--sf-space-1/2` で、デスクトップでは 12 px、スマートフォンでは 8 px です。密度を高める `sf-badge--tight` は専用の余白を使います。

:::example {id="components/badges/tight" label="標準バッジと余白を詰めたバッジ"}
:::

### テキスト行内に表示

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [リファレンス](#クラス)

`sf-badge--line-1/2`、`sf-badge--line-1`、`sf-badge--line-2` は、対応するサイズのテキスト行にバッジを収めます。バッジの高さを行高にそろえ、文字を一段小さくし、上下の余白を足さないため、表の行や入力欄の高さは変わりません。

:::example {id="components/badges/line" label="テキストと同じ行に置いたバッジ"}
:::

### アイコン

`sf-badge-icon-container` のアイコンは、書字方向に応じたバッジの先頭または末尾に配置し、バッジの色とサイズを継承します。アイコンのみのバッジや省略表示のカウンターには、完全な読み上げテキストを `sr-only` で付けます。`sf-badge--icon-only` はアイコンを正方形に表示し、非表示のテキストをバッジの名前に使います。

:::example {id="components/badges/icons" label="アイコン付きバッジ"}
:::

### アンカー用のバージョン

カウンターやドットをアンカーの直接の子にすると、Framework が位置を決めます。位置指定のユーティリティは不要です。アンカーにはアバター `sf-avatar`、アイコンボタン `sf-icon-button`、または任意の要素を囲む `sf-badge-anchor` を使えます。

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

バッジの中心はアンカーの上端の終端側に置かれます。横書きでは右上、右から左に書く場合は左上です。円形では円周の 45° の位置、角丸では角の円弧上の同じ位置、直角では角そのものが中心です。バッジはアンカーに重なり、外には自身のサイズの半分まで張り出します。アバターのステータス表示は下端の終端側に残ります。

:::example {id="components/badges/anchored" label="アンカーに重ねたバッジ"}
:::

`sf-icon` 内のテキストはグリフを選ぶリガチャなので、アイコンとバッジは `sf-badge-anchor` で一緒に囲みます。サイズには `sf-badge-anchor--size-1/3`、`--size-1/2`、`--size-1`、`--size-2`、`--size-3` を使い、省略時は `1` になります。形状は `sf-badge-anchor--square`（既定）、`--rounded`（操作部品と同じ角丸）、`--round` から選びます。パッケージが提供する要素にも同じラッパーを使えます。

:::example {id="components/badges/anchor-wrapper" label="アイコンの周りのラッパー"}
:::

| 属性 | 効果 |
|:---|:---|
| `data-count` | 件数を整数で指定します。`0`、空の値、負の値はバッジを非表示にします。 |
| `data-dot` | `data-count` が未指定のとき、新着を示すドットを表示します。 |
| `data-cap` | 表示の上限。既定値は `99` で、それを超えると `99+` と表示します。 |
| `data-label` | ドットには読み上げる文言を、件数には `{count}` を含む文言を指定します。複数形の違いがある言語では各形式を `\|` で区切ります（例：`申請 {count} 件\|申請 {count} 件\|申請 {count} 件`）。 |

`SF.AnchoredBadge` は後から追加・変更されたバッジも監視するので、ページ側は属性を更新するだけです。直ちに処理するには、サブツリーに `SF.AnchoredBadge.init(scope)`、個別のバッジに `update(badge)` を使います。バッジがいくつあってもスクリプトはページに一つだけです。アンカーの名前は変更時だけ更新され、同じ文言が二重に追加されることはありません。

アンカーのサイズでバッジの寸法が決まります。

| アンカーのステップ | カウンター | ポイント | リング |
|:---|:---|:---|:---|
| `1/4`, `1/3` | 点で描かれる | 6px | 1px |
| `1/2` | 点で描かれる | 8px | 2px |
| `1` | 高さ 16px | 12px | 2px |
| `2` | 高さ 16px | 12px | 2px |
| `3` | 高さ 16px | 16px | 2px |

表の値はルートのフォントサイズが 16 px の場合です。アイコンボタンとラッパーの段階は各要素の `--size-N` で決まります。アバターの `1/4`、`1/3`、`--line-1/2`、`--line-1` は段階 `1/3`、`1/2` と `--line-2` は段階 `1/2` に対応します。アンカーが `1/3` または `1/2` の場合、件数はドットとして表示し、正確な数字はアクセシブルな名前とツールチップに残します。数字は等幅で、一桁は円形、二桁以上は横に広がります。

アンカー上のカウンターとドットは注意を引くため、両テーマとも背景に `--sf-error`、数字に `--sf-on-error` を使います。バッジの色クラスはここでは適用されません。

バッジとアンカーの境界に、アンカーの背後の面と同色のリングを描きます。ページ側で `--sf-badge-ring-color` を指定した場合はその色を使います。未指定ならドロップダウン、コンテキストメニュー、サブメニュー、管理メニュー、ドロワー、ポップオーバー、モーダル、トーストなどの面の色を使い、該当する面がなければ `--sf-surface-page` を使います。どちらのテーマでも同じ規則です。

スマートコンポーネントの[アバター](/ja/smart/content/avatar/)、[アイコン](/ja/smart/content/icons/)、[アイコンボタン](/ja/smart/actions/icon-buttons/)では、`badge-count`、`badge-dot`、`badge-cap`、`badge-label` でこのバッジを表示します。[ナビゲーションレール](/ja/components/navigation/menu/#カウンターとレーキ)では、メニュー項目のカウンターがそのアイコンに移ります。

## アクセシビリティ

- バッジは操作対象ではないテキストです。フォーカスや専用のロールを与えません。
- 意味はテキストで伝え、色は補助として使います。
- 装飾用アイコンは `aria-hidden="true"` で読み上げ対象から外します。アイコンのみの表示や「99+」のような省略表示では、見える部分を読み上げ対象から外し、完全な文言を `sr-only` に入れます。
- 件数には「新着メッセージ 3 件」のように何を数えたかが分かる文言を添えます。隣接するテキストか `sr-only` で指定できます。
- アンカー上の数字とドットは直接読み上げず、アンカーまたはそれを囲むリンクやボタンの `aria-label` に文言を自動追加します。たとえば未読件数なら「山田花子、未読 3 件」、ドットなら「新着あり」に相当する文言です。英語表示では「3 unread」「new」となります。画面上が `99+` でも、読み上げには正確な件数を使います。
- 表示中に値が変わる場合は、周囲の領域に `aria-live` または `role="status"` を指定して変更を通知します。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-badge` |
| 構成要素 | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| モディファイザー | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| サイズ | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-badge`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-badge-background-color` | 背景色。色相クラスの指定（トーン 50、アルファ値 24）より優先します。 | `var(--sf-surface-container)`。外観、配色、状態、色相に依存 |
| `--sf-badge-color` | テキストとアイコンの色。色相クラスの `--sf-on-surface` より優先します。 | `var(--sf-on-surface)`。外観、配色、状態、色相に依存 |
| `--sf-badge-border-color` | 枠線の色。太さが 0 なら表示されません。通常はトーナル表示のエッジ色で、反転した背景など輪郭が必要な場所で使います。 | `var(--sf-on-neutral-container-graphic)`。外観、配色、状態に依存 |
| `--sf-badge-border-width` | 四辺の枠線の太さ。線幅の分だけ内側の余白を減らすので、枠線の有無で同じサイズのバッジの高さは変わりません。 | `0`。外観に依存 |
| `--sf-badge-radius` | 角の丸め方 | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | テキスト前後の余白。通常は `--sf-space-1/2`、`sf-badge--tight` は `--sf-space-1/3`、一桁の数字やクラスで表示したカウンターは円形を保つため `--sf-space-1/4` を使います。`sf-badge--icon-only` では上下と同じ余白を使い、正方形を保ちます。 | `var(--sf-space-1/2)`。サイズと密度に依存 |
| `--sf-badge-padding-block` | テキストの上と下の間隔。 | `var(--sf-ui-1/3--space-y-tightness-low)`; サイズに応じて変化する |
| `--sf-badge-gap` | アイコンとテキストの間隔。名前と値を表示するバッジでは、区切り線の両側に `--sf-space-1/3` の余白を取ります。 | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | アバター、アイコン、アイコンボタン上のバッジを囲むリングの色。Framework のメニュー、リスト、ドロワー、モーダル、トーストでは各面が色を設定します。独自の面にはその背景色を指定します。 | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | バッジ内の名前と値（例：sf-wizard と 1.5.3）を区切る 1 px の線の色。枠付きでは枠線と同色、塗りつぶしでは `--sf-outline` です。 | `var(--sf-outline)`。外観、配色、状態に依存 |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-badge`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-badge--anchor-border` | 未設定。モディファイアによる設定例：`.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | 未設定。モディファイアによる設定例：`.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | 未設定。モディファイアによる設定例：`.sf-badge--outline`: `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--anchored`: `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | 未設定。モディファイアによる設定例：`.sf-badge:has(> .sf-badge-divider)`: `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | 未設定。モディファイアによる設定例：`.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`: `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | 未設定。モディファイアによる設定例：`.sf-badge-anchor`: `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | 未設定。モディファイアによる設定例：`.sf-badge.sf-badge--tonal .sf-badge-text`: `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | 未設定。モディファイアによる設定例：`.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | 未設定。モディファイアによる設定例：`.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--line-box)` | `line-height` |

## 関連項目

- [ステータスドット](/ja/components/feedback/dot/)
- [アラート](/ja/components/feedback/alerts/)
- [バッジのスマートコンポーネント](/ja/smart/feedback/badges/)
