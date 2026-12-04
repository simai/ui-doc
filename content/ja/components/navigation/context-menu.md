---
title: "コンテキストメニュー"
description: "選択した項目のそばに、実行できる操作の一覧を表示します。"
profile: reference
---

# コンテキストメニュー

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

コンテキストメニュー — 選択されたオブジェクト（テーブルの行、ファイル、カード）に対して表示される短いアクションリストを含む浮上パネル。パネルの幅は、最も長い項目に合わせて自動調整されます。フォーム内の値選択には、[ドロップダウンリスト](/ja/components/navigation/dropdown/)を使用してください。

## サンプル

:::example {id="components/context-menu/overview" label="操作メニュー"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `sf-context-menu` → `relative` → パネル `sf-context-menu-content`。

- ルート `sf-context-menu` は陰をもたらすです。
- 中間のラッパーにユーティリティ `relative` を必須として指定します。このラッパーにより、CSSでパネルのサイズを制限します。
- パネル `sf-context-menu-content` に `flex flex-col` を付けます。背景と角丸が適用され、項目が収まらない場合はスクロールできます。
- 各項目は `sf-context-menu-content` の直接の子に置く `sf-context-menu-item`（ボタンまたはリンク）です。マークアップは[メニュー行](#文字列)を参照してください。上の例のように `sf-button` を直接パネルに置いた場合も 1 行の項目として表示され、ラベルは折り返されません。
- コンポーネントはだけ表現に過ぎない。オブジェクトのメニューを開き、そのメニューを隣に配置し、Escapeキーで閉じ、フォーカスを元のコードに戻すのは呼び出しコードまたはスマートコンポーネントの責任です `<sf-menu-context>`。

## バリエーション

### 文字列

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` • [リファレンス](#クラス)

メニューの行 — `sf-context-menu-item`: メインカラム `sf-context-menu-item-lead` にアイコン `sf-context-menu-item-icon`、テキスト `sf-context-menu-item-label` が `sf-context-menu-item-text` 内に配置され、最後には値 `sf-context-menu-item-value` またはキーボードショートカット（コンポーネント [キーボード](/ja/components/content/kbd/), `sf-context-menu-item-shortcut`）が表示される。グループのタイトル — `sf-context-menu-heading`、グループ間の線 — `sf-context-menu-separator`。危険な操作 — モディファイア `sf-context-menu-item--danger`。アイコンとテキストはパネルの端から16px離して配置（コンパクト密度やスマートフォンでは12px）し、行のハイライトは端から4px離して表示される。スマートコンポーネント `<sf-menu-context>` は同様のレイアウトを構築する。

:::example {id="components/context-menu/rows" label="メニューの行とキーバインドの組み合わせ"}
:::

### 表示密度

メニューの行の高さは、通常の密度では32px、コンパクトモードでは28px（`data-sf-density="compact"`の領域または`<html>`の領域）。タッチでクリックした際には、各行の高さは44px以上でなければならない。

:::example {id="components/context-menu/density" label="通常とコンパクトな密度"}
:::

### 項目の大きさ

サイズはボタンが設定します： `sf-button--size-1/2`、 `sf-button--size-1` または `sf-button--size-2`。メニューは、フィールドのテキストが開始されるラインに合わせて項目のサブテキストをシフトさせ、そのためメニューはフィールドと揃えられます。1つのメニューでは、同じサイズの項目を保持します。

:::example {id="components/context-menu/sizes" label="3つの次元のポイント"}
:::

### 検索

`sf-context-menu-content--search` • [リファレンス](#クラス)

検索メニューでは、パネルは `sf-context-menu-content--search` を付与され、それ以降はスクロールされません。上部には `sf-context-menu-search` のフィールドがあり、その中に `sf-context-menu-search-input` の入力フィールドが配置されています。その下には `sf-context-menu-list` があり、項目リストと「該当なし」という説明が表示される独自のスクロール領域があります。フィールド自体は場所を変えず、スクロールバーはその下に開始されます。フィールドの周囲には 8px（`--sf-space-1/3`）の間隔があり、メニューのパネルの余白と同じです。メニューの高さは例では `h-f6` がラップしているため決まり、ボタン付近のメニューは画面の高さに制限されます。

:::example {id="components/context-menu/search" label="都市による検索メニュー"}
:::

## 状態

### 選択された行

`sf-context-menu-item--chosen` • [リファレンス](#クラス)

`sf-context-menu-item--chosen` はリスト内の選択された行をマークします。1つの選択肢を選択する場合、ソフトな塗りつぶし `--sf-primary-container`（明るいテーマでは12、暗いテーマでは24。選択された状態と現在の状態は1つの役割）で、マウスオーバー時に次の段階になります。チェックボックスやその下のスペースは存在しないので、値 `sf-context-menu-item-value` はパネルの右余白の端まで達します。複数の項目を選択できる場合、チェックボックス `sf-context-menu-item-check` は左側、アイコン列 `sf-context-menu-item-lead` の列に配置されます。すべての行にこの列が付与され、ラベルが1行に揃います。

:::example {id="components/context-menu/chosen" label="選択された行"}
:::

## アクセシビリティ

- 静的構成 `sf-context-menu` はロールを定義しません。キーボードメニューの完全なモデルを実装しない場合、 `role="menu"` を設定しないでください。
- 平たいアクションリストでは、スマートコンポーネント `<sf-menu-context>` と `aria-label` を使用します。直接的なボタンおよびリンクに役割 `menuitem` を与え、Tabの順序で1つの項目を残し、上矢印・下矢印・Home・Endキーでフォーカスを移動させます。
- メニューを表示するボタンは、 `aria-expanded` でその状態を通知します。閉じた後、フォーカスはそのボタンに戻されます。
- `sf-context-menu-item--chosen` の背景は視覚的な選択表示です。選択行には `aria-checked="true"` と `menuitemradio` ロールを、チェック項目には `menuitemcheckbox` ロールを指定します。`<sf-menu-context>` はこれらのロールとキーボード操作を提供します。
- メインアクションへの唯一のパスをコンテキストメニューに隠さないでください。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-context-menu` |
| 構成要素 | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| モディファイザー | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| サイズ | `sf-context-menu--size-1` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-context-menu`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-context-menu-background-color` | メニューの埋め込みと固定されたフッターの組み合わせ。 | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | パーキング時の行のサインの色。現在の、危険なおよびアクセスできない行に対しては、それぞれ別に設定します。 | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | メニューの周囲の細い線の色です。 | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | メニューの周囲の線の太さです。 | `var(--sf-px)` |
| `--sf-context-menu-radius` | メニューの角の丸めとその陰影。 | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | メニューの端からラインのハイライトまで、左右に与える余白。そのラインには検索のヘッダーテキストとスライダーのスクロールバーの間隔が配置されます。 | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | 最初の行のハイライトの上にとどまるスペースと、最後の行のハイライトの下にとどまるスペース。検索ヘッダーは、1行の高さとその上・下のインデントで構成されます。 | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | 行のハイライトのカーブ — ポインターを合わせたとき、選択された行および現在の行に対して。デフォルトではコントロール要素と同じです。 | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | 行間の幅 | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | 遷移パネルの定常的な幅（`submenu="drill"`）、設定パネルの独自の幅：単語の最長の文字数や値の長さに拡大しません。デフォルトは `--sf-popup-menu-max-width` で、メニューの最大幅は密度に応じて決定されます。 | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-context-menu`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-context-menu--block-space` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/3)` | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | 未設定。モディファイアによる設定例：`.sf-context-menu[data-sf-sheet]`: `var(--sf-shadow-modal)` | `box-shadow` |
| `--sf-context-menu--field-space-x` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-x)` | — |
| `--sf-context-menu--inner-height` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--control-height)` | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/3)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-context-menu--inset-end` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))` | — |
| `--sf-context-menu--label-inset-2` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))` | — |
| `--sf-context-menu--line` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/2)` | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-row-radius, var(--sf-radius--ui))` | `border-radius` |
| `--sf-context-menu--row-step` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `max(var(--sf-context-menu--row-height), var(--sf-d1))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`: `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))` | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-y)` | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-context-menu--thumb` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-scroll-thumb-width)` | `--sf-context-menu--track` |
| `--sf-context-menu--track` | 未設定。モディファイアによる設定例：`.sf-context-menu--panel .sf-context-menu-body`: `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))` | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | 未設定。モディファイアによる設定例：`.sf-context-menu-choice-option.sf-context-menu-item`: `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))` | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-background-color, var(--sf-surface-popup))` | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | 未設定。モディファイアによる設定例：`.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | 未設定。モディファイアによる設定例：`.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`: `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))` | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | 未設定。モディファイアによる設定例：`.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`: `currentColor` | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | 未設定。モディファイアによる設定例：`.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`: `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))` | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | 未設定。モディファイアによる設定例：`.sf-context-menu-item-switch:dir(rtl)`: `-1` | `transform` |
| `--sf-context-menu-switch--seat` | 未設定。モディファイアによる設定例：`.sf-context-menu-item-switch`: `var(--sf-a2)` | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | 未設定。モディファイアによる設定例：`.sf-context-menu-item-switch`: `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | 未設定。モディファイアによる設定例：`.sf-context-menu-item-switch`: `var(--sf-context-menu--line)` | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## 関連項目

- [ドロップダウン](/ja/components/navigation/dropdown/)
- [ボタン](/ja/components/actions/buttons/)
- [コンテキストメニュー — スマートコンポーネント](/ja/smart/navigation/context-menu/)
