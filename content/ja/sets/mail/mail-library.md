---
title: "メールのブロックライブラリ"
description: "メールに追加できるブロックをグループごとに表示します。カテゴリーのチップ、検索、ヘッダー・フッターのバリエーションを備えます。"
---

# メールのブロックライブラリ

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

図書館は、手紙に追加できるブロックを表示し、目的のグループ、カテゴリのチップ、名称と説明の検索、帽子と地下室のバージョンで表示します。 ストリップは、誰かが選択したことを報告し、どこにブロックを入れるかを決定しますアプリケーション:図書館そのもの `<sf-mail-library>` 手紙は変更されません。

**`mail` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Mail](/ja/sets/mail/)（リポジトリ `simai/ui-mail`、npm `@simai-studio/mail`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。セットのリリースに含まれるコンポーネントのバージョンは [メール](/ja/sets/mail/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/mail-library/overview" label="グループ別のブロックと現在のメールヘッダー"}
:::

## マークアップ

マークには、単独のタグのみが含まれています。ブロックの特性は、スクリプトによって人間が理解できる形式で伝達されます。

- `groups` — `{id, title}`、表示順のグループ。あるグループに属する行が、ここに表示されない。
- `items` - `{type, title, purpose, icon, group, sample}`、ブロックは一行で、 `sample`は義務付けられません。
- `places` 各手紙に記載されている場所: `{family, title, current, items}`.

## バリエーション

### カテゴリー

`category` – `all` または `id` を1つのグループで選択します。チップはリストの順序に応じて切り替えます。チップは1列に並んでおり、余分な部分はスクロールされます。カテゴリが選択されている間、ヘッダーとフッターのセクションは非表示になります：カテゴリはコンテンツを示します。 `id` は、グループの中にない場合、すべてのグループを表示するため、古いフィルターによってリストが空になることはありません。

:::example {id="smart-components/mail-library/category" label="「商品」カテゴリーを選択した状態"}
:::

### グループが一つの場合

チップは、グループが1つ以上の場合にのみ描かれます。

:::example {id="smart-components/mail-library/one-group" label="グループが一つの場合（選択チップなし）"}
:::

## 状態

### 該当する項目はありません

`query` - 検索単語; 要素内のフィールドは、人が印刷するまでそれを記録します. ブロックは名前、目的、タイプによって位置しています. ラインが残っていないグループは描かれていません. 何も残っていない場合は、要素は「何も見つかりません」と言います。

:::example {id="smart-components/mail-library/nothing-found" label="検索結果なし"}
:::

## 動作

### データとイベント

- `sf-mail-library-add` - `{type}`、ラインはブロックを追加します。
- `sf-mail-library-replace` — `{family, type}`、別の帽子または地下室のオプションを選択します。 アプリケーションを 1 つの操作で置き換え、それを取り消すことも可能で、新しい `current` を `places` に戻します。

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: '基礎'}, {id: 'commerce', title: '商品'}];
library.items = [
  {type: 'heading', title: '見出し', purpose: '手紙の主な考え方', icon: 'title', group: 'basics'},
  {type: 'price', title: '価格', purpose: '価格と古い価格', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### ヘッダーとフッター

`current` のバージョンは、ハロウィンで表示され、再度提供されません: クリックすると何も報告されません。

### 操作

このアプリは、人ができることを実現できます：`search {query}`、`filter {category}`、`add {type}`、および`replace {family, type}`。 不明なブロックまたはオプションは、`refused unknown`という応答で処理され、現在のオプションは`refused current`という応答で処理されます。

## アクセシビリティ

- `Tab`:検索フィールド、チップ、それぞれのラインは通常のボタンで、 `Enter`と `Space`はブロックを追加またはバージョンを変更します。
- 選択したチップと現在のバージョンは `aria-pressed="true"` に記載されています。
- グループ - `role="group"` ボタンの名前は、その単語、ブロックの名前と指定、その後行動であり、そのため、ブロックの名前を持つ音声コマンドがそれに到達します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 指定できる値 | 説明 |
|:---|:---|:---|:---|:---|
| `query` | 文字列 | 空文字列 | — | 検索キーワード：要素内のフィールドは、人がタイプする間、それらを記録します。このブロックは、名前、目的、およびタイプで分類されます。 |
| `category` | 文字列 | `all` | — | `all` および `id` の同じグループの要素について、カテゴリ切り替えのセグメントが指定するよう、 `id` の要素は、どのグループにも存在しないため、古いフィルターによってライブラリが空になるのを防ぐことができます。 |
| `items` | オブジェクトの配列 | `[]` | — | 受け入れられるメールの行数：`{type, title, purpose, icon, group, sample?}`、人の言葉で。`groups` に含まれないグループの行は表示されません。 |
| `groups` | オブジェクトの配列 | `[]` | — | グループの表示順序：`{id, title}`。もしグループ内に複数のグループがある場合、各行には、「すべて」と、グループのセグメントに対応するカテゴリの切り替えが表示されます。 |
| `places` | オブジェクトの配列 | `[]` | — | それぞれの手紙に存在する場所（「見出し」、 「下部」）とそのバリエーション： `{family, title, current, items: [{type, title, purpose, icon}]}`。 現在の形式はハイライトされ、再度提示されません。 「すべて」の表示で確認できます。 |

#### 全コンポーネントに共通する項目

| 属性 | 型 | 既定値 | 指定できる値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | `default` | ネイティブの名前を呼び出す。 `default` 内蔵です。 |
| `root-class` | 文字列 | 空文字列 | — | 描かれた要素のためのCSSクラス。 |
| `root-style` | 文字列 | 空文字列 | — | 絵の仕様は、例えば、 `max-width: 20rem`. |

各属性は、CamelCase で同じ名前の要素の属性と一致します: `icon-start` - `iconStart`. 属性 `template`は `templateName`と呼ばれます。

### メソッド

| 方法 | 返す | 何をしているのか。 |
|:---|:---|:---|
| `search(args: object)` | 対象 | フィールドとして検索: `query`を指定し、すぐにフィルタリングします。 |
| `filter(args: object)` | 対象 | グループまたはすべてをカテゴリスイッチのセグメントとして表示します。 |
| `add(args: object)` | 対象 | もしそのようなブロックが存在しない場合、`add {type}` と `refused unknown` のブロックを追加します。 |
| `replace(args: object)` | 対象 | 現在メール内のオプションを選択し、そのオプションに対応する場所を選びます。「`replace {family, type}`」と「`refused current`」を、現在のメールオプションに合わせます。 |

### イベント

これらのイベントは、個々の要素に直接現れ、表面化します。基本要素における動詞は、[一般辞書](/ja/guide/smart-components/names/)を参照。基本要素の一般的なイベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章に記載されています。

| イベント | `detail` | 来るとき |
|:---|:---|:---|
| `sf-mail-library-add` | `{ type: any }` | 選択されたブロック：`{type}`。このアプリケーションは、必要に応じてそれを配置します。この要素自体は、メールの内容を変更しません。 |
| `sf-mail-library-replace` | `{ family: any, type: any }` | 別の場所の選択: `{family, type}`。このオプションはアプリケーションの代替となる; 現在のメールに記載されているオプションは、何も伝えていません。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-mail-library>`、契約 `smart.mail-library` バージョン `1.0.8` |
| 供給 | パッケージ `mail`(`SF_BOOT_CONFIG.packages.mail`) |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試用版：今後のバージョンで変更される可能性があります。アプリと、ポートを通じて接続された場合のみ動作します。 |
| アクセシビリティ | これは、グループで読むための形式です。各要素のタイトルは、ユーザー自身が設定します。キーボードから、`Tab`、`Enter`、`Space` を入力してください。 |
| ソース | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| クラスのルール | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
