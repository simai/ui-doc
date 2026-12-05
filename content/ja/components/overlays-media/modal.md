---
title: "モーダルダイアログ"
description: "ダイアログで 1 つの作業に集中できるようにし、終了すると元のページに戻します。"
profile: reference
---

# モーダルダイアログ

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

モーダルウィンドウは、ユーザーをページ上の重要なタスクに導きます。アクションの確認や短いフォームの埋め込みです。ウィンドウが開いている間、そのページはアクセスできません。長時間の独立したプロセスには別ページを使用し、選択のない通知には[ポップアップメッセージ](/ja/components/feedback/toast/)を使用します。

## サンプル

:::example {id="components/modal/overview" label="公開確認ウィンドウ"}
:::

## マークアップ

ウィンドウはパラメータからコンポーネントのスクリプトを収集します。ページのマークアップにはそのボタンだけが残ります。コードの例はJavaScriptタブで確認できます。

- 属性 `data-sf-modal-open="<id>"` を持つボタンは、この `id` を表示する、その中に属性 `data-sf-modal-close="<id>"` を持つボタンがあると、その窓を閉じる。
- ウィンドウは、役割 `dialog` を持つブロック `sf-modal`、背景の暗め、パネル、および表面から構成され、表面には、タイトル `sf-modal-header-content` および閉じるボタン `sf-modal-close-button` を持つヘッダー `sf-modal-header` があり、その次にスクロール可能な領域を持つボディ `sf-modal-body` が配置されています。
- コンテンツは `html` または `text` のパラメータ、または `contentNodes` のノードを通じて渡されます。回答は `footerNodes` のノード（その中でコンテンツ — `contentNodes` — を含む）に格納されます：メインの回答は最初に、行の先頭に、「キャンセル」は静かに隣接して表示され、その間は8（緊密なモードでは4）。
- 中央に表示されるウィンドウ — モーダルレイヤーの表面にウィンドウの陰影。コンテンツの上に配置されたヘッダー、クロスボタン — [閉じるボタン](/ja/components/actions/close/) は枠の隅に配置。

## バリエーション

### 位置

パラメータ `position` は、ウィンドウの位置を指定します： `center`（デフォルト）または `top` です。画面の端から外れてしまう要素（サイドパネルおよび下部のスクリーンショット）は、[サイドパネル](/ja/smart/overlays/drawer/) `<sf-drawer>` です。値 `left`、 `right`、 `inline-start`、 `inline-end` および `bottom` は、それらの以前の名前です。2027-01-01 まで、これらは機能し、1回だけ `SF.deprecations` に記録されます。

:::example {id="components/modal/positions" label="中央と上部"}
:::

### 背景

デフォルトでは、ウィンドウの外側に一つの共通の暗黒表示（黒色、64％）が適用されます。他の開いているウィンドウの上に、そのウィンドウの暗黒表示を配置しません。 `overlayPreset: 'focus'` はページに軽いぼかしを追加します。 `blur: true` および `'small'`、`'medium'`、`'large'` は 2027-01-01 以前の名称です。 `overlay: false` は暗黒表示を削除します：ページは本来の状態で表示されますが、まだアクセスできません。

:::example {id="components/modal/backdrop" label="その後、暗転、フォーカス、および暗転なし"}
:::

### サイズ

幅を指定するのは名前 `size`: `question` — 28rem、質問ウィンドウ。 `form` — 36rem、5〜7フィールド未満の短いタスク。これはデフォルトサイズです。 `wide` — 48rem、読書、テーブル、比較。 `full` — 全画面。タブレットでは（すでに32rem）ウィンドウは中央に配置され、下部にスクリーン幅に合わせたシャドーが表示され、回答は行で分割されます。 `wide`、 `full` および3フィールドを超えるフォームは全画面を占めます。 `width` および `height` は、名前の長さが不足した場合に、CSSで任意の長さのパネルを指定します。

:::example {id="components/modal/size" label="質問、フォーム、ワイド、フルウィンドウ"}
:::

## アクセシビリティ

- ウィンドウは `role="dialog"` と `aria-modal="true"` を取得し、名前は `title` のヘッダーから `aria-labelledby` を通じて取得する。ヘッダーはタスクを指定する。
- フォーカスはウィンドウ内に移動します。TabおよびShift+Tabはウィンドウの境界を越えず、`aria-modal="true"`スクリーンリーダーにページはウィンドウ外に存在しないことを通知します。ウィンドウを閉じた後、フォーカスは開いた要素に戻ります。
- Escapeキーで閉じられ、背景をクリックしたり閉じるボタンをクリックしたりすると閉じられます。Escapeキーは複数のウィンドウが開いている場合、上部のウィンドウだけを閉じます。
- 閉じるボタンは、ページの言語で「閉じる」という名前になります（`lang` または親要素で `<html>`）。名前を変更する必要はありません。
- `unclose: true` すべての3つの終了方法を無効にします。強制的な解決のみの場合で、その場合、ウィンドウ内にスクリプト終了を実行するボタンが必要です。
- ウィンドウが開いている間は、ページはスクロールできません。スクロールバーの位置は保持され、コンテンツはシフトされません。

## JavaScript

コンポーネントはクラス `Modal` を登録します。イベント `sf-loader-init` が `window` で発生すると `SF.Loader` が表示されます。 `SF.Loader.ready('Modal', callback)` は登録された際にクラスを渡します。コンストラクタはすぐにウィンドウをページに追加し、 `id` でそれを登録した後、トリガー `data-sf-modal-open` が動作します。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'プロジェクトを削除しますか？', text: 'この操作は取り消せません。', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

パラメータ（`param`）：

| パラメーター | 用途 |
|:---|:---|
| `title`, `text`, `html` | タイトルとコンテンツ |
| `contentNodes`, `headerNodes`, `footerNodes` | DOMのノード：本文、ヘッダー、フッター |
| `size`, `position`, `width`, `height`, `fullscreen` | サイズおよび位置 |
| `overlay`, `overlayPreset` | 窓の向こうの背景。 `blur` — 以前のプリセット名 `focus` |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | 閉じ方 |
| `container` | ウィンドウを閉じるブロック：セレクタ（`'#stage'`）または要素。下記を参照してください |
| `open` | 作成後にすぐにウィンドウを開く |
| `mode`, `src`, `preload` | `mode: 'ajax'` または `'iframe'` は アドレス `src` から コンテンツをロードします |
| `display: 'inline'` | ページのフロー内に、役割 `region` を持つウィンドウ。暗黒化なし、フォーカス取得なし、スクロールブロッキングなし。要素 `root` に挿入される。 |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | コールバック関数。 `false` から `before…` までキャンセルする |

**ブロック内にダイアログを開く。** 通常、ダイアログはブラウザーの表示領域を覆い、ページのスクロールを止めます。`param.container` を指定すると、指定ブロック内に表示され、そのブロックだけを覆います。ブロックには `data-sf-overlay-container` がなければ追加され、`contain: layout` が適用されます。ページのスクロールは続けられます。`container` を省略した場合、`data-sf-overlay-container` 付きのブロック内にフォーカスがある状態で開くと、そのブロックを覆います。対象は `open()` のたびに決まります。表示先を固定する場合は `container` を渡してください。フォーカス位置に左右されなくなります。該当するブロックの外側は従来どおりです。[スマートダイアログ `<sf-modal>`](/ja/smart/overlays/modal/#ブロック内のウィンドウ)でも同じ仕組みを使います。

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'プレビュー', text: 'ダイアログはエディター領域だけを覆います。'},
});
```

インスタンスには `open({animate})`、`close()`、`toggle()`、読み込む内容を扱う `setSrc(url)` と `reloadContent()`、`setOverlay(value)`、`destroy()` があります。`id` を使って `Modal.registry` からインスタンスを取得できます。内容の取得中は段階 3 の[スピナー](/ja/components/feedback/spinner/)とページの言語に応じたラベル（日本語は「読み込み中…」、英語は「Loading…」）を表示します。読み込み領域は `role="status"` を持ち、`aria-label` に同じラベルを指定します。事前読み込み（`preload`）中に開いた場合も同じ状態を表示します。失敗するとエラーテキストまたは「内容を読み込めませんでした」、`iframe` の場合は「フレームの内容を読み込めませんでした」と表示します。文言は `sf-modal` の辞書（[インターフェイス言語](/ja/guide/size-and-type/language/)を参照）から取得するため、1 回の言語登録がクラスベースのダイアログと `<sf-modal>` の両方に反映されます。

ウィンドウブロックでイベントが発生し、そのイベントは `window`: `modal:before-open` および `modal:before-close` に浮上し、複製される。遷移前に `preventDefault()` がブロック上でそのイベントをキャンセルする。遷移後には `modal:after-open` および `modal:after-close` が発生する。コンテンツのロード中に `modal:before-content-upload` および `modal:after-content-upload` が発生する。 `detail` は `modal`、 `id`、および `isOpen` を持ち、それらを処理する。

プロフィールウィンドウは、名前を変更して保存するまで、クロスボタン、Escapeキー、または暗黒部分をクリックしても閉じられません。ページはその状態で `modal:before-close` を無効にします。

:::example {id="components/modal/before-close" label="保存されていない修正があるウィンドウ" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-modal` |
| 構成要素 | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| モディファイザー | `sf-modal--inline` |
| サイズ | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-modal-surface`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-modal-background-color` | パネルの塗り付け。背景の暗転には別途設定です。 | `var(--sf-surface-popup)`; タイプに応じて |
| `--sf-modal-border-color` | パネルの枠の色です。 | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | パネルの各側のフレームの厚さです。 | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | パネルの角を丸める。パネルが全画面に拡大されても、矩形のままになる。 | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | パネル内のコンテンツの前後で余白を設定します。ただし、ウィンドウの属性 `surface-padding` が優先されます。 | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | パネルの上と下にコンテンツから離れる余白。ウィンドウの属性 `surface-padding` が優先されます。 | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | ヘッダー、本体、フッターの間のスペース。 | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | フェーズの終端でのフットベースアクション間の距離です。 | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-modal`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-modal--body-inset` | 未設定。モディファイアによる設定例：`[data-sf-modal-surface]`: `var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | 未設定。モディファイアによる設定例：`[data-sf-modal-surface]`: `0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | 未設定。モディファイアによる設定例： `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | 未設定。モディファイアによる設定例： `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | 未設定。モディファイアによる設定例： `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | 未設定。モディファイアによる設定例：`.sf-modal--size-question [data-sf-modal-surface]`: `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | 未設定。モディファイアによる設定例：`.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | 未設定。モディファイアによる設定例：`.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | 未設定。モディファイアによる設定例：`.sf-modal-close-button`: `var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | 未設定。モディファイアによる設定例：`.sf-modal-close-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | 未設定。モディファイアによる設定例：`.sf-modal-header`: `var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | 未設定。モディファイアによる設定例：`.sf-modal-hide-button`: `var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | 未設定。モディファイアによる設定例：`.sf-modal-hide-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | 未設定。モディファイアによる設定例：`.sf-modal-skeleton`: `calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | 未設定。モディファイアによる設定例：`.sf-modal-surface`: `var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | 未設定。モディファイアによる設定例：`.sf-modal-surface`: `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | 未設定。モディファイアによる設定例：`.sf-modal-surface`: `solid` | `border` |
| `--sf-modal-surface-border-width` | 未設定。モディファイアによる設定例：`.sf-modal-surface`: `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | 未設定。モディファイアによる設定例：`.sf-modal-surface`: `var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | 未設定。モディファイアによる設定例：`.sf-modal-surface`: `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | 未設定。モディファイアによる設定例：`.sf-modal-surface`: `var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | 未設定。モディファイアによる設定例：`.sf-modal-surface`: `var(--sf-shadow-flat)` | `box-shadow` |

## 関連項目

- [モーダルウィンドウ — スマートコンポーネント](/ja/smart/overlays/modal/)
- [トースト](/ja/components/feedback/toast/)
