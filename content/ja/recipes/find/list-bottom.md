---
title: "一覧の下部"
description: "一覧の下に総件数と現在位置、表示件数を配置し、ページ番号、ページ入力、次へ、追加読み込みを使い分けます。"
---

# 一覧の下部

一覧の下部には総件数と現在位置を示し、次の項目に移動できるようにします。管理画面ならページ番号の入力欄、カタログなら番号リンク、フィードなら「さらに表示」が適しています。

## 使用例

管理画面の注文一覧です。矢印またはページ番号の入力で移動できます。「20件ずつ」で表示件数を変えると1ページ目に戻ります。一覧上部で表示形式を切り替え、カタログとフィードの下部を比較してください。

:::example {id="recipes/list-bottom/overview" label="注文" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## 適した場面

| 一覧の種類 | 下部の表示 |
|:---|:---|
| 総件数が分かる管理画面の表や一覧 | 範囲、表示件数、ページ移動を一行に配置。例「240件中41～60件 · 20件ずつ ▾ · ‹ 3／12 ›」。`field` を使用 |
| カタログ、サイト内検索 | `numbers`。サーバーが生成する `?page=` リンクは JavaScript が無効でも利用できます。通常は最大7枠、スマートフォンは5枠 |
| ページ数が不明 | `arrows` で「前へ／次へ」を表示。`count-known="false"` と `has-next` を指定 |
| サーバーがカーソル単位で返し、最終ページが不明 | `cursor` で「先頭へ／次へ」を表示 |
| フィード、メール、コメント | `more` で「さらに表示」。矢印と並べずに独立して配置 |
| レコードの詳細または記事 | [前後のドキュメント](/ja/smart/navigation/pager/)で「‹ 240件中3件目 ›」または「前へ／次へ」を表示 |

## 状態

:::example {id="recipes/list-bottom/states" label="低い状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは管理画面のフッターを二行にします。上段に「340件中1～20件」と「20件ずつ」、下段中央にページ移動を置きます。カタログのページ番号は最大5枠にし、「さらに表示」は中央に配置します。

:::example {id="recipes/list-bottom/phone" label="電話のリストから" preview=sandbox}
:::

## 表示密度

管理画面ではコンパクト密度にし、ボタンと入力欄のサイズを `1/2` にして間隔を詰めます。一般のサイトでは標準密度を使います。

:::example {id="recipes/list-bottom/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- 範囲は「240件中41～60件」と簡潔に示します。
- 概算値には「~12,000」のように印を付け、正確な件数は「件数を表示」ボタンで取得します。
- 表示件数は「20件ずつ」。メニューから10件、20件、50件、100件を選べるようにします。
- 追加読み込みに失敗した場合は「次の20件のメールを読み込めませんでした」と知らせ、「再試行」を表示します。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 範囲 | テキスト | 「240件中41～60件」を控えめな色と等幅の数字で表示 |
| 表示件数 | [ボタン](/ja/smart/actions/buttons/) | `appearance="ghost"`、`scheme="on-surface"`、`menu`。選択時に `sf-button-select` を受け取り、1ページ目に戻る |
| ページ移動 | [ページネーション](/ja/smart/navigation/pagination/) | `total`、`page-size`、`current` を指定。`appearance` を明示すると移動部分だけが描画されるので、範囲と表示件数は隣に置く |
| さらに表示 | [ページネーション](/ja/smart/navigation/pagination/) | `appearance="more"`。追加読み込み中は `show-more-busy`、イベントは `sf-pagination-load-more` |
| 結果なし | [空の状態](/ja/smart/feedback/empty-state/) | `kind="nothing-found"`。フッターは表示しない |
| スマートフォン | ページ側で指定 | `flex-basis: 100%` でページ移動を次の行の中央に配置 |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. 一覧の最後の行から「20件ずつ」に移動します。Enter でメニューを開き、矢印キーと Enter で選択します。その後は「先頭へ」「前へ」、ページ番号、「次へ」「末尾へ」の順です。
2. 番号を入力して Enter を押します。無効な番号なら現在のページに戻ります。
3. ページ移動後は押したボタンにフォーカスが残り、「さらに表示」の後は最初の追加行に移ります。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| 移行 | ナビゲーション「注文ページ」 | `aria-label` |
| ページ番号 | 「第5ページ、現在のページ」 | パギナーション |
| 無効な「前へ」 | 「前のページ、利用不可」 | ページネーション |
| 表示件数 | 「20件ずつ、メニュー」 | `menu` を持つボタン |

## 実装のポイント

:::example {id="recipes/list-bottom/do-dont" label="実装のポイント" preview=sandbox}
:::

- **両端のボタンは非表示にせず無効にします。** 幅と位置が変わらず、タップする場所がずれません。
- **結果が空ならフッターを省きます。** 「0件中0件」や無効な矢印の代わりに、次に何ができるかを空の状態で示します。
- **カタログのページ番号にはリンクを使います。** 検索エンジンやスクリプトを無効にしたブラウザーでも `?page=` で移動できます。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「一覧の下部」／リリース ui-1ed6b6c9a040
ルール:
1. 管理画面は sf-pagination appearance="field"、カタログは ?page= リンク付きの numbers、総数不明なら arrows（count-known="false" と has-next）、カーソル方式は cursor、フィードは中央に単独で more を使います。
2. 管理画面では範囲を控えめな色で表示し、表示件数を選ぶ sf-button（appearance="ghost" scheme="on-surface" と menu）、ページ移動用の sf-pagination を順に配置します。末尾にページ移動を寄せ、間隔は gap-1/3 にします。
3. スマートフォンでは範囲と表示件数を上段、ページ移動を下段中央に置きます（flex-basis: 100%）。
4. 表示件数の変更後は1ページ目に戻ります。先頭と末尾では移動できない方向のボタンを無効にします。
5. 空の状態には sf-empty-state を使い、フッターを省きます。追加読み込み中は show-more-busy、失敗時は理由と「再試行」を表示します。
6. 管理画面は data-sf-density="compact"、size="1/2" を使います。 -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60 から 240</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="20件ずつ" icon-end="expand_more" menu='[{"id":"20","text":"20件ずつ"},{"id":"50","text":"50件ずつ"},{"id":"100","text":"100件ずつ"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="注文ページ"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| Larena 管理画面 | 注文、ページ、ユーザー - ページまたはコースのフィールド |
| Larena と Bitrix で構築したサイトやオンラインストア | 検索・カタログ - リンク番号 |
| SIMAI Pro のメールとチャット | メール一覧の「さらに表示」 |

## 留意点

[データテーブル](/ja/sets/view/table/)は範囲、表示件数、ページ移動を一行に描画します。通常の一覧では、このレシピのようにそれぞれを配置します。ページネーションが担当するのはページ移動だけです。

## 関連項目

- [ページネーション](/ja/smart/navigation/pagination/) — 表示形式と設定
- [前後のドキュメント](/ja/smart/navigation/pager/) — レコードや記事の間を移動
- [レコード一覧](/ja/recipes/find/resource-list/) — 一覧画面の全体構成
