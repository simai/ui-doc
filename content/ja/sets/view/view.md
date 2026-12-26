---
title: "ビュー"
description: "view セットの sf-view はデータポートを通じてレコードを取得し、検索、フィルター、並べ替え、ページ切り替え、テーブル・ボード・カード・カレンダーの表示切り替えを提供します。"
---

# ビュー

データビューはレコード一覧をアプリケーションに接続します。検索、絞り込み、並べ替え、ページ切り替え、操作の選択があると、ビューがその要求をアプリケーションに伝えます。レコードの保存とネットワーク通信はアプリケーションが行います。ビューは戻ってきたデータをテーブル、ボード、カード、カレンダーのいずれかとページ切り替えに渡します。どの表示方法でも、その外側に配置できます。

**`view` セットのコンポーネントです。** SIMAI Framework 本体とは別に、[SIMAI View](/ja/sets/view/)（リポジトリ `simai/ui-view`、npm `@simai-studio/view`）で配布します。ライセンスは [Pro](/ja/sets/licence/) です。このページのデモはテーブル表示です。その他の表示形式は [ボード](/ja/sets/view/board/)、[カード](/ja/sets/view/cards/)、[カレンダー](/ja/sets/view/calendar/) のページ、各リリースのコンポーネントバージョンは [データビュー](/ja/sets/view/#セットのリリース) を参照してください。

## 使用例

このデモでは、プロジェクトの配列と数行の JavaScript でアプリ側の処理を表しています。テーブルの上のボタンで、データ、アクセス拒否、サーバーエラーの応答を切り替えられます。

:::example {id="smart-components/table/application" label="アプリケーションと連携したデータビュー"}
:::

## マークアップ

```html
<sf-view aria-label="注文" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="注文" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

`toolbar`、`content`、`pagination` の各スロットには標準表示があるため、指定は任意です。

## 表示形式

`layout`の属性は、表現が記録を描くものを選択します:

| `layout` | 何を描く | ページ |
|:---|:---|:---|
| `auto`, `table`, `list` | `<sf-view-table>` のテーブル。`auto` は広い画面でテーブル、狭い画面でリストを表示 | [テーブル](/ja/sets/view/table/) |
| `board` | 表 `<sf-view-board>`:単一フィールドの意味の列 | [ボード](/ja/sets/view/board/) |
| `cards` | カードネットワーク `<sf-view-cards>` | [カード](/ja/sets/view/cards/) |
| `calendar` | カレンダー `<sf-view-calendar>` | [カレンダー](/ja/sets/view/calendar/) |

既定値は `layout="auto"` です。未対応の表示形式を指定するとコンソールに一度だけ警告を出し、テーブルを表示します。`switchLayout(kind)` を使うと再読み込みせずに変更でき、選択中のレコードと一覧の隣に開いた詳細は保持されます。

各方法のためのプレゼンテーションは、アプリケーションの記録のウィンドウ - テーブルのページ、ボードの列、カードの部分またはカレンダーの目に見える日 - 同じ意図で `query.change`. 方法の設定は、アプリケーションの回答に到達します `view_config.layouts.<方法>`。

## データポート

エレメントを設定した後、アプリケーションはアダプターを結びつけます:

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise`は、すぐにまたは Promise を通じて返信し、答えは `applied`、 `conflict`、 `refused`、 `unavailable`の1つです。権利、許可フィールド、アクションおよびレビューは、記録の前にアプリケーションをチェックします:ボタンの表示とブラウザによって送信された記録の数は、証拠ではありません。

コンポーネントは `query.change`に `sequence`と現在のリクエストを送信します. `applied`の回答は `records`、 `columns`、 `total`および `echo`を持ちます; 記録は `id`、 `revision`および `actions`です. 画面は最後の `sequence`で回答を変更します. アプリケーションが記録を約数えると、それは `total_exact: false`を追加します: プレゼンテーションは「~N」を表示し、フィルターの下で動作する前に、最初に正確な数字(`query.count`)を要求します。

`loading`、 `populated`、 `empty`および `error`の状態は `data-state`に表示され、イベント `sf-view-state`に表示されます. エラーの場合、古い行が残り、 `sf-view-answer`は拒否または紛争を説明します. 詳細な意図、回答、紹介、個人的な設定は [テーブル](/ja/sets/view/table/#ホストポート)ページに記載されています。

## アクセシビリティ

`aria-label`はプレゼンテーションの領域と呼ばれ、それなしでは「データプレゼンテーション」と呼ばれます。 テーブルのネットワーク `aria-rowcount`は記録の数、ページの第2行と後方にページ `aria-rowindex`はリストに位置します。 開いた隣のカードが記録を閉じると、プレゼンテーションはその記録のラインに焦点を返します。 ボード、カード、カレンダーのキーはページに記載されています。

## 関連項目

- [テーブル](/ja/sets/view/table/) - 列、行、行動およびAPIのガイドライン `<sf-view>`および `<sf-view-table>`。
- [レコードの詳細](/ja/sets/view/properties/) 1枚のレコード、見て、調べてみる。
- [セットの組み込み](/ja/sets/connect/) — `data-sf-sets="view"`.
