---
title: "閉じるボタン"
description: "ダイアログ、パネル、通知を閉じるためのボタンを表示します。"
profile: reference
---

# 閉じるボタン

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

閉じるボタンは、ウィンドウ、パネル、通知、またはタグを削除します。ここではそのためのクラス名です。通常は[スマートコンポーネント「閉じるボタン」](/ja/smart/actions/close/)を使用し、その内部で同じ構成を自動で扱い、「閉じる」と表示します。

## サンプル

:::example {id="components/close/overview" label="閉じるボタン"}
:::

## マークアップ

最小の構成は上記の例で示されています。各部分の包含関係は、 `button.sf-icon-button.sf-icon-button--close` → `span.sf-close` → `span.sf-close-icon` です。

- ボタン — ナイティブな `<button type="button">` でクラス `sf-icon-button sf-icon-button--size-* sf-icon-button--close`（ボックスとボタンのサイズ、アイコン付き）および `sf-button-close` で外観と色： `sf-button-close--ghost sf-button-close--on-surface`。
- `sf-close` から `aria-hidden="true"` まで — 余白付きの記号のラッパー。 `sf-close-icon` はその中で十字を描く。
- テキストのサイズ `sf-close--size-*` はボタンのサイズ `sf-icon-button--size-*` と一致します。
- フォーカスの切り替えと戻しは、所有するコンポーネント（モーダルダイアログ、通知、またはあなたのスクリプト）が実行します。コンポーネント `sf-close` には自作の JavaScript はありません。

## バリエーション

### サイズ

閉じるボタンは、アイコン付きボタン（`1/3`、`1/2`、`1`、`2`、`3`）のサイズを取得します。隣接するコントロール要素に応じてサイズを選択してください。ウィンドウのタイトルバーでは、ウィンドウボタンのサイズ、テグでは小さいサイズに設定してください。

:::example {id="components/close/sizes" label="閉じるボタンのサイズ"}
:::

### 種類

3種類。デフォルトで `sf-button-close--ghost`：周辺のボタンの形状をもつ半透明の円が表示されるシンプルなクロス（周辺色を使用）。マウスオーバー時にその下に半透明の円が表示される。 `sf-button-close--radius-rounded` は円を描く。 `sf-button-close--plain` は円なし：マウスオーバー時にクロスのみ暗く、フォーカス時はリングが表示される。タグを閉じ、フィールドをクリア、行を削除（フィールドのクリアは [背景なしのボタンアイコン](/ja/components/actions/icon-buttons/#フェンスのない状態) で実行）。 `sf-button-close--media` は、動画および画像の上に黒い半透明円に白いクロスを描く。両方のテーマで同じ。クロスの色は `sf-button-close--on-surface` または `sf-button-close--on-surface-variant` で指定。カラーパネルに `sf-button-close--backdrop-color` を設定すると、クロスはパネルのテキスト色を採用し、マウスオーバー時の円はその色を使用し、非アクティブなクロスはその色の半分に暗くされる。

公開変数 `--sf-close-color` で色の値を定義する。ボタンのない記号ではデフォルトで `--sf-on-surface-variant` となる。ボタン内の消しゴムの色はその記号の種類（`--on-surface`、`--on-surface-variant`、またはプレートの色）を決定するが、変数が設定されている場合はその変数が優先される。

:::example {id="components/close/appearance" label="閉じるボタンの種類"}
:::

### 文字の大きさ

同じサインは `1/4` から `7` までのスケールをサポートします。大きなサインは、特に表示領域が大きい場合に必要なコンポジションが必要です。クリック領域は、ボタンが定義するものです。

:::example {id="components/close/glyph-sizes" label="閉じる記号のサイズ"}
:::

## 状態

マウスオーバーとクリックで表示されます。

### 無効状態

ネイティブ `disabled` はボタンと記号を暗くします。ボタンはフォーカスを取得せず、反応しません。

:::example {id="components/close/state-disabled" label="無効状態"}
:::

### フォーカス

Tabキーで遷移する際にボタンは `:focus-visible` でフォーカスリングを取得します。例ではフォーカスは `focus-visible` というクラスで示され、CSSは `:focus-visible` と同様にそれを読み取ります。

:::example {id="components/close/state-focus" label="フォーカス時の閉じるボタン"}
:::

## アクセシビリティ

- ボタンは `aria-label` から名前を取得し、閉じる操作を示す。「ウィンドウを閉じる」「通知を閉じる」という表示を設定します。ページに複数のこのようなボタンがある場合、それらを区別するために名前を異にします。
- スクリーンリーダーなどの補助技術に対しても非表示となる（`aria-hidden="true"`）：フォーカス、状態、操作はボタンに属する。
- ウィンドウまたはパネルを開いた要素に戻すフォーカスをもとに戻します。
- ハイコンストラストモードでは、テキストのシステムカラーでマークが描かれます。非アクセス可能なボタンについては、 `GrayText` の色で描かれます。

## クラス

**`sf-close`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-close` |
| 構成要素 | `sf-close-icon` |
| サイズ | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-button-close` |
| モディファイザー | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-close`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-close-color` | クレステの色：マスクのマスクで描かれます。強制色モードはその性質を保持します。 | `var(--sf-on-surface)` |
| `--sf-close-background-color` | チェックボックスの埋め込み。デフォルトではなし — チェックボックスが存在するボタンは、そのボタンが描画される。 | `transparent` |
| `--sf-close-glyph-size` | クレスタの幅と高さ | `var(--sf-text-size-1/3)`; サイズに応じて変化する |
| `--sf-close-padding-inline` | チェックマークの先頭と末尾に余白を。 | `var(--sf-a4)`; サイズに応じて変化する |
| `--sf-close-padding-block` | チェックボックスの上と下の間の余白。 | `var(--sf-a4)`; サイズに応じて変化する |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### 内部構造

その他の変数はコンポーネントの内部接続回路です。モディファイアが値を設定し、その一部は値を読み取ります。その名前や構成は各バージョンで変更される可能性があるため、プロジェクトでは定義していません。デフォルト値はブロックの基本ルールから（`.sf-close`, `.sf-button-close`）。その変数にはモディファイアが独自に値を設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-close--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-close--size-1`: `var(--sf-a4)` | `padding-bottom` |
| `--sf-close--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-end` |
| `--sf-close--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-start` |
| `--sf-close--padding-top` | 未設定。モディファイアによる設定例：`.sf-close--size-1`: `var(--sf-a4)` | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | 未設定。モディファイアによる設定例：`.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | — |
| `--sf-close-icon---webkit-mask-repeat` | 未設定。モディファイアによる設定例：`.sf-close .sf-close-icon`: `no-repeat` | — |
| `--sf-close-icon---webkit-mask-size` | 未設定。モディファイアによる設定例：`.sf-close .sf-close-icon`: `contain` | — |
| `--sf-close-icon--background-color` | 未設定。モディファイアによる設定例：`.sf-close .sf-close-icon`: `var(--sf-close-color, var(--sf-on-surface-variant))` | `background-color` |
| `--sf-close-icon--font-size` | 未設定。モディファイアによる設定例：`.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-close-icon--height` | 未設定。モディファイアによる設定例：`.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `height` |
| `--sf-close-icon--mask-image` | 未設定。モディファイアによる設定例：`.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | `mask-image` |
| `--sf-close-icon--mask-repeat` | 未設定。モディファイアによる設定例：`.sf-close .sf-close-icon`: `no-repeat` | `mask-repeat` |
| `--sf-close-icon--mask-size` | 未設定。モディファイアによる設定例：`.sf-close .sf-close-icon`: `contain` | `mask-size` |
| `--sf-close-icon--width` | 未設定。モディファイアによる設定例：`.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `width` |
| `--sf-button-close--base` | 未設定。モディファイアによる設定例：`.sf-icon-button.sf-button-close.sf-button-close--plain`: `var(--sf-on-surface)` | `--sf-button-close--ink` |
| `--sf-button-close--ink` | 未設定。モディファイアによる設定例：`.sf-icon-button.sf-button-close`: `var(--sf-on-surface)` | `--sf-close-icon--background-color` |

## 関連項目

- [アイコンボタン](/ja/components/actions/icon-buttons/)
- [閉じるボタン — スマートコンポーネント](/ja/smart/actions/close/)
