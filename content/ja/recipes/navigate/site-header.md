---
title: "サイトヘッダー"
description: "ロゴ、セクション、検索、言語、テーマ、カートを一列に並べます。スマートフォンではセクションをメニューボタンにまとめます。"
---

# サイトヘッダー

ロゴ、セクション、ツールを一列に並べます。訪問者は現在位置を確認し、セクションの移動、検索、言語やテーマの変更を行えます。スマートフォンではセクションをメニューボタンにまとめ、検索とカートはヘッダーに残します。

## 使用例

ポンプを販売するオンラインストアのヘッダーです。 「カタログ」セクションは、矢印でサブセクションを開きます。「検索」は、虫眼鏡または ⌘K / Ctrl+K で開くことができます。「検索が利用できない」を有効にすると、検索ウィンドウにエラーが表示されます。このヘッダー自体は正常に動作します。

:::example {id="recipes/site-header/overview" label="アクアボールストア" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 公開サイト、オンラインストア、ドキュメントサイト、ポータル | このレシピ |
| 管理画面やマイページなど、セクションを持つアプリ | 「管理画面のレイアウト」に従い、左側にセクション一覧を置く |
| 第 1 階層のセクションが 7 件を超える | `overflow="more"` で収まらない項目を「その他」に移し、現在のセクションは行内に残す |
| 単一言語のサイト | 言語選択を省略 |
| 店舗以外のサイト | カートを省き、検索・言語・テーマの順に配置 |

## 状態

:::example {id="recipes/site-header/states" label="ヘッダーの状態" preview=sandbox}
:::

検索の障害は検索ダイアログ内で扱います。「検索を利用できません」を有効にして検索を開くと、ヘッダーを操作できるままエラーを確認できます。

## スマートフォンでの表示

スマートフォンの幅で例を開いてください。セクションと言語選択は ☰ メニューに移り、ヘッダーには検索・テーマ・カート・☰ が並びます。タブレット以上では検索・言語・テーマ・カートの順です。言語選択はどちらも `mode="menu"` とし、`tools` スロット側に `hidden sm:inline-flex`、`actions` 側に `sm:hidden` を指定します。メニューボタンは既定で左端、ストアではカートの後の右端に置きます。パネルはボタンと同じ側から開き、閉じるボタンはメニューボタンと同じ位置に現れます。

:::example {id="recipes/site-header/phone" label="右と左のメニューボタン" preview=sandbox}
:::

## 表示密度

公開サイトの標準は通常の表示密度です。狭いカタログやドキュメントのヘッダーでは、そのコンテナだけをコンパクト表示にできます。

:::example {id="recipes/site-header/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- セクションのタイトルは、ページそのもののタイトルと同じように、名詞です。「カタログ」「配送」「お問い合わせ」
- 検索のサインは、私たちが求めているものを「ポンプ、フィルター、品番で検索」と呼びます。
- ボタンに文字がない場合、音声読み上げ担当者向けの名称は、「検索」、「カート」です。カート内の数字は、その数字が示すものを表します：「カート内の商品数」。
- 検索エラーが表示され、「検索は現在利用できません。しばらく後に再度お試しください。」

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| ヘッダー | [サイトヘッダー](/ja/smart/composite/site-header/) | `brand`、`nav`、`tools` の各スロットを使います。ストアでは `menu-placement="inline-end"` を指定します。 |
| ロゴ | リンク | `slot="brand"` にトップページへのリンクを置きます。 |
| セクション | [メニュー](/ja/smart/navigation/menu/) | `orientation="horizontal"`、`appearance="navigation"`。サブセクションは矢印の下のパネルに表示し、現在のセクションは `current` で指定します。 |
| ツール | [アイコンボタン](/ja/smart/actions/icon-buttons/)、[言語選択](/ja/smart/navigation/language/) | `tools` に検索・言語・テーマ・カートの順で配置します。メニューボタンは最後に置き、間隔には `gap-1/3` を使います。 |
| スマートフォンでの言語選択 | [言語選択](/ja/smart/navigation/language/) | `actions` スロットに `sm:hidden` を指定し、セクションと一緒に ☰ メニューに表示します。ヘッダー行の言語選択には `hidden sm:inline-flex` を指定します。 |
| テーマ | [アイコンボタン](/ja/smart/actions/icon-buttons/) | 一つの `theme-cycle` ボタンで、現在と反対の配色、もう一方の配色、システム設定の順に切り替えます。 |
| 検索 | [検索](/ja/smart/composite/search/) | `sf-search` に `provider` でデータを渡します。⌘K／Ctrl+K で開きます。 |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. タブ：ロゴ、セクション、検索、言語、テーマ、カート（スマートフォンでは、メニュー ☰ 内の言語設定） 。セクション内に階層がある場合、リンクと個別の矢印ボタンが必要です。
2. セクションの矢印ボタンにフォーカスを合わせ、Enter または Space でパネルを開きます。Escape で閉じると、フォーカスは矢印ボタンに戻ります。
3. ⌘K / Ctrl+K で、どこからでも検索を開けます。Escape キーで検索バーをクリアし、もう一度 Escape キーを押すと、ウィンドウを閉じます。
4. スマートフォンに、メニューボタンが表示され、パネルが開いているかどうかを知らせています。パネルはフォーカスを保持し、Xマークで閉じ、フォーカスをボタンに戻します。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| 現在のセクション | 「カタログ、現在のページ」 | `current` メニュー |
| カート | 「カート内の商品 2 点」 | `aria-label` と `badge-label` |
| テーマ | 「テーマはライトです。押すとダークに切り替わります」 | `theme-cycle` |
| 言語 | 「サイトの言語：日本語」 | `label` 言語の選択 |
| 検索ウィンドウ | 「ストア内を検索」ダイアログ | `label` 検索中 |

## 実装のポイント

:::example {id="recipes/site-header/do-dont" label="実装のポイント" preview=sandbox}
:::

- 一つのテーマボタン。このボタンは、クリックされたときに何が行われるかを指定します。
- 検索、表示設定に続いて、ストアの主操作であるカートを端に置きます。スマートフォンではカートの隣にメニューボタンが続きます。
- ロゴはトップページへ誘導します。「トップページ」の項目は、セクションに必要ありません。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「サイトヘッダー」。リリース ui-1ed6b6c9a040。
実装のルール：
1. sf-header-site の slot="brand" にトップページに戻るロゴリンクを置く。
2. sf-menu orientation="horizontal" appearance="navigation" を使い、現在のセクションを current で指定する。7 セクションを超えたら overflow="more" にする。
3. slot="tools" は検索、言語、テーマ、カートの順とし、店舗以外のサイトではカートを省く。間隔は gap-1/3。
4. テーマの変更は sf-button-icon theme-cycle 一つで行う。言語選択は sf-language mode="menu" とし、単一言語サイトでは省略する。
5. スマートフォンでは言語選択を ☰ メニューに移す。slot="tools" 側のラッパーに class="hidden sm:inline-flex"、slot="actions" 側の二つ目の sf-language に class="sm:hidden" を指定する。タブレット以上ではヘッダー行に表示する。
6. スマートフォンのメニューボタンは既定で左端。店舗では menu-placement="inline-end" にしてカートの後ろに置く。
7. アイコンだけのボタンは aria-label、カートの件数は badge-label で読み上げられるようにする。
8. 検索には provider 付きの sf-search を使う。検索エラーは検索ウィンドウ内で表示し、ヘッダーの操作は保つ。 -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">アクアボール</a>
  <sf-menu label="ショップのセクション" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"カタログ","href":"/catalog/"},{"id":"delivery","label":"配送","href":"/delivery/"},{"id":"contacts","label":"連絡先","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="検索"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="ja en" mode="menu" label="サイトの言語"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="カート" badge-count="2" badge-label="カート内の商品"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="ja en" mode="menu" label="サイトの言語"></sf-language></div>
</sf-header-site>
<sf-search label="ストア内を検索" placeholder="ポンプ、フィルター、品番で検索"></sf-search>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| simai.io と SIMAI サイト | 全ページのヘッダー |
| Larena のサイトとオンラインストア | サイトテーマのヘッダー |
| Docara | ドキュメントのヘッダー(左のメニューボタン) |
| ui-effects | エフェクトカタログのヘッダー |

## 言語ボタン

言語のボタンは、アイコンと「JA ▾」です。スマートフォンでは、言語はメニュー ☰ に移動します。狭いヘッダーには、検索、テーマ、およびカートが表示されます。

## 関連項目

- [サイトヘッダー](/ja/smart/composite/site-header/) ヘッダーの設定一覧
- [メニュー](/ja/smart/navigation/menu/) セクションとサブセクション
- [検索](/ja/smart/composite/search/) - 検索ダイアログとデータの取得
