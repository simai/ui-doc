---
title: "レコード一覧"
description: "サイト、注文、利用者などの管理一覧に、件数と主な操作、検索、ステータスによる絞り込み、詳細を開く行を配置します。"
---

# レコード一覧

サイト、注文、利用者、メールなど、同じ種類のレコードを一ページにまとめる管理一覧です。上部に見出し、総件数、主な操作を一つ置き、その下に検索とフィルター、続いてレコードの行を並べます。行を選ぶとレコードが開き、それ以外の操作は行のメニューから実行します。

## 使用例

検索欄に「ブログ」と入力するか、「問題あり」を選んでください。「検索結果なし」に切り替えると、空の状態と「すべて表示」ボタンが現れます。各行の「⋯」からそのサイトの操作を選べます。

:::example {id="recipes/resource-list/overview" label="サイト" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## 適した場面

- 画面に収まらない件数の同種のレコードから、目的のものを探して開く場合に使います。
- 各レコードは名前と補足の二行で識別できます。たとえば、名前の下にドメインと種類、著者と日付、金額と顧客名を表示します。

金額や日付など複数の列を揃えて比較する場合は、[データテーブル](/ja/sets/view/table/)を使います。検索が不要な3～5件なら、カード内に[リスト](/ja/smart/content/list/)を置くだけで十分です。ページヘッダーも不要です。

## 状態

レコードがまだないときは「作成」、検索に一致しないときは検索条件と「すべて表示」を提示します。読み込み中は行の形のスケルトンを表示します。読み込みに失敗した場合は理由を伝え、「再試行」を表示します。

:::example {id="recipes/resource-list/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは、見出しに件数と作成アイコンを表示します。検索欄を全幅にし、その下にセグメント切り替えを横一列に並べます。一覧の行はそのままです。例を全画面で開き、スマートフォンの幅で確認してください。

:::example {id="recipes/resource-list/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面のルートに `data-sf-density="compact"` を指定すると、入力欄、ボタン、切り替え、一覧の行が一段小さくなります。

:::example {id="recipes/resource-list/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 見出し・パンくず・件数 | [ページヘッダー](/ja/smart/composite/page-header/) | `heading` と `count`。パンくずは `path` スロットに[パンくずリスト](/ja/smart/navigation/breadcrumbs/)を配置 |
| 主操作 | [ボタン](/ja/smart/actions/buttons/) | `actions` スロット。標準の塗りつぶしボタンは画面に一つ |
| 副操作 | [ボタン](/ja/smart/actions/buttons/) | `appearance="outline"`、`scheme="on-surface"` |
| 検索 | [テキストフィールド](/ja/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| 絞り込み | [セグメント切り替え](/ja/smart/actions/segmented/) | ピル形のトラックに `count` 付きの短い選択肢を2～3個。スマートフォンでも一行に収める |
| 行 | [リスト](/ja/smart/content/list/) | `text`、`supporting`、`icon` を指定。問題のあるレコードだけに `badge` を付け、行メニューは `actions` に定義 |
| 検索結果なし | [空の状態](/ja/smart/feedback/empty-state/) | 一覧の `empty` スロットに `kind="nothing-found"` と「すべて表示」を配置 |

管理画面ではルートの `data-sf-density="compact"` で要素の大きさをまとめて一段下げます。[表示密度](/ja/guide/size-and-type/density/)も参照してください。

## アクセシビリティ

- 検索欄に「サイトを検索」という名前を付け、結果を「3件のサイトが見つかりました」のように読み上げます。
- 「すべて／問題あり」は一つの選択グループです。左右の矢印キーで切り替えます。
- 各行は Tab キーで一度だけフォーカスされ、Enter で開きます。「⋯」には「サイトの操作」という名前を付けます。
- 問題のある行には「証明書」「バックアップなし」のように理由を示します。色だけで区別しません。
- フォーカス順はパンくず → エクスポート → サイトを作成 → 検索 → 絞り込み → 一覧の行です。

## 実装のポイント

:::example {id="recipes/resource-list/do-dont" label="実装のポイント"}
:::

- **主操作だけを塗りつぶします。** 「作成」を主色にし、「エクスポート」「インポート」は枠線付きにすると、主要な操作がすぐ分かります。
- **問題のある行だけにバッジを付けます。** 停止中、証明書の期限切れ、バックアップなしなどを知らせます。正常な行すべてに緑色のバッジを付けると、問題が埋もれます。
- **行全体で詳細を開きます。** 行に「開く」ボタンを重ねず、削除を含むその他の操作は「⋯」にまとめます。

## AI 向けコピー

次の例には画面の構成と組み立て方が含まれます。ブロック全体をコピーしてください。

```html
<!-- SIMAI Framework レシピ「レコード一覧」／リリース ui-1ed6b6c9a040
ルール:
1. 管理画面のルートに data-sf-density="compact" を指定します。
2. sf-header-page の heading はレコードの種類、count は件数です。パンくずは sf-breadcrumbs を path スロットに置きます。
3. actions スロットの主操作には標準ボタンを一つだけ置き、副操作には appearance="outline" scheme="on-surface" を指定します。
4. sf-input の検索欄には input-type="search" icon-start="search" root-class="flex-1 min-w-0" と aria-label を指定します。sf-segmented の選択肢は件数付きで2～3個とし、スマートフォンでも一行に収めます。
5. sf-list の text は名前、supporting は「ドメイン · 種類」です。問題のある行だけに短い badge {text, tone} を付けます。
6. sf-list-open で詳細を開きます。行に「開く」ボタンを追加せず、その他の操作は list.actions に定義します。
7. 検索結果が空なら sf-empty-state slot="empty" kind="nothing-found" を表示し、すべてのレコードに戻る操作を一つ用意します。
8. 削除前に確認を求めます。「削除」のレシピを参照してください。 -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="サイト" count="9">
    <sf-breadcrumbs slot="path" aria-label="ページへのパス" items='[{"label":"ホスティング","href":"/hosting/"},{"label":"サイト"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="エクスポート"></sf-button>
    <sf-button slot="actions" icon-start="add" text="サイトを作る"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="名称またはドメイン" aria-label="サイト検索"></sf-input>
    <sf-segmented aria-label="表示するサイト" value="all" items='[{"value":"all","label":"すべて","count":9},{"value":"problems","label":"問題あり","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="サイト">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="検索語を変更するか、すべてのサイトを表示してください。"></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: 'サイトを開く', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: '北風ストア', supporting: 'nord-wind.ru · ショップ', icon: 'storefront'},
    {id: 's3', text: '旅行ブログ', supporting: 'travel-notes.ru · ブログ', icon: 'article', badge: {text: '証明書', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## 関連項目

- [レコードの詳細](/ja/recipes/edit/record-card/) — 行を選んで開く画面
- [空の状態と最初の操作](/ja/recipes/progress/empty-state/) — レコードがまだない場合
- [ドロワー内のフィルター](/ja/recipes/find/filter-drawer/) — 複数の条件で絞り込む場合
- [削除](/ja/recipes/remove/delete/)
