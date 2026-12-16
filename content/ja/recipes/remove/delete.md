---
title: "削除"
description: "誰に影響するか、元に戻せるかに応じて、削除後の取り消し、行内での確認、名前の入力を求めるダイアログを使い分けます。"
---

# 削除

削除前に確認するかどうかは、ほかの人にも影響するか、復元できるかで決めます。自分の項目で復元できる場合はすぐに削除し、通知に「元に戻す」を用意します。共有項目は同じ行で確認します。復元できず多くの人に影響する場合は、ダイアログで影響を説明し、確認の文言と対象の名前の入力を求めます。

## 使用例

### 質問なしで

フィルターを「⋯」から削除すると、すぐに消え、隅に「元に戻す」という通知が表示されます。

:::example {id="recipes/delete/own" label="自分のフィルター" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### 一般的な問題は、ライン

カートをクリック: 内容が質問形式に変わります。「キャンセル」は内容を元に戻し、カートにフォーカスを戻します。

:::example {id="recipes/delete/shared" label="プロジェクトファイル" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### 返すことはできない - 窓

「削除したいサイトを選択し、赤いボタンをクリックする際、何も入力せずにカーソルを移動すると、説明が表示されます。」

:::example {id="recipes/delete/final" label="サイトの削除" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## 適した場面

| 何を削除する | どうやって尋ねるか |
|:---|:---|
| 自分だけが使い、復元できるフィルター、下書き、表示設定 | すぐに削除し、通知に「元に戻す」を表示 |
| プロジェクト内のファイル、コメント、メンバーなど共有項目 | 「削除」を押した行で確認 |
| サイト、データベース、全データなど、復元不能または影響範囲が大きい対象 | ダイアログに影響と「元に戻せません」を表示し、対象名の入力を求める |

危険な行為であり、削除しない—サイトを停止したり、設定をリセットしたり—、同じように、2つの質問を尋ねる。

## 状態

削除されたものはすぐに消去され、ポップアップメッセージには「元に戻す」というオプションが表示されます。削除処理中、ボタンは使用できません。削除に失敗した場合は、理由と再試行を提案する通知が表示されます。削除された場所を特定するための情報が表示されます。

:::example {id="recipes/delete/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

電話の画面で、確認ウィンドウが全画面表示になり、ボタンは縦に並んで、全幅で表示されます。一番上のボタンは危険です。画面例を全画面表示し、電話の幅を選択してください。

:::example {id="recipes/delete/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面での確認は、簡潔な構成で：`data-sf-density="compact"` テキスト、入力欄、ボタンを最小限にまとめる。

:::example {id="recipes/delete/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 行のメニューから削除 | [リスト](/ja/smart/content/list/) | `actions` に `{id: 'delete', destructive: true}` を追加 |
| 「元に戻す」 | [トースト](/ja/smart/feedback/toast/) | `title` に削除した対象を含め、`action-text="元に戻す"` と `duration="8000"` を指定 |
| 行のごみ箱ボタン | [アイコンボタン](/ja/smart/actions/icon-buttons/) | `icon="delete"`、`appearance="ghost"`、`scheme="on-surface-variant"`。対象名を `aria-label` に含める |
| 行の中で確認 | [確認](/ja/smart/actions/confirm/) | `question` に削除対象と影響を受ける人を明記。`status="danger"`、`accept-text="削除"` |
| ダイアログを開く | [ボタン](/ja/smart/actions/buttons/) | `status="danger"`、`appearance="outline"`、`data-sf-modal-open` |
| ダイアログ | [モーダル](/ja/smart/overlays/modal/) | `heading` に対象名を含む質問を置く。フォームは `slot="content"` に置き、`show-footer="false"` を指定 |
| 影響の説明 | 背景付きの領域 | `bg-surface-container radius-surface p-1`。重要な一文は独立した行に置き、`weight-5` で強調 |
| 対象名の入力 | [テキスト入力](/ja/smart/forms/inputs/) | 「確認のため〇〇と入力してください」と案内し、入力前に削除を押したら `error-message` を表示 |
| ダイアログの操作 | [ボタン](/ja/smart/actions/buttons/) | 最初に塗りつぶしの赤い削除ボタン（`status="danger"`）、次に「キャンセル」（`appearance="ghost"`、`scheme="on-surface"`） |

## アクセシビリティ

- 確認ダイアログには `role="alertdialog"` と質問形式の見出しを付け、開いたときは安全な「キャンセル」にフォーカスを置きます。
- Escape で閉じると、フォーカスは開いたボタンに戻ります。
- 対象名の入力欄を、入力すべき文字列の説明と関連付けます。
- トーストの「元に戻す」ボタンに分かりやすい名前を付けます。ボタンにフォーカスがある間はトーストを消しません。

## 実装のポイント

:::example {id="recipes/delete/do-dont" label="実装のポイント"}
:::

- 「12 月の見積書.xlsx を削除しますか？」のように何が消えるかを明記し、ボタンにも「削除」と表示します。「よろしいですか？」と「確認」だけでは読み飛ばされます。
- 危険な操作とエラーはどちらも赤を使いますが、ボタンやメニューの削除操作には `status="danger"`、入力エラーやエラー通知には `error` を使います。
- 取り消せる自分用の設定まで毎回確認すると、本当に重要な確認も読み飛ばされます。
- ダイアログの赤い削除ボタンは常に塗りつぶしで、対象名を入力する前も押せます。先に押した場合は入力欄にフォーカスを移し、必要な入力を案内します。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「削除」。リリース ui-1ed6b6c9a040。
実装のルール：
1. ほかの利用者への影響と復元の可否で確認方法を選ぶ。
2. 本人だけが使い、復元可能なものはすぐに削除する。sf-toast に「…を削除しました」、action-text="元に戻す"、duration="8000" を指定し、sf-toast-action で復元する。
3. 共有項目では対象行を sf-confirm に切り替える。question に削除対象と影響範囲を書き、status="danger"、accept-text="削除" を指定する。キャンセル時は元の行に戻し、削除アイコンにフォーカスを戻す。
4. 復元できない場合は sf-modal を使い、heading に対象名を含む質問を書く。slot="content" にフォームを置き、show-footer="false"。bg-surface-container radius-surface p-1 に影響を示し、「元に戻せません」を weight-5 の独立した行で表示する。確認用の入力欄で対象名を求める。
5. 先頭に塗りつぶしの sf-button native-type="submit" status="danger"、続いて「キャンセル」に appearance="ghost" scheme="on-surface" data-sf-modal-close を指定する。入力が一致しないまま送信したら invalid を設定し、入力欄にフォーカスする。
6. ダイアログはフォームのコピーを表示するため、submit と input のイベントリスナーを document に登録する。
7. 破壊的なボタンやメニュー項目には status="danger"、入力欄やメッセージには error を使う。「よろしいですか」だけで済ませず、対象と結果を明記する。 -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="サイト削除" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="サイト削除 shop-example?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">サイトが離れる, 3 データベース, 1,2 GBファイルと 14 バックコピー.</p>
        <p class="m-0 weight-medium">返すことはできない。.</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="確認するには、入力してください。 shop-example" autocomplete="off" error-message="入力 shop-example — 削除を確認する"></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="サイト削除"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="キャンセル" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

窓の幅は `width` で、結果の板はページに収集されます。

## 関連項目

- [レコード一覧](/ja/recipes/find/resource-list/)
- [レコードの詳細](/ja/recipes/edit/record-card/) - 「削除」メニューに「<」
