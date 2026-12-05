---
title: "クリップボードへのコピー"
description: "指定した値や要素内のテキストをクリップボードへコピーし、結果を利用者に伝えます。"
profile: reference
---

# クリップボードへのコピー

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

任意のボタンは、準備された値または他の要素のテキスト（コマンド、キー、注文コードなど）をクリップボードにコピーできます。読者に転送されるテキストの近くに配置し、そのテキストを隠さず、手動で選択できるようにしてください。準備されたコピー用のボタン（ラベルとヒント付き）は、[コピーボタン](/ja/smart/actions/copy-button/)です。ここではそのボタンの属性を示します。

## サンプル

:::example {id="components/clipboard/overview" label="コマンドのコピー"}
:::

## マークアップ

最小の構成は上記の例のように見えます：ネイティブの `<button type="button">` とアイコン `sf-icon` および「コピーする」という意味を持つ属性。その属性を持つボタンは、特別なコピークラスを必要とせず、その属性を持つすべてのボタンがコピーされます。ボタンにはボタン用のクラスを付与します。それらがないと、ブラウザーがそのままのボタンを表示します。テキストの横に、背景のないアイコンボタン `sf-icon-button sf-icon-button--icon sf-icon-button--plain` を配置します。

- `data-sf-copy` にはコピーする値を指定します。例：`data-sf-copy="ORD-2048"`。
- `data-sf-copy-target` — `#id` 要素のテキストを完全にコピー（ `<input>` および `<textarea>` では `value` を、コードブロックでは行番号を除いたテキストを取得）。両方のソースが指定された場合、コピーはエラーで終了します。
- 同じ属性は `sf-button` および `sf-button-icon` にも適用されます。
- テキストのないボタンには、コピーされる内容を示す `aria-label`が必要です。「注文コードをコピー」
- メッセージは `data-success` と `data-error` を定義します。これらがなければ「コピーされました」と表示されます。スクリーンリーダー用に、テキストは `data-status="#id"` の要素に表示されます。その要素がなければ、ボタンの後に生成された非表示のステータス領域に表示されます。
- `data-duration` は、アイコンが元の状態に戻るまでのミリ秒数を指定します。1000 から 10000 までで、デフォルトは 2000 です。

## バリエーション

### フォーマット設定

コピー用ボタン — 通常のボタンです。テキストの横、コードブロック内、またはフィールド内に [背景のないアイコンボタン](/ja/components/actions/icon-buttons/#フェンスのない状態) `sf-icon-button--plain` を配置します。背景はなく、非アクティブ時はアイコンがぼやけた状態で、マウスオーバー時に通常の状態に、クリック時にメインの状態になります。パネル内の他の操作ボタンと並ぶ場合、背景付きアイコンボタンまたは [ボタン](/ja/components/actions/buttons/) にテキストラベルを付与し、動作は同じです。

:::example {id="components/clipboard/appearance" label="フォーマット設定"}
:::

### サイズ

コピー機能のボタンのクラスでサイズを指定します。アイコン用のボタンでは `sf-icon-button--size-1/3`、`--size-1/2`、`--size-1`、`--size-2`、`--size-3` の高さのラインアップを使用します。サイズのテキスト行では `1/2` を使用し、そのサイズは `1/2` のボタンを使用します。

:::example {id="components/clipboard/sizes" label="コピーボタンのサイズ"}
:::

### 位置

`sf-clipboard--overlay` • [リファレンス](#クラス)

`sf-clipboard--overlay` テキストが複数行あるブロックの上右隅にボタンを押す。ブロックには `position: relative`（ユーティリティ `relative`）が必要です。1行の場合は、コマンド、コード、リンクなどはテキストの後にボタンが流れます：行 `flex items-cross-center gap-1/2`、ボタンは最後。

:::example {id="components/clipboard/position" label="ブロックの上にボタンを配置し、行内に配置します"}
:::

## 状態

### クリップボードへのコピー

バッファに記録が進んでいる間は、スクリプトはボタン `aria-disabled="true"` に再びクリックを実行させることを禁止します。記録が終了した後、その属性が削除されます。

このとき、ボタンは操作不能に見えます。アイコンは暗く、マウスオーバーまたはクリックに反応しません。カーソルは通常の状態です。フォーカスはボタンに留まります。

:::example {id="components/clipboard/state-pending" label="クリップボードへのコピー"}
:::

### 結果

成功した場合、アイコンは2秒間 `check` に変わり、スクリーンリーダーが `data-success` のテキスト（デフォルトで「コピーされました」）を丁寧に発話します。エラーが発生した場合、アイコンは `error` に変わり、ボタンの上に `data-error` のテキストが表示されます。ブラウザーがバッファに記録できなかった場合、スクリプトはソースをハイライトし、「選択済み — Ctrl+C を押してください」（Macでは⌘C）と案内します。隣接する要素はスライドしません。例のボタンをクリックしてください：2番目のボタンはソースを持たず、エラーを表示します。

:::example {id="components/clipboard/state-result" label="成功したコピーと失敗したコピー"}
:::

## アクセシビリティ

- ネイティブの `<button>`を使用します。フォーカスを取得し、Enterまたはスペースキーで反応します。
- 利用可能な名前は、「コピー コマンド」と表示します。
- ステータス領域は `role="status"`、`aria-live="polite"`、`aria-atomic="true"` を取得します。スクリーンリーダーが結果を読み上げます。
- タイトルのないボタンは、マウスオーバーまたはフォーカス時にFrameworkのヒントを表示します。属性 `title` は必要ありません。
- コピーされたテキストはページ上に常に表示され、ハイライトも付与されます。
- ハイコントリストモードでは、マークとフォーカスリングはシステムカラーを採用します。
- ブロックの上に配置されたボタンは、最終的な角にあり、右から左へ文字を表示する際には鏡像表示されます。

## JavaScript

スクリプトは、ページの読み込み時に `data-sf-copy` および `data-sf-copy-target` を追加し、以降に追加されたボタンも処理します。オブジェクト `SF.Clipboard` は3つの機能を提供します。

- `SF.Clipboard.bind(button)` — ボタンを手動で接続します。
- `SF.Clipboard.copy(button)` — ボタンの値をクリックした際にコピーします。
- `SF.Clipboard.unbind(button)` — ボタンを無効にし、作成されたステータス領域を削除します。

コピーは、保護されたページ上で `navigator.clipboard` で実行され、それが利用できない場合は一時的な非表示フィールドを介して実行されます。ボタンのない記録については、関数 `SF.copyText` がその処理を担当します。

ボタンはポップアップイベントを送信します。

| イベント | 適用する場面 | `detail` |
|:---|:---|:---|
| `sf:copy-success` | 値はバッファに記録されています。 | `method` — `native` または `legacy`。`text` — コピーされたテキスト |
| `sf:copy-error` | 値が記録されていません | `code` — `missing_source`, `missing_target`, `ambiguous_source`, `empty_source` または `denied`（ブラウザーが記録を許容しませんでした） |

サンプルページは両方のイベントを監視し、ボタンの下にコピーされたことをもしくはなぜコピーできなかったかを表示します。

:::example {id="components/clipboard/events" label="コピーイベント" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

コンポーネントは、パラメータからボタンを構成するクラス `Copy` を登録します。パラメータ（`text`, `copy`, `done`, `error`, `label`, `size`, `type`, `scheme`）からボタンを構築します。 `SF.Loader` は `sf-loader-init` イベントが発生した際に `window` に表示されます。 `SF.Loader.ready('Copy', callback)` は登録された際にクラスを渡します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'ORD-2048', label: '注文コードをコピー', done: '注文コードをコピーしました'}});
  document.querySelector('#order').append(copy.render());
}));
```

## クラス

| 対象 | クラス |
|:---|:---|
| 構成要素 | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| モディファイザー | `sf-clipboard--overlay` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-clipboard`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-clipboard--box` | 未設定。モディファイアによる設定例：`.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-ui-1/3--control-height)` | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | 未設定。モディファイアによる設定例：`.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-text-height-1/3)` | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | 未設定。モディファイアによる設定例：`.sf-clipboard--overlay`: `var(--sf-clipboard--box, var(--sf-ui-1--control-height))` | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | 未設定。モディファイアによる設定例：`.sf-clipboard--overlay`: `var(--sf-clipboard--icon, var(--sf-text-height-1))` | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | 未設定。モディファイアによる設定例：`.sf-clipboard--overlay`: `var(--sf-clipboard-overlay-inset, var(--sf-space-2))` | `top`, `inset-block-start`, `inset-inline-end` |

## 関連項目

- [コピーボタン](/ja/smart/actions/copy-button/) — スマートコンポーネント：他の要素のコンテンツをコピーし、結果を通知します
- [アイコンボタン](/ja/components/actions/icon-buttons/)
- [コードハイライト](/ja/components/content/highlight/)
