---
title: "注文・申請のステータス"
description: "注文や申請の現在位置を日付付きのステップで示します。遅延・取り消しは上部の通知に、変更履歴は下部に表示します。"
---

# 注文・申請のステータス

購入者が注文を、従業員が申請を開いたときに、現在の段階、これまでの通過日時、次の段階の予定、遅延や取り消しの理由がひと目で分かるようにします。下部には誰が何を変更したかを表示します。ここでのステップは進捗を表すため、選択操作はありません。

## 使用例

注文についてサーバーが返す状態を選んでください。遅延やキャンセルを選ぶと、理由を示す通知がステップの上に表示されます。キャンセルされた段階はエラー、以降の段階は破線で示します。

:::example {id="recipes/order-status/overview" label="注文番号 48215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 3～6 個の決まった段階があり、利用者は次の段階を待つ | このレシピ |
| 完了日と次の予定日が重要 | このレシピを使い、各段階の下に日付を表示 |
| 利用者が各段階を自分で進める | [注文手続き](/ja/recipes/edit/checkout/)またはステップ形式のウィザード |
| サーバー側の処理の進捗率を示す | [時間のかかる処理](/ja/smart/feedback/progress-run/) |
| 決まった段階はなく、出来事の履歴だけを示す | [イベントタイムライン](/ja/smart/content/list-timeline/) |

## バリエーション

### キャンセルされた注文

完了済みの段階はそのまま残します。キャンセルされた段階をエラーとして示し、その下に理由を添えます。それ以降は実行されないため破線で表示します。上部の通知でキャンセルの理由と今後の対応を伝えます。

:::example {id="recipes/order-status/variants" label="キャンセル注文" preview=sandbox}
:::

### 小さな申請カード

申請カードの一部に進捗を表示する場合は、小さなドットで各段階を示します。

:::example {id="recipes/order-status/variants-2" label="休暇申請" preview=sandbox}
:::

### 注文リストのステータス

注文一覧では状態を[トーナルバッジ](/ja/components/feedback/badges/)で示します。8 種類の段階を意味に応じて 4 色に分けます。利用者の対応待ちは警告、通常の進行中は情報、配達済みは成功、キャンセルはエラーです。色だけに頼らず、段階名も表示します。商品カテゴリの色は状態の色と分け、[パレットの色](/ja/components/feedback/badges/#パレットの色)を `--sf-badge-background-color` に指定します。

| ステージ | 色 |
|:---|:---|
| 支払い待ち、返品 | `warning` |
| 支払い済み、梱包中、配送業者に引き渡し済み、配送中 | `info` |
| 配達済み | `success` |
| キャンセル | `error` |

:::example {id="recipes/order-status/list-badges" label="注文リスト"}
:::

## 状態

:::example {id="recipes/order-status/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは、ステップの下に履歴を配置します。ステップはデスクトップと同じく縦並びです。使用例を全画面で開き、スマートフォンの幅で確認してください。

:::example {id="recipes/order-status/phone" label="スマートフォン" preview=sandbox}
:::

## 表示密度

管理画面の注文カードでは、画面のルートに `data-sf-density="compact"` を設定します。ステップとほかの要素をまとめてコンパクトに表示できます。

:::example {id="recipes/order-status/density" label="表示密度" preview=sandbox}
:::

## 文言

| 項目 | 推奨する表記 | 避ける表記 |
|:---|:---|:---|
| 段階 | 「配送業者に引き渡し済み」 | 「SHIPPED」「ステータス 3」 |
| 完了日時 | 「11月12日 15:40」 | 「2026/11/12 15:40:07」 |
| 予定日 | 「11月15日予定」 | 「ETA 15.11」 |
| 遅延 | 「配送業者の倉庫が混雑しているため、お届けは11月17日になります」 | 「遅れる可能性があります」 |
| キャンセル | 「11月12日に注文をキャンセルしました」「3日以内にカードに返金します」 | 「注文無効」 |

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| ステップを縦に並べ、各段階の下に日付を表示 | [ステップ](/ja/smart/navigation/steps/) | `layout="column"`、`items[].text`。予定日には「予定」と付記 |
| 完了、現在、今後、エラー、スキップ | [ステップ](/ja/smart/navigation/steps/) | `current` と `items[].state`（`error`、`skipped`） |
| クリック操作の無効化 | [ステップ](/ja/smart/navigation/steps/) | `navigation` を指定しない |
| コンパクトなカード内のドット | [ステップ](/ja/smart/navigation/steps/) | `marker="dot"`、`size="1/2"` |
| 誰がいつ何を変更したかの履歴。変更前後を示し、連続した項目は折りたたむ | [イベントタイムライン](/ja/smart/content/list-timeline/) | `items[].actor`、`change`、`collapse` |
| ステップの上に遅延やキャンセルの通知を表示 | [通知](/ja/smart/feedback/alert/) | `status="warning"` または `"error"`。理由は `supporting-text` に指定 |
| 注文一覧のステータスと商品カテゴリ | [バッジ](/ja/components/feedback/badges/) | `sf-badge--tonal` と状態クラス。カテゴリには `--sf-badge-background-color: var(--sf-<色相>-50--alfa-24)` を指定 |

## アクセシビリティ

- ステップは「注文のステータス」という名前の番号付きリストにします。現在の項目を現在のステップとして示し、各項目に「完了」「現在」「今後」「エラー」「スキップ」の状態を付けます。
- ステップはクリックできないため、Tab キーでの移動順にも含めません。
- 履歴は名前付きリストにし、日時は日付を省略せずに読み上げます。
- 遅延やキャンセルの通知をステップの上に置くと、フォーカスを移さずに先に読み上げられます。

## 実装のポイント

- キャンセルの理由と返金の扱いを上部の通知に明記し、キャンセルされた段階をエラーとして示します。
- キャンセル後の段階は破線にします。空のマーカーのままでは、今後も進行するように見えます。
- ステップは進捗の表示専用です。注文に対する操作はカード内の別のボタンに配置します。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「注文・申請のステータス」。リリース ui-1ed6b6c9a040。
ルール:
1. sf-steps に layout="column" を設定し、navigation は指定しない。items[].text には完了日または「○月○日予定」を入れる。
2. current は現在の段階のインデックス。全段階が完了したら段階数を指定する。
3. 遅延時は items[current].state = 'error' とし、ステップの上に sf-alert status="warning" で新しい予定日と理由を示す。
4. キャンセルされた段階には state: 'error' と理由の text を、以降の段階には state: 'skipped' を指定する。上部の sf-alert status="error" にキャンセル日、理由、返金の扱いを記す。新たな状態は定義しない。
5. コンパクトなカードには marker="dot" size="1/2" を使う。
6. sf-list-timeline に actor、time、title と、text または change {label, before, after} を渡す。連続した項目は collapse で折りたたむ。
7. 注文一覧は sf-badge sf-badge--tonal に意味別の状態クラスを付ける。対応待ちは warning、進行中は info、配達済みは success、キャンセルは error。商品カテゴリには --sf-badge-background-color: var(--sf-<色相>-50--alfa-24) と --sf-badge-color: var(--sf-on-surface) を使い、色コードを直接指定しない。 -->
<sf-alert status="error" heading="11月12日に注文をキャンセルしました"
  supporting-text="ご注文の急須は在庫切れです。3日以内にカードに返金します。"></sf-alert>
<sf-steps layout="column" aria-label="注文のステータス" current="1" items='[
  {"label":"注文受付済み","text":"11月12日 10:14"},
  {"label":"梱包完了","text":"在庫切れのためキャンセル","state":"error"},
  {"label":"配送業者に引き渡し済み","state":"skipped"},
  {"label":"受取済み","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="注文履歴" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## 使用箇所

- Larena ストアで購入者と管理者が使う注文詳細ページ。
- ポータルの休暇申請、入館証申請、購入申請。

## 関連項目

- [注文手続き](/ja/recipes/edit/checkout/)
- [ステップ](/ja/smart/navigation/steps/), [イベントタイムライン](/ja/smart/content/list-timeline/)
- [メッセージの使い分け](/ja/recipes/notify/which-message/)
