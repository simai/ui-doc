---
title: "会話相手の選択"
description: "現在の会話相手の名前をボタンで表示します。メニューで別の相手を選ぶと、新しい会話が始まります。"
---

# 会話相手の選択

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

相手の選択欄では、会話中の相手を確認し、別の相手を選べます。候補一覧はアプリケーションが渡し、コンポーネントは選択内容を通知します。1つの会話に対応する相手は1人です。別の相手を選ぶと、アプリケーションに新しい会話の開始を求めます。複数の相手から選べるチャットでは、メッセージフィードの上に配置してください。

**`chat` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI Chat](/ja/sets/chat/)（リポジトリ `simai/ui-chat`、npm `@simai-studio/chat`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。このページのデモとリファレンスはサイトが読み込むセットのリリースに対応し、バッジにはそのリリースのコンポーネントバージョンを表示します。全コンポーネントのバージョンは [チャット](/ja/sets/chat/#セットのリリース) を参照してください。

## 使用例

:::example {id="smart-components/chat-interlocutor/overview" label="独自のアシスタントとナレッジベース"}
:::

## マークアップ

タグは現在のインタビュー者: `<sf-chat-interlocutor value="…">`. リストは、ホストが属性 `options`またはサーバー - アイテム内の設定の島を送信します(参照 [相手の選択と新しい会話](#相手の選択と新しい会話))。

- `options` - 会話者 `[{id, title, kind?}]`; `kind: "knowledge"` - 知識ベースの助手. `title` - テキスト、メモではありません。
- `value` — 現在の会話相手のID。この値は、ホストによって設定され、新しい会話が開始される際に割り当てられます。

## バリエーション

### アシスタントとナレッジベース

まず、自身のアシスタントが先に行き、知識ベースのアシスタントは、両方がある場合、独自の項目で表示されます。8人の参加者がある場合、メニューから検索機能が利用できます。

:::example {id="smart-components/chat-interlocutor/knowledge" label="二つのグループを持つメニュー"}
:::

## 状態

### 会話相手が一人の場合

ある会話相手は、選択ではなく、名前です。ボタンは無効で、`aria-haspopup`と`aria-expanded`が表示されず、矢印は非表示です。そして、`open`は拒否と理由`single`に対応します。

:::example {id="smart-components/chat-interlocutor/single" label="会話相手が一人の場合"}
:::

## 用途

### 相手の選択と新しい会話

現在の会話相手の再選択は、何も伝えていません。 `sf-chat-interlocutor-select` の後、ホストが会話を始め、自ら質問をします。 `value`

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "わたしの助手"},
                 {"id": "shop", "title": "店のサポート", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

接続されている相手との会話は、サーバー上に表示されなくなった場合に「アシスタント」と呼ばれ、単なる空白の文字列ではありません。 `setOptions(options)` は、`options` と同じ動作を行い、`open()` は、キー入力と同じ効果をもたらします。

### 外観

開いた変数: `--sf-chat-interlocutor-color`、 `--sf-chat-interlocutor-icon-color`、 `--sf-chat-interlocutor-hover-background-color`、 `--sf-chat-interlocutor-radius`および `--sf-chat-interlocutor-height`。

## アクセシビリティ

- このボタンは、最初から `aria-haspopup="menu"` と `aria-expanded` を提供します。ボタンの名前は「アシスタント：&lt;名前&gt;」で、隠された説明には「選択すると新しい会話を開始します」と記載されています。
- メニュー項目は、ラジオボタンが選択されています。キーボード：メニュー [コンテキストメニュー](/ja/smart/navigation/context-menu/)：矢印、ホーム、エンド、文字、Escは、ボタンに戻ります。

## API リファレンス

パッケージの構成要素のマニファストから収集されたセクション `chat` 放出 `chat-1b76c55e12c8` フレームワークの発行について `ui-22467e65a6a9` 編集とともに更新されます. 説明を修正するには、マニフェストを修正します。

各属性は、CamelCase で同じ名前の要素の属性と一致します: `search-placeholder` - `searchPlaceholder`. 属性 `template`は `templateName`と呼ばれます。

| | |
|:---|:---|
| タグ | `<sf-chat-interlocutor>` |
| 名称 | SIMAI Frameworkのサーバー上の会話相手：現在選択されている相手が示され、別の相手を選択すると、アプリケーションに通知され、新しい会話を開始します。会話相手は、選択された名前で示されます。 |
| 契約 | `smart.chat-interlocutor`、バージョン `1.0.9` |
| 供給 | パッケージ `chat`(`SF_BOOT_CONFIG.packages.chat`) |
| [生命サイクル](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 実験:APIはリリース間で変更する可能性があります |
| [準備](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | `host-required` |

### 属性

- `template` – `string`、デフォルトでは `default`、値： `default`。描画テンプレートの名前； `default` – デフォルト。
- `root-class` - `string`、既定では空っぽです 描かれた要素のためのCSSクラス。
- `root-style` – `string` は、デフォルトでは空です。描画される要素のスタイル、例えば `max-width: 20rem` を設定できます。
- デフォルトでは、`value`～`string`は空です。現在の会話相手；別の相手を選択するには、`select {id}`で指示し、アプリケーションは新しい会話が完了したときに、それを記録します。
- `options` — `array` は `object` から、デフォルトでは `[]` です。 参加者 (`bootstrap.interlocutors`): プロパティまたはJSON島; 8つの項目が表示されると検索機能が表示されます。

### メソッド

- `setOptions(args: object)` - 返す `object`. 会話者は、属性 `options` (行動 `set-options`); `kind: knowledge`はそのタイトルの下に行き、メニューに8から検索が表示されます。
- `open()` - 返す `object`. メニューをクリックとして開く; インタビュー者が2人未満の場合、 `single`を拒否します。

### イベント

すべての出来事は、その要素自体に現れ、表示されます。イベントの動詞がイベント名に組み込まれていることは、一般的な辞書によると [名称と一般的な言葉](/ja/guide/smart-components/names/) です。基本的な要素の一般的なイベントは、第 [コンポーネントモデル → ベースインターフェイス](/ja/guide/smart-components/model/#基本インターフェース) に記載されています。

- `sf-chat-interlocutor-select` - `detail`: `{ id: any }` 別の会話者を選択します。

### アクセシビリティ

- ボタン: ボタン(`button`)
- 名称:内部
- キー: `Tab`、 `Enter`、 `Space`。
- 焦点：初期から、「アシスタント：&lt;名前&gt;」という名前の、`aria-haspopup=menu`と`aria-expanded=false`の通常のボタンと、メニューを開く前に、その目的を示す隠された説明。メニューは、`sf-menu-context` SIMAI Framework で、ラジオボタンと独自のキーボードを備えています。1人の会話相手がいる場合、ボタンは無効になります（`aria-haspopup`、`aria-expanded`、および説明は表示されません）。

### 最小構成のマークアップ

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### ソース

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## 関連項目

- [チャットウィンドウ](/ja/sets/chat/chat-window/) 会話者の選択が大切な場所
- [会話一覧](/ja/sets/chat/chat-threads/) 人間の会話。
- [コンテキストメニュー](/ja/smart/navigation/context-menu/) リストが開くメニューです。
