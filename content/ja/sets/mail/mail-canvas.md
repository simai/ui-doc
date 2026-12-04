---
title: "メールのキャンバス"
description: "スクリプトを実行しないフレームにメールを表示します。表示幅の切り替え、注釈、ブロックの選択レイヤーに対応します。"
---

# メールのキャンバス

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

キャンバスには受信者が見る状態のメールを、スクリプトが動作しないフレーム内に表示します。上部には表示幅の切り替えと、プレビューの更新時期やメール容量に関する注記があります。メールの上にブロックの枠線、操作パネル、キーボード用のツリー（`sf-editor-overlay`）を重ねます。キャンバス `<sf-mail-canvas>` にメールやレンダラーの知識は不要です。アプリが生成済みの HTML と付随データを渡し、キャンバスは利用者の操作をイベントで返します。

**`mail` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Mail](/ja/sets/mail/)（リポジトリ `simai/ui-mail`、npm `@simai-studio/mail`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。セットのリリースに含まれるコンポーネントのバージョンは [メール](/ja/sets/mail/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/mail-canvas/overview" label="幅600ピクセルで表示したメール"}
:::

このページにある例は、ドキュメントのサンドボックス環境で動作します。埋め込みフレームは、メールのドキュメントへのアクセスがないため、ブロックとフレームの選択は表示されません。アプリケーション内では、自動的に表示されます。

## マークアップ

マークアップには、タグと属性のみが含まれており、データは、人間が理解できる形式でスクリプトによって伝達されます。

## バリエーション

### スマートフォンの幅

:::example {id="smart-components/mail-canvas/phone" label="スマートフォンの幅"}
:::

### 更新が必要なメールと容量の大きいメールの通知

:::example {id="smart-components/mail-canvas/notes" label="更新が必要なメールと容量の大きいメールの通知"}
:::

## 動作

### データ

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: 'コンピュータ 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: '電話 375', icon: 'smartphone'},
  {value: '320', label: '狭い 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: 'ヘッダー · ロゴ'},
  {id: 'b2', label: '見出し'},
];
canvas.actions = [{id: 'up', label: '上に'}, {id: 'remove', label: '削除'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| 設定 | 用途 |
|:---|:---|
| `html` | メールの HTML 文字列。プロパティに値を設定するまでは属性から読み取ります。 |
| `mark-attribute` | メール内のブロックを識別する属性名。既定は `data-block` で、その値に項目の `id` を指定します。 |
| `box-attribute` | オーバーレイで囲むブロック内の要素を示す属性。空ならブロック自体を囲みます。 |
| `paper` | フレーム内のメール本文を指すセレクター。フレームのほうが広いときは本文に影を付けます。 |
| `widths`, `width` | 幅の選択肢 `{value, label, icon, frame, icon-only, aria-label}` と選択中の幅。フレームの幅が `value` と異なる場合は `frame` に指定します。 |
| `selected` | 選択中のブロック。空なら選択なし。 |
| `stale` | プレビューの内容が古いことを知らせます。表示中の画像は維持します。 |
| `weight` | `{bytes, max}`。メールのサイズをキロバイト単位で警告します。空なら警告を表示しません。 |
| `items` | オーバーレイの対象となるメール内の項目 `{id, label, kind, parent, editable, rect}` |
| `actions` | 選択中のブロックの操作 `{id, label, icon, shortcut, disabled, tone}`。最大16件。詳しくは `sf-editor-overlay` を参照してください。 |
| `accepts` | メール上にドロップできる `sf-sortable` のグループ名を空白区切りで指定します。 |
| `overlay-target` | ホストがページ内の別の場所に配置したオーバーレイの `id` |

`widths` およびそれに関連するラベル—ホストの情報：例えば、スマートフォンではボタンがアイコンのみ (`icon-only`) で表示される場合に、それが解決する。レイヤーのラベル、メモ、および名前—これらはすべて、`lang/`における要素のページ言語での表現です。

### メールの HTML を信頼しない

フレームに許可するのは `sandbox="allow-same-origin"` だけです。メール内のスクリプトは実行できず、親ページにもアクセスできません。親ページは計測と選択表示のためにメールを読み取れます。この動作は実際の検査で確認します。メール内のマークは、その `id` が `items` に含まれる場合だけブロックと見なします。メール側がホストに未知の選択対象を渡すことはできません。

メールのスタイルはホスト側の `html` に含めます。各ブロックの背景や余白もホストが指定します。要素がフレーム内に追加するのは、ブロック上のカーソルと紙面の影を定義するスタイルシート一つだけです。ホバーや選択はオーバーレイの枠で示し、メール本来の色は変えません。ブロックを選択してもメールは再読み込みされません。

### ブロック単位でメールを更新する

新しい `html` はフレーム内の文書へ直接適用します。`mark-attribute` 属性でブロックを特定して並べ替え、変更のないブロックはそのまま残します。フレームを再読み込みしないため、ちらつきを防ぎ、スクロール位置を維持できます。並べ替えたブロックは新しい位置へ滑らかに移動します。文書全体を書き直すのは doctype、`<html>` の属性、または `<head>` が変わった場合だけです。メール内で編集中のテキストには触れません。

### 最後に正常に描画できたプレビュー

`html` が空の場合、フレームは消去しません。全体を書き直した文書の読み込み中は直前のプレビューを残し、要素に `data-sf-drawing` を設定します。`stale` は注記を表示するだけです。描画に失敗したホストは新しい `html` を渡しません。再描画や幅の切り替えでもスクロール位置を保ちます。明示的に消去するには、空の文書を文字列で渡します。

### イベント

| イベント | いつ | `detail` |
|:---|:---|:---|
| `sf-mail-canvas-select` | ブロックまたはミモの木、オバーレアの木、空の `id` - 何も選択されていない | `{ids, id}` |
| `sf-mail-canvas-hover` | 指標は別のブロックに移り、空の `id` - いかなる | `{id}` |
| `change` | 幅を変更し、元素はすでにそれを自分で適用している。 | `{value, previous}` |
| `sf-mail-canvas-apply` | パネル活動 | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | 「+」 に、または 手紙に `accepts` | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | オヴェレイの手袋でノードを移動する | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | 文書の修正;キャンセル、キャンセル時に返信 | `{id, value, previous}` |
| `sf-mail-canvas-draw` | 新しい手紙がアップロードまたは押し付けられ、フレームはまだ測定されていません。 | `{}` |

`draw` ホストは、`canvas.frameDocument`を通じてドキュメントを調整できます。フレームの高さは、その調整後に確定されます。オーバーレイのイベントは引き続き表示されます。要素のイベントを監視する必要があります。

### 操作

| アクション | 何をしているのか。 | 答え |
|:---|:---|:---|
| `select {id}` | ブロックの点のように; `id`なしで選択を削除 | `applied`; `refused unknown` |
| `set-width {value}` | ボタン 幅 | `applied`; `refused unknown`, `unchanged` |
| `reveal {id}` | ブロックを表示する ホールスト; `id`なし - 選択 | `applied`; `refused unknown`, `unchanged` |
| `refresh` | フレームを再測定し、オーバーレイを更新する、例えば、先祖の `transform`の後 | `applied` |

ゲーター: `canvas.frame` - 枠組み、 `canvas.frameDocument` - 文書、 `canvas.overlay` - オバーレイ、 `setDropFilter`、 `setMessages`、 `setInsertionTarget`および `edit`。

### オーバーレイの配置

このオーバーレイ要素は、スクロール領域の中に配置され、フレームの前に位置します。フレームとパネルは、テキストと一緒に移動します。テキストの上の領域にはパネルのためのスペースがあるため、パネルはテキストの上に、そして最初のブロックの上に配置されます。 `contain: layout` 以前の人物には邪魔しません。

オーバーレイは、他の場所でもページに配置できますが、要素の外側ではスクロールに合わせて、少し遅れて動きます。そのため、`overlay-target` は、オーバーレイが必ず要素の外側に存在する必要がある場合にのみ必要です。

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="編集者の文字の上">
  <sf-editor-overlay id="canvas-overlay" label="予測"></sf-editor-overlay>
</section>
```

と `overlay-target` オバーレイはマークにありません: 要素はホストのオバーレイのフレームに接続し、ノード、アクション、選択を送信し、そのイベントを自分のものとして送信します。 `id` ページには、コンソールに警告が表示され、次の否定時にオバーレイが表示されます。

## アクセシビリティ

Tab で幅の切り替え、続いてオーバーレイのツリーに移動します。フレームとメール内のリンクは Tab 順に含まれません。ツリーとパネルは `sf-editor-overlay` と同じキー操作に対応します。矢印、Home、End で移動し、Enter でパネルや編集を開き、Escape で戻ります。メールをクリックした後はフレーム内でも同じ操作ができます。メールの容量に関する注記はステータスとして読み上げます。フレームとレイヤーにはページの言語で名前を付けます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 指定できる値 | 説明 |
|:---|:---|:---|:---|:---|
| `html` | 文字列 | 空文字列 | — | 表示されているフレーム内の、既製のメッセージの行。空白の場合、最後の美しい画像が保持されます。 |
| `selected` | 文字列 | 空文字列 | — | ブロックが選ばれ、空っぽで、何も選ばれていない。 |
| `width` | 文字列 | 空文字列 | — | 現在の幅、値で示されます。もし値がない場合、または不明な場合は、最初の幅として扱われます。人が幅を設定すると、要素が自動的にその値を変更します。 |
| `stale` | はい / ノー | ノー | — | 画像は古くなり、画像は残る。 |
| `accepts` | 文字列 | 空文字列 | — | グループ sf-sortable、その要素は、間隔を通して手紙に投げ込むことができます(Overleyを受け入れる)。 |
| `mark-attribute` | 文字列 | `data-block` | — | 記載されたブロックを特定するための属性です。その値は、箇条書きのIDです。data-という形式の属性。 |
| `box-attribute` | 文字列 | 空文字列 | — | ブロック内のブロックの枠に付与される属性です。この枠にオーバーレイの線が引かれます。空白は、そのブロック自体を意味します。「種類名：`data-`」 |
| `paper` | 文字列 | 空文字列 | — | 手紙の紙がフレームの中に収まる場合、フレームが紙よりも大きいとき、紙が影を落とします。逆に、紙がフレーム内に収まる場合、フレームが影を落とします。 |
| `overlay-target` | 文字列 | 空文字列 | — | 別のページのアプリケーションによって設定されたオーバーレイ sf-editor-overlay。これは、親要素とは異なる場所の要素自体にオーバーレイが配置されます。(simai/ui-source#58)。 |
| `widths` | オブジェクトの配列 | `[]` | — | 提案された幅は `sf-segmented`形式: `{value, label, icon, icon-only, aria-label}`. `value` - 文字の幅; `frame` - ピクセルの幅は、 `value`とは異なります。 |
| `weight` | 対象 | `{}` | — | HTMLメールのサイズが、{bytes, max} バイトで、切り捨ての閾値に近づく場合に、どれほど重くなるか。記録がない場合。 |
| `items` | オブジェクトの配列 | `[]` | — | オーバーレイのメッセージに含まれる要素と、ブロックとして扱われる要素は以下の通りです：{id, label, kind, parent, editable, rect}。ここではidを持たないメッセージは、ブロックとして扱われません。 |
| `actions` | オブジェクトの配列 | `[]` | — | 選択したブロックのアクションパネル: 16 `{id, label, icon, shortcut, disabled, tone}`まで、オーバーレイの独自のチェック。 |

#### 全コンポーネントに共通する項目

| 属性 | 型 | 既定値 | 指定できる値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | ネイティブの名前を呼び出す。 `default` 内蔵です。 |
| `root-class` | 文字列 | 空文字列 | — | 描かれた要素のためのCSSクラス。 |
| `root-style` | 文字列 | 空文字列 | — | 絵の仕様は、例えば、 `max-width: 20rem`. |

各属性は、CamelCase で同じ名前の要素の属性と一致します: `icon-start` - `iconStart`. 属性 `template`は `templateName`と呼ばれます。

### メソッド

| 方法 | 返す | 何をしているのか。 |
|:---|:---|:---|
| `select(id: any)` | 対象 | 選択は、クリックに応じて行われます。IDが指定されていない場合、選択は解除されます。不明なブロックについては、アイテムリストから除外されます。 |
| `setWidth(value: string)` | 対象 | 幅の表示を、ボタンで切り替えます。指定されていない幅については、選択されている幅を維持します。 |
| `reveal(id: any)` | 対象 | 描画されたブロックをキャンバス上に表示しますが、IDなし—選択されたブロックです。既に見える場合は、変更しません。 |
| `refresh()` | 対象 | 変更があった場合に、フレームを再測定し、オーバーレイを更新します（元の状態に戻す）。 |

### イベント

これらのイベントは、個々の要素に直接現れ、表面化します。基本要素における動詞は、[一般辞書](/ja/guide/smart-components/names/)を参照。基本要素の一般的なイベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章に記載されています。

| イベント | `detail` | 来るとき |
|:---|:---|:---|
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | ブロックを選択: {ids, id}. 空のID - 何も選択されていません。 |
| `sf-mail-canvas-hover` | `{ id: any }` | ブロックの指標: {id}. 空のID - いかなる上にもありません。 |
| `change` | `{ value: string, previous: string }` | 次に、この幅が使用されている: {value, previous}。 |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | このブロックには、このパネルのアクションを選択します {action, scope, ids}。 |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | この場所でブロックを要求しました: {parent, slot, index, item, from, mode}。 |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | このブロックをこの場所に移動する: {ids, id, parent, position, slot}。 |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | このノードのテキストは、{id, value, previous} です。キャンセル時に、このテキストは復元されます。 |
| `sf-mail-canvas-draw` | 空のオブジェクト | 新しい手紙が、まだ測定されていない。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-mail-canvas>`、契約 `smart.mail-canvas` バージョン `1.1.10` |
| 供給 | パッケージ `mail`(`SF_BOOT_CONFIG.packages.mail`) |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試用版：今後のバージョンで変更される可能性があります。アプリと、ポートを通じて接続された場合のみ動作します。 |
| アクセシビリティ | ページ領域で読み込まれる形式です。各コンポーネントが自動的に名前を設定します。キーボードから: `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Esc`. |
| ソース | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| クラスのルール | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
