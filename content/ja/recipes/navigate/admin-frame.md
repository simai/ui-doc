---
title: "管理画面のレイアウト"
description: "左のセクションナビゲーションとページ上部のパンくずで現在位置と移動先を示します。スマートフォンではメニューボタンからセクションを開きます。"
---

# 管理画面のレイアウト

左にセクション一覧、ページ上部の見出しの上にパンくずを配置し、現在位置と移動先を示します。アプリ全体にはコンパクトな表示密度を使います。スマートフォンではセクション一覧をメニューボタンにまとめ、ボタンを押すと同じ側からパネルが開きます。

## 使用例

Larena のショップの管理者画面です。列の項目を選択すると、その項目が現在表示され、ページのタイトルが変更されます。「カタログ」を選択すると、サブカテゴリーが表示されます。例として、電話を想定した場合、列がメニューボタンの場所に移動します。

:::example {id="recipes/admin-frame/overview" label="店の管理者" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| サイトの管理画面、SIMAI Pro、マイページなど、セクションを持つアプリ | このレシピ |
| 公開サイト、オンラインストア、ドキュメントサイト | 「サイトヘッダー」のレシピでセクションを横並びにする |
| グループと項目を二列で並べる | 現行仕様では、一列に二階層のメニューを置く |

## 状態

フレームはすべての状態でも基本のまま：メニューは機能し、ページの内容のみが変化します。

:::example {id="recipes/admin-frame/states" label="カーカスの状態" preview=sandbox}
:::

## スマートフォンでの表示

画面幅に合わせて最初の例を開きます。列はありません。左側にメニューボタンがあります。クリックすると、同じメニューのあるパネルが表示され、選択することでパネルが閉じます。タイトル上にあるパスは、「… › 親」という1行に短縮されます。

## 表示密度

アドミンは、コンパクトなデザインが特徴です。メニューの行やボタンは32ピクセル、テキストのサイズは14ピクセルです。通常の表示では、製品がそう定める場合にのみ適用されます（例えば、ウェブサイトの個人用アカウント）。メニューの列は、どちらの表示でも16remです。

:::example {id="recipes/admin-frame/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- 部分は「ページ」、「注文」、「バックアップコピー」です。
- メニューグループは「サイト」、「管理」の意味です。
- パンくずリストには親だけを表示します。現在のページ名は見出しで分かります。
- 主操作のボタンには「ページを作成」のように実行する操作を示します。
- 「サーバーが応答しません。他のセクションは利用できます」と、使い続けられる範囲を伝えます。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| セクション一覧 | [メニュー](/ja/smart/navigation/menu/) | `appearance="navigation"`。グループは `{group: true, label, items}`、アイコンは第 1 階層のみ。現在位置を `current`、検索を `search` で指定 |
| サイドバーの幅 | ページのルール | 通常・コンパクトともに `16rem`。画面幅が 60rem 未満ならメニューボタンとパネルに切り替える |
| パンくずリスト | [パンくずリスト](/ja/smart/navigation/breadcrumbs/) | `slot="path"`、`current="none"` で親だけを表示 |
| 見出し、件数、主操作 | [ページヘッダー](/ja/smart/composite/page-header/) | `heading`、`count`。主操作は `actions` スロット |
| データなし・エラー | [空の状態](/ja/smart/feedback/empty-state/) | `kind="no-data"`、`kind="error"` |
| メニューボタンとパネル | [アイコンボタン](/ja/smart/actions/icon-buttons/)、[ドロワー](/ja/smart/overlays/drawer/) | `aria-controls` にパネルの ID を指定。`placement="inline-start"`、`controlled` |
| 表示密度 | `data-sf-density="compact"` | アプリ全体に指定 |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. Tab の最初の項目はメニューの項目です。現在の項目は現在表示されているページとして示されます。
2. 「カタログ」は、Enterキーまたはボタンのスペースキーで開きます。その後は、リンクをたどるように、通常のタブ操作を行います。
3. 次に、ページのタイトル、「ページを作成」、コンテンツを表示します。
4. スマートフォンに、メニューボタンが表示し、パネルが開いているかどうかを知らせています。パネルはフォーカスを保持し、「Esc」キーを押すとパネルを閉じ、フォーカスをメニューボタンに戻します。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| メニュー | 「管理画面のセクション」ナビゲーション | メニューの `label` |
| 「注文」の件数 | 「注文、12」 | `count` |
| メニューボタン | 「セクション、折りたたみ」 | `aria-label`、`aria-controls` |
| パネル | 「shop.example.jp」ダイアログ | ドロワーの `heading` |

## 実装のポイント

:::example {id="recipes/admin-frame/do-dont" label="実装のポイント" preview=sandbox}
:::

- 現在のセクションは背景色と太字で示し、ひと目で現在位置が分かるようにします。
- 読み込み中やエラーでもレイアウトを保ちます。該当する内容だけを更新し、メニューとヘッダーはそのまま表示します。
- パネルはメニューボタンと同じ側から開きます。視線や指を反対側に移す必要がありません。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「管理画面のレイアウト」。リリース ui-1ed6b6c9a040。
実装のルール：
1. アプリ全体に data-sf-density="compact" を指定する。
2. 左の幅 16rem の列に sf-menu appearance="navigation" を置く。グループは {group: true, label, items} とし、最大 2 階層、アイコンは第 1 階層だけにする。current は現在のセクション、多数の項目がある場合は search を使う。
3. sf-header-page の見出しの上に sf-breadcrumbs slot="path" current="none" で親だけを表示する。件数は count、主操作は sf-button slot="actions" に置く。
4. 60rem 未満では列を隠し、sf-button-icon icon="menu" aria-label="セクション" aria-controls="<パネルID>" と sf-drawer placement="inline-start" controlled に同じメニューを配置する。セクション選択後は閉じる。
5. 空の状態やエラーはメイン領域の sf-empty-state で表示し、メニューとヘッダーは残す。初回描画では行と同じサイズの sf-skeleton を置く。 -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="アドミン画面のセクション">
    <sf-menu appearance="navigation" label="アドミン画面のセクション" current="pages" items='[{"group":true,"label":"サイト","items":[{"id":"pages","label":"ページ","href":"/admin/pages","icon":"description"},{"id":"orders","label":"注文","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="ページ" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"サイト","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="ページを作成"></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="shop.example.ru">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| Larena 管理画面 | サイトとショップのすべてのセクション |
| SIMAI Pro | アプリ全体 |
| ポータル simai.io | 個人用オフィス(通常の密度) |

## 留意点

画面のパネルの十字マークは、パネルの奥の方に配置されます。メニューのグループが現在のセクションを強調表示するには、`appearance="navigation"`のように、例示されている通りです。

## 関連項目

- [メニュー](/ja/smart/navigation/menu/) - グループ、レベル、検索
- [ページヘッダー](/ja/smart/composite/page-header/) — 経路、件数、操作
- [ドロワー](/ja/smart/overlays/drawer/) スマートフォン用のパネル
