---
title: "レコードの詳細"
description: "レコードの詳細ページに、一覧に戻る経路、操作付きの見出し、ラベルと値の組、変更履歴を配置します。"
---

# レコードの詳細

一覧の行を開くと、サイト、注文、利用者など、一件のレコードの詳細を確認できます。上部に一覧へ戻る経路とレコードへの操作を置き、その下に項目名と値を並べたカード、「編集」ボタン、変更履歴を表示します。

## 使用例

ヘッダーの「⋯」からその他の操作を開けます。影響の大きい操作はメニューの末尾にあります。狭い画面では、履歴が詳細情報の下に移ります。

:::example {id="recipes/record-card/overview" label="サイト" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## 適した場面

- 一件のレコードの閲覧が中心で、必要に応じて編集する場合。
- 情報は短い:住所、タイプ、期間、責任者、金額。

レコードを頻繁に、一項目ずつ編集する場合は[レコードの詳細](/ja/sets/view/properties/)を使います。各値をその場で編集できます。列の中にラベルなしで2〜4個の数値をまとめて示すには[ダッシュボードのサマリータイル](/ja/recipes/notify/dashboard/)を使います。

## 状態

読み込み中は各セクションと同じ高さのプレースホルダーを表示します。空の値には「未設定」と表示し、問題のある項目には状態と短い説明を添えます。

:::example {id="recipes/record-card/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは各項目を縦に並べ、履歴は詳細情報の後に置きます。「⋯」とセクションごとの「編集」はアイコンボタンとして表示します。全画面の使用例で幅を切り替えて確認できます。

:::example {id="recipes/record-card/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面では画面のルートに `data-sf-density="compact"` を指定し、詳細の行とボタンをまとめてコンパクトにします。

:::example {id="recipes/record-card/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 経路とレコード名 | [ページヘッダー](/ja/smart/composite/page-header/) | `heading` にレコード名、`path` スロットに[パンくずリスト](/ja/smart/navigation/breadcrumbs/)を置き、末尾の項目はリンクにしません。 |
| サイトへの移行 | [ボタン](/ja/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"`, `href` |
| その他の操作 | [アイコンボタン](/ja/smart/actions/icon-buttons/)と[コンテキストメニュー](/ja/smart/navigation/context-menu/) | `icon="more_horiz"`、`aria-label`、`aria-haspopup="menu"`。危険な操作は `danger: true` とし、メニューの最後に置きます。 |
| セクション | [カード](/ja/components/content/card/) | `section.sf-card` タイトル `h2` とボタン「変更」 `appearance="ghost"` `scheme="on-surface"` |
| 詳細情報 | [項目と値の一覧](/ja/smart/content/list-description/) | `empty-text="未設定"`。状態は各行の `status`、パスは `mono` と `copy`。 |
| 履歴 | [タイムライン](/ja/smart/content/list-timeline/) | `size="1/2"`。新しいイベントを上に表示します。 |

## アクセシビリティ

- セクションごとに `section` と `h2` を使い、カードを見出しで識別できるようにします。
- 詳細情報を項目名と値の組で読み上げます。状態は色だけでなく言葉でも示します。
- 「⋯」ボタンは「さらにサイトでの操作」と表示され、メニューを開くことを示しています。危険な要素は、最後に表示されます。
- コピーボタンで「コピー」を表示します。
- キーボードの経路：ページ → 「サイトを開く」 → 「⋯」 → 「変更」 → 情報を表示し、操作を行う行。

## 実装のポイント

:::example {id="recipes/record-card/do-dont" label="実装のポイント"}
:::

- 空の値には「未設定」と書きます。「—」だけでは、空なのか読み込み中なのか分かりません。
- 閲覧時は値をテキストで表示し、「編集」から編集画面を開きます。読み取り専用の入力欄は使いません。
- 項目名と値の組だけなら、罫線付きの表よりも説明リストが適しています。
- ヘッダーには主要なリンクボタンを一つ置き、残りの操作は「⋯」にまとめます。

## AI 向けコピー

```html
<!-- レシピ SIMAI Framework 「レコードカード「出力」 ui-1ed6b6c9a040.
ルール:
1. 管理画面のルート — data-sf-density="compact".
2. sf-header-page の heading にレコード名、slot="path" に sf-breadcrumbs を置く。最後の項目には href を指定しない。
3. slot="actions" にサイトへのリンク（sf-button appearance="outline" scheme="on-surface" と href）を置く。他の操作は sf-button-icon と sf-menu-context にまとめ、危険な操作を末尾に置く。
4. 各セクションは section.sf-card。見出しは h2 class="m-0 text-1 weight-medium"、「編集」は sf-button appearance="ghost" scheme="on-surface"。
5. 詳細情報は sf-list-description empty-text="未設定"。状態は status、パスやキーは mono と copy。
6. 履歴は sf-list-timeline size="1/2"。広い画面では情報の横（md:grid-col-3、情報は md:col-span-2）、狭い画面では情報の下に置く。 -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="北風店」">
      <sf-breadcrumbs slot="path" aria-label="ページへのパス" items='[{"label":"サイト","href":"/sites/"},{"label":"北風店」"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="サイト開設" href="https://nord-wind.ru/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="サイトの他のアクション" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="サイトによる行動"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">お知らせ</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="変更する"></sf-button>
        </div>
        <sf-list-description empty-text="指定されていない">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "アドレス", "value": "nord-wind.ru", "href": "https://nord-wind.ru/"},
            {"label": "証明書", "value": "働くまで 14 12月", "status": "success"},
            {"label": "サイトの根源", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "担当者", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">歴史</h2>
        <sf-list-timeline size="1/2" label="サイトの歴史">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "バックコピー作成"}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: '止める', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'サイト削除', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

各セクションは独立した説明リストです。項目名の列幅もセクションごとに決まります。

## 関連項目

- [レコード一覧](/ja/recipes/find/resource-list/) カードはどこから開くのか
- [設定フォーム](/ja/recipes/edit/settings-form/) - 開く「変更」
- [削除](/ja/recipes/remove/delete/) - メニューの「削除」項目
