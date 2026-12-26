---
title: "メールと会話の一覧"
description: "受信メールや会話を日別にまとめ、送信者、件名、未読・返信待ちを示します。一覧末尾の追加読み込みと行の高さを保つ初回描画も扱います。"
---

# メールと会話の一覧

受信メールと会話を日別にまとめ、送信者、件名、未読、返信待ちを見分けられるようにします。末尾に「さらに表示」を置き、読み込み中は完成時と同じ行の高さでスケルトンを表示します。

## 使用例

SIMAI メールの例です。行を選ぶと右側に本文が開き、その行の未読件数が消えます。一覧の下の「さらに表示」で前の週のメールを読み込みます。「⋯」では既読、アーカイブ、削除を選べます。

:::example {id="recipes/mail-chat-list/overview" label="受信トレイ" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| メール、会話、通知を送信者と日時で探す | このレシピ。[リスト](/ja/smart/content/list/)を日ごとにグループ化 |
| 一つの会話内のメッセージ | [フィード](/ja/smart/content/list-feed/)。古い順に並べ、自分の発言は右側に表示 |
| ファイルや版の一覧 | [リスト](/ja/smart/content/list/)でアイコンを使い、キーでグループ化 |
| 一斉配信やレポートなど列を比較するメール一覧 | 表を使用。下部は「一覧の下部」のレシピを参照 |

## 状態

:::example {id="recipes/mail-chat-list/states" label="リストの状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは一覧のみを表示し、メールを選ぶと専用ページに移動します。行は折り返さず、長い件名は省略し、未読件数を行末に表示します。

## 表示密度

デスクトップの Pro メールとチャットにはコンパクト密度を使い、行の高さ、アバター、文字を小さくします。スマートフォンでは標準密度を使います。

:::example {id="recipes/mail-chat-list/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- 一行目に送信者の氏名または会社名を表示します。
- 二行目は件名と本文の冒頭です。例：「12月の納入契約について — 午後にお送りします」。
- 日付の見出しは「今日」「昨日」、それ以前は日付にします。
- 返信が必要な行には「返信待ち」という短いラベルを付けます。
- 空の場合は「受信トレイにメールはありません」、エラー時は「メールを読み込めませんでした。メールサーバーが応答していません。メールは保存されています」と表示します。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| リスト | [リスト](/ja/smart/content/list/) | `group-by="day"`、 `sticky-headings`、 `no-wrap`; `selected` - 公開手紙 |
| アバター | [アバター](/ja/smart/content/avatar/) | 行の `avatar` に `{text: "AB"}` を指定するとイニシャルを表示。`{icon: "smart_toy"}` はボット、`shape: "square"` は会社やメーリングリストに使用 |
| 送信者と件名 | [リスト](/ja/smart/content/list/) | `text` は送信者、`supporting` は件名と本文冒頭 |
| 未読・返信待ち・固定 | [リスト](/ja/smart/content/list/) | 行末の `count` は未読件数。返信待ちには `badge`、固定には `pinned` を使用 |
| 行の操作 | [リスト](/ja/smart/content/list/) | `actions` に「既読にする」「アーカイブ」「削除」（`destructive`）を指定 |
| さらに表示 | [リスト](/ja/smart/content/list/) | `has-more` と `sf-list-load-more` |
| 初期表示 | [リスト](/ja/smart/content/list/) | `loading` で実際の行と同じサイズのスケルトンを表示 |
| 会話の内容 | [フィード](/ja/smart/content/list-feed/) | 開いている会話のメッセージを表示 |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. Tab で一覧に入り、上下の矢印キーで行を移動します。Enter でメールを開きます。
2. Shift＋F10 またはメニューキーで行の操作を開きます。マウスやタッチ操作では「⋯」を使います。
3. スクリーンリーダーの見出し移動で「今日」「昨日」へ直接移動できます。
4. 「さらに表示」の後もフォーカスは同じ位置に残り、追加された行数が読み上げられます。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| 一覧の行 | 「田中綾、12月の納入契約について、午後にお送りします、未読3件」 | `text`、`supporting`、`count` |
| 開いているメール | 「現在」 | `selected` |
| 追加読み込み | 「メールをさらに4件読み込みました」 | リスト |

## 実装のポイント

:::example {id="recipes/mail-chat-list/do-dont" label="実装のポイント" preview=sandbox}
:::

- **未読は送信者名の太字で示します。** 色だけに頼らず、新着メッセージが複数ある会話だけ行末に件数を表示します。
- **日付はグループの見出しで示します。** 「今日」「昨日」を各行に繰り返す必要はありません。
- **初期表示は行のスケルトンにします。** 実際の行と高さを揃えておくと、読み込み完了時に一覧がずれません。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「メールと会話の一覧」／リリース ui-1ed6b6c9a040
ルール:
1. メールと会話の一覧には sf-list group-by="day" sticky-headings no-wrap を、一つの会話の中では sf-list-feed を使います。
2. text は送信者、supporting は件名と本文冒頭、date はグループ化する日時です。avatar にはイニシャル、または会社・ボットを表す icon と shape を指定します。
3. 未読の送信者名は太字にします。複数の未読がある会話のみ count を表示し、返信待ちは badge {text: "返信待ち", tone: "warning"}、固定は pinned を使います。
4. actions に「既読にする」「アーカイブ」「削除」（destructive: true）を定義します。
5. 追加読み込みには has-more と sf-list-load-more を使います。初期表示は loading、空の場合は empty-text、エラーは sf-empty-state kind="error" です。
6. デスクトップのメール・チャットは data-sf-density="compact"。スマートフォンでは一覧と本文を別ページにします。 -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="受信トレイ" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: '青木 花', supporting: '12月の納入契約書は昼食後にお送りします。', avatar: {text: '青'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: 'アシスタント Pro', supporting: '受付番号4417の件で返信をお願いします', avatar: {icon: 'smart_toy'}, badge: {text: '返信待ち', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: '読む', icon: 'drafts'}, {id: 'archive', text: 'アーカイブに移動', icon: 'archive'}, {id: 'delete', text: '削除', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* 過去の手紙をアップロード */ });
</script>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| SIMAI メール | 受信トレイ、各フォルダー |
| SIMAI Pro チャット | 会話一覧 |
| ポータル simai.io | 通知 |

## 関連項目

- [リスト](/ja/smart/content/list/) リストのすべての設定
- [フィード](/ja/smart/content/list-feed/) — 会話内のメッセージ
- [アバター](/ja/smart/content/avatar/) — イニシャルと配色
