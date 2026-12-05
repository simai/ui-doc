---
title: "タグ"
description: "カテゴリ、選択済みの値、フィルター、状態をコンパクトに表示します。"
profile: reference
---

# タグ

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

テグはカテゴリ、選択された値、フィルター、またはステータスをコンパクトに表示します。テグ自体はテキストであり、操作ではありません。ボタンを押すと実際に選択できるテグのみが変更され、削除できる値には別途削除ボタンが提供されます。数値またはステータスは、他の要素の隅に[バージョン](/ja/components/feedback/badges/)として表示されます。

## サンプル

:::example {id="components/tags/overview" label="セクションタグ"}
:::

## マークアップ

上記の例は、最小限の構成を示しています：ブロッククラス `sf-tag`、コンテンツ（`sf-tag--default`）およびサイズ（`sf-tag--size-1`）を持つ要素、その中でサブタイトル `<span class="sf-tag-container">`。

- レイアウトはユーティリティで設定します。`inline-flex flex-row flex-nowrap items-center`
- 静的タグ — `<div>` または `<span>` で役割なし、Tabなし。
- 選択フィルターは、 `<button type="button">` と `sf-tag--interactive` および `aria-pressed` のネイティブです。
- 削除可能な値 — `sf-tag--removable` と1つの削除ボタンを含む静的テグ。選択と削除を1つのテグ内で併記しないでください。
- サムネイル、色付きマーカー、アバター、および注釈を隠します（`aria-hidden="true"`）、ラベルがその意味を伝えている場合。
- コンポーネントには独自の JavaScript がありません。選択および削除はアプリケーション内で処理されます。

## バリエーション

### コンテンツ

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` • [リファレンス](#クラス)

コンテンツモードは、ラベルの前にマーカーを追加します。 `sf-tag--default` — テキストのみ。 `sf-tag--checkbox` — 選択可能なフィルター：選択されていないときはマーカーなし、選択されたときはチェックマーク `sf-tag-check` を付与。 `sf-tag--icon` — イコン `sf-icon`。 `sf-tag--color` — 色付きラベル `sf-tag-color-icon`（色は背景ユーティリティが設定）。 `sf-tag--avatar` — アバターのサイズ `1/4`。

:::example {id="components/tags/types" label="タグの内容"}
:::

### ステータス

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` • [リファレンス](#クラス)

`sf-tag--info`、`sf-tag--success`、`sf-tag--warning`、`sf-tag--error` は状態に応じてタグに色を付けます。ラベルの前の点 [`sf-dot`](/ja/components/feedback/dot/) も同じ色になります。中立状態は `sf-tag--default` です。色だけに頼らず、ラベルの文言でも状態を示してください。

テグとは、ユーザーが選ぶ、追加する、または削除するものである。クリックによって変更されないだけの状態を示すもの — それはテグではなく、トーンの[マーキング](/ja/components/feedback/badges/)である。

:::example {id="components/tags/statuses" label="タグのステータス"}
:::

### 種類

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` • [リファレンス](#クラス)

外観は他の指定と独立して選べます。クラスを省略するとニュートラルな背景色になります。`sf-tag--appearance-outline` は[ニュートラルスケール](/ja/guide/colour/palettes/)の淡い塗りと、その 1 段階濃い輪郭を使います。色付きの背景や画像の上に適しています。`sf-tag--appearance-ghost` は透明で、選択できるタグではホバーすると背景が現れます。これらの外観は中立的なタグ（`default`、`icon`、`color`、`avatar`、`checkbox`）に適用します。状態を示すタグには適用せず、状態色を保ちます。`outline` は内側の影で描画されるので、隣のタグと高さがずれません。

:::example {id="components/tags/appearance" label="テグの種類"}
:::

### サイズ

サイズ `1/3`、`1/2`、`1`、`2`、`3` に応じてタグの文字と余白が変わります。角丸は全サイズ共通で、操作部品の半径 `--sf-radius--ui` を使います。入力欄の外では、同じ段階のボタンとタグは同じ高さ（28、32、40、48、56 px）になります。並べる場合は同じサイズを選んでください。入力欄内ではその行高に合わせます。グループ内のタグは縦横ともに 4 px（`gap-1/4`）の間隔を取ります。

:::example {id="components/tags/sizes" label="タグのサイズ"}
:::

### 高さ

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` • [リファレンス](#クラス)

高さは、ボタンのように上・下のマージンのみを変更します： `sf-tag--height-low` は通常より下に、クラスがない場合に通常の高さ、 `sf-tag--height-high` および `sf-tag--height-highest` は上に。テキストとカーブはサイズによって決まります。

:::example {id="components/tags/spacing" label="タグの高さ"}
:::

### リンクと色のポイント

`sf-tag--link`, `sf-tag-color-icon--hue` • [リファレンス](#クラス)

ページへ遷移するタグは、クラス `sf-tag--link` を持つリンク `<a>` です。チェックボックスやクロスマークはなく、サブテキストはマウスオーバー時にアンダーラインで強調されます。色はデータから取得され、サブテキストの前に点が表示されます。タグそのものは中立的です。 `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` は、両方のテーマにおいてパレットの濃いトーンを採用します。点のサイズはタグサイズのスケールに従い、1/3では6px、1/2では8px、1では12px、3では16pxです。

:::example {id="components/tags/link-and-dot" label="リンクタグと色ドット付きタグ"}
:::

### カウンターと削除

`sf-tag--removable` • [リファレンス](#クラス)

`sf-tag-count` ラベル後には、たとえばタスクの数などの補助数値が表示されます。 `sf-tag--removable` 削除ボタン用のテグを準備します：内部には [閉じるボタン](/ja/components/actions/close/) が配置され、そのボタンのサイズは `1/3` です。そのボタンの利用可能な名前は削除される値を示します。

:::example {id="components/tags/actions" label="カウンター用タグと削除用タグ"}
:::

### 行内

`sf-tag--inline`, `sf-tag--line-1/2` • [リファレンス](#クラス)

`sf-tag--inline` 他の要素の行にテグを配置する — テキスト、セル、ドロップダウンフィールドのテキストに適用。上・下のマージンを削除し、削除ボタンの高さを行の高さに設定する。テキスト行内のテグは、周囲のテキストよりも1段階低い位置に配置される。行の高さは `sf-tag--line-1/2`、`--line-1`、`--line-2` または要素上の変数 `--sf-tag--line` で設定される。`sf-tag--height-low` と共に、テグは自らのサイズに合わせたコンパクトなパネルとなる — これによりドロップダウンフィールドは選択された値を表示できる。

:::example {id="components/tags/inline" label="テキストの行におけるタグ"}
:::

### 長いテキスト

タグの幅は20rem以下で、領域内の長さが超過した場合、省略記号で切り捨てられ、水平スクロールは発生しません。タグは隣接する要素に応じて収縮しません。行の改行とグループ内のタグ間の間隔はコンテナーのユーティリティを定義します。

:::example {id="components/tags/wrapping" label="長いテキスト"}
:::

## 状態

マウスオーバーとクリックで選択されるタグが表示されます。

### 選択状態

クラス `active` と `aria-pressed="true"` は選択されたフィルターを示します。ラベル前にチェックボックス（記号 `sf-icon sf-tag-icon sf-tag-check`）が表示されます。選択されていないフィルターにはチェックボックスがなく、ラベルの場所を占めません。状態は `aria-pressed` で通知され、クラスではなくます。

:::example {id="components/tags/state-active" label="選択状態"}
:::

### 無効状態

クラス `disabled` はテグに灰色の背景を適用し、ラベルをぼやける。フィルターボタンにネイティブな `disabled` を追加します。これだけがフォーカスやクリックを解除します。

:::example {id="components/tags/state-disabled" label="アクセスできないタグ"}
:::

### フォーカス

Tabキーで移動する際に選択されるタグおよび削除ボタンは、 `:focus-visible` でフォーカスリングを取得します。このリングは常に表示され、ハイコンストラストモードでも表示されます。例では、フォーカスは `focus-visible` というクラスで示され、CSSは `:focus-visible` と同様にこれを読み取ります。

:::example {id="components/tags/state-focus" label="フォーカス中のタグ"}
:::

## アクセシビリティ

- 静的タグは役割やTabのポイントを取得しません。
- 選択フィルターは `<button>` で `aria-pressed`。フィルター群は `role="group"` 要素で囲み、共通のアクセス可能名を設定します。
- 削除ボタンのテキストは「重要タグを削除」です。削除後、隣接するタグまたは入力欄にフォーカスを移動します。
- ステータスは、サブテキストに文字で表示してください。色だけでは済みません。
- ラベル前に表示されるマーカーおよび削除ボタンは、論理的な端に位置し、右から左へ書く場合に反転されます。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-tag` |
| 構成要素 | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| モディファイザー | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| サイズ | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-tag`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-tag-background-color` | ラベルの塗りつぶしは、非アクティブ時において行われ、マウスオーバー、クリック、選択、非表示時にはそれぞれ異なる。 | `var(--sf-surface-container)`; ビューの種類やステータスにより異なります |
| `--sf-tag-color` | サインとカウンターの色（非表示時）。非表示時はそのプロパティに従う。 | `var(--sf-on-surface)`; ステータスに依存する |
| `--sf-tag-radius` | 角の丸め方 | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | コンテンツの前におよび後に余白。行のマーカーは自身の所有者による余白を保持します。 | `var(--sf-ui-1--space-x)`; サイズに応じて変化する |
| `--sf-tag-padding-block` | コンテンツの上と下に余白をもたらす。行内のマーカーは自身の親の余白を保持する。 | `var(--sf-ui-1--space-y-tightness-default)`; サイズに応じて変化します、スペースも影響します |
| `--sf-tag-gap` | ラベルの各部分間の間隔（各サイズは0を設定：注釈は自らの段階を区別する） | `0`; サイズに応じて変化する |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-tag`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-tag--background-color` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`: `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--inline.sf-tag--inline`: `var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-end` |
| `--sf-tag--label-start` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-start` |
| `--sf-tag--line` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--line-1/2`: `var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--size-1/3`: `var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | 未設定。モディファイアによる設定例：`:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | 未設定。モディファイアによる設定例：`:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--color .sf-tag-color-icon`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`: `var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | 未設定。モディファイアによる設定例：`.sf-tag .sf-tag-container`: `transparent` | `background-color` |
| `--sf-tag-container--color` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--color .sf-tag-container`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--default .sf-tag-count`: `transparent` | `background-color` |
| `--sf-tag-count--color` | 未設定。モディファイアによる設定例：`.sf-tag.sf-tag--default .sf-tag-count`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`: `var(--sf-space-1/3)` | `padding-inline-end` |

## 関連項目

- [バッジ](/ja/components/feedback/badges/)
- [アバター](/ja/components/content/avatars/)
- [タグ — スマートコンポーネント](/ja/smart/content/tags/)
