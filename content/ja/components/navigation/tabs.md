---
title: "タブ"
description: "ページを移動せずに、関連するコンテンツを切り替えます。"
profile: reference
---

# タブ

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

タブは、別のページに移らないで、複数の関連するセクションのいずれかを表示します。項目は短く、1つのオブジェクトに該当します。プロセスの段階については、[ステップ](/ja/components/navigation/step/)を使用します。

## サンプル

:::example {id="components/tabs/overview" label="アンダーライン付きタブ"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです： `sf-tabs` → `sf-tabs-top-container` → リスト `sf-tabs-top`（項目付き）と、そばに `sf-tabs-main-container`（パネル）があり、その中で `sf-tabs-main-tab`。

- ルート `sf-tabs` にユーティリティ `flex flex-col`。種類およびサイズはルートを修飾する。
- `sf-tabs-top-container` (ユーティリティ `flex`) は項目に下線を引きます。
- `sf-tabs-top` ユーティリティ `flex` および `aria-label` — ポイントリスト。ポイントはその中で直接存在する。
- 項目 — ボタン `sf-button`（または `sf-icon-button`）で、外観、スケジュール、サイズが通常 `sf-button--default sf-button--primary sf-button--size-1`。ラベル — `sf-button-text-container`に。タブの外観はボタン、アイコン、ラベルを自ら変更します。ユーティリティ `flex items-cross-center`はボタン上に必要ありません。
- `sf-tabs-main-tab` のパネルが `sf-tabs-main-container` と順に紐づけられます。パネルとポイントの数は等しくなります。
- 項目は改行されず、スクロールされません。表示されない項目は「もっと（n）」ボタンに移動します。選択された項目は常に行内に残り、項目の順序は変更されません。

## バリエーション

### 種類

`sf-tabs--underline`, `sf-tabs--pills` • [リファレンス](#クラス)

タブには2つのタイプがあります。ラインはデフォルトのスタイルで、モディファイアなし（`sf-tabs--underline` はこれを明確に呼びます）：テキスト項目が並べられて、選択された項目の下にラベル文字の線が表示されます。これはページのセクションやカードの主要なスタイルです。パルシャ（ `sf-tabs--pills` ）は、項目間が4px離れて表示され、選択された項目はソフトなメインカラーで塗りつぶされ（ `--sf-primary-container` ）、他の項目は塗りつぶしも枠もなしで、マウスオーバー時にのみハイライトされます。フィルターまたは期間の切り替えに適しています。

選択されたラベルは太字で表示されるが、アイテムの幅は変更されず、選択時に隣接する項目はずれない。

:::example {id="components/tabs/appearance" label="ラインとパルス"}
:::

### サイズ

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [リファレンス](#クラス)

タブのサイズ — ボタンの階段の段階：ルートにモディファイザーを設定することでテキスト、フィールド、およびアイコンへの間隔のサイズを決定し、項目ボタンにもその同じサイズを適用します（`sf-button--size-1/2`、`sf-button--size-1`、`sf-button--size-2`）。段階1の項目は、同じサイズのボタンと同じ高さである40pxです。

:::example {id="components/tabs/sizes" label="3つのサイズ"}
:::

### 配置

`sf-tabs--vertical` • [リファレンス](#クラス)

デフォルトでは、項目はパネルの上に一列で表示されます。 `sf-tabs--vertical` を使用すると、項目をパネルの側に並べて一列に表示します — 長いセクションリストの設定用です。コルンに `flex flex-row` を、リストに `flex flex-col` を提供してください。その場合、キーボードの矢印キーは上・下に動作します。

:::example {id="components/tabs/orientation" label="配置"}
:::

### only icons

コンパクトなツールバーには `sf-icon-button` を使えます。各ボタンに `aria-label` を付け、アイコンは `aria-hidden="true"` で隠してください。

:::example {id="components/tabs/icons" label="アイコン付きタブ"}
:::

## 状態

### 選択状態

選択された項目とそのペインは `selected` というクラスを取得し、他のペインは `hidden` です。初期のタブはルート要素に `data-active-index` という属性（0番目から）または項目に `selected` というクラスを設定することで指定します。属性がなければ最初のタブが開かれます。スクリプトは `data-active-index` を現在開いているタブの番号に保持し、属性の変更によりタブを切り替えます。

:::example {id="components/tabs/state-selected" label="2つ目のタブが開かれています"}
:::

### 無効状態

ボタンに `disabled` 属性、`disabled` クラス、または `aria-disabled="true"` を指定すると、その項目を選べなくなります。クリックや矢印キーでの移動ではスキップされます。

:::example {id="components/tabs/disabled" label="アクセスできないタブ"}
:::

### フォーカス

フォーカスされている要素には、 `:focus-visible` で指定されたボタンのリングが表示されます。例では、フォーカスを示すクラス `focus-visible` が使用されており、このクラスはCSSでボタンのスタイルを読み、パラメータとして偽クラスと同等に扱われます。

:::example {id="components/tabs/state-focus" label="フォーカスされている要素"}
:::

## 使い方

### 以前の名前

旧名は 2027-01-01 まで利用でき、使用時は `SF.deprecations` に記録されます。

| ありました | なりました |
|:---|:---|
| `sf-tabs` モディファイザーなし — フィルム付きボタン | タブモードが指定されていない場合: ラインを描きます |
| `sf-tabs--full` | ライン。ポイントは行を均等に分割し、それぞれのポジションは自身のラベル以上にない |
| `sf-tab` から `nav > ul > li` および `sf-tab-inactive` と `sf-tab-active` まで | `sf-tabs` ボタンで `sf-tabs-top` |
| `data-active` ルートで `sf-tab` | `data-active-index` ルートまたはクラス `selected` でポイント |
| `SF.Tab` | `SF.Tabs.init()` および `SF.Tabs.activate()` |
| イベント `sf:tab-change` | イベント用のクラスタブにない： `data-active-index` を確認してくださいまたは `<sf-tabs>` とイベント `sf-tabs-change` を取得してください |

タブの個別ページの元のアドレスは、こちらに移動します。

## アクセシビリティ

スクリプトは役割と関連を自動で設定します。

- `sf-tabs-top` に `role="tablist"` と `aria-orientation` が設定されます。`sf-tabs--vertical` の場合は向きが `vertical` になります。リストに `aria-label` がなければ、ルートから引き継ぎます。
- 項目は `role="tab"`、`aria-selected`、`aria-controls`およびサインから名前を取得し、パネルは `role="tabpanel"`、`aria-labelledby`、`tabindex="0"`を取得します。
- Tab の順序では、選択された項目だけが残ります。

キーボード：左・右の矢印（縦方向では上・下）は、隣接するアクセス可能な項目を選択し、その場所を開きます。右から左へ入力されている場合、対称的に動作します。Home と End は最初と最後の項目です。Enter およびスペースバーはボタンを押します。各タブグループに、 `aria-label` で名前を付けてください。

## JavaScript

スクリプトは後から追加したものも含めて各 `.sf-tabs` を処理します。タブとパネルの変更を監視するため、新しい組を追加した後の再初期化は不要です。スマートコンポーネント `<sf-tabs>` が生成したルートは処理対象外です。このスクリプトは切り替えイベントを送出しません。`sf-tabs-change` はスマートコンポーネントが送出します。

:::example {id="components/tabs/dynamic" label="タブの追加"}
:::

`SF.Tabs.activate(root, index)` は指定番号のタブを開きます。`SF.Tabs.init(target)` は `target` 内にあるルートを初期化し、変更されたマークアップを再計算します。コンポーネントは `Tabs` クラスを登録します。`window` で `sf-loader-init` が発生すると `SF.Loader` が利用でき、`SF.Loader.ready('Tabs', callback)` は読み込み後に `callback` を呼び出します。

:::example {id="components/tabs/activate" label="コードのタブ" preview=sandbox}
:::

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-tabs` |
| 構成要素 | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| モディファイザー | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| サイズ | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-tabs`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-tabs-color` | タブのサインとマークの色（非選択時）：種類 `underline` および `full` で共通。選択中のタブでは別途設定です。 | `var(--sf-on-surface-variant)`; タイプに応じて |
| `--sf-tabs-indicator-color` | 選択されたタブのビューのラインの色です。`underline` | `var(--sf-primary)`; タイプに応じて |
| `--sf-tabs-indicator-width` | 選択されたタブの文字の下にアンダーラインを表示し、タブの高さは変更しません。 | `calc(var(--sf-px) * 2)`; タイプやサイズによって異なります |
| `--sf-tabs-border-color` | タブの並びの間の分離色。種別 `pills`、`full`および垂直タブには適用されません。 | `var(--sf-outline-variant)`; タイプに応じて |
| `--sf-tabs-border-width` | タブの並びの間のセパレータの厚さ。行 `underline` はその上に配置されます。 | `var(--sf-px)`; タイプに応じて |
| `--sf-tabs-gap` | タブの間隔：線として表示しない — タブは隣接して表示され、パネル間は --sf-space-1、垂直タブの行間は --sf-space-1/4。 | `var(--sf-space-0)`; タイプやサイズに応じて |
| `--sf-tabs-padding-inline` | 下線型と縦型タブの横方向の余白です。ラベル自体に余白は付かないため、下線は文字幅と揃います。下線型ではタブのサイズに対応するボタンの余白（--sf-ui-N--space-x、N はサイズ）を使います。幅を均等分割する fit 以外では、最初のタブの行頭側と最後のタブの行末側の余白を取り除きます。縦型ではメニュー列と同じ --sf-space-1 です。 | `var(--sf-ui-1--space-x)`; タイプやサイズによって異なります |
| `--sf-tabs-sticky-top` | ツッピングされたタブの列が窓の上端からどの距離で停止するか：その上に位置する固定ヘッダーの高さ。 | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-tabs`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-tabs--bar-pad` | 未設定。モディファイアによる設定例： `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | 未設定。モディファイアによる設定例： `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | 未設定。モディファイアによる設定例： `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | 未設定。モディファイアによる設定例： `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | 未設定。モディファイアによる設定例： `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | 未設定。モディファイアによる設定例： `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | 未設定。モディファイアによる設定例：`.sf-tabs-top .sf-button`: `var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | 未設定。モディファイアによる設定例：`.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | 未設定。モディファイアによる設定例：`:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`: `var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | 未設定。モディファイアによる設定例：`.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | 未設定。モディファイアによる設定例：`.sf-tabs-top-container > .sf-tabs-top`: `1` | — |
| `--sf-tabs--padding-inline` | 未設定。モディファイアによる設定例：`:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | 未設定。モディファイアによる設定例：`.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`: `0` | `gap` |
| `--sf-tabs-top--margin` | 未設定。モディファイアによる設定例：`:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`: `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | 未設定。モディファイアによる設定例：`.sf-tabs--pills > .sf-tabs-top-container`: `transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | 未設定。モディファイアによる設定例：`.sf-tabs--pills > .sf-tabs-top-container`: `0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | 未設定。モディファイアによる設定例： `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | 未設定。モディファイアによる設定例： `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | 未設定。モディファイアによる設定例： `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | 未設定。モディファイアによる設定例： `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## 関連項目

- [ステップ](/ja/components/navigation/step/)
- [タブ](/ja/smart/navigation/tabs/)
