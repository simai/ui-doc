---
title: "ギャラリー"
description: "画像や資料をページ内と全画面で閲覧します。どちらの表示でも現在位置を共有します。"
---

# ギャラリー

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

画像、カード、デザイン案などの資料を順番に並べ、ページ内と全画面で同じ位置から閲覧できます。拡大せずに横へ送るだけなら[コンテンツスライダー](/ja/smart/content/slider/)を、ギャラリー以外の内容をダイアログで表示するには[モーダル](/ja/smart/overlays/modal/)を使います。

## 使用例

:::example {id="components/gallery/overview" label="プロジェクトのギャラリー" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## マークアップ

`slot="slide"` を付けた直接の子要素がそれぞれ 1 件の資料になります。`heading` でギャラリーに名前を付けます。

```html
<sf-gallery heading="プロジェクト">
  <img slot="slide" src="/photos/1.jpg" alt="建物の正面">
  <img slot="slide" src="/photos/2.jpg" alt="玄関ホール">
</sf-gallery>
```

要素の間の空白とコメントは数えません。画像、説明、リンクを含むカードは、一つの `figure` などにまとめてください。隣り合う要素は別の資料として扱われます。

キャプションと代替テキストは資料ごとに指定します。ファイル名から自動生成されないため、各画像には内容を伝える `alt` を付けてください。

## バリエーション

### ページ内だけに表示する

`lightbox`、`inline` • [属性の一覧](#属性)

拡大が不要な場合や、ページ内で十分大きく表示する場合は、`lightbox="false"` で全画面表示を無効にします。逆に `inline="false"` で全画面表示を有効にしておくと、ページ上に画像を並べず、スクリプトから開いたときだけ閲覧できます。

:::example {id="components/gallery/inline" label="全画面表示を使わないギャラリー"}
:::

## 動作

### データソースからのデータ

`data-sf-source` • `data-sf-fields`

属性 `data-sf-source` を指定すると、ギャラリーはサーバー上のデータソースから自分で写真を読み込みます。画像になるのは役割 `image` のフィールドです（役割がなければ `file` 型の最初のフィールド）。最初のデータを取得している間は、スピナー付きの行「写真を読み込んでいます」が表示されます。読み込みに失敗すると、「写真を読み込めませんでした」と「再試行」、「アクセス権がありません」、またはサーバーのメッセージが表示されます。`inline="false"` のギャラリーはページに何も描画しないため、読み込み表示もエラーも見えません。データソースがない場合は、設定 `loading` とメソッド `loadFailed()` で同じ表示ができます。詳しくは[ページのデータ](/ja/guide/smart-components/data/#ページのデータ-data-sf-source)を参照してください。

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### リンクからギャラリーを開く

サムネイルのリンクに同じ値の `data-sf-gallery` を指定すると、既存のグリッドから全画面表示を開けます。押したリンクを開始位置にして、同じグループのリンクを表示します。画像は `data-sf-src`、`href`、子の画像の順に、説明は `data-caption`、`title`、画像の `alt` の順に取得します。

:::example {id="components/gallery/delegated" label="サムネイルのリンクをまとめる"}
:::

リンク側の `data-sf-gallery-loop` で循環を、`data-sf-gallery-title` でビューアーの名前を指定できます。

### ページ内の表示と全画面表示

ページ内の配置には `layout` を使います。グリッド、サムネイル付きの大きな画像、元の縦横比を保つ段組みから選べます。`heading` は画面内と全画面表示の名前、`lightbox` は全画面表示の有効・無効、`loop` は画像間の循環を設定します。

### 現在位置とイベント

位置は 1 から数えます。初期位置には `current`、移動には `goTo(n)`、`next()`、`prev()` を使います。`open(n)` は指定位置で全画面表示を開き、`close()` は閉じ、`toggle()` は開閉を切り替えます。ページ内の項目を押すとその項目で開きます。

位置の変更は `change`、開閉は `sf-gallery-opened` と `sf-gallery-closed` で通知されます。いずれもバブリングし、`event.detail` に `current` と `total` を含みます。`change` には変更前の `previous` と変更元の `from`（`inline`、`lightbox`、`api`）も入ります。

:::example {id="components/gallery/counter" label="資料の件数と現在位置" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

位置の変更にはギャラリー自身の API を使ってください。旧版の `getInlineSlider()`、`getLightboxSlider()`、`getModal()` はこの版では `null` を返します。

### ギャラリー要素を置かずに開く

スクリプトの `SF.Gallery` は `<sf-gallery>` を置かないページでも使えます。ギャラリーのコードを読み込んでから、画像、動画、PDF の一覧を渡してください。

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: 'フロア平面図', caption: '2 階'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: '契約書.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

次の例ではクリックしたファイルから閲覧を始め、閉じると元のリンクにフォーカスを戻します。

:::example {id="components/gallery/viewer" label="ファイル一覧から閲覧" preview=sandbox}
:::

`SF.Gallery.view(items, options)` はビューアーを開き（既に開いている場合は内容を更新し）、`{close(), goTo(n), next(), prev(), current, total, open}` を返します。`SF.Gallery.close()` で閉じ、`SF.Gallery.current` と `SF.Gallery.open` で状態を取得します。項目は URL または `{src, type, alt, caption, name, meta, download, open}` です。`type` は `image`、`video`、`pdf`。省略時は URL から判定します。動画と PDF の表示にはブラウザー標準のプレーヤーとビューアーを使います。`start` は 1 始まりの番号、`opener` は閉じた後のフォーカス先、`label` は名前、`counter` は `slash`（3 / 12）と `words`（全 12 件中 3 件目）から選択します。`loop`、`zoom`、`onChange`、`onClose` も指定できます。[ファイルのプレビュー](/ja/smart/content/file-preview/)も同じビューアーを使います。

## アクセシビリティ

- ギャラリーの内容を表す `heading` を指定します。この名前は全画面表示のダイアログにも使われます。
- 全画面で開ける項目にはボタンとして `Tab` で移動し、`Enter` またはスペースで開けます。名前に使われる画像の `alt` やカードのキャプションには具体的な内容を書いてください。
- 全画面表示中はフォーカスが内部にとどまり、`Escape` で閉じられます。前後の操作にはそれぞれアクセシブルな名前が付きます。
- リンクをグループ化する場合は画像だけでなく、キーボードで操作できるリンクに属性を付けます。
- システムで動きを減らす設定が有効な場合は、アニメーションを使わずに表示を切り替えます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `layout` | 文字列 | `grid` | `grid`, `thumbnails`, `masonry` | 表示形式。`grid` はタイル状のグリッドです。`thumbnails` はメイン画像を枠に収め、下にサムネイルと現在位置（例：3 / 12）を表示します。`masonry` は画像を切り抜かず、順番に最も短い列に置きます。最低 2 列で、読み上げ順と Tab 順は左から右、上から下です。対応ブラウザーでは CSS の `display: grid-lanes`、それ以外では画像の縦横比で配置します。寸法を指定すると、読み込み前に正方形の仮スペースが生じるのを防げます。横スクロールの画像列には sf-slider を使います。 |
| `loading` | 真偽値 | 偽 | — | 最初の読み込み中。空のギャラリーの代わりに sf-empty-state processing inline、スピナーと「写真を読み込んでいます」（`loading-text`）を表示し、`aria-busy` を付けます。スロット `slide` の画像と `load-failed` で終了します。sf.data のデータソース（`data-sf-source`）は自動で設定します。`inline false` のギャラリーはページに何も描画しないため、読み込み表示もエラーも見えません。 |
| `tile-size` | 文字列 | `m` | `s`, `m`, `l` | 最小のタイル幅は `s` が 6rem（96 px）、`m` が 10rem（160 px）、`l` が 15rem（240 px）。幅に収まる列数で並べ、最小列数は順に 3、2、1（masonry は最低 2）です。モバイルでもグリッドを保ちます。間隔は `--sf-space-1/3`（通常 8 px、コンパクト密度で 4 px）です。 |
| `ratio` | 文字列 | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | タイルの縦横比。固定比では画像の `object-position`（画像入力の焦点 `{x, y}`）を基準に切り抜きます。`auto` は元の縦横比を保ちます。`thumbnails` ではメイン枠の比率になり、省略時は 4:3。画像全体を枠に収めます。 |
| `caption` | 文字列 | `viewer` | `viewer`, `under` | キャプションの位置。`viewer` は全画面表示で画像の下にだけ表示します。`under` は各タイルの下にも小さめの控えめなテキストで全文を表示し、作品集やニュースに適しています。`figure` の `figcaption`、または子要素の `data-caption`、`title` を使います。 |
| `selection` | 文字列 | `none` | `none`, `many` | メディア一覧で複数選択するには `many` を指定します。タイルの行頭側の隅にチェックボックスが付き、ホバー時、フォーカス時、1 件以上の選択中に表示されます。選択中はタイルを押して切り替え、Shift で範囲選択、モバイルは長押しで開始します。グリッド上に件数、ページ側の操作（`actions` スロット）、選択解除を表示します。Escape でも解除できます。結果は `selected` と選択イベントで取得します。 |
| `heading` | 文字列 | — | — | グリッド、サムネイル、全画面表示に使うアクセシブルな名前。既定名はページの言語に従います（英語は Gallery）。 |
| `inline` | 真偽値 | 真 | — | ページ内に画像を表示します。無効にするとインラインの画像は表示されず、`open()` で開いたときだけ閲覧できます。 |
| `lightbox` | 真偽値 | 真 | — | 画像を押して全画面で開けるようにします。無効時は画像タイルのみを表示します。 |
| `loop` | 真偽値 | 偽 | — | 全画面表示や `next()`、`prev()` で両端を越えたときに循環します。 |
| `open` | 真偽値 | 偽 | — | 全画面表示を開いている状態。設定すると現在の画像で開き、外すと閉じます。 |
| `current` | 整数 | `1` | 1 以上 | 現在の画像番号（1 始まり）。サムネイル表示と全画面表示で共有し、操作のたびに 1 から全件数の範囲で更新されます。 |
| `selected` | リスト | `[]` | — | `selection="many"` で選択した画像の番号（1 始まり）を順番に格納します。配列、または属性にカンマ・空白区切りの数値を指定して、ページ側からも選択できます。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `open(args?: object\|number)` | オブジェクト | 番号を指定した場合はその画像へ移り、open 属性を立てて全画面表示を開きます。番号は 1 始まりで、処理結果を返します。 |
| `close()` | オブジェクト | 全画面表示を閉じて open 属性を外し、最後に表示した画像のタイルにフォーカスを戻します。処理結果を返します。 |
| `toggle(args?: object\|number)` | オブジェクト | 開いていれば close()、閉じていれば open(index) を呼び、結果を返します。 |
| `goTo(args: object\|number)` | オブジェクト | 1 始まりの番号で画像へ移動します。番号を範囲内に収めて current と全画面表示に反映し、位置が変わったときに change を発行します。処理結果を返します。 |
| `next()` | オブジェクト | goTo(current + 1) に相当します。loop が無効なら末尾で止まり、結果を返します。 |
| `prev()` | オブジェクト | goTo(current - 1) に相当します。loop が無効なら先頭で止まり、結果を返します。 |
| `clearSelection()` | オブジェクト | 複数選択を解除し、選択イベントを発行して結果を返します。 |
| `loadFailed(args: object)` | オブジェクト | 最初の読み込みに失敗し、表示するものがない場合。空のギャラリーの代わりに sf-list と同じエラー（sf-empty-state）を表示します。`error`：データソースが利用できない。「写真を読み込めませんでした」と、`retry` を送る「再試行」。`no-access`：アクセス権がない。`refused`：ホストのメッセージ（`text`）、押す操作はありません。スロット `slide` の画像で消えます。sf.data のデータソース（`data-sf-source`）は自動で呼び出します。 |

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | 現在位置が変わったとき。 |
| `sf-gallery-opened` | `{ current: number, total: number }` | 全画面表示を開いたとき。 |
| `sf-gallery-closed` | `{ current: number, total: number }` | 全画面表示を閉じたとき。 |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | 選択項目が変わったとき。 |
| `sf-gallery-retry` | 空のオブジェクト | エラー表示の「再試行」（`load-failed error`、辞書 §5、`retry`）。コンポーネントは読み込み表示を出し、ホストが同じリクエストを繰り返します（sf.data のデータソースは自動で行います）。イベントをキャンセルするとエラーのままになります。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-gallery>`、契約 `smart.gallery`、バージョン `1.6.0` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力すると、読み込み中はブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 一覧として読み上げられます。見出しまたは aria-label を指定してください。Tab、Enter、スペース、左右矢印、Home、End、Escape で操作できます。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## 関連項目

- [コンテンツスライダー](/ja/smart/content/slider/) — 全画面表示を使わずに資料を順送りする場合。
- [モーダル](/ja/smart/overlays/modal/) — ダイアログに内容を表示する場合。
