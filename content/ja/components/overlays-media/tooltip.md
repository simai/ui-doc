---
title: "ツールチップ"
description: "要素にポインターを重ねたときやフォーカスしたときに、短い説明を表示します。"
profile: reference
---

# ツールチップ

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

ヒントは、マウスのカーソルを要素に合わせたり、キーボードでフォーカスを当てる際に短い説明を表示します。操作に必要な情報をすべて含めるべきではありません。センサー画面では、長押し後にのみ表示されます。

## サンプル

カーソルをボタンに合わせたり、Tabキーで移動してください。ヒントはカーソルがそのボタン上にあれば表示され続け、Escapeキーで閉じられ、フォーカスは移動しません。

:::example {id="components/tooltip/overview" label="ボタンのヒント"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです：ラッパー `sf-tooltip-anchor` → イベントトリガーおよび表面 `sf-tooltip` → `sf-tooltip-content` → `sf-tooltip-wrap` に `sf-tooltip-text` および `sf-tooltip-supporting-text`、その後はテール `sf-tooltip-tail`。

- トリガーにはフォーカス可能なネイティブのボタン、リンク、入力欄を使います。`<sf-button-icon>` などのスマートコンポーネントに説明を付けると、内側のボタンではなくタグ自体に関連付けられます。ツールチップにはクラスベースの `sf-icon-button` を使用してください。トリガーの `data-tooltip` にツールチップ本体の `id` を指定します。`data-tooltip` が空の場合は同じラッパー内の本体を使います。
- 表面では、ストラクチャの外観、サイズおよび位置が表示されます。属性 `hidden` は、最初の表示までそのストラクチャを非表示にします。
- `sf-tooltip-text` に主文、`sf-tooltip-supporting-text` に補足を置きます。ショートカットを示すには、`sf-tooltip-text` の文末に `<kbd class="sf-kbd--group sf-tooltip-shortcut">` を置き、各キーを個別の `<kbd>` で囲みます。吹き出しの矢印 `sf-tooltip-tail` はスクリーンリーダーから隠します。
- サムル・ボタン[`<sf-button-icon>`](/ja/smart/actions/icon-buttons/)は自身の名前を自動で表示するため、名前を記述する必要はありません。
- Wrapper またはトリガーが存在しない場合、表面は非表示にもかかわらず表示され、ポジショニングも行われません。これにより、表示の有無を自ら管理するコンポーネント（例: [スライダー範囲](/ja/components/forms/range-slider/)）が使用できます。

## バリエーション

### 種類

`sf-tooltip--dark`, `sf-tooltip--light` • [リファレンス](#クラス)

`sf-tooltip--dark` は、どの背景でも識別しやすい高コントラストの暗色面です。`sf-tooltip--light` は枠線のない浮き上がった明色面です。どちらも本体と矢印に共通の影が付きます。外観クラスのない `.sf-tooltip` は暗色になります。

:::example {id="components/tooltip/appearances" label="ヒントの種類"}
:::

ツールチップのサイズは 1 種類です。文字サイズは 12 px、行高は 16 px、内側の余白は上下 4 px、左右 8 px です。短い説明用で、トリガーが大きくなっても広がりません。ボタン、入力欄、アイコンのどのサイズでも共通です。旧クラス `sf-tooltip--size-*` は外観に影響せず、既存のマークアップに残して構いません。

### ポインタの位置

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` • [リファレンス](#クラス)

既定ではツールチップに矢印はありません。矢印がなければトリガーの 4 px 下に表示され、画面の下端では上に移ります。矢印を使う場合も先端とトリガーの間に 4 px の隙間が残ります。矢印のクラスは表示する側も決めます。下向きの矢印（`sf-tooltip--arrow-bottom-*`）ではツールチップがトリガーの上、上向き（`sf-tooltip--arrow-top-*`）では下に表示されます。`sf-tooltip--arrow-inline-end` ではトリガーの手前、`sf-tooltip--arrow-inline-start` では後ろに表示されます。末尾の `center`、`inline-start`、`inline-end` は書字方向に合わせて中央、始端、終端に揃えます。`sf-tooltip--arrow-none` で矢印を消せます。指定した側に空間がなければ、反対側に移動して矢印の向きも反転します。`left`、`right`、`top-left`、`top-right`、`bottom-left`、`bottom-right` は物理方向を指定し、書字方向が変わっても左右が反転しません。

:::example {id="components/tooltip/arrows" label="矢の位置"}
:::

### 長いテキスト

短いヒントはテキストの幅に合わせて表示され、長いテキストは幅に制限されます `--sf-tooltip--max-inline-size`。ヒントは全体で2行までで、テキストまたは説明はそれぞれ2行目で切り捨てられます。テキストと説明の両方が1行ずつ表示される場合、ページ内でヒントが1回以上表示された場合、コンソールにその事実を通知します。そのような説明は「?」マーク([`sf-help-mark`](/ja/smart/feedback/help-mark/))で要素の隣に表示されます。

:::example {id="components/tooltip/wrapping" label="長いテキストのヒント"}
:::

## アクセシビリティ

- スクリプトは本体に `role="tooltip"` を設定し、その `id` をトリガーの `aria-describedby` に追加します。既存の説明は保持されます。ツールチップはトリガーの名前を補足します。アイコンボタンには別途 `aria-label` で名前を指定してください。テキストがボタン名と同じ場合は `aria-describedby` に追加されず、同じ名前を二度読み上げません。
- ヒントはマウスで指すと0.5秒後に表示され、キーボードでフォーカスが当たると直ちに表示されます。最初のヒント以外の隣接ヒントは、最初のヒントが表示された後、遅延なしに表示されます。ヒントはマウスカーソルがその上にいる間は常に開いており、Escapeキーで閉じられます。フォーカスはトリガー上に残ります。
- タッチスクリーンでは 0.5 秒間長押しするとツールチップが開きます。指を触れている間と、離した後の 1.5 秒間表示されます。長押しではボタンの操作は実行されません。短いタップは通常のクリックとして扱われます。
- ヒントにリンクやボタン、フィールドを表示しないでください。インタラクティブなコンテンツにはダイアログまたはポップアップパネルを使用してください。
- トリガー `aria-expanded` および `aria-haspopup` を設定しないでください。ヒントは操作可能なポップアップウィンドウではありません。

## JavaScript

スクリプトは読み込み時とその後に追加されたマークアップから `[data-tooltip]` トリガーを探します。新しく追加したツールチップも明示的な初期化なしで動作します。位置は Framework 共通の配置モジュールが計算し、スクロールやウィンドウのリサイズに合わせてトリガーを追従します。コンポーネントはイベントを送出しません。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-tooltip` |
| 構成要素 | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| モディファイザー | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-tooltip`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-tooltip-background-color` | ヒントの埋め込みとテールの組み合わせ。 | `var(--sf-surface-inverse)`; タイプに応じて |
| `--sf-tooltip-color` | テキストおよび説明テキストの色。 | `var(--sf-on-surface-inverse)`; タイプに応じて |
| `--sf-tooltip-border-color` | フレームの色。各ビューがそれを読みます（濃い色は、厚さが指定されたときだけフレームを描きます） | `var(--sf-outline-variant)`; タイプに応じて |
| `--sf-tooltip-border-width` | すべての側面の枠の厚さ：ライトビューでは細い線、ダークビューではまだ設定されていません。 | `0`; タイプに応じて |
| `--sf-tooltip-radius` | 角の丸め方 | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | テキストの縦軸における前後マージン。 | `var(--sf-a8)`; サイズに応じて変化する |
| `--sf-tooltip-padding-block` | テキストの上と下の間隔。 | `var(--sf-a4)`; サイズに応じて変化する |
| `--sf-tooltip-gap` | テキストと説明文の間の間隔。 | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-tooltip`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | 未設定。モディファイアによる設定例：`.sf-tooltip--dark .sf-tooltip-content`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | 未設定。モディファイアによる設定例：`.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-supporting-text--font-family` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-tooltip-tail--background-color` | 未設定。モディファイアによる設定例：`.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | 未設定。モディファイアによる設定例：`.sf-tooltip--dark .sf-tooltip-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-text--font-family` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-wrap--background-color` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-wrap`: `transparent` | `background-color` |
| `--sf-tooltip-wrap--gap` | 未設定。モディファイアによる設定例：`.sf-tooltip .sf-tooltip-wrap`: `var(--sf-tooltip-gap, var(--sf-space-1/4))` | `gap` |

## 関連項目

- [ヒント — スマートコンポーネント](/ja/smart/feedback/tooltip/)
