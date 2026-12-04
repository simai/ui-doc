---
title: "メールのプロパティパネル"
description: "アプリのデータから、操作付きの見出し、パンくず、タブ、セクション、メール編集用の入力欄を構成します。"
---

# メールのプロパティパネル

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

属性パネルは、編集者の右の列で、誰かが選択したブロックを設定します: アクションのタイトル、コース、タブ、セクション、および編集者のフィールドのすべての種類です。 この形式はデータから描かれています. パネル `<sf-mail-inspector>` は、手紙、ストレージ、アドレスのルールを知らず、何も確認しません: アプリケーションは、すべての人間の言語 - 意味、エラー、ヒント、および各フィールドの記入 - を聞き、誰かが行ったことを聞き、フォームを返します。

**`mail` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Mail](/ja/sets/mail/)（リポジトリ `simai/ui-mail`、npm `@simai-studio/mail`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。セットのリリースに含まれるコンポーネントのバージョンは [メール](/ja/sets/mail/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/mail-inspector/overview" label="ボタン:すべての種類のフィールド"}
:::

## マークアップ

マークアップには、タグと属性のみが含まれており、データは、人間が理解できる形式でスクリプトによって伝達されます。

## バリエーション

### メールのタブと最初のタブの入力欄

:::example {id="smart-components/mail-inspector/letter" label="メールのタブと最初のタブの入力欄"}
:::

### リスト項目のパスと親階層

:::example {id="smart-components/mail-inspector/item" label="リスト項目のパスと親階層"}
:::

## 動作

### データ

```js
panel.setAttribute('heading', 'ボタン');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // どんな形で: id ブロック
panel.headActions = ['duplicate', 'delete']; // または ['replace'] 帽子と地下室
panel.levels = [{text: 'ボタン'}, {text: '拡張'}];
panel.notice = {text: '配信理由と配信停止リンクはメール設定で指定します.', action: '手紙のパラメーターを開く'};
panel.sections = [
  {key: 'button:content', title: 'コンテンツ', fields: [
    {kind: 'text', path: '/text', label: 'テキスト', value: '詳細', required: true},
    {kind: 'link', path: '/url', label: 'リンク', value: 'htt', placeholder: 'https://', error: 'アドレスが必要 https://'},
  ]},
  {key: 'button:look', title: 'デザイン', fields: [
    {kind: 'select', path: '/tone', label: 'トン', value: '', options: [{value: '', text: '— ノー —'}, {value: 'accent', text: '強調'}]},
  ]},
];
```

道 `path` - フィールドのアドレス、そのイベントが運ばれ、その要素は理解されません。

### フィールド

一般: `kind`、 `path`、 `label`、 `value`、 `error`、 `hint`、 `placeholder`、 `required`、 `disabled`。

| `kind` | 何が | 自分の |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode`, `inheritedValue`, `ariaLabel` |
| `multiline` | `sf-input-textarea`二行から十二行まで伸びる。 | `inheritedValue`, `ariaLabel` |
| `link` | `sf-input` アドレス | どのように、U `text` |
| `number` | `sf-input` デジタルキーボード | どのように、U `text`; `inputmode: 'decimal'` 価格について |
| `select` | `sf-dropdown` | `options: [{value, text}]`; `value: ''` - 「何もない」の選択 |
| `switch` | `sf-switch` | `value` 論理的 |
| `group` | 名前の下のフィールド、価格など | `rows: [[フィールド、フィールド], [フィールド]]`二つに一つは二つに一つである。 |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` あるいは `null`, `accept`, `emptyText`, `ariaLabel`, `choices: [{value, text}]`, `chooseLabel`, `choosePlaceholder` |
| `items` | リスト へ `sf-sortable` | `items: [{label, problem, fields}]`, `open`, `min`, `max` |

`hint` — このテキストは、ブランドの情報を読み取るためのものです。空白のフィールドにブランド情報を入力することで、ユーザーは画面を通してブランドの情報を理解できます。空白のフィールドにブランド情報を入力すると、`inheritedValue`となります。

### 入力中のテキスト

要素の重要性は確認されません: `change` ホストが受け入れられなかった場合、このフィールドに送信します。 `error`地は、人間が得たものを保管する。 `error` 削除されない. リリースは、人が印刷するフィールドに触れない:焦点とコースは位置に残り、焦点を保持するフィールドは全く記録されません. 人がエラーなしでフィールドを去ると、フィールドはホストの価値を表示します。 `value` 必要ありません: ホストは、生きている形状よりも長く黒を保管します(別のブロックと逆)は、それを送信します。 `value` 共に、 `error`.

`form-key` 形状が変わると、形状が再描かれ、以前の形状が失われてしまいますので、フィールドは `/title` ひとつのブロックが他のブロックには届かない。

### セクション

1 セクションは単なるフィールドであり、タイトルなしです。 いくつかの開示には、タイプの状態があります: 要素はそれを自分で作り、 `toggle`を報告し、 `closedSections`に閉じたリストを保持します。 メモリはセクションのキーにありますので、 `button:look`のようなキーはすべてのボタンの閉鎖を覚えています。

### ホストのタブとパネル

`tabs: [{id, label, slot}]`、表示 - `tab`; 選択者 要素は `tab` に記録し、イベントを報告し、ホストは別の名称を示すことができます. `slot` なしの投稿は形式(`sections`)を示します. `slot` からの投稿はホストパネルを示します: 投稿のコンテンツ「ブランド」、「図」と「バージョン」は、この要素のフィールドではなく、編集者のパネルです。

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

新しいパネルは、 `panel.setSlot('brand', node)` を通じて交付されます。

### パンくずと Escape キー

`levels` - 道の上から下へ、最後のレベル - 人間が今どこに. 二つのレベル以上が道で描かれます; 一つは描かれていない、彼にはタイトルを持っています. 形式の脱出は、レベルを上に要求します: レベル1 `index`は `-1`に等しい、「描かれたものの上に」(ブロックから - 文字のパラメータまで)。 レベルなしでは、脱出は処理されません. オープンリスト、メニュー、ウィンドウ、およびスイッチは、自分自身の脱出を取ります。

### 画像

このフィールドは何も表示しません。 `attach` のホストがファイルを保存し、保存した `value` を送信します。もしファイルが適切でない場合、以前の `value` と `error` が表示され、フィールドは元の画像に戻ります。必須の画像は削除できません。フィールドにはボタンがあり、要素は画像を表示し、その理由を説明します。また、不適切な形式の要素も、自身で説明します。 `choices` からの選択は、 `change` の値になります。

### イベント

| イベント | いつ | `detail` |
|:---|:---|:---|
| `change` | フィールド; `typed` - キーボードから収集されます. 母の名前は、元素自体に送信されます; 独自の `input`と `change`のフィールドは外に出ない | `{path, value, typed}` |
| `sf-mail-inspector-attach` | ファイルが選択または画像に投げ込まれた | `{path, files}` |
| `sf-mail-inspector-detach` | 非必須画像から「削除」 | `{path}` |
| `sf-mail-inspector-toggle` | セクション開かれたり閉じたり | `{key, open}` |
| `sf-mail-inspector-level` | 途中で、逃げる。 | `{index}` |
| `sf-mail-inspector-tab` | 選ばれた寄付 | `{id}` |
| `sf-mail-inspector-notice-action` | メッセージボタン | `{}` |
| `sf-mail-inspector-duplicate` | タイトルで「ダブル」 | `{}` |
| `sf-mail-inspector-delete` | タイトルから「取り除く」 | `{}` |
| `sf-mail-inspector-replace` | 「変更」のタイトル | `{}` |
| `sf-mail-inspector-item-toggle` | オリジナルタイトル: ホストが返信 `open` | `{path, index, open}` |
| `sf-mail-inspector-item-add` | 「要素を追加する」 | `{path}` |
| `sf-mail-inspector-item-move` | トップ > 射撃・アルト+射撃 | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | ダブルを下げる。 | `{path, index}` |
| `sf-mail-inspector-item-delete` | 「下」を下げる。 | `{path, index}` |

### 操作

| アクション | 何をしているのか。 | 答え |
|:---|:---|:---|
| `duplicate`, `delete`, `replace` | タイトルのボタンとして | `applied`; `refused unknown` |
| `level-up` | 逃げるように | `applied`; `refused top` |
| `go-to-level {index}` | 途中で押すように | `applied`; `refused unknown` |
| `open-tab {id}` | 寄付を求める | `applied`; `refused unknown` |
| `toggle-section {key}` | タイトルとしてのセクション | `applied`; `refused unknown` |
| `item-toggle {path, index}` | 要素の発見として | `applied`; `refused unknown` |
| `item-add {path}` | 「エレメントを追加する」方法 | `applied`; `refused unknown`, `full` |
| `item-move {path, index, to}`または `{path, index, by}` | 引っ越すよう求める。 | `applied`; `refused unknown`, `unchanged` |
| `item-duplicate {path, index}` | コピーを求める | `applied`; `refused unknown`, `full` |
| `item-delete {path, index}` | 削除を求める | `applied`; `refused unknown`, `least` |
| `focus-item {path, index}` | 要素を否定した後に焦点を当てます。 | `applied`; `refused unknown` |

## アクセシビリティ

Enterキーとスペースキーで要素を開き、Altキーと矢印キーで位置を表示します（状態バーに表示）。Shift+F10で…を開きます。要素に対する操作を行った後、リストの焦点は変更された要素に移動します（ホストからリストが返された場合）。…には「要素に対する操作： &lt;名前&gt;」という名前です。そのため、2つの要素は異なるように表示されます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 指定できる値 | 説明 |
|:---|:---|:---|:---|:---|
| `heading` | 文字列 | 空文字列 | — | 編集されているものは、人間の言語:パネルのタイトル。 |
| `heading-icon` | 文字列 | 空文字列 | — | タイトルの前のアイコン。 |
| `form-key` | 文字列 | 空文字列 | — | これは、ブロックIDなどの形式のものです。それが変わると、その形式で図が再描画され、以前に入力されたテキストは消えます。 |
| `tab` | 文字列 | 空文字列 | — | タブはIDで表示され、空白は最初のタブです。 |
| `levels` | オブジェクトの配列 | `[]` | — | 上から下へ向かう道：[{text}]、現在の人がいる場所が最後のレベル。道には複数の経路が描画される。経路には一つは描画されないが、Escapeは、その上に位置するものを要求する。 |
| `head-actions` | リスト | `[]` | — | タイトルに関連する操作、以下の順序で：複製、削除、置換のいずれか。 |
| `notice` | 対象 | `{}` | — | 指定された見出しの行: {text, action}. {action} の場合、この名前のボタンがあり、notice-action を送信します。 |
| `tabs` | オブジェクトの配列 | `[]` | — | タブ: {id, ラベル, スロット}. 特定のスロットに関連するタブは、そのスロットに対応するアプリケーションのパネルを表示します。それがない場合、フォーム（セクション）を表示します。タブがない場合、フォームは空になります。 |
| `sections` | オブジェクトの配列 | `[]` | — | 形式：{キー、タイトル、フィールド}。あるフィールドは、個別に表示する必要がなく、その内容が自動的に表示されます。フィールドは、{種類、パス、ラベル、値、エラー、ヒント、プレースホルダー、必須、無効…}; 各種類は x-registry.contracts.field で定義されています。 |
| `closed-sections` | リスト | `[]` | — | 閉鎖されたセクションのキー。この要素はリストを自動的に更新します。より長く記憶するアプリケーションは、そのキーを返します。2つの形式で共通のキーは、両方で記憶されます。 |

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
| `duplicate()` | 対象 | 同じ「複製」の意味ですが、もしこの動作が提案されない場合は、不明なものを拒否します。 |
| `delete()` | 対象 | 同様の「削除」機能ですが、もしこの機能が他の操作を提案しない場合は、拒否します。 |
| `replace()` | 対象 | 同じ「…を変更」という機能ですが、もしこの機能が頭の動作を提案しない場合は、拒否します。 |
| `levelUp()` | 対象 | レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レベルがなく、レ |
| `goToLevel(args: object)` | 対象 | 途中を押すと、拒否されない。 |
| `openTab(args: object)` | 対象 | タブを要求し、キー入力時に送信する。アプリケーションがそれを返します。 |
| `toggleSection(args: object)` | 対象 | タイトルとしてセクションを開くか閉じる; refused unknown. |
| `itemToggle(args: object)` | 対象 | 原題:Refused Unknown |
| `itemAdd(args: object)` | 対象 | 同じ「追加要素」; refused unknown, full. |
| `itemMove(args: object)` | 対象 | 要素を別の場所に移動したり、数ステップ移動するように指示する。 (元の指示は不明で、変更なし。) |
| `itemDuplicate(args: object)` | 対象 | タイトルは「Refused Unknown, Full」です。 |
| `itemDelete(args: object)` | 対象 | ちなみに、この「拒否」は、少なくとも未知の「拒否」です。 |
| `focusItem(args: object)` | 対象 | 描画後に、特定の要素に焦点を当てる; パスが不明な場合、無効。 |

### イベント

これらのイベントは、個々の要素に直接現れ、表面化します。基本要素における動詞は、[一般辞書](/ja/guide/smart-components/names/)を参照。基本要素の一般的なイベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章に記載されています。

| イベント | `detail` | 来るとき |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | このフィールドでは、 {path, value, typed} の意味があります。 |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | このフィールドにこれらのファイルを保存する: {path, files}. |
| `sf-mail-inspector-detach` | `{ path: string }` | このフィールドの画像を削除する: {path}. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | このセクションは現在開かれているか閉じられているか: {key, open}。 |
| `sf-mail-inspector-level` | `{ index: number }` | このレベルへの移動: {index}。 |
| `sf-mail-inspector-tab` | `{ id: any }` | この項目を選択しました: {id}. |
| `sf-mail-inspector-notice-action` | 空のオブジェクト | メッセージボタンを押す。 |
| `sf-mail-inspector-duplicate` | 空のオブジェクト | 編集されているもののコピーを作成します。 |
| `sf-mail-inspector-delete` | 空のオブジェクト | 編集されているものを削除する。 |
| `sf-mail-inspector-replace` | 空のオブジェクト | 編集されるものと別の方法を求めている。 |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | この項目を開くか閉じる: {path, index, open}。 |
| `sf-mail-inspector-item-add` | `{ path: string }` | このリストにエレメントを追加する: {path}. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | リスト内でエレメントを移動する {path, from, to}. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | この項目をコピーする: {path, index}。 |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | この項目を削除する: {path, index}。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-mail-inspector>`、契約 `smart.mail-inspector` バージョン `1.1.5` |
| 供給 | パッケージ `mail`(`SF_BOOT_CONFIG.packages.mail`) |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試用版：今後のバージョンで変更される可能性があります。アプリと、ポートを通じて接続された場合のみ動作します。 |
| アクセシビリティ | 要素の役割 `form`; 構成要素の名前は、自身で決定されます。キーボードからの入力: `Tab`, `Esc`, `Enter`, `Space`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Shift+F10`. |
| ソース | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| クラスのルール | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
