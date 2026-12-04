---
title: "メールの構造"
description: "メールの設定とブロックを表示順に並べ、新しいブロックを追加する操作を提供します。実際の文書の更新はアプリが行います。"
---

# メールの構造

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

構造は、編集者に手紙をリストで表示します:手紙のパラメーター、手紙の順序でブロックに順序を付け、ブロックを追加する方法。 構造 `<sf-mail-structure>` は、手紙を保存し、それに何も変更しません:それは、誰かが要求したものを報告し、アプリケーションは行いを実行し、返信を送信します。

**`mail` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Mail](/ja/sets/mail/)（リポジトリ `simai/ui-mail`、npm `@simai-studio/mail`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。セットのリリースに含まれるコンポーネントのバージョンは [メール](/ja/sets/mail/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/mail-structure/overview" label="見出しを選択した状態"}
:::

## マークアップ

マークアップには、タグと属性のみが含まれており、データは、人間が理解できる形式でスクリプトによって伝達されます。

## バリエーション

### メール設定を選択した状態

:::example {id="smart-components/mail-structure/settings" label="メール設定を選択した状態"}
:::

## 状態

### ブロックのないメール

:::example {id="smart-components/mail-structure/empty" label="ブロックのないメール"}
:::

## 動作

### データ

```js
structure.rows = [
  {id: 'b1', title: 'ヘッダー · ロゴ', icon: 'image', family: 'header'},
  {id: 'b2', title: '見出し', summary: '秋の送信', icon: 'title'},
  {id: 'b5', title: 'フッター · シンプル', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: '基礎'}, {value: 'text', label: 'テキスト', icon: 'notes'}];
```

`selected` 空 - 手紙のパラメーターが選択され、 `inserterItems` 線間の入力ポイントがありません。

### ヘッダーとフッター

`family`のラインは固定されます: 彼女のボールは、手袋の代わりに、それは動かない、コピーされず、削除されず、行動は `refused pinned`に合致し、状態のラインについて話します. 何も帽子の前に立ち上がらない: スイッチまたは入力がそこに向かう場合、 `index`はイベントで - 最寄りの許可された場所です。 他のブロックがない場合は、カード「最初のブロックを追加する」は、ダウンの前に立ち、別々のライン「ブロックを追加する」はありません。

### イベント

| イベント | 発生する操作 | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | 行またはメールの設定を選択。空の `id` はメールの設定、`keyboard` はキー操作による選択を表します。 | `{id, keyboard}` |
| `sf-mail-structure-move` | ドラッグ、Alt＋矢印キー、または「⋯」メニューから移動 | `{id, index}` |
| `sf-mail-structure-insert` | 行間の挿入位置を選択 | `{type, index}` |
| `sf-mail-structure-add` | 「ブロックを追加」を選択。挿入位置はホストが決めます。 | `{}` |
| `sf-mail-structure-duplicate` | 「⋯」から「複製」を選択 | `{id}` |
| `sf-mail-structure-delete` | 「⋯」から「削除」を選ぶか、Delete キーを押す | `{ids: [id], id}` |
| `sf-mail-structure-replace` | ヘッダーまたはフッターの「⋯」から別のバリエーションを選択 | `{family}` |

### 操作

| アクション | 何をしているのか。 | 答え |
|:---|:---|:---|
| `select {id}` | 線として選ぶ。 | `applied`; `refused unknown` |
| `move {id, index}`または `{id, by}` | 引っ越すよう求める。 | `applied`; `refused unknown`, `pinned`, `unchanged` |
| `insert {type, index}` | 新ブロックを求める | `applied`; `refused unknown` |
| `add` | 「ブロックを追加する」 | `applied` |
| `duplicate {id}` | コピーを求める | `applied`; `refused unknown`, `pinned` |
| `delete {id}` | 削除を求める | `applied`; `refused unknown`, `pinned` |
| `replace {id}` | 別の場所を求める。 | `applied`; `refused unknown`, `not-pinned` |

## アクセシビリティ

まずパラメータの行、次に「Tab」キーを特定の行で選択するリスト。上下左右のキーは行を移動します。Enterキーまたはスペースキーで選択、Altキーと左右キーで移動、Deleteキーで削除、Shift+F10で⋯を表示。⋯は「ブロックとの操作」という意味です。
<名称>」, 二つの行が同じで、選択した行が表示されます。
`aria-current`色だけではなく。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 指定できる値 | 説明 |
|:---|:---|:---|:---|:---|
| `selected` | 文字列 | 空文字列 | — | ブロックが選択され、空白 - 手紙のパラメータが選択されました。 |
| `rows` | オブジェクトの配列 | `[]` | — | ブロックの順番は、行ごとにブロックを記載: {id, タイトル, 概要, アイコン, 家族}. 家族は、すべてのメッセージに存在する場所（ヘッダー、フッター）を示し、移動しません。 |
| `inserter-items` | オブジェクトの配列 | `[]` | — | 挿入用の形式で、行の間に「sf-sortable: {value, label, icon, caption, keywords}」と「{type: 'heading', label}」を挿入します。挿入なしの場合は、何も挿入しません。 |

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
| `select(id: any)` | 対象 | 選択するブロックは、その文字列に基づいてパラメータを選択します。IDがないブロックについては、メールのパラメータを選択します。存在しないブロックについては、データにないブロックのパラメータは選択しません。 |
| `move(id: any, index: number, by: number)` | 対象 | ブロックをインデックスまたは「by」で指定された位置に移動させ、固定された位置の間を維持する。固定された位置が元の位置に留まる場合。 |
| `insert(type: any, index: number)` | 対象 | 提示されたオプションにない、新しいブロックを要求しています。 |
| `add()` | 対象 | ブロックを追加する方法を「ブロックを追加する」と要求します。 |
| `duplicate(id: any)` | 対象 | ブロックのコピーを要求し、場所のために - refused pinned。 |
| `delete(id: any)` | 対象 | ブロックを削除するよう求めます: Delete を送信します; 場所のために - refused pinned. |
| `replace(id: any)` | 対象 | 別のバージョンの固定場所を要求します; ブロックのために - refused not-pinned. |

### イベント

これらのイベントは、個々の要素に直接現れ、表面化します。基本要素における動詞は、[一般辞書](/ja/guide/smart-components/names/)を参照。基本要素の一般的なイベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章に記載されています。

| イベント | `detail` | 来るとき |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | このブロックを選択: {id, keyboard}. 空のID - 文字のパラメータ。 |
| `sf-mail-structure-move` | `{ id: any, index: number }` | このブロックをこの場所に移動する: {id, index}。 |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | この場所に新しいブロックを追加する: {type, index}。 |
| `sf-mail-structure-add` | 空のオブジェクト | ブロックを要求し、場所がアプリを選択します。 |
| `sf-mail-structure-duplicate` | `{ id: any }` | このブロックのコピーを作成する: {id}. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | このブロックを削除する: {ids: [id], id}。 |
| `sf-mail-structure-replace` | `{ family: any }` | 別の場所を求めました: {family}。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-mail-structure>`、契約 `smart.mail-structure` バージョン `1.1.2` |
| 供給 | パッケージ `mail`(`SF_BOOT_CONFIG.packages.mail`) |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試用版：今後のバージョンで変更される可能性があります。アプリと、ポートを通じて接続された場合のみ動作します。 |
| アクセシビリティ | これはリスト形式で表示されます。各要素は自動的にタイトルが設定されます。キーボードから: `Tab`, `Enter`, `Space`, `↑`, `↓`, `Home`, `End`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Delete`, `Shift+F10` |
| ソース | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| クラスのルール | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
