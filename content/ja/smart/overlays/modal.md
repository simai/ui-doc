---
title: "モーダルダイアログ"
description: "ページ上に1つのタスクを表示し、閉じた後にユーザーをそのタスクに戻します。"
profile: reference
---

# モーダルダイアログ

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.2]{variant=outline scheme=on-surface size=1/2}

モーダルウィンドウは、ページ上に一時的に表示される限定されたタスク（承認、短いフォーム、詳細など）を提供します。このウィンドウが開いている間は、その背面のページは非表示になり、フォーカスはウィンドウ内に留まり、閉じた後には元の位置に戻ります。操作の意味や内部データはアプリケーションの行動を定義します。長時間の処理は別ページで実行する方が適切です。

クラスについても — [モーダルウィンドウ](/ja/components/overlays-media/modal/)：タグ `<sf-modal>` のないパラメータからコンポーネントのスクリプトを収集するウィンドウです。

## サンプル

:::example {id="components/modal/smart-overview" label="結果"}
:::

## マークアップ

フィックスには `modal-id`、ヘッダーおよびコンテンツをスロットに配置します。ボタンはコードを必要とせずそれを開きます。

```html
<button type="button" data-sf-modal-open="confirm">削除</button>
<sf-modal modal-id="confirm" heading="プロジェクトを削除します?" size="question">
  <p slot="content">プロジェクトは復元できない状態で削除されます.</p>
  <button slot="footer" type="button" data-sf-modal-close>キャンセル</button>
</sf-modal>
```

開けるアクションは、属性 `data-sf-modal-open` で値 `modal-id` を持つウィンドウと関連付けられます。ボタンは内部で特定のインスタンスを閉じるために `data-sf-modal-close` を使用します。ウィンドウのコンテンツはスロット `header`、 `content`、 `footer` で渡されます。デフォルトのタイトルは `heading` で設定されます。フッターの回答は、行の最初に並べられます：メインが最初、次にその他の項目、静かに「キャンセル」が最後です。種類のアクション（印刷、レコード削除など）は `data-apart` を持つもので、末端に配置されます。スマートフォンでは、回答は行を半分に分け、メインが最初になります。その間の距離は `--sf-modal-footer-gap` で指定され、デフォルトは `--sf-space-1/3` です。ユーティリティは `footer-class` でこの順序を上回ります。

## バリエーション

### 位置

`position` • 既定値： `center` • [リファレンス](#属性)

ウィンドウは中央（`center`）または上端（`top`）に表示されます。端にずれるすべての要素——サイドパネルと下部のスクリーン——は [サイドパネル](/ja/smart/overlays/drawer/) とされます。

:::example {id="components/modal/smart-positions" label="中央と上部"}
:::

### サイズ

`size` • 既定値： `form` • [リファレンス](#属性)

サイズはウィンドウ内の内容を表します。 `question` — 1つの質問、 `form` — 5〜7フィールドまでの短いフォーム、 `wide` — テーブル、比較、または長いテキスト、 `full` — 全画面。 `width` はウィンドウに独自の幅が必要な場合に強調されます。タブレットでは、ウィンドウは画面中央にあり、 `form` — 画面全体にわたるシャッターが下部に表示されます； `wide` および3フィールド以上のフォームは全画面を占めます。

:::example {id="components/modal/smart-sizes" label="question、form、wide の各ダイアログ"}
:::

### 背景

`overlay-preset="default"` は背景を一定の濃さで暗くします。`focus` は暗さを維持して背景のぼかしを加えます。`fullscreen` は、一つのまとまったタスクに表示領域全体が必要な場合に使ってください。

:::example {id="components/modal/smart-overlay" label="結果"}
:::

### ページの流れ内のウィンドウ

`display="inline"` ページの通常のフローに表面を残します。別々のレイヤーに挿入されず、ページをブロッキングせず、フォーカスを奪ったり戻したりしません。

フロー内でウィンドウは即座に表示されます。このため `open` は必要ありません。 `close()` でウィンドウをページから削除し、 `open()` で元の位置に戻します。 `toggle()` はこの2つの状態を切り替えます。また、表示されている場合、そのウィンドウは自身の閉じるボタンとともに閉じられます。以下に示す例は `open` を使用していません。

:::example {id="components/modal/smart-inline" label="結果"}
:::

## 状態

### 折りたたまれた

`minimizable` は収めることを可能にします。収められたウィンドウは開いているインスタンスのままですが、インタラクティブなレイヤーとして見えなくなります。復元には `data-sf-modal-show` を含む外部のボタンが必要です。収められたウィンドウのコンテンツはアクセスできません。

:::example {id="components/modal/smart-minimized" label="結果"}
:::

## 行動

### 閉じる

既定では `Escape`、背景のクリック、閉じるボタンで閉じられます。`dismissible="false"` にすると、これらでは閉じられなくなり、明示的な選択が必要になります。この場合はどうすれば完了できるか分かる操作を必ず用意します。複数のダイアログが開いているときに `Escape`、`Tab`、背景の操作制限を管理するのは最前面のダイアログだけです。

### コンテンツのソース

通常の `mode="inline"` はスロットからコンテンツを取得します。 `mode="ajax"` は `src` にページ上のノードのアドレスまたはセレクタを受取ります； `mode="iframe"` は別々のドキュメントを作成します。ネットワークリクエストのセレクタには必要ありません。コンテンツがロードされる間、ウィンドウは [スパナー](/ja/smart/feedback/spinner/) を表示し、3段階のステップを示し、ページの言語に応じて「ロード中…」（ロシア語）または「Loading…」（英語）と表示します。ロード中のブロックは、このサブテキストを含む `role="status"` の領域で、 `aria-label` に位置しています。そのため、画面読み上げ機はその状態を「待機中」と発声します。コンテンツがまだロードされていない間、事前に開かれたウィンドウ（`preload`）もその状態を表示します。

リクエストが失敗した場合、エラーメッセージが表示され、リクエストが行われなかった場合、「コンテンツの読み込みに失敗しました」と表示されます。埋め込まれたドキュメントの場合は「埋め込まれたページの読み込みに失敗しました」と表示されます。これらの文字は、[ページの言語](/ja/guide/size-and-type/language/)に従い、製品は `SF.language.register('sf-modal', …)` を使用して自らの言語を設定します。

:::example {id="components/modal/smart-local-content" label="結果"}
:::

`<sf-modal>` 内で `slot` を省略したマークアップもダイアログの内容になります。`sf-drawer` と同様に、`content` スロットの内容に続いて表示されます。例えば、`<sf-modal modal-id="about" heading="このプロジェクトについて"><p>…</p></sf-modal>` はダイアログ内に段落を表示します。

リモートソースに対してアプリケーションは、アクセス許可、CSP、エラーハンドリング、コンテンツの信頼性を決定します。組み込みドキュメントは1つのステップです `Tab`；ウィンドウは外部ドキュメントを読み込みません且つ自身の閉じるボタンを保持します。

### スロットは複製で表示されます

接続時に `<sf-modal>` は `slot` から要素およびスロットを持たないコンテンツを自身のマーカーから取得し、そのコピーを表示します。通常のウィンドウは、終端 `body` の末尾に `[data-sf-modal-portal]` という別コンテナー内でコピーを描画します。流れ内のウィンドウは、その要素自体の内部にコピーを描画します。再描画により、コピーが新しいものに置き換えられる可能性があります。そのため、描画前にスロット要素への参照を得た場合、そのノードはドキュメント外のノードを指します。その結果、 `addEventListener` のハンドラーは動作しません。

ウィンドウ内のイベントをデリゲートで処理します： `submit` または `click` を `document` でリスナーに設定し、 `event.target` を確認します。要素自体が必要な場合は、 `await modal.whenRendered()` の後にそれを検索します。

:::example {id="components/modal/smart-form" label="結果"}
:::

フィールドのチェックは以下の通りです。 `focusout` および `submit` は `document` で監視し、フィールドはイベントから取得されます。 `SF.Input.setState` はウィンドウが表示するフィールドのコピーの状態を変更します。その後、 `close()` でフォーカスは、ウィンドウを開いた要素に戻されます。

### フォームの確認（ウィンドウ内）

:::example {id="smart-components/modal/validation" label="結果"}
:::

### 表面の設定

`show-header`, `show-close`, `show-footer`, `close-on-esc`,
`close-on-overlay`, `overlay`, `position`, `fullscreen`, `width` および `height` はウィンドウの独立した部分を変更します。外観については `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class` および `footer-class` を使用してください。幾何学的サイズは SIMAI Framework のトークンで指定し、絶対サイズは使用しないでください。表面は大きなブロックの半径 `--sf-radius--surface` を採用します。閉じるボタンおよび収納ボタンは、それぞれの半径を持つコンパクトなアイコンボタンです。

### ブロック内のウィンドウ

通常、ウィンドウは `body` で表示され、ブラウザ全体を閉じます。もし `<sf-modal>` が属性 `data-sf-overlay-container` を持つ要素の内部に存在する場合、暗黒モードとウィンドウの表面はその要素内に表示され、その要素だけを閉じます。その要素は `contain: layout` を取得し、ページのスクロールはブロッキングされません。編集領域やドキュメントのサンプルはそのようなウィンドウを保持します。フォーム、コンテンツのソース、フォームの検証のサンプルはこの仕組みで実装されています。同じ属性はブロック内の [サイドパネル](/ja/smart/overlays/drawer/#ブロック内のパネル) にも適用されます。

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="サンプル">…</sf-modal>
</div>
```

ブロックの高さはページが決定します：ウィンドウはその境界に沿って配置されます。

### メソッドとイベント

`open()`, `close()`, `toggle()`, `hide()`, `show()`, `setSrc()` および `reloadContent()` は同じインスタンスを管理します。イベント `sf-modal-open`, `sf-modal-close`, `sf-modal-minimize` および `sf-modal-expand` はキャンセル可能です。対応する `sf-modal-opened`, `sf-modal-closed`, `sf-modal-minimized` および `sf-modal-expanded` は、受け取られたおよび完了した遷移の後にのみ発生します。コンテンツのロードを通知するのは `sf-modal-content-upload` および `sf-modal-content-uploaded` です。

イベントは `document` までに出現し、 `sf-drawer` と同様に動作します。ソースウィンドウは `event.detail.modalId` で指定されます。 `modal:ready` および `modal:update` は描画通知を発行します。ヘルパー `onBeforeOpen()`、 `onAfterOpen()` およびそれ以外のヘルパー、そして `SF.create` に渡されたハンドラーは、自らのウィンドウのイベントのみを受け取ります。外部ウィンドウに登録された通常のリスナーは、ネストされたイベントも受信するため、 `event.detail.modalId` を確認してください。ヘルパーの2つ目の引数はパラメータ `addEventListener` です。 `modal.onAfterClose(handler, {once: true})` は、このウィンドウが閉じられた際に動作し、その後解除されます。

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: 'プロジェクトを削除します?',
  html: '<p slot="content">プロジェクトおよびそのファイルは、復元が不可能です.</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## アクセシビリティ

- ウィンドウにはアクセス可能な名前が必要です：表示される `heading` または `aria-label`。それらがない場合、ウィンドウはページの言語で一般的な語彙で呼ばれます — 「ウィンドウ」、英語では「Dialog」です。
- 開かれたウィンドウ — `dialog` から `aria-modal="true"` へ。フォーカスはウィンドウパネル自身に移るため、最初のフィールドには移らない。 `Tab` および `Shift+Tab` はそのウィンドウの境界を越えない。他のページ部分はアクセス不可である。閉じる際、ボタン `Escape` またはメソッド `close()` により、ウィンドウを開いた要素に戻る。ウィンドウ内のフォームの最初のフィールドは、最初のキー入力 `Tab` で取得できる。
- `Escape` が指定されていない場合または `dismissible="false"` および `close-on-esc="false"` が指定されていない場合、上部のウィンドウを閉じます。 `sf-popover` のポップアップパネルが開いている間は、 `Escape` がそのポップアップパネルを最初に閉じます。 `Escape` を1回クリックすると、最も内側の開いているレイヤー（カレンダー、リスト、またはウィンドウ内のヒント）のみが閉じられます。ウィンドウ内の `dismissible="false"` には、タスクを終えることができる表示可能な操作を残してください。
- ロシア語のページでは、閉じるおよび折りたたみのボタンは「閉じる」と「折りたたむ」となります。
- フロー内のウィンドウ（`display="inline"`）— フォーカスを保持しない領域（`region`）。
- `data-sf-modal-open`をクリックするとウィンドウが開きますが、SIMAI Framework はそのボタンに対して `aria-haspopup`、`aria-expanded`、`aria-controls` を設定しません。必要な情報はボタン自体に記述してください。たとえば `aria-haspopup="dialog"` など。

## ガイド

### 属性

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `modal-id` | 文字列 | 空です | — | `id` ウィンドウ：この要素により、ウィンドウは閉じられ、`data-sf-modal-close` および `data-sf-modal-hide` のボタンで折り畳まれます。空欄は `id` タグの存在を意味し、そのタグがなければページ上のウィンドウの名前が表示されます。 |
| `heading` | 文字列 | — | — | 標準のヘッダー部分のウィンドウのタイトル。空欄はページの言語（英語で「Dialog」）に従う。 |
| `text` | 文字列 | 空です | — | コンテンツが指定されていない場合の本文。 |
| `autoload` | はい/いいえ | いいえ | — | アニメーションなしで、描画直後に1回だけウィンドウを開きます。 |
| `minimizable` | はい/いいえ | いいえ | — | ヘッダーに収納ボタンを表示（埋め込み表示では表示しない）； `minimize()` および属性 `minimized` は、ウィンドウをオープン維持しながら、視覚的に非表示にします。 |
| `hide-modifier` | 文字列 | 空です | — | 折りたたきボタンのクラス |
| `overlay` | はい/いいえ | はい | — | 窓の陰を描く（インライン表示では一切）。 |
| `show-header` | はい/いいえ | はい | — | ヘッダーを描画します：ヘッダー（またはヘッダー用のスロット）とそのボタン。 |
| `show-close` | はい/いいえ | はい | — | ヘッダーに閉じるボタンを描画します。ウィンドウを閉じることができる場合に。 |
| `show-footer` | はい/いいえ | はい | — | フロアのスロット内のコンテンツを描画します。 |
| `close-on-esc` | はい/いいえ | はい | — | Escape で上部のウィンドウを閉じる場合、そのウィンドウを閉じることができるときには上部のウィンドウを閉じます。 |
| `close-on-overlay` | はい/いいえ | はい | — | スクリーンの暗色部分をクリックすると、上部のウィンドウが閉じられますが、そのウィンドウを閉じるタイミングは制限されます — ただし、フィールドを持つウィンドウ（C159（6））は一切閉じられません。 |
| `initial-focus` | 文字列 | `auto` | `auto`, `safe`, `first`, `panel` | ウィンドウを開く際のフォーカスは（C25, C39）： `auto` — `[autofocus]` ページ、それ以外は質問ウィンドウ（危険な回答またはsf-confirmの場合）では「キャンセル」の安全な回答、それ以外はフィールドを持つウィンドウでは最初のフィールド（C159（9））、それ以外はパネル； `safe` — 安全な回答が存在する場合、その回答； `first` — コンテンツの最初の要素（ヘッダーは含まない）； `panel` — パネル。 |
| `preserve-scroll-gap` | はい/いいえ | はい | — | ページがブロッキングされている間は、スクロールバーの幅をページの最終的な外インデントに加えて、コンテンツがシフトしないようにします。 `false` インデントは変更しません。 |
| `position` | 文字列 | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | ウィンドウの位置は：`center` または `top` です。サイドウィンドウ（`inline-start`、`inline-end`；`left` および `right` — これらは物理的なフォーム）と、下部のスクリーンは sf-drawer（C157（1））に属します。これらの値は2027-01-01以前の旧名称です — これらは機能します。`SF.deprecations` で記載され、パネルとして描画されます。サイドウィンドウはパネルのステップ `1`（24rem）を取得し、スクリーンは全体のスクリーン（最大44rem、ハンドルのポール、スワイプダウンで閉じます）を有します。 |
| `size` | 文字列 | `form` | `form`, `question`, `wide`, `full`, `auto` | 名前によるウィンドウ幅（C159（1）；C39 による質問用）。 `form` はデフォルトで 36rem（コンパクト時は 32rem）：短いタスク、5〜7フィールドまで； `question` は 28rem（コンパクト時は 26rem）：フレーム、タイトル、コンテンツ、フッターが1行で、角部に×、回答は最初に表示； `wide` は 48rem（コンパクト時は 44rem）：読書、テーブル、比較； `full` は全画面。 `auto` は旧デフォルト値の名前。タブレットでは（すでに `sm`、32rem）ウィンドウは中央に表示され、下部にスクリーン幅のシャドーが表示され、スクリーン上部は1段だけ、回答は行を分割； `wide`、 `full` および3フィールド以上のフォームは全画面（C159（2））を占める。指定された `width` は依然として優先される；サイドパネル（`position` `inline-*`）は幅を維持 — サイドウィンドウは sf-drawer に属する。 |
| `mode` | 文字列 | `inline` | `inline`, `ajax`, `iframe` | コンテンツの来源は： `inline`（要素の独自のコンテンツ）、 `ajax`（ `src` から読み込まれる：アドレスまたは `#id`、そのコンテンツが取得される）、または `iframe`（ `src` におけるフレーム内）。 |
| `display` | 文字列 | `modal` | `modal`, `inline` | `modal` — ページ上に浮かぶダイアログ； `inline` — ページのフロー内での領域、 `open` なしで表示される。 |
| `src` | 文字列 | 空です | — | モード `ajax` の場合 — 読み込み用アドレスまたは `#id` 要素のコンテンツを取得する要素；モード `iframe` の場合 — フレームのアドレス。 |
| `preload` | はい/いいえ | はい | — | ウィンドウの開閉前に `src` を読み込み；最初の開閉時に `false` を実行します。 |
| `fullscreen` | はい/いいえ | いいえ | — | ウィンドウは表示領域全体を占めます。 |
| `width` | 文字列 | 空です | — | パネルの幅、CSSの長さ（ `--sf-modal-width` を設定）。 |
| `height` | 文字列 | 空です | — | パネルの高さ、CSSの長さ（ `--sf-modal-height` を設定）。 |
| `backdrop-blur` | 文字列 | 空です | — | ページを暗めることでぼやける：値を持たない属性または `true` — 力が `blur-type` に設定されている、またはその力自体（`none`, `small`, `medium`, `large`）。 |
| `blur-type` | 文字列 | `medium` | `none`, `small`, `medium`, `large` | 力を取る `backdrop-blur`. |
| `overlay-preset` | 文字列 | `default` | `default`, `focus` | 窓の周辺に影を落とす：default — 64の一般的な黒い陰影；focus — 背景に軽いぼかしを加えたもの。 |
| `overlay-class` | 文字列 | 空です | — | 影のクラス；最後に適用されるため、プレートよりも強い。 |
| `close-class` | 文字列 | 空です | — | 閉じるボタンのクラス名 |
| `surface-class` | 文字列 | 空です | — | ウィンドウ表面のクラス |
| `surface-padding` | 文字列 | 空です | — | 表面の内側マージン、CSSの長さ（ `--sf-modal-surface-padding` を設定）。 |
| `panel-class` | 文字列 | 空です | — | パネルクラス — 表面を保持するブロック。 |
| `header-class` | 文字列 | 空です | — | ヘッダークラス |
| `body-class` | 文字列 | 空です | — | スクロール可能なボディ領域のクラス |
| `content-class` | 文字列 | 空です | — | スロットコンテンツのラップクラス |
| `footer-class` | 文字列 | 空です | — | フッタークラス。フッター内のボタンは、末端に小さな間隔を空けて配置されます。設定よりもあなたのクラスが重要です。 |
| `unsaved` | はい/いいえ | いいえ | — | ウィンドウには未保存の状態があります。ユーザーがフィールドを編集するたびに、そのフラグも設定されます。閉じるリクエスト（`sf-modal-close`）はそのフラグを含んでいます（`detail.unsaved`）；処理がリクエストを拒否しない場合、フィールドを持つウィンドウはフレームワークに「保存せずに閉じますか？」（C159（6））という確認を提示します。閉じるには、Escape、×、「キャンセル」、またはウィンドウの外側をクリック：「保存しない」は赤色で最初に表示され、ウィンドウを閉じます。「編集を続ける」は静かでフォーカスを維持し、編集を続けます。ウィンドウのメインの回答、選択された回答、およびスクリプトからの `close()` は確認を要求しません。 |
| `dismissible` | はい/いいえ | はい | — | `false`: エスケープ、暗黒モードのクリック、および閉じるボタンはウィンドウを閉じず、`close()`およびページのボタンを閉じます。 |
| `open` | はい/いいえ | いいえ | — | — |
| `minimized` | はい/いいえ | いいえ | — | — |
| `aria-label` | 文字列 | 空です | — | — |

#### すべてのコンポーネントで使用されるもの

| 属性 | タイプ | 既定値 | 値 | 効果 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレートの名前； `default` — 内蔵。 |
| `root-class` | 文字列 | 空です | — | 描かれた要素のCSSクラス。 |
| `root-style` | 文字列 | 空です | — | 描かれた要素の独自のスタイル、たとえば `max-width: 20rem`。 |

各属性には、同じ名前のキャメルケースの要素プロパティが対応します。 `icon-start` — `iconStart`。属性 `template` のプロパティは `templateName` と呼ばれます。

### メソッド

| メソッド | 返します | 効果 |
|:---|:---|:---|
| `open(args?: object\|boolean)` | オブジェクト | モーダルウィンドウをオープンまたは既に開いている場合、前面に表示します。sf-modal-open（キャンセル可能）を送信し、プロジェクト後に sf-modal-opened を送信します。src が指定されている場合は、リモートコンテンツをロードします。options.animate（または論理値）は開きアニメーションを制御します。タグを返します。 |
| `close(args?: object)` | オブジェクト | sf-modal-close でウィンドウを閉じ、遷移効果をプロパゲートし、フォーカスを元の要素に戻し、sf-modal-closed を発行します。options.reason は閉じる理由（close、escape、outside、cancelled、api；デフォルトはapi）を指定し、両方のイベントで使用されます。タグを返します。 |
| `minimize()` | オブジェクト | 最小化する。 |
| `expand()` | オブジェクト | 展開する。 |
| `toggle()` | オブジェクト | 開いている場合は close() を呼び出し、開いていない場合は open() を呼び出します。タグを返します。 |
| `reloadContent()` | オブジェクト | 削除されたコンテンツを再読み込みし、srcを再取得します。ウィンドウが閉じられたりpreloadが無効になっていても、タグを返します。 |
| `confirm(args?: object)` | オブジェクト | 確認の動作です。 |
| `getSlotHtml(name: string)` | 文字列 | 名前付きスロットのHTMLを取得して読み取り専用で返します。このウィンドウはその内容を描画しません。自らのページのノードを代わりに設定します。 |
| `hide()` | オブジェクト | sf-modal-minimize（キャンセル可能）で開かれたモーダルウィンドウを閉じ、sf-modal-minimizedを送信します。インラインモードでは何も実行しません。タグを返します。 |
| `show()` | オブジェクト | sf-modal-expand（キャンセル可能）後に収縮されたウィンドウを展開し、sf-modal-expandedを送信します。タグを返します。 |
| `setSrc(src: string)` | オブジェクト | src属性を設定し、現在の削除されたコンテンツを中断して再設定し、現在のロードが許可されている場合、新しいソースをロードします。テグを返します。 |
| `getModalRoot()` | オブジェクトまたは空 | 描画された要素.sf-modalまたは描画前はnullを返します。 |
| `onKeyDown(event: KeyboardEvent)` | 空です | ドキュメントの keydown イベントハンドラーで、モーダルウィンドウが自身をバインドする：Escapeキーは、close-on-escが許可されている場合、現在開いている上位のウィンドウを閉じ、Tabキーはその内部で保持される。アプリケーションによる呼び出しには適していません。 |
| `resetRemoteContent()` | 空です | ロードされたリモートHTML、エラーおよびロード状態をクリアし、実行中のリクエストを中断します。 |
| `clearPortal()` | 空です | ウィンドウがプロジェクトされたポータルのルートを削除し、描画を停止します。 |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | オブジェクト | タグの `sf-modal-open` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |
| `onAfterOpen(handler: function, options?: object\|boolean)` | オブジェクト | タグの `sf-modal-opened` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |
| `onBeforeClose(handler: function, options?: object\|boolean)` | オブジェクト | タグの `sf-modal-close` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |
| `onAfterClose(handler: function, options?: object\|boolean)` | オブジェクト | タグの `sf-modal-closed` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |
| `onBeforeHide(handler: function, options?: object\|boolean)` | オブジェクト | タグの `sf-modal-minimize` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |
| `onAfterHide(handler: function, options?: object\|boolean)` | オブジェクト | タグの `sf-modal-minimized` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |
| `onBeforeShow(handler: function, options?: object\|boolean)` | オブジェクト | タグの `sf-modal-expand` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |
| `onAfterShow(handler: function, options?: object\|boolean)` | オブジェクト | タグの `sf-modal-expanded` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |
| `onModalReady(handler: function, options?: object\|boolean)` | オブジェクト | モーダルウィンドウがすでに描画されている場合は、直ちに modal:ready イベントのハンドラーを呼び出します。そうでない場合は、自身の modal:ready ハンドラーを追加します。テグを返します。 |
| `onModalUpdate(handler: function, options?: object\|boolean)` | オブジェクト | タグの `modal:update` を購読し、タグを返します。このダイアログのイベントのみが対象です。 |

### イベント

イベントは自身の要素に到達し、上昇します。名前内の動詞は、[共通の辞書](/ja/guide/smart-components/names/)から取得します。基本要素の共通イベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章で説明されています。

| イベント | `detail` | いつになるか |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | ウィンドウが初めて描画される。表示され、composed: true; detail.modal — sf-modal、イベントを送信する。 |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | 最初の描画後、ウィンドウが再描画されます。composed: true; detail.modal — sf-modal がイベントを送信します。 |

### コンポーネントについて

| | |
|:---|:---|
| タグ | `<sf-modal>`、契約 `smart.modal`、バージョン `1.11.2` |
| 提供バージョン | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。今後のリリースで仕様が変わる場合があります。専用のシナリオによる文書化と動作確認が済んでいます。製品への組み込みは未検証です。 |
| コードの読み込み前 | 読み込み前のプレースホルダーはありません。詳しくは[読み込み前の領域の確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ダイアログウィンドウとして読み込まれます；サブミットが必要ですまたは `aria-label`；キーボードから： `Tab`, `Shift+Tab`, `Esc`. |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/modal` |
| クラスの定義 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-modal` |

## 関連項目

- [ドロワー](/ja/smart/overlays/drawer/) — 画面端から開くパネル。背景を暗くするパネル、非モーダルのパネル、固定カラム、ボトムシートを扱います。
- [ポップオーバー](/ja/smart/overlays/popover/) — ボタンのそばに開く小さなパネル。
- [クラスで作るモーダルダイアログ](/ja/components/overlays-media/modal/) — `<sf-modal>` タグを使わずに同じダイアログを構成します。
- レシピ: [「行の選択と一般的な操作」](/ja/recipes/remove/bulk-actions/), [「フォーム付きウィンドウ」](/ja/recipes/edit/dialog-form/), [「削除」](/ja/recipes/remove/delete/)
