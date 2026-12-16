---
title: "パンくずリスト"
description: "サイトの階層内での現在地を示し、上位のセクションへ移動できるようにします。"
profile: reference
---

# パンくずリスト

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

パンクイックは、メインページから現在のページまでのパスを表示し、任意の親レベルに移動できるようにします。これは二次ナビゲーションです。[メニュー](/ja/components/navigation/menu/)を補完するものであり、その代替ではありません。サイトの構造を説明するものであり、遷移履歴を示すものではありません。

## サンプル

:::example {id="components/breadcrumbs/overview" label="現在のページへのパス"}
:::

## マークアップ

最小の構成は上記の例で示されています。リスト形式は[リスト](#変数の一覧)セクションで提供されています。構成要素：

1. ルート `<nav class="sf-breadcrumbs flex items-cross-center">` から `aria-label` へ。CSS ブロックは `display` を定義しません：レイアウトは `flex` というユーティリティが担当し、改行と余白はブロック自体が扱います。
2. `sf-breadcrumbs-item` — ルートの直接の子要素：このスクリプトはそれらだけを隠します。親レベルは `<a>` というリンクで、モディファイカ `sf-breadcrumbs-item--link` を使用し、現在のページは `<span>` で `aria-current="page"` です。
3. 各項目内には `sf-breadcrumbs-item-container` とサムネイル付きのラベルがあります。ユーティリティ `flex items-cross-center` はそれらを横に並べます。
4. ポイント間では `sf-breadcrumbs-item--separator` とアイコン `chevron_right` および `aria-hidden="true"` で区切られます。

## バリエーション

### 変数の一覧

パスの基本構造 — リスト： `nav.sf-breadcrumbs > ol > li`、 `li` ごとに1項目、区切りは `li` でクロスキーの前に（最初の項目にはない）。スクリーンリーダーは「リスト、3項目」と聞く。上の例の平文形式も読み取れる：スタイルとスクリプトが両方理解する。クロスキーの名前は `<span>` に `sf-breadcrumbs-item-container` で保持される。スクリプトは名前をそのままラップする。リストのレイアウト用ユーティリティは不要です。

:::example {id="components/breadcrumbs/list" label="リストでパス"}
:::

### ヘッダーの上に表示されるパス

ページのタイトルの上には、親要素のみが含まれます。現在のページはタイトル自体で指定され、パスに再び出現させることはありません。

:::example {id="components/breadcrumbs/above-heading" label="ヘッダーの親要素"}
:::

### 項目の種類

`sf-breadcrumbs-item--link` • [リファレンス](#クラス)

リンク（`sf-breadcrumbs-item--link`）— サーモン色のテキストで、マウスオーバー時に濃く、基本色に変更されます。モディファイカがなければ、そのようなテキストで、ページが存在しないレベルを示します。現在のページ（`aria-current="page"`）は、基本色で中間のフォントスタイルで表示されます。セパレータ（`sf-breadcrumbs-item--separator`）は、項目の間で表示され、行の最初には出現しません。右から左へ書く場合、そのセパレータは反転して表示されます。

:::example {id="components/breadcrumbs/items" label="項目の種類"}
:::

### アイコン

アイコンは `sf-breadcrumbs-item-container` に配置され、項目の行高さを取得します。主要なアイコンは `home` で表示されます。そのリンクには必ず `aria-label` が必要です。

:::example {id="components/breadcrumbs/icon" label="アイコン"}
:::

### 長い道

1行で表示され、スペースが不足したときのみ折り畳まれ、どの幅でもそのように動作します。中央は「…」ボタンに移され、その次に最初のサブパスが表示されます。親ページと現在のページは常に表示され、「…」の後に少なくとも2つのサブパスが隠れます。名前が3文字未満になると、親ページも「…」に含まれます。表示可能なパスは、スマートフォンでも完全に表示されます。

`data-max-items="4"` ポイント数の制限を追加します。デフォルトでは制限はありません。 `data-expand-label` 「…」ボタンの表示名を指定します（指定しない場合、「隠されたパスを表示」になります）。「…」をクリックすると、隠されたパスを表示するメニューが開きます：Frameworkは、パスが初めて折りたたまれた時点で、[コンテキストメニュー](/ja/components/navigation/context-menu/)をロードします。ローディング機能やこのメニューが存在しないページでは、パスが場所によって展開され、最初に開かれたパスにフォーカスが移動します。

:::example {id="components/breadcrumbs/long-path" label="経路の中央部"}
:::

### 長いラベル

現在のページは行の残り部分を占め、単語単位で改行され、親要素は収縮され、……で切り捨てられます。完全な親の名前はヒントで表示されます。タブレットでは（すでに60rem）パスの改行は行われません：収縮後に含まれない部分は、2つの名前の中より長い方を最初に切り捨てます。

:::example {id="components/breadcrumbs/long-labels" label="長い名前"}
:::

## 状態

リンクをホバーまたは押下すると、リンクとアイコンがテキストの基本色 `--sf-on-surface` に変わります。状態はコンポーネントが自動で表示します。

### フォーカス

Tabキーで移動する際に、リンクはフォーカスリングを取得します `:focus-visible`。例では、フォーカスはクラス `focus-visible` で示されており、このクラスはCSSコンポーネントがパラメータとして読み取り、パーセプトクラスとともに参照します。

:::example {id="components/breadcrumbs/state-focus" label="フォーカス中のリンク"}
:::

## アクセシビリティ

- ルート — `<nav>` でローカライズされた `aria-label`、たとえば「パンのかけら」: これにより領域は参照リストに含まれます。
- 親レベル — ナイティブなリンク、現在ページ — `aria-current="page"` に表示されるテキスト、リンクではありません。
- リンクアイコンは `aria-label` で、セパレータとアイコンは `aria-hidden="true"` です。
- 省略記号付きボタン — ナイティブな `<button>` で `aria-expanded="false"` および `data-expand-label` からなる名前。ページの言語に合わせて設定してください。
- タブでナビゲートする際、ポイントは経路の順に進む。フォーカスリングはコンポーネントを描画する。

## JavaScript

コンポーネントのスクリプトは自動的に接続され、ページ上の各 `.sf-breadcrumbs` を処理します。その後に追加された項目も含みます。長いパスの計算を簡略化し、項目が追加または削除されたり、属性 `data-max-items` および `data-expand-label` が変更された際にそのパスを再計算します。その変更後、展開されたパスは再び収められます。

「…」ボタンをクリックすると、ルートにイベント `sf-breadcrumb-click`（表示され、キャンセル可能）が発生します。 `detail` では `root`、`index`（`'ellipsis'`）、`items`（パスの区切りなし）、`originalEvent` および `item` に、フィールド `label`、`ellipsis: true`、`hiddenItems` を持つ非表示項目が存在します。 `preventDefault()` はパスを展開せずに、たとえばメニュー内の非表示レベルを表示するための機能です。

:::example {id="components/breadcrumbs/hidden-items" label="見えないレベル" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-breadcrumbs` |
| 構成要素 | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-breadcrumbs`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-breadcrumbs-gap` | クロスとセパレータ間の距離です。 | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | リンクでなく、現在のページでもない小さいもの。 | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | 小さなリンク：静的ページでの自身へのリンク（灰色）。 | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | ポインタの上またはクリック時に「小さなリンク」が表示されます。 | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | 現在ページの小さなスニペット。 | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | 2つのクロス間の区切りマーク。 | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-breadcrumbs`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item`: `none` | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item-container--color` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-breadcrumbs-item-container--font-family` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))` | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-space-1/4)` | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | 未設定。モディファイアによる設定例：`.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))` | `line-height` |

## 関連項目

- [メニュー](/ja/components/navigation/menu/)
- [リンク](/ja/components/navigation/link/)
- [パンクrusts — スマートコンポーネント](/ja/smart/navigation/breadcrumbs/)
