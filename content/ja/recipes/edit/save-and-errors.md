---
title: "フォームの保存とエラー表示"
description: "保存中のボタンと完了通知、フォーム上部のエラー一覧から最初のエラーへの移動、タブ別のエラー件数、他の利用者との編集競合を扱います。"
---

# フォームの保存とエラー表示

複数タブにまたがる長い編集では、「保存」を押した直後に、保存の成否、最初のエラー、ほかの利用者の変更との競合が分かるようにします。処理中はボタンに状態を表示し、成功したら画面隅に「保存しました」と通知します。エラーはフォームの上部に一覧で、各入力欄には説明を、タブには件数を表示します。競合には対応を二つ提示します。

## 使用例

サーバーの応答を選んで「保存」を押してください。三件のエラーがある場合、まず概要にフォーカスし、「最初のエラーへ」で該当する入力欄に移動します。

:::example {id="recipes/save-and-errors/overview" label="ニュース" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 即時反映ではなく、「保存」ボタンでレコードを保存する | このレシピ |
| 入力欄が多く、複数のタブに分かれている | 各タブにエラー件数を表示 |
| 二人が同じレコードを同時に編集する可能性がある | このレシピの編集競合の例 |

次の場合は、より単純な方法が適しています。

- 設定は即座に適用されます（スイッチ、テーブルの表示など） – 完了を示す「保存」は不要です。
- 単一のフィールド(検索、サブスクリプション)の形式 - フィールドのエラー、概要なし;
- ステップはたくさん、順序は重要です - ステップマスター([ステップ](/ja/smart/navigation/steps/))。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| エラーが二件以上なら、フォーム上部に「保存できませんでした：N 件のエラー」と最初のエラーへのリンクを表示 | [アラート](/ja/smart/feedback/alert/) | `status="error"`、`action-text="最初のエラーへ"`。概要にフォーカスします。 |
| タブごとのエラー件数 | [タブ](/ja/smart/navigation/tabs/) | `items[].errors`。移動には `goToError()` を使います。 |
| フィールドエラー - 赤いフレームとフィールドの下のテキスト | [テキストフィールド](/ja/smart/forms/inputs/) | `invalid`, `error-message` |
| 「保存」は有効のまま、送信中は処理中と表示 | [ボタン](/ja/smart/actions/buttons/) | `loading` |
| 「キャンセル」を「保存」から 8 px 離して配置 | [ボタン](/ja/smart/actions/buttons/) | `appearance="ghost"` と `scheme="on-surface"` |
| ボタン下の「未保存の変更があります」 | ページ内のテキスト | `text-1/2 color-on-surface-variant` |
| 成功通知は自動で消え、失敗通知は利用者が閉じるまで残る | [`SF.notify`](/ja/guide/functions/actions/notify/) | `status`、`title`、`action`。エラーでは `duration: 0`。 |
| 他の利用者との編集競合をフォーム上部に表示 | [アラート](/ja/smart/feedback/alert/) | `status="warning"`。先方の変更を表示する操作は `action-text`、自分の変更を保存する操作は `secondary-action-text`。 |

## 状態

:::example {id="recipes/save-and-errors/states" label="状態" preview=sandbox}
:::

新しいフォームでは、最初からエラーを表示しません。初回の「保存」以降に表示し、入力の途中でエラーを出さないようにします。

## スマートフォンでの表示

一つの列；タブが行を均等に分割します。フォームのボタンを一つの行に配置します。例を全画面表示し、携帯電話の幅を選択してください。

:::example {id="recipes/save-and-errors/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面では画面のルートに `data-sf-density="compact"` を設定し、入力欄、タブ、ボタンのサイズをまとめて切り替えます。

:::example {id="recipes/save-and-errors/density" label="表示密度" preview=sandbox}
:::

## 文言

| 場面 | 推奨する文言 | 避けたい文言 |
|:---|:---|:---|
| 成功 | 「保存しました」 | 「データを正常に保存することに成功しました！」 |
| エラーの概要 | 「保存できませんでした：3 件のエラー」「最初のエラーへ」 | 「フォームに誤りがあります」 |
| 入力欄 | 「半角英数字とハイフンのみ使用できます」 | 「形式が正しくありません」 |
| 編集競合 | 「14:32 に別の利用者がレコードを変更しました」「相手の変更を表示」「自分の変更を保存」 | 「バージョン競合（409）」 |
| 通信エラー | 「接続できないため保存できませんでした。入力内容は保持されています」「再試行」 | 「Network error」 |

## アクセシビリティ

- 「保存」の操作が失敗した場合、状況に応じて、エラーの集計画面に戻るか、単一のエラー表示画面に戻ります。
- 入力されたフィールドに誤りがある場合、その誤りは「不正」としてマークされ、エラーメッセージは該当のフィールドと関連付けられ、同時に表示されます。
- タブでは「検索、エラー 2 件」のように、名前とエラー件数を読み上げます。
- 占有ボタンは、処理中であることを示します。再度押しても何も送信されません。
- キーボードの操作：タブ → 「保存」→ 「キャンセル」；上下のキー – タブを移動

## 実装のポイント

- ボタンを無効にするだけでは原因が伝わりません。「保存」を押すと問題と修正箇所が分かるようにします。
- 入力エラーは該当する欄、サーバーの保存結果は通知に表示します。
- 他人の編集は、黙って上書きされません。 2つの選択肢があります：相手のバージョンを確認する、または自分のバージョンを保存する。

## AI 向けコピー

```html
<!-- レシピ SIMAI Framework 「保存と形式のエラー」 出版 ui-1ed6b6c9a040.
ルール:
1. 「保存」は sf-button。入力エラーだけで disabled にせず、送信中は loading を表示する。
2. 成功時は SF.notify({status: 'success', title: '保存しました'})。通知は自動で消える。
3. フィールドに invalid と error-message、各タブに tabs.items[].errors を設定。エラーが二件以上なら sf-alert で概要を表示し、最初のエラーに移動できるようにする。
4. 通信や権限のエラーは SF.notify({status: 'error', duration: 0, action: {label: '再試行'}})。入力内容を保持する。
5. 他の利用者が変更した場合は sf-alert status="warning" に変更者と時刻を表示し、action-text と secondary-action-text で双方のバージョンを選べるようにする。
6. 「キャンセル」は appearance="ghost" scheme="on-surface"。「保存」の後に 8 px 空けて置く。 -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="レコードの分野" items='[{"id":"main","label":"主要"},{"id":"seo","label":"検索"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="ページの URL" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="検索の説明" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="保存する"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="キャンセル"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: '保存済み'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `保存されていない: ${errors.length} ミス`);
        alert.setAttribute('action-text', '最初のミス');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // 主人公はすぐにフレームを描くわけではない。
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: '保存されていない: 接続なし', text: '変更は形に残る。.', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## 使用箇所

- レコードフォーム Larena - ニュース、商品、ページ。
- SIMAI Pro のレコード詳細画面
- メールの下書きと送信。

## 留意点

エラーの概要、フォーカスの移動、未保存の通知はページ側で組み合わせます。実装は使用例を参照してください。

## 関連項目

- [メッセージの使い分け](/ja/recipes/notify/which-message/)
- [レコードの詳細](/ja/recipes/edit/record-card/)
- [タブ](/ja/smart/navigation/tabs/)、[テキスト入力](/ja/smart/forms/inputs/)、[通知](/ja/smart/feedback/alert/)
