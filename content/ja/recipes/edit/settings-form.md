---
title: "設定フォーム"
description: "レコードやアプリの設定をセクション別のカードにまとめ、ラベル付きの入力欄、チェックボックス、一つの保存ボタンと結果通知を配置します。"
---

# 設定フォーム

サイト、プロジェクト、プロフィールの設定を変更するページです。設定をセクションに分け、見出し付きのカードにまとめます。最後のセクションの下に「保存」と「キャンセル」を置きます。エラーは該当する入力欄に、保存の完了は画面隅の通知に表示します。

## 使用例

名前を空にして「保存」を押すと、エラーが表示されて該当欄にフォーカスします。名前を入力して保存すると画面の隅に通知が出ます。「キャンセル」で保存前の値に戻せます。

:::example {id="recipes/settings-form/overview" label="サイト設定" preview=sandbox log="change" log_console=true log_open=false}
:::

## 適した場面

- 五、六個以上の設定を、用途ごとにグループ化できる場合。
- 複数の変更を一つのボタンでまとめて保存する場合。

すぐに反映される一、二個の設定は、「保存」ボタンを置かずにページ上のスイッチにします。表示密度、列、並べ替えなどの表示設定は[設定パネル](/ja/smart/navigation/settings/)で開き、二、三項目の短いフォームはダイアログで開きます。管理画面のサイト設定で、値を「すべてのサイト」レベルから引き継ぐ場合は、レシピ[管理画面の設定ページ](/ja/recipes/edit/admin-settings/)を参照してください。

## 状態

「保存」で入力エラーが見つかったら、欄の下に修正方法を示します。保存中はボタンを処理中にして再送信を防ぎます。成功したら短い確認、失敗したら入力内容を保持してエラーを表示します。

:::example {id="recipes/settings-form/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは欄を一列にして横幅いっぱいに広げ、ラベルを欄の上に置きます。「保存」「キャンセル」はフォーム下端に一列で並べます。

:::example {id="recipes/settings-form/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面ではルートに `data-sf-density="compact"` を指定し、入力欄、チェックボックス、ボタンの密度をそろえます。

:::example {id="recipes/settings-form/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 見出しと経路 | [ページヘッダー](/ja/smart/composite/page-header/) | `heading` にタイトルを設定。パンくずリストは設定の対象レコードを経由します。 |
| セクション | [カード](/ja/components/content/card/) | `section.sf-card` タイトル `h2`; カードの間 `gap-3`, 内部 - カード自体の出力; 形状の列は `max-w-h0` より広くありません |
| テキスト入力 | [テキスト入力](/ja/smart/forms/inputs/)、[複数行入力](/ja/smart/forms/textarea/) | 欄の上に `label`、説明は `hint`、必須欄には `required` と `error-message`。 |
| 1 選択 | [ラジオボタン](/ja/smart/forms/radio/) | `fieldset` と `legend` でグループ化。選択肢 `description` |
| オン／オフ | [チェックボックス](/ja/smart/forms/checkbox/) | `label` と `description`。「保存」で確定する設定にはチェックボックスを使います。スイッチは即時反映用です。 |
| 一つの回答を構成する複数の欄 | [テキスト入力](/ja/smart/forms/inputs/) | 市区町村と郵便番号は `flex flex-wrap gap-1` で同じ行に置きます。郵便番号のラッパーは `w-e6`、市区町村は `flex-auto w-f6`。 |
| 操作 | [ボタン](/ja/smart/actions/buttons/) | 「保存」は既定の外観と `native-type="submit"`。「キャンセル」は `native-type="reset"`、`appearance="ghost"`、`scheme="on-surface"`。 |
| 結果 | [通知](/ja/smart/feedback/toast/) | `status="success"`、 `duration="5000"`、コンテナで `role="status"` 角 |

## アクセシビリティ

- すべての入力欄に見えるラベルを付け、ヒントとエラーを対応する欄に関連付けます。
- 保存時にエラーがあれば、最初のエラー欄にフォーカスします。
- ラジオボタン「誰がサイトを見る」グループ - `fieldset`と `legend`。
- 保存結果は「設定が保存されている」と表示されます。
- キーボードのルート:セクションの順序のフィールド → 「保存」 → 「キャンセル」

## 実装のポイント

:::example {id="recipes/settings-form/do-dont" label="実装のポイント"}
:::

- 「キャンセル」は控えめなボタンにします。赤は削除など取り消せない操作に使います。
- 入力エラーと修正方法は対象の欄の下に表示します。
- ラベルは入力中も見えるように欄の上に置きます。プレースホルダーは入力例に使います。
- 「保存」はフォームに一つだけ置きます。カードごとに置くと、どこまで保存されるかが分かりにくくなります。
- 枠付きのフィールドは、表示形式は変更しません。塗りつぶしは、テーブル上の検索やフィルタリングのみに使用します。テーブルのグレーの部分には、先頭のセクションカードを表示するためには、設定しません。理由については、第[形状:フォンとグループ](/ja/guide/colour/forms/)の章を参照してください。

同じ設定をドロワー内に置く場合、内側のカードは省き、見出しと行でグループ化します。[ドロワー内のフィルター](/ja/recipes/find/filter-drawer/)を参照してください。

## AI 向けコピー

```html
<!-- レシピ SIMAI Framework 「形式「発行」 ui-1ed6b6c9a040.
ルール:
1. 管理画面ルートは data-sf-density="compact"。sf-header-page の経路に対象レコードを含める。
2. フォームは最大幅 max-w-h0 の一列。各セクションは section.sf-card と h2 class="m-0 text-1 weight-medium" で構成する。
3. label は欄の上、入力例は placeholder、説明は hint。カード内の入力欄には枠を付ける。
4. 必須項目には required と error-message を指定する。検証に失敗したら invalid を設定して該当フィールドにフォーカスする。フォーム上部に共通のエラーバナーは置かない。
5. 一つ選ぶ場合は fieldset と legend で sf-radio をまとめる。オン／オフは label と description を持つ sf-checkbox。保存するまで切り替えない。
6. 最終セクションの下に sf-button native-type="submit" text="保存" と sf-button native-type="reset" appearance="ghost" scheme="on-surface" を並べる。
7. 保存結果は role="status" のコンテナー内に sf-toast status="success" icon="check_circle" duration="5000" で示す。 -->
<div data-sf-density="compact">
  <sf-header-page heading="サイト設定">
    <sf-breadcrumbs slot="path" aria-label="ページへのパス" items='[{"label":"サイト","href":"/sites/"},{"label":"北風店」","href":"/sites/s1/"},{"label":"設定"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">主要</h2>
      <sf-input id="settings-name" name="name" label="サイト名" required error-message="名称を入力"></sf-input>
      <sf-input name="domain" label="アドレス" input-type="url" placeholder="https://example.ru" hint="このサイトは訪問者に開きます。"></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">アクセス</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">サイトの公開範囲</legend>
        <sf-radio name="access" value="all" label="すべての訪問者" checked></sf-radio>
        <sf-radio name="access" value="link" label="リンクを知っている人のみ" description="サイトは検索されません。"></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="検索システムで表示" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">手紙の住所</h2>
      <sf-input name="street" label="町名・番地"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="都市"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="郵便番号" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="保存する"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="キャンセル"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', '設定保存');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## 関連項目

- [レコードの詳細](/ja/recipes/edit/record-card/) 設定がどこから開かれるのか
- [削除](/ja/recipes/remove/delete/) - 危険な設定:サイトを削除し、データを削除する
