---
title: "ページエディター"
description: "テキストとレイアウトを一つの文書で編集するブロックエディターです。編集モードの切り替えを使わず、対象の階層を選んで操作します。"
---

# ページエディター

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

`<sf-editor>` - SIMAIページのブロックの単一編集者: スケールとテキスト - 1 ドキュメントと 1 編集者. モードはありません、深さがあります: テキストの点数 - 印刷、 隣の点数 - ブロックの選択、 `Esc` - レベル上、 `Enter` - 下。

この要素は何も保存しません。変更を加えれば、`change`という新しいドキュメントと共に送信し、ホストは保持します。新しいページは`<sf-editor>`で作成します。レイアウト、テキスト、以前の編集者のドキュメントをまとめて開くことができます。[コンテンツ編集](/ja/pro/editor/editor-content/)。`<sf-editor>`は、[`editor`](/ja/sets/editor/)のセットを提供します。編集者のカタログ用のブロックは、[カスタムブロック](/ja/sets/editor/blocks/)のページで記述されます。

## 使用例

テキストをクリックして入力するか、近くをクリックしてブロックを選択してください。 `Esc` は1ページ上に移動します。 変更ごとに、ログに `change` が表示されます：ドキュメントはページを保存します。

:::example {id="smart-components/editor/overview" label="エディターで開いた「配送と支払い」ページ" preview=sandbox log="change" log_console=true log_open=false}
:::

## データ

```js
editor.document = doc;           // Composition Document, プロフィール ui-layout
editor.types = [cardsType];      // ホストブロックの種類
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // サイトのブロック デザイナー
editor.words = {ru: {...}, en: {...}};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: '会社', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

ウェブサイトのテンプレートページ – `layout.regions`、領域：`banner`、`main`、`contentinfo`。 ヘッダーとフッターはテンプレートです。 変更するには、「テンプレートを変更」ボタン (`edit-template`) を使用します。 `change` で `scope: 'template'` – 全ページのヘッダーまたはフッターの変更。

## ホストのパネルとスロット

上記の行には、「キャンセルと再試行」、「中央に表示される画面切り替え」、「アイコン付きのボタンで、ヘルプと結果」が記載されています。ホストからテーマが送信された場合のみ、「テーマ」のボタンは、この行に表示されます（`theme`）。この例ではテーマが送信されていないため、ボタンは表示されません。ホストから、「ページリストの切り替え」、「言語」などの要素が、この行の空きスペース（スロット）を通じて設定されます。ホストからは、2番目の行は存在しません。

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="ページ"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="言語"></sf-dropdown>
</sf-editor>
```

- `start` 順番の開始時、キャンセル前、または繰り返し。
- `actions` 最終回、結果、テーマの前で、
- `page` - 右のパネルにページの設定を表示し、ブロックを選択するまで(参照 [ページ設定](#ページ設定))

最初に要素が接続される際に、その要素の関連する要素を収集します（`sf-header-page`を参照）。その後、追加された要素は`setSlot(name, element)`を通じて設定されます。要素のサイズは`1/2`で指定されます。

ページタイトルと、その下の説明文は、ホストが設定 `heading` と `caption` を送信します。これらの設定は、行の先頭にあります。

```html
<sf-editor heading="トップページ" caption="サイトページ · 下書き"></sf-editor>
```

「テンプレートを変更する」は、タグなしで隣に静かなテキストリンクです。

左側に図書館があり、SIMAI Framework の各セクションには、ブロック数を示すアイコンと数字、お気に入り（現在空）、および最近アクセスしたものが表示されます。セクションは、場所で開き、「戻る」ボタンでアクセスできます。各ブロックには、木材の画像が掲載されたカード形式のオプションが表示されます。「お気に入り」の星マークは、ブロックのボタンで切り替え可能です。オンになると、細い枠で囲まれた、柔らかい背景の上に表示されます。

ページは、落ち着いた背景に影のある一枚の用紙です。選択されたブロックは囲まれており、その上に浮動するパネルが表示されます：移動、鉛筆、上、下、コピー、「もっと」。右側のパネルには、ブロックのアイコン、名前、およびブロックのセクション、 「設定」、「JSON」、「HTML」のタブ、 「コンテンツ」、「位置」、「その他」のグループ内のフィールド、それぞれのフィールドには、値の起源点、「リセット」と、SIMAI Frameworkの小さなモノスペースフォントで表示されます。「リセット」は、ブロックがオプションで挿入された場合、オプション、テーマ、およびタイプで元の値を返します。サイトブロックのインスタンスには、コンストラクタで設定されたパラメータのみが表示され、「追加クラス」は表示されません。

## ページ設定

現在、まだどのブロックが選択されていない場合、右側のパネルには、ホストから `pageSettings` (属性 `page-settings`) として渡された、または `page` の場所にマークされた、ページ自体の設定が表示されます。

```js
editor.pageSettings = {
  name: 'トップページ', address: '/', status: '下書き · 変更は公開されていない。',
  template: {value: 'main', options: [{value: 'main', text: '主な:帽子と地下室'}, {value: 'none', text: '帽子も地下室もない。'}]},
  theme: {label: '普通の', settings_url: '/admin/site'},
  publish: {note: 'ページが公開されるまで、訪問者は以前のバージョンを表示します。.'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

すべてのキーは必須ではありません: 何がありません、それはパネルにありません. リストを含むテンプレート `options` - 出るリスト、それなしに - 名前だけです. テーマは名前とその設定へのリンクです. 編集者は何も保存しません: 名前の変更、アドレスまたはテンプレートは `sf-editor-page-change`から `{key, value}`(`key` - `name`、 `address`または `template`)、 クリック「公開」または「歴史」 - イベント `sf-editor-page-action`から `{action}`(`publish`または `history`)。 ホストは変更を保存し、 `pageSettings`を再度設定します. 設定なしで、コンテンツなしで `page`の場所でパネルは短いサンプルを表示します。

```html
<sf-editor>
  <div slot="page">…ページの設定…</div>
</sf-editor>
```

## 権限とテーマ

ホストから権限が与えられます。エディター内の役割切り替え機能がないため。 `layout: false` — 著者はテキスト領域内でのみ記述します (`layout.area`)、それ以外の部分は制限され、説明とロック機能が適用されます。 `reasons` は、ロックの説明をホストの指示に置き換えます。

このテーマは、デフォルトで、意味の1つの起源レベルを示します。その属性は、描かれたページに設定されます。 `settings_url` は、テーマを変更する場所へ誘導します。

## 挿入、移動、カラム

一つ目のカタログは、ブロック間の「+」、空白行、そして左側のライブラリからドラッグ＆ドロップまたはクリックで開くことができます。「+」と「/」は、ライブラリと同じリストのセクションを表示します。「+」と「/」で検索されたセクションは、その場所に表示されます。「戻る」（または検索フィールド内の`←`と`Backspace`）は、検索で見つかったセクションに戻ります。「/」をテキスト内で入力すると、すぐに「テキスト」セクションが開きます。`catalogue.also_in`（例えば、ボタン）は、自身のセクションと、リスト全体で表示されます。検索では、一度だけ表示されます。適合するものがなく、空のセクションは非表示になります。

選択されたブロックを、ハンドルから線移動機能（Alt+↑↓）と、入力中に（Alt+Shift+↑↓）で移動します。選択したブロックの隣のブロックの端に移動することで、スペースを列に分割できます。「列に分割」は、ハンドルのメニューとパネルにあります。

## パラメーターとデータ

右側のパネルは、各項目の発生元（タイプ、テーマ、バリエーション、ブロック、画面）を表示します。画面切り替え（コンピューター、タブレット、携帯電話）は、どの画面に値を設定するかを決め、その画面上のページを表示します。 「データ」タブは、ブロックとホストのソースをポートを通じて関連付けます。具体的には、ソース、フィールドのマッピング、数、空白時のテキスト、プレビューの状態（データ、空白、エラー、読み込み）と、同じセクションのブロックとの関連を示します。ブロック自体は何も読み込みません。

## ブロックビルダー

「自分のブロックを作成する」または「サイトのブロックを作成する」は、デザイナーが開きます:ブロックは同じ部分から収集され、著者に選択されたパラメーターが開かれ、ブロックはサイトのブロックとして保存されます(`sf-editor-block-save`)。サイトのブロックの変更は新しいバージョンで保存され、ページにすべてのコピーを移動します(`upgradeComposed`)、テキストと著者の意味を保存します。

## 結果

「結果」は、ページをJSONとして、クラスでHTMLがどのように使用され、テキストフィールドのマークダウンとして表示します。 `output`.

## キー操作

指定された組み合わせは、[キー](/ja/components/content/kbd/#テキスト内の組み合わせ) の `data-sf-shortcut` 属性と同様に記述されます：`mod` は Mac で `⌘`、その他のシステムでは `Ctrl`、`alt` は Mac で `⌥`、その他のシステムでは `Alt` となります。エディタは両方の記述を理解します。

| 対象 | キー | 操作 |
|:---|:---|:---|
| ページ | `enter` / `escape` | 選択を一つ下の階層／上の階層へ移す |
| ページ | `up`, `down` | 前後のブロックを選択する |
| ページ | `alt+up`, `alt+down` | ブロックを上下に移動する |
| ページ | `backspace` または `delete`、`mod+d` | ブロックを削除する／複製する |
| テキスト | `enter`、先頭で `backspace` | ブロックを分割する／前のブロックと結合する |
| テキスト | `/` | カタログを開く |
| テキスト | `alt+shift+up`, `alt+shift+down` | テキスト入力を続けたままブロックを上下に移動する |
| すべて | `mod+z`, `mod+shift+z` | テキストと構造の共通履歴で操作を取り消す／やり直す |

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `editor` 放出 `editor-bf638d73f3ea` フレームワークの発行について `ui-da57c86bfa12` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-editor>` |
| 名称 | SIMAI の単一ページブロックエディタ：テキストとレイアウトを 1 つのドキュメントで、詳細な編集機能。テキストにクリックすると印刷、近くのクリックでブロックを選択、Esc で上、Enter で下。 「テキスト」と「ブロック」、「グループ」、「画像付きのバリエーション」、「検索」、「お気に入り」、「最近使用した項目」の 1 つのカテゴリが、ブロック間の「+」、テキストとライブラリ内の「/」、およびパラメータパネルから各値の出所（タイプ、テーマ、バリエーション、ブロック、画面）を設定することで、ブロックを「+」でブロック間の移動、または Alt + 矢印で、ブロックの近くにあるリセットでブロックを列に分割します。このエディタは、ウェブサイトのブロックを作成および変更します。サイトのテンプレートは、別の明確な編集です。権限とテーマはアプリケーションから取得されます。単一の取り消し履歴。結果は JSON、HTML、および Markdown です。 |
| 契約 | `smart.editor`、バージョン `1.6.3` |
| 供給 | パッケージ `editor`(`SF_BOOT_CONFIG.packages.editor`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |

### 属性

- `template` - `string`、前提に `default`. ネイジングのサンプルの名前; `default` - 内蔵。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- `screen` — `string`。 デフォルトは `desktop` で、値は `desktop`、 `tablet`、 `phone`。 ページが描画され、値が設定される画面： デスクトップ (lg)、タブレット (md)、スマートフォン (xs)。
- `readonly` — `boolean`、既定値は `false`。読み取り専用でページを開きます。ライブラリ、挿入、移動、削除、パラメーター設定、アップロード、保存は使用できません。選択、構造表示、画面幅の切り替え、結果の表示は利用できます。文書ポートが `rights.save: false` を返すか、現在の言語が `rights.languages` に含まれない場合も、自動的に読み取り専用になります。
- `preferences-key` — `string`、既定値は空。お気に入りと最近使用したブロックを SF.Preferences の sf-editor/&lt;key&gt; に保存します。空の場合は現在のセッションだけ保持します。
- `heading` — `string`、デフォルトでは空です。編集するページのタイトルは、上部の行の先頭に記載されます（アプリケーション内のページ名）。
- `caption` — `string`、デフォルトでは空。 「ページまたはその状態に関する短い文字列」（アプリケーションの用語）。
- `label` - `string`. 利用可能なページ名
- `document` — `object`、デフォルトでは `null`。 ページ：プロフィール用コンポジションドキュメント ui-layout (layout.page または layout.regions で、バナー、メイン、コンテンツ情報といった領域を持つページ、サイトテンプレートのページ)。 新しいドキュメントは新しい編集を開始します。 編集者が変更に送信したドキュメントは、認識され、保存されます。
- `types` – `array`、デフォルトでは `[]`。 アプリのブロックタイプは、SIMAI Framework のブロックタイプと一緒に表示されます。それらの描画処理は、描画処理の領域に配置されます。
- `renderers` — `object`、デフォルトでは `null`。 アプリケーションの描画タイプ：このページは、ウェブサイトが描画するのと同じように描画されます。
- `editor-manifests` — `array` は `object` から、デフォルトでは `[]` です。ブロックのタイプごとのパラメータの説明や、組み込みパラメータの置き換え: これに基づいてパラメータパネルが構築されます。
- `site-blocks` – `array`、デフォルトでは `[]` です。 構築機能から作成した、サイト固有のブロック。各ブロックの最新バージョンがカタログに掲載されています。
- `words` - `object`、前提に従って `null`. 地元のアプリケーションのブロックの単語。
- `rights` - `object`、標準 `null`. アプリケーションのデータに基づいて、人が変更することができる: 偽の配置は、著者がテキスト領域内でしか書くことを許可します; 偽のテンプレートはサイトのテンプレートを閉じます; 偽の構築者はブロックの構築者を隠しています。
- `theme` – `object`、デフォルトでは `null` と設定されます。このサイトのテーマは、デフォルトでは、その意味の発生段階の1つを指し、その属性は描画されたページに設定されます。このテーマは、編集者が変更することはありません。settings_url は、それを変更する場所へリンクします。
- `media` – `object`、デフォルトでは `null`。 ドキュメントのポートの近くにホストをロードする：画像フィールドにロードボタンが表示され、ファイルは `upload(file)` に移動し、フィールドはそれから返されたメディアへのリンクを取得します。キャンバスは `url(ref)` にメディアへのリンクを描画します。これがない場合、ロードは非表示になり、メディアへのリンクは不透明な文字列として保存されます。
- `page-settings` – `object`、デフォルトでは `null` です。 パラメータパネルが、どのブロックも選択されていない場合に、ページの固有の設定を表示します。これには、タイトルとアドレス（変更可能）、サイトのテンプレート（`options` が渡された場合、リスト）、テーマ（テーマを変更できる場所へのリンク）、公開と履歴が含まれます。エディタは何も保存しません。変更とクリックはイベントとして `page-change` と `page-action` で伝達されます。アプリケーションは設定を保存し、再設定します。`page` の場所にコンテンツがない場合、パネルは短い説明を表示します。

### メソッド

- `select(args?: object)` - 返す `object`. ブロックは押しと同じように選択します; ID なしで選択が削除されます。
- `edit(args: object)` - 返す `object`. コースをテキストブロックの端に置く。
- `insert(args: object)` - 返す `object`. ブロックのタイプ(およびバージョン)をブロックの後に追加するか、それが最初に適合する場所; 意味 - 新ブロックのID。
- `undo()` は `object` を返します。mod+Z（Apple 製品では ⌘Z、それ以外では Ctrl+Z）で直前の変更を取り消します。テキスト入力と構造の変更は同じ履歴に記録されます。
- `redo()` は `object` を返します。shift+mod+Z（Apple 製品では ⇧⌘Z、それ以外では Ctrl+Shift+Z）で取り消した変更をやり直します。
- `setParameter(args: object)` - 返す `object`. ブロックのパラメーターを指定し、画面の値が画面によって異なる場合。
- `editTemplate(args?: object)` - 返す `object`. サイトのテンプレートの直線を開始(または、偽の場合、終了): 帽子とすべてのページの下落。
- `buildBlock(args?: object)` - 返す `object`. ブロックの構築者:新しいサイトブロック、選択したブロックのブロック、またはどこでも変更するサイトブロックを開きます。
- `output(args: object)` 返す `object`ページはJSON、HTML、またはそのテキストのフレームワーククラスまたはマークダウンで表示されます。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `change` — `detail`: `{ document: object, reason: string, scope: "page" | "template" }`。 ドキュメントが変更されました：{ドキュメントの種類、変更理由、範囲}。 アタッチメントはドキュメントを保存します。 範囲テンプレートは、すべてのページの見出しまたは末尾を示します。
- `sf-editor-select` - `detail`: `{ ids: array }`. ブロックを選択: {ids}; 空っぽで、いずれも選ばれていない場合。
- `sf-editor-block-save` — `detail`: `{ manifest: object, words: object, changes: array }`。 サイトブロックを保存: {manifest, words, changes}。 manifest を site-blocks に保存してください。
- `sf-editor-page-change` - `detail`: `{ key: "name" | "address" | "template", value: string }`. ページの設定が変更されました: `{key: name | address | template, value}`. 保存して `page-settings`を再度設定します。
- `sf-editor-page-action` — `detail`: `{ action: "publish" | "history" }`。 投稿またはストーリーのボタンが押された： `{action: publish | history}`。 アプリが動作します。

### アクセシビリティ

- 役割:グループ(`group`)
- 名称:内部
- キー操作：`Tab`、`Enter`、`Escape`、`ArrowUp`、`ArrowDown`、`Alt+ArrowUp`、`Alt+ArrowDown`、`Meta+Z`。
- フォーカス：ページ全体が Tab キーの移動先一つ分です。Enter で子階層へ、Esc で親階層へ、矢印キーで隣の項目へ移動します。パネル間は Tab で移動し、変更はステータス行で読み上げます。

### 最小構成のマークアップ

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### ソース

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## 関連項目

- [コンテンツ編集](/ja/pro/editor/editor-content/) — 従来のエディターと `<sf-editor>` への移行。
- [カスタムブロック](/ja/sets/editor/blocks/) — エディターのカタログに独自ブロックを追加する方法。
- [編集者 解散](/ja/guide/layouts/editor/overview/) — エディターを構成する部品。
