---
title: "一覧のツールバー"
description: "長い一覧の上に検索、フィルター、列設定、保存済みビュー、表とリストの切り替え、メニュー付きの追加ボタンを配置します。"
---

# 一覧のツールバー

長い一覧の上部に一つのツールバーを置き、名前検索、条件での絞り込み、列選択、保存済みビューへの復帰、表とリストの切り替え、レコード作成をまとめます。頻繁に使う「商品を追加」は一度で実行し、「カテゴリーを追加」「ファイルから読み込む」は同じボタンのメニューに置きます。

## 使用例

検索欄に「プーアル」と入力し、フィルターや列設定を開いてみてください。「すべての商品」ボタンから保存済みビューを選べます。例の上の切り替えで、状態ごとのツールバーと表の表示を比較できます。

:::example {id="recipes/list-toolbar/overview" label="商品" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

表には Pro の[データテーブル](/ja/sets/view/table/)を使います。組み込みツールバーを `toolbar="false"` で無効にし、ページ側で表の上にツールバーを配置します。

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 画面に収まらない件数のレコードから目的のものを探す | 検索とフィルター |
| 同じ条件の一覧を繰り返し使う | フィルターと列設定の後ろに保存済みビューのメニューボタンを置く |
| 2～3種類の作成操作のうち、一つを特によく使う | よく使う「追加」を主ボタンにし、残りを同じボタンのメニューに入れる |
| レコードが20件以下 | 検索だけで十分。フィルターと列設定は省く |
| 製品全体を検索する | 一覧のツールバーではなく共通ヘッダーに検索欄を置く |
| 行を選択している | ツールバーを[選択行の一括操作](/ja/recipes/remove/bulk-actions/)に切り替える |

## 状態

:::example {id="recipes/list-toolbar/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンではリスト表示だけを使います。検索欄は一行全体に広げ、フィルター・列・追加はアイコンで表示します。各パネルは下から開きます。例を全画面で開き、スマートフォンの幅を選んでください。

:::example {id="recipes/list-toolbar/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面のルートに `data-sf-density="compact"` を指定すると、検索欄、ボタン、余白が一段小さくなります。

:::example {id="recipes/list-toolbar/density" label="表示密度" preview=sandbox}
:::

## 文言

- **検索のヒント**には「商品名または品番で検索」のように検索対象を示します。
- **主ボタン**には「商品を追加」と対象を明記します。「カテゴリを追加」「ファイルから読み込む」はメニューに置きます。
- **保存済みビュー** —「自分の下書き」「在庫切れ」のように、利用者が内容を識別できる名前を付けます。
- **検索結果が空の場合**は、結果と次の操作を伝えます。「一致する商品がありません。フィルター条件を減らしてください。」

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 検索 | [テキストフィールド](/ja/smart/forms/inputs/) | `appearance="filled"`、`icon-start="search"`、`input-type="search"` と `aria-label` |
| フィルター | [設定](/ja/smart/navigation/settings/) | `look="panel"`、`apply="button"`。内側のボタンで開き、「適用（N件）」「リセット」を表示 |
| 列の表示・順序・固定・検索 | [設定](/ja/smart/navigation/settings/) | `look="panel"`、`search`、`type: 'fields'`。変更はすぐに適用 |
| 保存済みビュー | [ボタン](/ja/smart/actions/buttons/) | フィルターと列設定の後ろに配置。`menu` を使い、現在のビュー名を `text` に表示。最後の項目は「ビューとして保存…」 |
| 表／リスト | [セグメント切り替え](/ja/smart/actions/segmented/) | 表の `layout` を変更し、選択をビューに保存 |
| 商品を追加 | [ボタン](/ja/smart/actions/buttons/) | `split` と `menu`。頻度の低い作成操作をメニューに置く |
| 表 | [データテーブル](/ja/sets/view/table/) | `toolbar="false"`、`quick-actions`、`row-actions-visible="hover"` |
| 間隔 | ページ側で指定 | 同じグループのボタン間は8（`gap-1/3`）、グループ間は16（`gap-1`） |

## アクセシビリティ

- 検索フィールドに「商品検索」という名前を付与しました。検索結果は「12件の商品が見つかりました」と表示されます。
- 「商品を追加」とメニューの矢印はそれぞれ Tab キーで移動できます。矢印にはメニューが開くことを伝える名前を付けます。
- 表示形式は一つの選択グループにし、左右の矢印キーで切り替えます。
- 各パネルはボタンで開き、Esc で閉じると元のボタンにフォーカスが戻ります。
- キーボードの操作：検索 → フィルタ → 項目 → 種類 → 覧 → 「追加」 → メニューの矢印 → 表.

## 実装のポイント

- **主ボタンは一つにします。** ほかは枠線付きにし、頻度の低い作成操作は主ボタンのメニューに入れます。
- **現在のビュー名を表示します。** 「ビュー」という固定ラベルより、選択中の条件がすぐに分かります。
- **検索、一覧設定、作成を三つのグループに分けます。** ボタン間隔は8、グループ間隔は16です。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「一覧のツールバー」／リリース ui-1ed6b6c9a040
ルール:
1. 検索（sf-input appearance="filled" icon-start="search"）、フィルター（sf-settings look="panel" apply="button"）、列設定（sf-settings look="panel" search、fields）、保存済みビュー（sf-button の menu と現在のビュー名）、表示形式（sf-segmented）、追加（sf-button split と menu）の順に並べます。
2. ボタン間は gap-1/3（8）、グループ間は gap-1（16）とし、作成ボタンは行末に寄せます。
3. フィルター適用中は「フィルター · N」と「リセット」を表示します。
4. Pro の sf-view-table には toolbar="false" を指定し、ツールバーはページ側で描画します。
5. スマートフォンではリストだけを表示します。フィルター、列、追加はアイコンにし、パネルを下から開きます。 -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="名称または記事を検索" aria-label="商品の検索"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="フィルター"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="フィルター"></sf-button></sf-settings>
    <sf-settings look="panel" search label="列とリストの種類"><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="列とリストの種類"></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="すべての商品"
      menu='[{"id":"all","text":"すべての商品"},{"id":"drafts","text":"自分の下書き"},{"kind":"separator"},{"id":"save","text":"ビューとして保存…"}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="リストの種類" value="table" items='[{"value":"table","label":"テーブル"},{"value":"list","label":"リスト"}]'></sf-segmented>
    <sf-button text="商品を追加する" icon-start="add" split
      menu='[{"id":"section","text":"セクションを追加"},{"id":"import","text":"ファイルから読み込む"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## 使用箇所

- Larena 管理画面の商品、ニュース、ページの一覧。
- SIMAI Pro のデータテーブル

## 留意点

表を標準密度で表示しても、行の操作メニューはコンパクト密度で開きます。組み込みツールバーには独自の検索と設定があるため、この例では無効にしています。

## 関連項目

- [行の選択と一括操作](/ja/recipes/remove/bulk-actions/)
- [レコード一覧](/ja/recipes/find/resource-list/), [ドロワー内のフィルター](/ja/recipes/find/filter-drawer/)
- [設定](/ja/smart/navigation/settings/), [データの紹介](/ja/sets/view/table/)
