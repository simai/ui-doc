---
title: "メール一覧"
description: "メールエディターで利用者のメールを一覧表示し、名前による検索、並べ替え、開く、複製、名前変更、削除を行います。"
---

# メール一覧

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

手紙のリストは、手紙アプリ内で、特定の名前で手紙を検索したり、並べ替えたり、そして「開く」「コピー」「リネーム」「削除」といったオプションを表示したりする人の手紙を表示します。このリスト (`<sf-mail-letters>`) は、手紙自体を保存したり、自動的に何もしません。あくまで、ユーザーが選択した手紙を、アプリが伝達・変更する、という役割を果たすだけです。

**`mail` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Mail](/ja/sets/mail/)（リポジトリ `simai/ui-mail`、npm `@simai-studio/mail`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。セットのリリースに含まれるコンポーネントのバージョンは [メール](/ja/sets/mail/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/mail-letters/overview" label="四件のメールのうち一件目をエディターで開いた状態"}
:::

## マークアップ

書面に書かれた文字は、文字の文字を書く。 `letters`.

- 手紙— `{id, title, at, blocks}`。 `at` は、変化の瞬間であり、単語ではなく、ページが「5 分前」という形で自己表現する瞬間です。 `blocks` は、ブロックの数であり、文字列が自動的に単語の形を決定します：「1 ブロック」、「4 ブロック」、「7 ブロック」。
- `current` 編集者に書かれた手紙を書く。

## バリエーション

### 並び順

`order` – `changed`、まず修正されたもの、または `title`、ページ言語によるソートされたタイトルで分類されたリスト。リスト内の順序は、各要素が自身で記録します。

:::example {id="smart-components/mail-letters/by-title" label="タイトル順のメール一覧"}
:::

## 状態

### 該当する項目はありません

`query` - 名称による検索; 要素内のフィールドは、印刷する間にそれを記録します. 要求に基づいて何もない場合は、要素は「何も見つかりません」と表示します。

:::example {id="smart-components/mail-letters/nothing-found" label="検索結果なし"}
:::

### 空の状態

もし、メールが全く届かない場合、その要素は「メールは現在ありません」と表示し、「新しいメール」ボタンを表示します。これらは異なる状態であり、ユーザーは現在の状態を認識できます。

:::example {id="smart-components/mail-letters/empty" label="メールがまだない状態"}
:::

## 動作

### データとイベント

すべて人が行うことは、出来事によって起こります。手紙は、内容を変更し、新しいリストを `letters` に転送します。

- `sf-mail-letters-open` — `{id}`「開く」を押す。
- `sf-mail-letters-copy` - `{id}`、「コピー」の下に ─;
- `sf-mail-letters-rename` - `{id}`、「改名」に ─;新しい名前は、附属書を要求する。
- `sf-mail-letters-delete` - `{ids: [id], id}`、「削除」 に つい て 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、 、
- `sf-mail-letters-create` 「新しい手紙」

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### 開いているメール

手紙の流れから `current` 表示され、「今開いた」という言葉で、色だけではなく、「開く」という言葉を提供しません。

### 検索と並び順

検索の2番目またはリストの順番に、図示は行いません。このアプリは、`query`と`order`の属性または操作`search {query}`と`sort {order}`を同じに設定します。未知の順番の操作は、`refused unknown`という応答で拒否されます。

## アクセシビリティ

- 順番 `Tab`: まずパネル - 検索、順番、「新しい手紙」、次に各行の「開く」と ─。
- メニューのライン - `sf-menu-context` キーボードで。
- ボタンの名称 ⋯ 宛先へのメッセージ：「メッセージに対する操作：&lt;名前&gt;」であるため、2つの行は異なる表現になります。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 指定できる値 | 説明 |
|:---|:---|:---|:---|:---|
| `query` | 文字列 | 空文字列 | — | 検索による検索; 要素内のフィールドに、人が入力する名前を記録します。 |
| `order` | 文字列 | `changed` | `changed`, `title` | `changed` (最初に新しいものを) または `title` (ページ言語による分類、ページ内の項目順序を自動で記録)。 |
| `current` | 文字列 | 空文字列 | — | 編集ソフトで開かれた文書で、行がハイライトされ、「現在開示」と表示され、再度「開く」というオプションは表示されません。 |
| `letters` | オブジェクトの配列 | `[]` | — | 文字は、一行で: `{id, title, at, blocks}`. `at` - 文字の変更の瞬間; 文字はそれを記録する(「5分前」)、ブロックの数(「4ブロック」)ページの言語。 |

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
| `search(args: object)` | 対象 | フィールドとして検索: `query`を指定します。 |
| `sort(args: object)` | 対象 | 順番に並べる、リストのように。 `refused unknown` 別の `changed` と `title` の順序とは異なる順序で。 |
| `choose(args: object)` | 対象 | 同じように動作し、文字列またはパネルと同様に機能します： `open`、`copy`、`rename`、`delete`、または`create` を送信します。 `refused current` は、すでに開いているメールを開いた場合に適用されます。 |

### イベント

これらのイベントは、個々の要素に直接現れ、表面化します。基本要素における動詞は、[一般辞書](/ja/guide/smart-components/names/)を参照。基本要素の一般的なイベントは、[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)の章に記載されています。

| イベント | `detail` | 来るとき |
|:---|:---|:---|
| `sf-mail-letters-open` | `{ id: any }` | 開くこの手紙: `{id}`. 現在の手紙は提供されません。 |
| `sf-mail-letters-copy` | `{ id: any }` | この手紙のコピーを作成する: `{id}`。 |
| `sf-mail-letters-rename` | `{ id: any }` | この手紙を改名する: `{id}`新しい名前がアプリケーションを求めます。 |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | この手紙を削除する: `{ids: [id], id}`. アプリケーションを確認し、削除します。 |
| `sf-mail-letters-create` | 空のオブジェクト | 新しい手紙が求められました。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-mail-letters>`、契約 `smart.mail-letters` バージョン `1.1.3` |
| 供給 | パッケージ `mail`(`SF_BOOT_CONFIG.packages.mail`) |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試用版：今後のバージョンで変更される可能性があります。アプリと、ポートを通じて接続された場合のみ動作します。 |
| アクセシビリティ | これはリスト形式で表示されます。各要素は自動的にタイトルが設定されます。キーボードから： `Tab`、`Enter`、`Space` |
| ソース | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| クラスのルール | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
