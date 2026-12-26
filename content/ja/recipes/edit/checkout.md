---
title: "注文手続き"
description: "カート、配送、支払い、確認を段階的に進めます。配送方法ごとの料金・所要日数、選択可能な日付、国番号付き電話番号、モバイルの注文ボタンに表示する合計額を扱います。"
---

# 注文手続き

購入者はカートを確認し、配送方法と日付、電話番号と住所、支払い方法を順に指定して注文を確定します。残りのステップ数を示し、入力内容を保ったまま前のステップに戻れるようにします。配送方法は料金と所要時間を同じ行で比較でき、日付は配送可能な日だけ選べます。合計金額はパソコンでは右の列、スマートフォンでは主操作のボタンに表示します。

## 使用例

「次へ」で進み、ステップ表示の完了済みの項目を押すと前の画面に戻れます。配送方法を変更すると、合計金額が再計算されます。スマートフォン幅では「次へ」ボタンに金額が表示されます。

:::example {id="recipes/checkout/overview" label="茶店" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 購入者が店舗サイトで自分の注文を確定する | このレシピ |
| 配送・支払いの選択肢が二～六種類あり、料金や所要日数が異なる | 一つの枠内で、各行に料金と所要日数を表示 |
| 配送できない日がある | 選択可能な期間を設定したカレンダー |
| 以前と同じ内容を再注文する | 一つのボタンと確認 |
| 管理者が管理画面で注文を登録する | [フォームの保存とエラー表示](/ja/recipes/edit/save-and-errors/) |
| ステップ:購入者の決定ではなく、支払いの後の注文の過程 | [注文のステータス](/ja/recipes/progress/order-status/) |

## カート

商品ごとにチェックボックスを置き、メーカー名のチェックボックスでそのメーカーの商品をまとめて選択します。「すべて選択」はカート全体が対象です。「選択した商品を削除」のほか、数量欄でも商品を一つずつ削除できます。削除は取り消せるので確認は挟まず、すぐに商品を取り除いて「元に戻す」付きの通知を表示します。

メーカーを選ぶと、その商品のすべてにチェックが付きます。一つを外すと、メーカーと「すべて選択」は一部選択の表示に変わります。「選択した商品を削除」を押し、通知の「元に戻す」を試してください。

:::example {id="recipes/checkout/cart" label="カート" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## 状態

:::example {id="recipes/checkout/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンではステップを「全4ステップ中2」のように示し、入力欄を一列にします。右の合計欄の代わりに「次へ · 5,070円」のように主ボタンに合計金額を表示します。使用例を全画面で開き、スマートフォン幅で確認してください。

:::example {id="recipes/checkout/phone" label="電話" preview=sandbox}
:::

## 表示密度

注文のページは、ウェブサイトのデザインの一部で、標準的な表示です。コンパクトな表示は、管理者側で同じ選択を行う場合にのみ必要です。

:::example {id="recipes/checkout/density" label="表示密度" preview=sandbox}
:::

## 文言

- 「全選択」「選択を削除」というメッセージが表示され、「カートから削除: 2個の商品」「カートから削除: 80mlのグラス」といった内容とともに、「戻す」ボタンが表示されます。
- 方法：顧客が得られる選択肢は、「配達員」、「提携先（配送拠点）」、「日本郵便」。説明：「ご希望の時間に合わせてお届けします。」
- **所要日数**は「2～3日」「明日」、**料金**は「350円」「無料」のように示します。
- エラー：取るべき行動は、「支払い方法を選択する」と「完全な番号を入力してください」
- 最終ステップにある「注文を確定する」ボタンが、「次」ボタンではなく、表示されています。スマートフォンでは、「次 · 5,070円」と表示されます。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 商品別、メーカー別、全商品の選択 | [チェックボックス](/ja/smart/forms/checkbox/) | `checked`。一部選択は `indeterminate`。 |
| 選択項目の一括削除 | [ボタン](/ja/smart/actions/buttons/) | 「選択した商品を削除」は `appearance="ghost"`、`scheme="on-surface"`、`icon-start="delete"`。未選択時は `disabled`。 |
| 数量変更と個別削除 | [数量入力](/ja/smart/forms/quantity/) | `min="1"`、`removable`、`remove-label="カートから削除"`。`sf-input-quantity-remove` を受けたページ側で行を削除します。 |
| 削除の取り消し | [通知](/ja/smart/feedback/toast/) | `SF.notify({action: {label: '元に戻す', onSelect}})` |
| 進行状況と完了済みステップへの移動 | [ステップ](/ja/smart/navigation/steps/) | `navigation="visited"` と `current`。スマートフォンでは `layout="count"`。 |
| 配送・支払い方法 | [選択カード](/ja/smart/forms/input-choice/) | `layout="list"` で各行の末尾に料金と所要日数を表示。指定は `items[].price`、`term`、`caption`、`badge`。 |
| 利用可能な日 | [日付](/ja/smart/forms/datepicker/) | `min-date`, `max-date` |
| カレンダー上の祝日や倉庫の休業日 | [日付](/ja/smart/forms/datepicker/) | `holidays` — `{date, kind, name?}`：その日に点を付け、名前をグリッドの下に一行で表示 |
| 国旗と国番号 | [電話](/ja/smart/forms/country-code/) | `iso2="jp"`, `preferred` |
| 一列の入力欄 | ページのグリッド | 最大幅 `max-w-g8` |
| 左の「戻る」と右の「次へ」 | [ボタン](/ja/smart/actions/buttons/) | 「戻る」は `appearance="ghost"` と `scheme="on-surface"`、「次へ」は主ボタン。 |
| 注文合計 | ページ内のカード | 右の `bg-surface-card` の列に表示。スマートフォンでは「次へ · &lt;合計額&gt;」とボタン内に表示。 |
| 注文前の確認 | [項目と値の一覧](/ja/smart/content/list-description/) | `items[].label` と `value` |

## アクセシビリティ

- 商品を示すチェックマークには、商品の名前が記載され、メーカーを示すチェックマークには、メーカーの名前が記載されます。「部分的に選択された」は、「部分的にマークされています」と読み取られます。
- 買い物かご内の数量を調整する際、タブキーを押すと、「買い物かごから削除」というボタンが選択されます。また、「0」を入力したり、Enterキーを押したりすることも、商品を削除します。
- フォーカスが「すべてを選択」に移行し、「元に戻す」というメッセージは、より丁寧な表現で提示されます。

- 配送方法はラジオボタンとして操作します。上下の矢印で選び、Tab で次の入力欄に移動します。
- ステップは、番号付きのリストです。現在のステップは強調表示され、完了したステップは戻すボタンがあります。
- キーボードからカレンダーを開きます。選択できない日は選択されず、表示されます。
- まとめると、「ご注文」という領域です。金額の変更は、毎回通知されず、注文確定時にのみ行われます。スマートフォンでは、ボタンを押すことで金額が表示されます：「次へ、5,070円」。

## 実装のポイント

- 各配送方法の料金と所要日数を一覧に示し、選択肢を開かなくても比較できるようにします。
- 利用できない配送方法も非表示にせず、無効にした理由を示します。
- 合計は失われません。狭い画面でも、スワイプで隠すこともなく、メインのボタンに表示されます。

## AI 向けコピー

```html
<!-- レシピ SIMAI Framework 「注文・発行 ui-1ed6b6c9a040.
ルール:
1. sf-steps navigation="visited" に配送、連絡先、支払い、確認の各ステップを指定する。狭い画面では layout="count"。
2. 配送・支払いは sf-input-choice layout="list"。label、caption、price、term、badge を使う。利用できないものは disabled にし、caption に理由を示す。
3. 配送日は sf-input-date の min-date と max-date で制限する。電話番号は sf-input-country iso2="jp"。
4. 入力欄は最大幅 max-w-g8 の一列。「戻る」は先頭の ghost on-surface、主ボタンは末尾。最終ステップの主ボタンは「注文を確定する」。
5. 右列に注文合計を置く。幅 44rem 未満では右列を省き、主ボタンに「次へ · 5,070円」のように金額を表示する。
6. 各商品、メーカー、全商品に sf-checkbox を置く。一部選択は indeterminate。「選択した商品を削除」は sf-button ghost on-surface icon-start="delete"。未選択時は disabled。
7. 数量は sf-input-quantity min="1" removable remove-label="カートから削除"。sf-input-quantity-remove を受けてページ側で商品行を削除する。
8. 商品の削除は即時に行い、SF.notify の action に「元に戻す」を用意する。 -->
<sf-steps aria-label="注文手続き" navigation="visited" current="1"
  items='[{"label":"カート"},{"label":"配送"},{"label":"支払い"},{"label":"確認"}]'></sf-steps>
<sf-input-choice layout="list" label="配達方法" name="delivery" required items='[
  {"value":"courier","label":"配送で","caption":"快適な間隔で運ぶ。","price":"350 円","term":"2–3 日々"},
  {"value":"pickup","label":"発行点","caption":"もっと 2 000 ポイント","price":"150 円","term":"1–2 日々","badge":"利益"}]'></sf-input-choice>
<sf-input-date label="配達日" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="電話" iso2="jp" required></sf-input-country>
<sf-button id="next" text="次に"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? '次に · 5 070 円' : '次に');
  narrow.addEventListener('change', label);
  label();
</script>
```

## 使用箇所

Larena の店舗や、カートを備えた顧客サイトで使います。

## 留意点

配送可能な期間は `min-date` と `max-date`、週末の扱いは `weekend` で指定します。

## 関連項目

- [注文・申請のステータス](/ja/recipes/progress/order-status/)
- [カードによる選択](/ja/smart/forms/input-choice/), [日付](/ja/smart/forms/datepicker/), [電話](/ja/smart/forms/country-code/)
- [ステップ](/ja/smart/navigation/steps/)
