---
title: "ファイルプレビュー"
description: "添付ファイルの種類またはサムネイル、ファイル名、サイズ、操作を表示します。"
profile: reference
---

# ファイルプレビュー

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

プレビューでは、選択またはアップロードされたファイルを1行で表示します：ファイルの種類アイコンまたはサムネイル、ファイル名、サイズ、およびファイルに関する操作。フォームの送信前に選択されたファイルや添付ファイルの一覧表示に使用します。アップロード中の進捗や再送は、[ファイルのアップロード](/ja/components/forms/file-upload/)で表示されます。

## サンプル

:::example {id="components/file-preview/overview" label="ファイルプレビュー"}
:::

## マークアップ

最小の構成は上記の例で示されています。部分 `sf-file-preview` は一列に並びます：ホルダー `sf-file-preview-holder` にアイコン `sf-icon`、メイン部分 `sf-file-preview-main` に名前 `sf-file-preview-name` とサイズ `sf-file-preview-size`、その後は操作 `sf-file-preview-actions`。

- ファイル名 — 表示テキスト。長いクラス名のマークアップは2行に分割され、末尾に省略記号（…）で切り捨てられる。中間で切断し、拡張子の部分が常に表示される場合、スマートコンポーネントが描画される。
- ホルダー内にファイルの種類を表すアイコン： `picture_as_pdf` PDF、 `table_chart` テーブル、 `image` 画像。ファイル名の下には、種類、サイズ、日付が「 · 」で区切って表示されます。
- フォームの送信前に選択されたファイルは、「削除」ボタンで削除します。既に保存されたファイルは、「削除」ボタンを押して確認後に削除します。
- アクション — ナイティブな [アイコン付きボタン](/ja/components/actions/icon-buttons/) で、ファイル名が含まれたアクセス可能名を持つ。
- アクションブロックは必須ではありません：アクションブロックがない場合、保持者と名前だけが残ります。
- コンポーネントには独自の JavaScript がありません。削除およびダウンロードはアプリケーションが実行します。
- ローダーは自動でレイアウトを検出し、コンポーネントのスタイルを接続します。`sf-file-preview`

## バリエーション

### 種類

`sf-file-preview--chip`, `sf-file-preview--tile` • [リファレンス](#クラス)

プレビューを表示しない場合 — ファイル一覧の行。 `sf-file-preview--chip` — メッセージ内の添付ファイル：48px（スマートフォンでは44px）の高さ、18remを超えない幅、32pxのホルダー、ファイル名を1行で表示、その下にタイプとサイズを表示、消去ボタンは1/2サイズ。 `sf-file-preview--tile` — メディアテックのタイル：上部に4:3の画像、その下にファイル名を1行で、タイプとボタンを1/2サイズで表示。

:::example {id="components/file-preview/looks" label="添付とタイル"}
:::

### ミニチャート

ホルダーにはファイルタイプのアイコンまたは、画像の場合にはサムネイルが表示されます。これは、端部を切り取りながらホルダーを埋めます。`<img class="sf-file-preview-thumbnail">`

:::example {id="components/file-preview/thumbnail" label="アイコンの種類とスケールイメージ"}
:::

### サーフェス

`sf-file-preview--surface` • [リファレンス](#クラス)

モディファイカがなければ、行は透過的でリストまたはフィールドに統合されます。 `sf-file-preview--surface` により、独自の背景色と内側のマージンが付与され、ページ上の個別ファイルに適用されます。

:::example {id="components/file-preview/surface" label="サーフェス"}
:::

### コンパクトビュー

`sf-file-preview--compact` • [リファレンス](#クラス)

コンパクト表示ではファイルの種類を示す `sf-file-preview-extension` の枠だけを残します。密に並ぶ添付ファイルや入力欄に適しています。名前が画面に出ないため、この枠には `role="img"` とファイル名を含む `aria-label` を付けます。

:::example {id="components/file-preview/compact" label="3ファイルのコンパクトプレビュー"}
:::

## 状態

### 無効状態

クラス `disabled` または `aria-disabled="true"` は全体の行を非表示にします。操作ボタンにはネイティブな `disabled` を設定してください。このクラスは行をブロッキングしません。

:::example {id="components/file-preview/disabled" label="アクセスできないファイル"}
:::

### 読み込み中

ファイルが送信されている間、名前欄には[進行状況](/ja/components/feedback/progress-bar/) `sf-file-preview-progress` が表示され、パーセントで表示されます。行は `aria-busy="true"` になります。アクションの中では、唯一の操作は「アップロードのキャンセル」です。

:::example {id="components/file-preview/uploading" label="ファイルがアップロードされます"}
:::

### エラー

`sf-file-preview--error` • [リファレンス](#クラス)

ファイルがアップロードされませんでした：行は `sf-file-preview--error`、名前は `sf-file-preview-error`、操作項目には「再実行」（`sf-file-preview-retry`）と「削除」があります。原因は言葉で表します。色そのものはその理由を説明しません。

:::example {id="components/file-preview/error" label="ファイルがアップロードされませんでした"}
:::

## アクセシビリティ

- 各ボタンの表示名は、操作とファイルを示します。「削除：報告書.pdf」
- アイコンの種類を非表示（`aria-hidden="true"`）。表示される名前の横にサムネイルを設定（`alt=""`）。
- 複数のファイルを並べる場合は `<ul>` を使い、ファイルごとに `<li>` を置きます。
- ファイルの削除後、隣接するファイルまたはファイルを選択するボタンにフォーカスを移し、結果をステータス領域に表示します。
- ハイコンストラストモードでは、ハンドルと表面にテキストの色のフレームが表示されます。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-file-preview` |
| 構成要素 | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| モディファイザー | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-file-preview`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-file-preview-background-color` | 行の塗りつぶし：安静時にはなし、 `surface` ではコンテナーの色。 | `transparent`; surface に依存する |
| `--sf-file-preview-padding` | 行内の余白：閑散時はなし、 `surface` — 1段。 | `var(--sf-space-0)`; surface に依存する |
| `--sf-file-preview-radius` | 行の角度。 | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | ミニチャート、名前、および操作項目間の距離。 | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | 正方形のサムネイルの一辺。 | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | アイコンの背後にあるサムネイルの背景色。 | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | サムネイル内のファイルアイコン。 | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-file-preview`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | 未設定。モディファイアによる設定例：`.sf-file-preview.sf-file-preview--chip`: `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-holder`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | 未設定。モディファイアによる設定例： `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | 未設定。モディファイアによる設定例： `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | 未設定。モディファイアによる設定例： `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-name`: `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-name`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-size`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-size`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-size`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-size`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | 未設定。モディファイアによる設定例：`.sf-file-preview .sf-file-preview-size`: `var(--sf-text-height-1/2)` | `line-height` |

## 関連項目

- [ファイルのダウンロード](/ja/components/actions/download-file/)
- [ファイルのアップロード](/ja/components/forms/file-upload/)
- [ファイルのプレビュー — スマートコンポーネント](/ja/smart/content/file-preview/)
