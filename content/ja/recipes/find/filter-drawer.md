---
title: "ドロワー内のフィルター"
description: "フィルターボタンからサイドパネルを開き、複数条件で一覧を絞り込みます。該当件数をボタンに、適用中の条件を一覧上部のタグに表示します。"
---

# ドロワー内のフィルター

ステータス、配送方法、担当者など複数の条件を使う場合は、フィルターをサイドパネルにまとめます。隣の一覧は見えるままにし、適用ボタンには該当件数を表示します。適用中の条件は一覧の上にタグとして並べ、それぞれ一度の操作で解除できます。

## 使用例

「フィルター」を開き、「支払済み」「宅配便」を選ぶか、価格の上限を入力してください。条件を変えるたびにボタンの件数が更新されます。「表示」を押すと条件を適用してパネルが閉じます。一覧の上のタグで条件を個別に解除できます。

:::example {id="recipes/filter-drawer/overview" label="注文" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## 適した場面

- 三つ以上の条件を組み合わせて絞り込む場合。
- 一覧が長く、フィルターを頻繁には変更しない場合。

一つの条件に選択肢が2～5個なら、[セグメント切り替え](/ja/smart/actions/segmented/)を一覧上部に置きます。[レコード一覧](/ja/recipes/find/resource-list/)に使用例があります。条件を保存して後から呼び出す場合は、[データビュー](/ja/sets/view/table/)の保存済みビューを使います。

## 状態

パネルを閉じても適用中の条件と件数が分かるようにします。「フィルター」ボタンに選択数を表示し、各条件はタグで解除できます。一致する注文がなければ「フィルターをリセット」を表示します。一覧を更新している間は適用ボタンを無効にします。

:::example {id="recipes/filter-drawer/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは検索欄の横にフィルターのアイコンボタンを置きます。ドロワーは画面の下から全幅で開き、適用中の条件は検索欄の下にタグで表示します。

:::example {id="recipes/filter-drawer/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面ではルートに `data-sf-density="compact"` を指定し、チェックボックス、入力欄、ボタンを一段小さくします。

:::example {id="recipes/filter-drawer/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 検索 | [テキストフィールド](/ja/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| フィルターを開く | [ボタン](/ja/smart/actions/buttons/) | `appearance="outline"`、`scheme="on-surface"`、`icon-start="filter_list"`、`data-drawer="toggle"`。パネルの ID を `aria-controls` に指定 |
| パネル | [ドロワー](/ja/smart/overlays/drawer/) | `modal="false"`、`placement="inline-end"`、`size="1/2"`、`heading="フィルター"` |
| 複数選択の条件 | [チェックボックス](/ja/smart/forms/checkbox/) | `fieldset` と `legend` でグループ化 |
| 単一選択の条件 | [ラジオボタン](/ja/smart/forms/radio/) | `fieldset` にまとめ、最初の選択肢を「指定なし」にする |
| 価格の下限と上限 | [範囲スライダー](/ja/smart/forms/range-slider/) | `field`、`label="価格（円）"`、`measure-narrow`。全幅でも下限・上限の両方の入力欄を表示し、`lower-label` と `upper-label` を指定。単位はグループラベルに含める |
| パネルの操作 | [ボタン](/ja/smart/actions/buttons/) | 「注文をN件表示」は標準の主ボタン。選択ごとに件数を更新し、リセットには `appearance="ghost"` と `scheme="on-surface"` を指定 |
| 選択済みの条件 | [タグ](/ja/smart/content/tags/) | `kind="default"`、`closable`、条件名を含む `close-label`。後ろに `appearance="ghost"`、`size="1/2"` の「すべてリセット」を配置 |
| 一致する注文なし | [空の状態](/ja/smart/feedback/empty-state/) | 一覧の `empty` スロットに `kind="nothing-found"` と「フィルターをリセット」を配置 |

## アクセシビリティ

- 「フィルター」ボタンに `aria-controls` を設定し、「フィルター、2件選択中」のように現在の状態を伝えます。
- ドロワーの見出しを「フィルター」にし、Escape で閉じたときは元のボタンにフォーカスを戻します。
- 関連する条件を `fieldset` にまとめ、`legend` にグループ名を指定します。
- 価格スライダーの二つのつまみと入力欄に「価格の下限」「価格の上限」という名前を付けます。
- タグの解除ボタンには「支払済みを解除」のように条件名を含めます。条件を変更した後、該当する注文の件数を読み上げます。

## 実装のポイント

:::example {id="recipes/filter-drawer/do-dont" label="実装のポイント"}
:::

- **選択した条件を一覧にも表示します。** パネルを閉じても、件数が減った理由をタグで確認できます。
- **適用前に件数を示します。** 「注文を3件表示」「該当する注文なし」なら、結果を確認するためだけにボタンを押す必要がありません。
- **操作の優先度を分けます。** 「表示」を主操作にし、「リセット」は控えめに表示します。
- **一覧を見える状態にします。** 非モーダルのドロワー（`modal="false"`）なら、隣の一覧は暗転しません。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「ドロワー内のフィルター」／リリース ui-1ed6b6c9a040
ルール:
1. sf-drawer には modal="false" placement="inline-end" size="1/2" heading="フィルター" を指定します。sf-button には appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" と、パネル ID を指す aria-controls を指定します。
2. 複数選択には sf-checkbox、単一選択には sf-radio を使用します。fieldset と legend でグループ化し、単一選択の先頭は「指定なし」にします。
3. 選択ごとに件数を計算し、主ボタンに「N件表示」、0件なら「該当なし」と表示します。「リセット」には appearance="ghost" scheme="on-surface" を使います。
4. 適用中の条件を一覧上部に sf-tag kind="default" closable で表示し、close-label に条件名を含めます。後ろに小さいゴーストボタンを置き、すべての条件を解除できるようにします。
5. 一致する結果がなければ sf-empty-state slot="empty" kind="nothing-found" と「フィルターをリセット」を表示します。
6. ドロワーの内容は別の場所に移動することがあります。イベントのターゲットから操作対象を特定するか、document でイベントを受け取ります。
7. 価格には sf-slider-range field label="価格（円）" lower-label="価格の下限" upper-label="価格の上限" を使います。measure-narrow 内に下限・上限を表示し、単位は suffix ではなくラベルに記載します。タグは「5,000円以下」のように現地の形式で表示します。 -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="番号または購入者" aria-label="注文検索"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="フィルター" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="選択したフィルター">
    <sf-tag kind="default" closable text="支払済み" close-label="「支払済み」を解除"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="すべてリセット"></sf-button>
  </div>
  <sf-list id="orders" label="注文">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="条件に一致する注文はありません。"></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="フィルター">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">ステータス</legend>
        <sf-checkbox name="status" value="new" label="新しい"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="支払済み" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">配送</legend>
        <sf-radio name="delivery" value="any" label="指定なし" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="宅配便"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="価格（円）" min="0" max="20000" step="500" value="0,20000" field lower-label="価格の下限" upper-label="価格の上限" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="表示する 3 注文"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="リセットする"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## 関連項目

- [レコード一覧](/ja/recipes/find/resource-list/) ひとつの特徴を選択
- [空の画面と最初の操作](/ja/recipes/progress/empty-state/)
