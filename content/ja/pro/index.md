---
title: "Pro"
description: "以前は pro パッケージで SIMAI Pro の全コンポーネントをまとめて読み込んでいました。バージョンを固定済みのプロジェクトでは 2027-03-01 まで同じ URL を使えます。現在の配布単位はセットです。"
---

# Pro

> 以前は SIMAI Framework に `pro` パッケージを追加して、SIMAI Pro のコンポーネントをまとめて読み込んでいました。
> パッケージのリリースをすでに固定したプロジェクトでは、2027-03-01 まで引き続き利用できます。
> 新規ページには[コンポーネントセット](/ja/sets/)を組み込みます。
> このサイトのデモでもセットを使用しています。`pro` パッケージを読み込むデモはありません。

## Pro コンポーネントの移行先

| 旧 `pro` パッケージのコンポーネント | 現在の提供元 |
|:---|:---|
| `sf-view`, `sf-view-table`, `sf-view-properties` | [データビュー](/ja/sets/view/)セット（`view`） |
| `sf-chat-window`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, `sf-chat-threads` | [チャット](/ja/sets/chat/)セット（`chat`） |
| `sf-mail-letters`, `sf-mail-library`, `sf-mail-structure`, `sf-mail-canvas`, `sf-mail-inspector` | [メール](/ja/sets/mail/)セット（`mail`） |
| `sf-editor-content` | `editor` セットの[ページエディター](/ja/sets/editor/editor/) `sf-editor`。旧エディターの文書も開けます。[コンテンツエディター](/ja/pro/editor/editor-content/)を参照してください。 |
| `sf-message-log` | SIMAI Framework の[フィード](/ja/smart/content/list-feed/) `sf-list-feed`。[メッセージフィード](/ja/pro/chat/message-log/)を参照してください。 |

同じページで `pro` と、同じコンポーネントを提供するセットを両方読み込むと、Loader がコンソールにエラーを出力します。
セットへの移行手順は[セットの組み込み](/ja/sets/connect/)を参照してください。

## チャット

メッセージフィードの旧名については次のページを参照してください。チャットのコンポーネントは[チャット](/ja/sets/chat/)セットで提供しています。

- [メッセージフィード](/ja/pro/chat/message-log/)

## ページエディター

旧コンテンツエディターについては次のページを参照してください。現在のブロックエディター `<sf-editor>` は[ページエディター](/ja/sets/editor/)セットで提供しています。

- [コンテンツエディター](/ja/pro/editor/editor-content/)

## ライセンス

SIMAI Framework のライセンスは Apache-2.0 です。小規模事業者は PolyForm Small Business 1.0.0、非商用利用者は PolyForm Noncommercial 1.0.0 の条件で Pro コンポーネントを無料で利用できます。それ以外の用途には SIMAI の商用ライセンスをお申し込みください。Larena に組み込まれたコンポーネントには Larena のライセンスが適用されます。Pro セットにも同じ条件が適用されます。詳細は[セットのライセンス](/ja/sets/licence/)を参照してください。

## バージョンを固定したプロジェクトへの組み込み

`pro` は、SIMAI Framework の単一リリースを対象に `simai/ui-pro` リポジトリからビルドし、チェックサムとともに同リポジトリのリリースとして配布されます。すでにリリースを固定済みのプロジェクトでは、Core を読み込む前にパッケージを宣言します。

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<パッケージのコミット>/smart'}}};
</script>
```

詳細は[スマートコンポーネントをページに組み込む](/ja/guide/smart-components/page/#ページへの組み込み)を参照してください。
