---
title: "チャット"
description: "chat セットは SIMAI Framework と view セットにチャットウィンドウ、メッセージ、入力欄、会話相手の選択、会話一覧を追加します。"
---

# チャット

`chat` セットはページにチャットを組み込みます。`<sf-chat-window>` は会話一覧、現在の会話、入力欄、会話相手の選択、「マイファイル」を一つのウィンドウにまとめます。独自の画面に合わせて各部品を個別に使うこともできます。メッセージのフィードは [シマイフレームワーク](/ja/smart/content/list-feed/) が描画します。

## 組み込み

セットは `view` セットに基づいており、ページは両方とも呼びます。

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## ページ

- [チャットウィンドウ](/ja/sets/chat/chat-window/) — チャットウィンドウ全体がホストのポート上で表示される：会話のリスト、現在開いている会話、入力欄、相手の選択、および「私のファイル」
- [会話一覧](/ja/sets/chat/chat-threads/) — 人間の会話、新しい形式：日ごとのグループ、オープンな対話、カテゴリ分け、アーカイブと再インポート。
- [メッセージ入力欄](/ja/sets/chat/chat-composer/) — 質問とチャットファイルの入力: 「Enter」で入力し、文字数カウンター、ファイルのチップ（アップロードの進行と失敗の情報）。
- [チャットメッセージ](/ja/sets/chat/chat-message/) — チャットでの1つのメッセージ：アシスタントからの回答（情報と評価付き）、ユーザーからの質問（ファイル付き）、および人々の会話。
- [会話相手の選択](/ja/sets/chat/chat-interlocutor/) - 現在の会話者の名前とメニューを含むボタンで、別の選択します。

## セットのリリース

出版物のカタログから収集された情報 `@simai-studio/sets` パスポートのセット。

- バージョン **1.1.2**。リリース `chat-781e310b0302`（2026年11月27日）、SIMAI Framework `ui-4f5678e8c0ed`（Core `>=1.58.0`）上でビルド。
- コンポーネント：`sf-chat-window` 1.14.6、`sf-chat-message` 1.8.2、`sf-chat-composer` 1.3.1、`sf-chat-interlocutor` 1.0.9、`sf-chat-threads` 2.0.5
- npm パッケージ：`@simai-studio/chat`。ページ上の指定：`data-sf-sets="chat"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
- 依存先セット：`view` `>=1.3.0 <2.0.0`
