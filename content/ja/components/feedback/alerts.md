---
title: "アラート"
description: "ページ内にヒント、警告、エラー、操作結果を表示します。"
profile: reference
---

# アラート

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

通知は、このページまたはそのセクションの状態を伝えます：ヒント、警告、エラー、または結果の確認です。ページの流れの中に配置されます。全体の製品の状態は[通知バー](/ja/smart/feedback/alert-bar/)で表示され、アクションに対する短い回答は[ポップアップメッセージ](/ja/components/feedback/toast/)、選択が必要な質問は[確認ダイアログ](/ja/smart/actions/confirm/)で提供されます。

## サンプル

:::example {id="components/alerts/basic" label="情報通知"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `sf-alert` → アイコン `sf-icon` および `sf-alert-wrap` → `sf-alert-content` → `sf-alert-text` および `sf-alert-supporting-text`。

- ブロック `sf-alert` では、ステータスの1つのクラスと、タイプの1つのクラスが存在します。
- `sf-alert-text` — ヘッダー、`sf-alert-supporting-text` — 説明。両方同じサイズで入力。ヘッダーは中太で表示。
- アイコンは必須ではありません。装飾的であり、 `aria-hidden="true"` を取得します。
- 操作ボタンは `sf-alert-buttons` 内に `sf-alert-wrap` に配置されます。閉じるボタンはブロックの最後の子要素になります。

## バリエーション

### ステータス

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` • [リファレンス](#クラス)

ステータスは、背景色、ボーダー、テキスト、およびアイコンの色を設定します。 `sf-alert--neutral`、`sf-alert--info`、`sf-alert--success`、`sf-alert--warning`、`sf-alert--error` — Frameworkのステータス一覧。通常のヒントには `neutral` を使用してください。他のステータスは、メッセージの意味に基づいて選択してください。色の好みに従うのではなく。

:::example {id="components/alerts/overview" label="通知のステータス"}
:::

### 種類

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` • [リファレンス](#クラス)

通知が環境から離されているかを定義します。 `sf-alert--default` — 背景色と境界線で、独立して目立つ通知を表します。 `sf-alert--outlined` — 境界線だけで、ページの背景に対して落ち着いた表示です。 `sf-alert--flat` — 背景色だけで、コンテナーの境界線によって境界が定義されます。 あるシナリオでは1つのタイプを使用します。

:::example {id="components/alerts/appearance" label="通知の種類"}
:::

### アクション

操作ボタンにはグレーの `sf-button--tonal sf-button--on-surface` を使い、サイズ `1` と低めの高さ `sf-button--height-low` を指定します。2 つ目は同じ高さの控えめな `sf-button--ghost sf-button--on-surface` です。どの状態でもボタンの背景は共通です。閉じるボタンは同じ高さの `sf-icon-button--close` に `sf-close--size-1` を指定します。× 記号は 16 px（スマートフォンでは 14 px）、色はテーマのテキスト色を 64% にしたものです。明色テーマでは黒、暗色テーマでは白になり、アラートの状態や外観によらず揃います。ホバー時は通知のテキスト色を使います。

通知が幅が広い場合、ボタンはテキストの横に並びます。幅36rem（576px）で1つ、48rem（768px）で2つになります。幅が狭い場合、ボタンはテキストの下に移動します。 `sf-alert--actions-under` は、どの幅でもボタンをテキストの下に配置します。長いテキストに適しています。ボタンがテキストの下に配置されたとき、最後のボタンの下にはステータスアイコンの上側と同じ高さのスペースが確保され、通知の下端は上端と揃って見えます。

:::example {id="components/alerts/actions-layout" label="ボタンはどこにありますか"}
:::

### 行動前に説明です

行動前に説明 — 通常の通知 `sf-alert--info sf-alert--outlined`：ボタンは含まず、閉じるボタンもアクションもありません。テキスト内のリンクは「詳細を確認する」にのみつながり、通知のテキスト色を採用します。その他は `sf-alert-buttons` のボタンです。

:::example {id="components/alerts/callout" label="行動前に説明です"}
:::

### 構成

ヘッダーだけは必須です。説明、アイコン、操作ボタン、閉じるボタンは必要に応じて追加されます。アイコンはステータスの色を自動で取得します。 `neutral` では、テキストの色は補助色になります。通知のサイズは指定されていません。テキストは標準サイズで表示されます。

:::example {id="components/alerts/composition" label="通知の構成要素"}
:::

## アクセシビリティ

- 動的で表示される通知に、 `role="status"` を指定して落ち着いたメッセージを、 `role="alert"` を指定して緊急エラーを設定します。ページの最初のロード時に存在するメッセージには、ライブロールは必要ありません。
- 意味はテキストを伝えるもので、色やアイコンはそのサポートにすぎません。
- 閉じるボタンにはアクセス可能名が必要です: `aria-label="通知を閉じる"`.
- 通知内のフォーカスが閉じられた場合、アプリケーションはフォーカスを次の意味のある要素に移動させます。コンポーネントはブロックと共にフォーカスを削除します。

## JavaScript

コンポーネントのスクリプトは `.sf-alert` 内部のクリックを処理します。

| ボタンの属性 | 何が起こっているのですか |
|:---|:---|
| `data-action="値"` | ブロックでイベント `sf-alert-action` が発生します。通知は残ります |
| `data-close` | ブロックにイベント `sf-alert-close` が発生し、その後ブロックが削除されます |

「ダウンロード」ボタンは選択を通知し、その通知を場所に残します。クロスボタンはその通知を削除します。例を閉じても、通知を再取得できます。

両方のイベントが発生します。 `sf-alert-action` は `detail` のフィールド `action`（属性値） `alert` および `trigger` を持ち、 `sf-alert-close` は `alert` および `trigger` を持ちます。非表示のボタン（`disabled` または `aria-disabled="true"`）のイベントは発生しません。ブロックの削除中に一時的に `closing` クラスが付与され、移動トークンでスムーズに非表示になります。システム設定による移動速度の減少の場合、ブロックは即座に削除されます。

:::example {id="components/alerts/actions" label="ダウンロードボタン付きの通知" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

アクションのイベントを購読するには、次のようにします。

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-alert` |
| 構成要素 | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| モディファイザー | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-alert`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-alert-background-color` | 警告の塗りつぶし。 | `var(--sf-surface-container)`; ビューの種類やステータスにより異なります |
| `--sf-alert-border-color` | 枠の色です。 | `var(--sf-outline)`; ビジンスの種類やステータスに依存する |
| `--sf-alert-color` | テキストの色。 | `var(--sf-on-surface)`; ビジンスの種類やステータスによります |
| `--sf-alert-border-width` | すべての側面のフレームの幅です。 | `var(--sf-px)` |
| `--sf-alert-radius` | 角の丸め方 | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | 行方向の軸で、内容の前におよび後にスペースを設定します。 | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | コンテンツの上・下に余白：最初の行はコントロールの低い要素の枠内にあります。 | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | アイコン、テキスト、ボタンの間のスペース。 | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-alert`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-alert--background-color` | 未設定。モディファイアによる設定例：`.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | 未設定。モディファイアによる設定例：`.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | 未設定。モディファイアによる設定例：`.sf-alert.closing`: `0` | `opacity` |
| `--sf-alert-buttons--background-color` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-buttons`: `transparent` | `background-color` |
| `--sf-alert-buttons--gap` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-content`: `transparent` | `background-color` |
| `--sf-alert-content--gap` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-content`: `var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-supporting-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-wrap`: `transparent` | `background-color` |
| `--sf-alert-wrap--gap` | 未設定。モディファイアによる設定例：`.sf-alert .sf-alert-wrap`: `var(--sf-space-1/2)` | `gap` |

## 関連項目

- [トースト](/ja/components/feedback/toast/)
- [通知 — スマートコンポーネント](/ja/smart/feedback/alert/)
