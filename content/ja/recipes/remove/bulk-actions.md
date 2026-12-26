---
title: "行の選択と一括操作"
description: "複数行を選択したら、ツールバーを選択件数と一括操作に切り替えます。行内のアイコンは三つまでに抑え、取り消せない操作は確認します。"
---

# 行の選択と一括操作

一覧、テーブル、メールの行を選択して、公開、公開停止、削除などを一括で実行します。一行でも選択すると上部のツールバーを「N 件を選択中」と一括操作に切り替えます。各行にはよく使うアイコンを三つまで置き、残りは「⋯」にまとめます。簡単に戻せない操作には赤い塗りつぶしボタンで確認を求め、実行後には「ニュースを 3 件削除しました」と「元に戻す」を表示します。

## 使用例

選択したニュースを2～3件、表示します。「公開停止」は自動で、確認なし。「削除」は確認を求めるが、回答後には「キャンセル」を表示します。

:::example {id="recipes/bulk-actions/overview" label="ニュース" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

表は、Pro セットの [データの紹介](/ja/sets/view/table/) コンポーネントです。 「選択済み N」という文字列は、選択イベントに対応するページを収集します。

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| 公開、移動、削除などを複数のレコードに適用 | 各行にチェックボックス、上部に「N 件選択中」のバー |
| 検索や絞り込みで多数のレコードを選ぶ | テーブルのヘッダーにも「すべて選択」を置く |
| 行でよく使う操作が 1～3 個 | 頻出操作はアイコン、それ以外は「⋯」にまとめる |
| 「ごみ箱を空にする」のように常に全件が対象 | 選択の操作を省き、一覧の上にボタンを置く |
| フォームで送信先を選ぶ | テーブルの行選択ではなく選択フィールドを使う |
| 自分のビューやフィルターなど元に戻せる操作 | 確認を省き、[削除](/ja/recipes/remove/delete/)後に「元に戻す」を表示 |

## 状態

:::example {id="recipes/bulk-actions/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

携帯には、単なるリストのみが表示されます。選択は、アイコンまたは長押しで行い、「選択: N」という項目がリストの上に表示され、操作がそれに関連します。ウィンドウをクリックすることで、画面全体のサイズを選択できます。

:::example {id="recipes/bulk-actions/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面のテーブルを、コンパクトな表示形式で： `data-sf-density="compact"` 画面の基本部分で、チェックボックス、アイコン、および選択項目を縮小します。

:::example {id="recipes/bulk-actions/density" label="表示密度" preview=sandbox}
:::

## 文言

| 場所 | 表示方法 | いいえ |
|:---|:---|:---|
| 選択状態 | 「3 件選択中」「選択を解除」 | 「3 個の要素に印を付けました」 |
| 質問 | 「ニュース 3 件を削除しますか？」 | 「よろしいですか？」 |
| 影響 | 「サイトと検索結果から削除されます。30 日以内ならごみ箱から復元できます」 | 「この操作は元に戻せません！」とだけ表示 |
| ボタン | 「ニュース 3 件を削除」／「キャンセル」 | 「はい」／「いいえ」 |
| 実行後 | 「ニュース 3 件を削除しました」「元に戻す」 | 「操作は正常に終了しました」 |

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 各行のチェックボックスとヘッダーの「すべて選択」 | [データの紹介](/ja/sets/view/table/) | 選択状態はテーブルが管理し、`sf-view-table-select` の `ids` で選択中の ID を渡す |
| ツールバーに「N 件選択中」 | ページ | `sf-view-table-select` を受けて件数、「選択を解除」、一括操作を表示。操作の間隔は 8 |
| 選択項目への操作 | [ボタン](/ja/smart/actions/buttons/) | `appearance="outline"`、`scheme="on-surface"`。削除は末尾に置き、`status="danger"` を指定 |
| 各行の操作 | [データビュー](/ja/sets/view/table/) | アイコンは最大三つ。残りは「⋯」にまとめる。`quick-actions` と `row-actions-visible="always"` |
| 削除の確認 | [モーダル](/ja/smart/overlays/modal/)と[確認](/ja/smart/actions/confirm/) | `sf-modal size="question" initial-focus="safe"` に `sf-confirm status="danger" destructive appearance="window"` を置く。塗りつぶしの削除ボタンと控えめなキャンセルボタンを表示し、初期フォーカスはキャンセル |
| 実行後 | [`SF.notify`](/ja/guide/functions/actions/notify/) | 「N 件削除しました」と表示し、`action: {label: '元に戻す'}` を指定 |

## アクセシビリティ

- Tab でテーブルに一度だけフォーカスします。上下キーで行を移動し、Space で選択します。Shift+F10 またはメニューキーで行のメニューを開けます。
- 行のチェックボックスには「秋のセールを選択」のように対象の名前を付けます。
- 選択件数を「3 件選択中」と読み上げます。
- 確認が開いたら「キャンセル」にフォーカスするため、Enter や Space で誤って削除されません。Esc でキャンセルし、回答後は操作ボタンにフォーカスを戻します。

## 実装のポイント

- 選択時の操作は、枠で囲まれたもの。画面上のメインボタンは一つ。「削除」は、危険な色の枠で囲まれ、最後に配置されています。
- 削除するものを指定する質問です。「3つのニュースを削除？」と、ボタンに「3つのニュースを削除」と表示され、確認のメッセージ「よろしいですか？」ではなく、直接削除の確認を促す形です。
- 操作後、選択は解除されます。「選択 N」の表示は消え、パネルは元の状態に戻ります。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「行の選択と一括操作」。リリース ui-1ed6b6c9a040。
実装のルール：
1. Pro の sf-view-table に toolbar="false" quick-actions="edit,view" row-actions-visible="always" を指定する。選択バーはページ側で構成するため bulkActions は指定しない。
2. sf-view-table-select の detail.ids が 1 件以上なら一覧のツールバーを隠し、「N 件選択中」、「選択解除」（ghost on-surface）、操作ボタンを 8 間隔で並べる。通常操作は outline on-surface、「削除」は最後に outline status="danger"。
3. 公開停止など取り消せる操作は確認せずに実行し、SF.notify に「元に戻す」を用意する。
4. 削除時は sf-modal size="question" initial-focus="safe" の中に sf-confirm status="danger" destructive appearance="window" を置く。question と accept-text に件数を含め、consequence に削除されるものと復元の可否を明示する。
5. 完了時に SF.notify({status: 'neutral', icon: 'delete', title: 'ニュースを N 件削除しました', action: {label: '元に戻す'}}) を出し、clearSelection で選択を解除する。 -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="選択を解除する"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="公開する"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="削除"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `選ばれた ${ids.length}`;
  });
</script>
```

## 使用箇所

- Larena 管理画面のニュース、商品、ページの一覧。
- シマイプロのテーブル
- メールは、アーカイブ、読み、削除。

## 留意点

「選択 (せんたく) N」という文字列は、例示されているように、ページで表示されます。テーブルは、独自の選択機能を持ちません。代わりに、3つの塗りつぶしボタンによって選択が視覚的に表示されます。

## 関連項目

- [一覧のツールバー](/ja/recipes/find/list-toolbar/)
- [削除](/ja/recipes/remove/delete/)
- [メッセージの使い分け](/ja/recipes/notify/which-message/)
- [データの紹介](/ja/sets/view/table/), [確認](/ja/smart/actions/confirm/)
