---
title: "通知一覧"
description: "ヘッダーのベルから未読件数と日別の通知を表示します。新着マーク、すべて既読にする操作、未読の絞り込みを備えます。"
---

# 通知一覧

新しい注文、レビュー、バックアップの失敗など、利用者が操作していない間に発生したイベントをまとめます。ヘッダーのベルには未読件数を表示し、選ぶと日別の通知パネルが開きます。未読は「新着」と表示し、開いた通知は既読にします。「すべて既読にする」でまとめて処理できます。

## 使用例

新しいメッセージを受信すると、「新しい」という表示が消え、ベルのカウントが減少します。「未読」は、未読のメッセージのみを表示します。パネルは、ベルを操作することで閉じ、再度ベルを操作することで開きます。

:::example {id="recipes/notifications/overview" label="通知" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## 適した場面

- 利用者が操作していない間に起きた出来事を知らせる場合。
- 届いたときに見逃しても、後から読み返せるようにしたい場合。

利用者自身の操作に対する「保存しました」「削除しました」は、画面の隅に[トースト通知](/ja/smart/feedback/toast/)で示します。対応が必要な問題は、概要画面の[「要対応」欄](/ja/recipes/notify/dashboard/)に表示します。

## 状態

通知がまだなければ、ここに何が表示されるかを説明します。未読がなければ、すべての通知に戻るボタンを用意します。ベルには未読件数を表示し、一覧の読み込み中は行のスケルトンを表示します。

:::example {id="recipes/notifications/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは通知を全画面のドロワーで開き、「すべて／未読」の切り替えを画面幅いっぱいに表示します。使用例を全画面で開き、スマートフォンの幅で確認してください。

:::example {id="recipes/notifications/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面では `data-sf-density="compact"` を指定し、通知行、切り替えボタン、操作ボタンを一段小さくします。

:::example {id="recipes/notifications/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 通知ベル | [アイコンボタン](/ja/smart/actions/icon-buttons/) | `icon="notifications"`、`appearance="ghost"`、`scheme="on-surface"`。`badge-count` に未読件数、`badge-label` に読み上げ用の件数を指定 |
| 通知パネル | [ポップオーバー](/ja/smart/overlays/popover/) | ベルを `slot="trigger"`、パネルを `slot="content"` に置く。`width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"`、`placement="bottom-end"`。画面端で自動的に位置補正されないため、狭い画面にも収まるようベルを行の末尾に配置 |
| パネルのヘッダー | 見出し `h2` と[ボタン](/ja/smart/actions/buttons/) | 「すべて既読にする」に `appearance="ghost"`、`scheme="on-surface"`、`size="1/2"` を指定。未読がなければ無効化 |
| 絞り込み | [セグメント切り替え](/ja/smart/actions/segmented/) | `size="1/2"`、`full-width`。「未読」には `count` を表示 |
| 通知の行 | [リスト](/ja/smart/content/list/) | `group-by="day"`、`size="1/2"`。`text` に出来事、`supporting` に対象、`date` に日時。未読には `badge: {text: '新着', tone: 'info'}` |
| スクロール | 一覧のラッパー | `max-h-g4 overflow-auto` でヘッダーを固定し、一覧だけをスクロール |

## アクセシビリティ

- ベルの名前を「通知」とし、「未読 3 件」のように件数を読み上げます。
- パネルは見出し付きのダイアログです。`Escape` で閉じたら、フォーカスをベルに戻します。
- 未読状態は点や色だけで示さず、読み上げ可能なテキストも付けます。
- 通知の各行は `Tab` キーで一度だけフォーカスされ、`Enter` キーで通知の対象を開きます。

## 実装のポイント

:::example {id="recipes/notifications/do-dont" label="実装のポイント"}
:::

- ベルには未読件数だけを表示し、すべて既読になったらバッジを消します。過去の通知の累計を出し続けると、利用者は数字に注意を払わなくなります。
- この文字列は、何が起こったのかを伝えています。「新しい注文 1042」というイベント、そして、それが何に関連しているのかを示しています。「お知らせ」や「システムメッセージ」ではありません。
- 新しいとは、単に色だけではなく、言葉による表現です。 「新しい」という記号は、モノクロでも、画面読み上げでも識別可能です。
- これはリストであり、角に表示される通知ではありません。角に表示される通知は消えてしまい、人が読めなかったものは失われてしまいます。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「通知一覧」。リリース ui-1ed6b6c9a040。
ルール:
1. 通知ベルには sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="通知" を使う。badge-count に未読件数、badge-label にその読み上げテキストを指定する。0 件ならバッジを隠す。
2. sf-popover label="通知" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))" を使用する。ベルを行の末尾の slot="trigger" に、パネルを slot="content" に置く。
3. パネルのヘッダーには h2 class="flex-1 m-0 text-1 weight-medium" と「すべて既読にする」ボタンを置く。ボタンは appearance="ghost" scheme="on-surface" size="1/2"、未読がなければ disabled。その下の sf-segmented size="1/2" full-width で「すべて／未読」を切り替え、未読件数を count に渡す。
4. max-h-g4 overflow-auto 内の sf-list group-by="day" size="1/2" に通知を表示する。text に出来事、supporting に対象、date に ISO 形式の日時を入れる。未読には badge {text: '新着', tone: 'info'} を付ける。
5. sf-list-open で通知の対象を開き、既読にして badge-count と count を更新する。
6. 利用者自身の操作の結果は sf-toast で伝える。 -->
<sf-popover label="通知" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="未読 2 件" aria-label="通知"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">通知</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="すべて既読にする"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="通知の表示対象" value="all" items='[{"value":"all","label":"すべて"},{"value":"unread","label":"未読","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="通知" group-by="day" size="1/2" empty-text="未読の通知はありません"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: '新しい注文 1042', supporting: '青木 花 · 3,490円', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: '新規', tone: 'info'}},
    {id: 'n2', text: '注文 1039 の支払いを受け付けました', supporting: 'オレッグ・サフィン · 6,750円', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## 関連項目

- [タイル形式のダッシュボード](/ja/recipes/notify/dashboard/) 解決すべき問題
- [削除](/ja/recipes/remove/delete/) 「返す」の通知
