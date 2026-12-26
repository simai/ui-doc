---
title: "タイル形式のダッシュボード"
description: "管理画面の最初に要対応事項を示し、主要な三、四個の指標を比較付きのタイルで表示してから、最近のイベントを並べます。"
---

# タイル形式のダッシュボード

セクションや管理画面全体の入口では、「問題が起きていないか」「状況はどうか」の順に答えます。上部に要対応事項を表示し、問題がないときはその領域ごと省きます。次に三、四個の主要指標を前期との比較付きで並べ、しきい値を超えたタイルだけに色を付けます。下部には最近のイベントを表示します。

## 使用例

「続ける」ボタンをクリックすると、問題がリストから削除されます。「複製」と「開く」は、それぞれ関連のレポートに繋がります。例えば、日記への移動でレポートが作成されます。

:::example {id="recipes/dashboard/overview" label="店のレビュー" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## 適した場面

- 毎日開き、問題が発生していないかを確かめる画面に使います。
- 追跡する重要な指標を絞り、一行に置くタイルは四つまでにします。

もし、誰かに確認が完了したことを伝えたい場合は、以下のリストを提示してください： `empty="line"` 「問題ありません」という静かな一文を表示します。

この報告書は、期間中の多くの数字を比較するもので、タイルではなく、表またはグラフとして表現されます。個々の記録に関する情報は、[レコードの詳細](/ja/recipes/edit/record-card/) に記載されています。

## 状態

データが読み込まれる間、タイルは元の位置を維持します。 0 は数値で表示されます：空のタイルは壊れているように見えます。 何も操作を必要としない場合、「注意が必要」というブロックは表示されません。 概要が読み込まれない場合、画面全体に一つの通知が表示され、個々のタイルにエラーメッセージが表示されることはありません。

:::example {id="recipes/dashboard/states" label="状態" preview=sandbox}
:::

## スマートフォンでの表示

スマートフォンでは、タイルが縦に2列並んで表示されます。「注意が必要です」という文字がその上、イベントがその下に表示されます。フルスクリーンのサンプルを開いて、スマートフォンの幅を選択してください。

:::example {id="recipes/dashboard/phone" label="電話" preview=sandbox}
:::

## 表示密度

管理画面での概要 – 効率的なレイアウト: `data-sf-density="compact"` 情報をコンパクトに表示し、各ステップでのタイル数とイベント行を削減します。

:::example {id="recipes/dashboard/density" label="表示密度" preview=sandbox}
:::

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 見出し | [ページヘッダー](/ja/smart/composite/page-header/) | `heading="概要"` と、対象を示すパンくずリスト |
| 問題 | [要対応リスト](/ja/smart/feedback/list-attention/) | カードで囲まず直接配置。空なら領域を確保しない。各問題に `status`、`title`、一つの `action` を指定 |
| 指標 | [指標タイル](/ja/smart/content/tile-metric/) | `div.sf-tile-metric-grid` の列幅を `--sf-tile-metric-min-width` で指定。例の `var(--sf-f6)` は四つを 2 列ずつに配置する。`previous` と `period-text` は比較、`max`、`warning-at`、`error-at` はしきい値、`href` はレポートのリンク |
| イベント | [タイムライン](/ja/smart/content/list-timeline/)を[カード](/ja/components/content/card/)内に配置 | `size="1/2"`、`density="compact"`、`group="none"` |

## アクセシビリティ

- タイルは詳細画面へのリンクです。読み上げ名に指標、値、変化を含めます。例は「注文 214 件、前週比 9% 減」です。
- 増減の方向は、色や矢印に加えて言葉でも示します。
- 「要対応」は名前のあるリストです。各行のボタンには対処の内容を示します。
- キーボードでは「要対応」、各タイル、イベントの順に移動します。

## 実装のポイント

:::example {id="recipes/dashboard/do-dont" label="実装のポイント"}
:::

- 値が `warning-at` や `error-at` のしきい値を超えたときだけタイルを着色します。正常な指標まですべて緑にすると、色の変化に気付きにくくなります。
- 「注文 214 件」に「前週比 9% 減」を添え、変化の意味を伝えます。負荷、エラー、待ち件数など少ない方がよい指標には `better="down"` を指定します。
- 問題は「要対応」の一つのリストに重大な順に並べます。色付きバナーを次々に追加すると内容が押し下げられます。
- タイルは一行に四つまで。五つ目以降の指標はレポートに載せます。

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「タイル形式のダッシュボード」。リリース ui-1ed6b6c9a040。
実装のルール：
1. sf-header-page、sf-list-attention、指標タイル、最近のイベントの順に配置する。
2. sf-list-attention をページ内に直接置く。問題がなければ表示しない。各問題に status（error、warning、info）、title、操作を一つ（action: {label, href} または {label, event}）指定する。
3. div.sf-tile-metric-grid に sf-tile-metric を最大 4 個置く。4 個が 3 対 1 に折り返さないよう --sf-tile-metric-min-width: var(--sf-f6) を指定する。各タイルに previous と period-text、上限がある場合は max、warning-at、error-at を設定する。小さいほどよい指標には better="down"。status を手動で指定する場合は問題を示す hint を添え、href はレポートに向ける。
4. section.sf-card の h2 class="m-0 text-1 weight-medium" の下に sf-list-timeline size="1/2" density="compact" group="none" を置く。
5. ページ上端に sf-alert を積み重ねたり、すべてのタイルを緑にしたりしない。 -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="概要"></sf-header-page>
    <sf-list-attention label="注意が必要です">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "バックアップは作成されていません。", "text": "今日, 04:00 · ディスクにスペースがない。", "action": {"label": "コピーを開く", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="訪問者" value="12480" previous="11020" format="integer" period-text="先週まで" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="注文" value="214" previous="236" format="integer" period-text="先週まで" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="収益" value="1284000" previous="1190000" format="currency-JPY" period-text="先週まで" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="ディスク" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="コピーが足りない。" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">最新イベント</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="最新イベント">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "新しい注文 1042", "text": "3 490 円"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## 関連項目

- [レコードの詳細](/ja/recipes/edit/record-card/)
- [通知一覧](/ja/recipes/notify/notifications/) 人を対象とする出来事
