---
title: "メニュー"
description: "サイト内のセクションを、サイドバーやヘッダーに縦または横に並べ、子メニューを表示します。"
profile: reference
---

# メニュー

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

サイトのセクション、セクション、または個人用アカウントのページに沿ってメニューを表示し、ネストされたセクションのグループを展開します。1つのコンポーネントは、サイドバーに縦に表示され、ヘッダーの1行またはドキュメントツリーとして表示されます。選択されたオブジェクトに対しては、[コンテキストメニュー](/ja/components/navigation/context-menu/)を使用します。データ、現在のページ、およびブランチの状態から構成されるメニューは、スマートコンポーネント [メニュー](/ja/smart/navigation/menu/) を使用して構築されます。そのコンポーネントが描いたマークアップは、スクリプトクラスメニューが変更しません。

## サンプル

:::example {id="components/menu/overview" label="垂直メニュー"}
:::

## マークアップ

最小の構成は上記の例のように：リスト `<ul class="sf-menu">` が `<nav>` 内にあり、 `aria-label` で、項目 `<li class="sf-menu-item">`。

- 通常の項目はリンク `<a class="sf-menu-element">` を含みます。
- ブランチ — フォルダに内蔵された `<ul class="sf-menu">` と、ラベルテキストが `<li>` に直接表示される。スクリプトはラベルを開閉ボタン `sf-menu-element` に変換し、そのボタンを `aria-expanded` および `aria-controls` でサブメニューとリンクし、閉じられたサブメニューを非表示にします。各サブメニューには独自の `id` があり、 `aria-controls` はそのサブメニューを正確に指定します。
- サブディレクトリ付きのリンク（`<a class="sf-menu-element" href>` およびネストされたリスト）を起動すると、リンクと、矢印付きのボタンに分割されます。リンクはページに移動し、ボタンはブランチを展開します。
- スクリプトは `sf-menu-element-wrap` および `sf-menu-element-text` にラベルを囲み、レベル `sf-menu-element--level-1` … `--level-4` を設定します。これらのクラスを手で書く必要はありません。
- 項目の属性: `icon="名前"` — サブテキストの前にアイコンを表示、`trailing-icon="名前"` — ブランチの矢印をそのアイコンで置き換える、`text="テキスト"` — マークアップにテキストが存在しない場合のサブテキスト。
- Loader はクラス `sf-menu` と共にアイコン付きのメニューおよびアイコン付きのボタンを接続します。このコンポーネントには公開メソッドやイベントは存在しません。状態はマークアップを決定します。

## バリエーション

### 種類

`sf-menu--horizontal`, `sf-menu--documentation-tree` • [リファレンス](#クラス)

メニューのモディファイカがなければ、垂直方向はサイドバー、カタログ、設定用に使用します。各行はナビゲーションとして描画されます（`sf-menu--navigation`、以下を参照）：枠なし、行間4、現在のページはナビゲーションのマークとして表示されます。以前のデフォルト外観は、各行に1pxの枠、行間8、現在ページのマークなしで、これは2027-01-01までに使用された名前（`sf-menu--framed`）であり、Loaderはその名前を`SF.deprecations`で記録しています。 `sf-menu--horizontal`は1レベルの各行を表示するもので、ヘッダー内の主要なセクションに使用します。この設定は、ルートリストにのみ適用します。 `sf-menu--documentation-tree`は、枠なし、階層レベルに余白をもつコンパクトなツリーで、ドキュメント内のナビゲーションに使用します。

:::example {id="components/menu/layouts" label="垂直メニューと水平メニュー"}
:::

### ヘッダー内のナビゲーション

`sf-menu--navigation`, `sf-menu--horizontal` • [リファレンス](#クラス)

`sf-menu--navigation` ルートリストにおいて — サイトのセクション、ヘッダーで表示される：枠線と塗りつぶしのない行、カーソルの位置に合わせて軽い塗りつぶし（8％、すべてのリストおよびメニューでマウスオーバー時に1つの塗りつぶし） `--sf-surface-state-select`。クリック時 `--sf-surface-state-active`。開いたブランチは塗りつぶされず、開いたリストで表示される。現在のページ（`aria-current="page"` または `"true"` の項目またはリンク）— ナビゲーションのラベル： `--sf-primary-container-active`（メインカラー、ライトテーマでは20％、ダークテーマでは32％）、テキストとアイコン `--sf-on-primary-container`、サブテキストの中程度の濃度。カーソルの位置ではラベルの色は変化しない。高さ、余白、フォントはメニューの通常行と同じ。 `sf-menu--horizontal` 有効／無効で動作。強制色モードでは現在のページは枠線で囲まれる。

セクションの行は改行されません。幅の狭い画面で表示されない場合、水平方向にスクロール可能なブロック（`overflow-x-auto`）で囲み、またはヘッダーのメニューにセクションを移動してください。

:::example {id="components/menu/navigation" label="ヘッダー内のサイトセクション"}
:::

### 水平メニューのサブメニュー

横型メニューでは、第 1 階層の子メニューは下に、それより深い子メニューは横に開きます。子メニュー内の項目はすべて縦に並びます。最初の矢印は下向きで、開いている間は上向きになります。深い枝の矢印は常に › で、パネルが空きのある側に開いても向きは変わりません。画面端で収まらなければパネルの位置を調整します。パネルの角丸は 8 px（`--sf-radius--surface`）です。親項目の 4 px 下、横に開く場合は親パネルから 4 px 離して配置します。文字は端から 16 px（コンパクト表示やスマートフォンでは 12 px）内側です。ホバーして 300 ms 後に開き、ポインターが項目とパネルの両方を離れてから 500 ms 後に閉じます。子メニュー付きのリンク（入れ子のメニューを含む `a.sf-menu-element[href]`）は起動時にリンクと独立した矢印ボタンに分かれます。リンクはページに移動し、矢印ボタンは子メニューを開きます。各パネルにはルートからの位置番号を含む固有の ID（`<menu>--submenu-1-2`）があり、それぞれの `aria-controls` が対応するパネルを指します。上位の別のセクションを開くと隣の枝が閉じ、メニュー外をクリックすると開いている枝が閉じます。論理方向で配置するため、右から左への書字方向にも自動で対応します。横型メニューは 2 行に折り返さないため、狭い画面には同じ項目を縦型メニューにしてドロワー内に表示してください。

:::example {id="components/menu/horizontal" label="水平方向"}
:::

### ネストレベル

サブメニュー — 嵌め込まれたリスト `sf-menu`。スクリプトは4つのレベルまでを区別し、5つ目以降は4つ目のレベルとして表示されます。より深い構造は複数のページまたはメニューに分割してください。

:::example {id="components/menu/nesting" label="メニューの4つのレベル"}
:::

### アイコン

`icon` ポイントまたはブランチのサマリーの前にアイコンを表示します。 `trailing-icon` ブランチの矢印を、そのアイコンに置き換えます。

:::example {id="components/menu/icons" label="アイコン"}
:::

### 表示密度

領域または `<html>` に `data-sf-density="compact"` を付けると、メニューの行高が 40 px から 32 px になり、テキストは 14 px／行高 20 px になります。アイコンだけを細い列に表示するには、後述の `sf-menu--rail` を使います。

:::example {id="components/menu/density" label="通常とコンパクトな密度"}
:::

### カウンターとレーキ

`sf-menu--rail` • [リファレンス](#クラス)

行カウンター — `.sf-badge` で `data-count` を含み、 `sf-menu-element-wrap` の中にあり、 `sf-menu-element-text` の後に位置づけられる。行の終わりに配置され、閾値を超えた後には `99+` を表示し、 `0` の際に非表示になる。そのフレーズはリンクの名前を終了する：「受信、3件未読」。

ルートのリストに `sf-menu--rail` を付けると、第 1 階層のセクションを細い列に表示します。各行にはアイコンまたはアバターだけが見えます。ラベルは隠れますが、リンクの名前には残ります。件数はアイコン上部の角に移り、段階 `1` の[アンカー付きバッジ](/ja/components/feedback/badges/#アンカー用のバージョン)のように輪郭が付きます。この表示では枝を展開できません。[管理者メニュー](/ja/sets/admin/admin-menu/)のコンパクトパネルでも、件数を項目のアイコンに重ねます。

:::example {id="components/menu/compact" label="カウンターとレーキ"}
:::

### セクションのグループ

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [クラス](#クラス)

グループ — サイトのカラムまたは設定内の1レベルの項目を表すヘッダーです。その書き方を以下のようにします：

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">サイト</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

グループの項目は、1段目のような水平配置で表示され、ヘッダーの文字は行の文字と同一の配置になります。カラムのヘッダーは、1行分の高さを持ち、同じフォントサイズとフォントスタイルで、色を薄めています（`--sf-on-surface-variant`）。グループ間には小さな間隔を設けます。グループを展開・非展開できる場合、ヘッダーはボタン `<button class="sf-menu-group-heading">` として表示され、 `aria-expanded`：マウスオーバー時には軽い塗りつぶし、フォーカス時には全体のフォーカスリングが表示されます。行の末尾には状態を示す色付きドット `.sf-dot` が配置され、スクリーンリーダー用のテキストは隠された `.sf-menu-element-status` に配置されます。

グループのクラスメニュースクリプトは展開も収縮も実行しません。階層付きリストの項目は枝として認識します。データから構成されたグループはスマートコンポーネント [メニュー](/ja/smart/navigation/menu/#セクションのグループ) で描画および収縮されます。これらのクラスがその表示を提供します。

:::example {id="components/menu/groups" label="クラス上のグループ"}
:::

## 状態

### 現在の項目

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` • [リファレンス](#クラス)

現在のページへのリンクに `aria-current="page"` を追加します。ドキュメントのツリー `sf-menu--documentation-tree` およびナビゲーション `sf-menu--navigation` では、その項目をナビゲーションのバナー（`--sf-primary-container-active`）で強調し、中間太字で表示します。垂直および水平メニューでは、これらのモディファイザーがなければ強調されません。この属性はスクリーンリーダーに必要です。

現在のページへのパスは1つの記号で表されます。現在のページではないが、現在のページへのリンクをもつ行は閉じた枝とされ、その枝に現在のページが含まれています（マークアップで確認され、マークアップにリストが存在しない場合はクラス `sf-menu-element--holds-current` で確認）。この行は中間のフォントスタイルを取得します。列に独自の枠線（ルートリストで `sf-menu--bordered`：細い線 `--sf-outline-variant` で角を丸める）がある場合、その行の枠線には高さが1行分、太さ2pxの線 `--sf-primary` が配置されます。枝の矢印は中立的で、その下にレベルがあることを示すだけです。現在の項目にはラベルが、隠れた現在のページを持つ項目にはその最初の端に同じ線が配置されます。

横型メニューの第 1 階層で、現在のページまたはそのページを含む項目は中太字になります。タブと同様、項目の幅全体にヘッダー下端の 2 px の線が入ります。下線を持たないヘッダーではルートリストに `sf-menu--indicator-fill` を付けると、線の代わりに背景で示します。開いた枝は中立の選択背景を使い、主色は使いません。横型メニューのパネル内では、現在のパス上の各行が中太字になり、パネルの行頭側の端に線が付きます。

サイトまたはドキュメントのナビゲーションカラムは、最大4段階までを持ちます。

例では、現在のページ「ポンプ」は「カタログ」の展開されたブランチ内に収まっています。その位置は、コラムの枠線上で示されています。

:::example {id="components/menu/state-current" label="現在の項目"}
:::

### 公開されており、アクセス可能なブランチでない

ポイントブランチに `open` クラスを設定すると、読み込み時にサブメニューを展開します。以降はスクリプトが切り替えます。ブランチに属性またはクラス `disabled` を設定すると、展開を禁止し、ラベルを非表示にします。ナビゲーションから非表示のリンクを削除することを推奨します。

:::example {id="components/menu/states" label="公開されており、アクセス可能なブランチでない"}
:::

## アクセシビリティ

- メニューを `<nav>` で `aria-label` または `aria-labelledby` で囲みます。 `role="menu"` を設置しないでください：ナビゲーションはリンクのリストのままです。
- ブランチ — `aria-expanded` と `aria-controls` のボタン。スクリプトはそれらを最新の状態に保つ。
- 現在のページは `aria-current="page"` です。

| キー | 結果 |
|:---|:---|
| `Enter` または `スペース` で | サブメニューを展開または収める |
| `Escape` ホライズンメニューで | 現在のブランチを閉じて、そのボタンへのフォーカスを戻します |
| `Tab` | リンクや枝を順にアクセスします |

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-menu` |
| 構成要素 | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| モディファイザー | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-menu`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-menu-background-color` | リストのすべてに埋め込みを適用します。デフォルトでは適用されません。 | `transparent` |
| `--sf-menu-gap` | リスト内の行間の距離。ドキュメントツリーには別に設定があります。少ないです。 | `var(--sf-space-1/3)`; タイプに応じて |
| `--sf-menu-item-color` | 非アクティブ時における文字とステータスアイコンの色。アクセスできない行に対しては別途。 | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | ホバー時や開いた枝では別々に、通常時は行の埋め込み。 | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | フォーカス時とマウスオーバー時の行の細い枠の色はそれぞれ異なります。 | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | ラインの角の丸め. | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | ホライズンメニューのパネルを塗装し、その同じ色でその中にあるカウンターを枠線で囲う。 | `var(--sf-surface-popup)`; orientation に依存する |
| `--sf-menu-submenu-border-color` | ホライゾンメニューのパネルの枠の色です。 | `var(--sf-outline-variant)`; orientation に依存する |
| `--sf-menu-submenu-radius` | ホライズンメニューのパネルの角を丸める。 | `var(--sf-radius--surface)`; orientation に依存する |
| `--sf-menu-sticky-top` | ウィンドウの上端から固定メニューが停止する距離（`sticky`）：その固定ヘッダーの高さ。 | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-menu`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-menu--border-width` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-px)` | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | 未設定。モディファイアによる設定例：`.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`: `var(--sf-menu-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-menu--inset` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | 未設定。モディファイアによる設定例：`.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`: `var(--sf-menu--border-width, var(--sf-px))` | `inset-inline-start` |
| `--sf-menu--radius` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))` | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | 未設定。モディファイアによる設定例：`.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`: `var(--sf-space-1/2)` | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | 未設定。モディファイアによる設定例：`.sf-menu-element > button.sf-icon-button`: `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))` | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | 未設定。モディファイアによる設定例：`.sf-menu-element > button.sf-icon-button`: `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))` | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | 未設定。モディファイアによる設定例：`.sf-menu-element > button.sf-icon-button`: `var(--sf-ui-1--control-height)` | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`: `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))` | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | 未設定。モディファイアによる設定例：`.sf-menu-item:has(> .sf-menu-element--level-1)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | 未設定。モディファイアによる設定例：`.sf-menu-item:has(> .sf-menu-element--level-2)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | 未設定。モディファイアによる設定例：`.sf-menu-item:has(> .sf-menu-element--level-3)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | 未設定。モディファイアによる設定例：`.sf-menu-element`: `var(--sf-menu-item-background-color, var(--sf-transparent))` | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | 未設定。モディファイアによる設定例：`.sf-menu-element`: `var(--sf-menu-item-border-color, var(--sf-surface-container))` | `border-color` |
| `--sf-menu-element--border-width` | 未設定。モディファイアによる設定例：`.sf-menu-element`: `var(--sf-px)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | 未設定。モディファイアによる設定例：`.sf-menu-element`: `var(--sf-menu-item-color, var(--sf-on-surface))` | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | 未設定。モディファイアによる設定例：`.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-menu-element--font-weight` | 未設定。モディファイアによる設定例：`.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-menu-element--gap` | 未設定。モディファイアによる設定例：`.sf-menu-element`: `var(--sf-space-1/3)` | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | 未設定。モディファイアによる設定例：`.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | 未設定。モディファイアによる設定例：`.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`: `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-menu-element--level-1`: `var(--sf-menu--row-padding, var(--sf-space-1))` | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | 未設定。モディファイアによる設定例：`.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | 未設定。モディファイアによる設定例：`.sf-menu-element`: `var(--sf-menu-item-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | 未設定。モディファイアによる設定例：`.sf-menu-group-heading`: `var(--sf-px)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | 未設定。モディファイアによる設定例：`.sf-menu .sf-menu-item`: `transparent` | `background-color` |
| `--sf-menu-item--gap` | 未設定。モディファイアによる設定例：`.sf-menu .sf-menu-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-menu-path--block-end` | 未設定。モディファイアによる設定例：`.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | 未設定。モディファイアによる設定例：`.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `top`, `inset-block` |

## 関連項目

- [コンテキストメニュー](/ja/components/navigation/context-menu/)
- [パンくずリスト](/ja/components/navigation/breadcrumbs/)
- [メニュー — スマートコンポーネント](/ja/smart/navigation/menu/)
- [管理者メニュー（スマートコンポーネント）](/ja/sets/admin/admin-menu/)
