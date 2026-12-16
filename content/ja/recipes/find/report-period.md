---
title: "レポートの対象期間"
description: "レポートの期間は一つの入力欄でプリセットまたは開始日と終了日を選びます。宿泊予約ではチェックインとチェックアウトを別々に入力します。"
---

# レポートの対象期間

レポートの期間は「過去 7 日」「先月」などのプリセットか、任意の日付範囲で指定します。一つの判断で期間が決まる場合は、開始日と終了日を一つの欄にまとめます。宿泊予約のチェックインとチェックアウトのように日付を個別に決める場合は二つの欄に分けます。

## 使用例

Larena 管理画面の注文レポートです。「期間」を開き、プリセットまたはカレンダーで開始日と終了日を選ぶと集計値が更新されます。「日別」「週別」「月別」で集計単位を切り替えます。

:::example {id="recipes/report-period/overview" label="注文報告書" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## 適した場面

| 用途 | 表示方法 |
|:---|:---|
| レポート、ログ、一覧の日付フィルター | プリセット付きの期間入力欄を一つ使う |
| 宿泊予約のように開始日と終了日を別々に選ぶ | チェックイン・チェックアウトの二つの欄を使う。チェックアウトはチェックインの翌日以降に制限し、欄の下に「3泊」と表示 |
| 一日だけ指定する | [日付選択](/ja/smart/forms/datepicker/)を `range` なしで使う |
| 月または年だけ指定する | `context="month"` または `context="year"` |

プリセットは「今日」「昨日」「7日間」「30日間」「今月」「先月」とし、既定は「7日間」です。「今週」は月曜日にほとんどデータがないため、ここでは使いません。

## バリエーション

### 出発と出発

チェックイン日を選ぶと、チェックアウト日は翌日以降から選べるようになり、欄の下に泊数が表示されます。

:::example {id="recipes/report-period/variants" label="番号の予約" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## 状態

:::example {id="recipes/report-period/states" label="期間の状況" preview=sandbox}
:::

## スマートフォンでの表示

最初の例をスマートフォンの幅で開き、期間欄を押してください。画面下部のドロワーでは曜日を上部に固定し、月を縦に並べます。下部には選択した期間と「完了」ボタンを表示します。

## 表示密度

管理画面のレポートはコンパクト密度、予約サイトは標準密度を使います。

:::example {id="recipes/report-period/density" label="標準とコンパクト" preview=sandbox}
:::

## 文言

- 欄の名前は「期間」、宿泊予約では「チェックイン」「チェックアウト」とします。
- プリセットには「7日間」「30日間」のような短い名前を付けます。
- 範囲の上限を超えたら次の操作も伝えます。「指定できるのは1年以内です。2年分のレポートは『概要』で確認できます。」
- 結果がなければ「より長い期間か『先月』を選んでください」と案内します。
- 予約欄の下には単位を付けて「3泊」と表示します。

## 構成要素

| 部分 | コンポーネント | 指定方法 |
|:---|:---|:---|
| 期間 | [日付選択](/ja/smart/forms/datepicker/) | `range`、`start-value`、`end-value`。ロケールに合う日付形式で入力し、休日は赤で表示 |
| 祝日と振替日 | [日付の選択](/ja/smart/forms/datepicker/) | `holidays` — サイト独自の特別な日 `{date, kind, name?}`：`holiday` と `day-off` は休日の色、`working-day` は平日の色で表示し、それぞれ日付の下に点、グリッドの下に名前を出す。国ごとのカレンダーは Framework に含まれない |
| プリセット | [日付選択](/ja/smart/forms/datepicker/) | `presets` に `{id, label, relative}` を設定。短いラベルを使い、既定は `preset="last-7-days"` |
| 集計単位 | [セグメント切り替え](/ja/smart/actions/segmented/) | 「日別」「週別」「月別」。期間欄と高さを揃える |
| 上限 | [日付選択](/ja/smart/forms/datepicker/) | `max-date` は今日。長すぎる期間には `invalid` と `error-message` を設定 |
| 集計値 | [指標タイル](/ja/smart/content/tile-metric/) | `label` と `value` を表示し、更新を `aria-live` で通知 |
| チェックイン・チェックアウト | [日付選択](/ja/smart/forms/datepicker/) | 二つの欄を使用。チェックイン日に応じてチェックアウトの `min-date` を更新 |

## アクセシビリティ

キーボードでの操作順は次のとおりです。

1. Tab で欄に移り、ロケールの日付形式で入力します。Alt＋↓ またはカレンダーボタンでカレンダーを開きます。
2. プリセットの次に日付グリッドへ移動します。矢印キーで日を、PageUp／PageDown で月を移動し、Enter で開始日、次の Enter で終了日を選びます。Escape で閉じると入力欄にフォーカスが戻ります。
3. 集計値の変更は自動で読み上げ、エラーは期間欄の説明として伝えます。

| 要素 | スクリーンリーダーでの読み上げ | 根拠 |
|:---|:---|:---|
| フィールド | 「2026年11月8日から14日までの期間」 | `label`重要性 |
| カレンダーの日付 | 「11月15日、土曜日、休日」 | 日付選択 |
| 再集計 | 「注文数：217件」 | `aria-live="polite"` の領域 |
| 泊数 | 「3泊」 | `role="status"` を指定した行 |

## 実装のポイント

:::example {id="recipes/report-period/do-dont" label="実装のポイント" preview=sandbox}
:::

- **レポートの期間は一つの欄で選びます。** チェックイン・チェックアウトのように別々に指定する場合だけ二つの欄を使います。
- **未来の日付は選べないようにします。** `max-date` を今日にすれば、まだデータのない期間を誤って選ぶことがありません。
- **読み取り専用の欄ではカレンダーを開きません。**

## AI 向けコピー

```html
<!-- SIMAI Framework レシピ「レポートの対象期間」／リリース ui-1ed6b6c9a040
ルール:
1. レポートには label="期間" の sf-input-date range を一つ使います。キーボード入力には locale に合った日付形式を使います。
2. presets に「今日」「昨日」「7日間」「30日間」「今月」「先月」を {id, label, relative} で定義し、既定は preset="last-7-days" とします。「今週」は含めません。
3. max-date は今日です。1年を超える場合は invalid と error-message で上限と代わりの参照先を案内します。
4. 期間欄の隣に sf-segmented を置き、「日別／週別／月別」を切り替えます。
5. 集計値は aria-live="polite" 内に表示し、再計算中は同じ大きさのスケルトン、一致する結果がない場合は sf-empty-state kind="nothing-found" を使います。
6. 予約は sf-input-date を二つ使います。チェックイン日の翌日をチェックアウトの min-date に設定し、下に泊数を表示します。
7. 管理画面のルートに data-sf-density="compact" を指定します。 -->
<div data-sf-density="compact">
  <sf-input-date range label="期間" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="ru"></sf-input-date>
  <sf-segmented aria-label="レポートのステップ" value="day" items="day::日々|week::週に|month::月々"></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="注文" value="217"></sf-tile-metric>
    <sf-tile-metric label="収益" value="950460" unit="円"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: '今日', relative: 'today'}, {id: 'yesterday', label: '昨日', relative: 'yesterday'},
    {id: 'last-7-days', label: '過去7日間', relative: 'last-7-days'}, {id: 'last-30-days', label: '過去30日間', relative: 'last-30-days'},
    {id: 'this-month', label: '今月', relative: 'this-month'}, {id: 'last-month', label: '先月', relative: 'last-month'}];
</script>
```

## 使用箇所

| 製品 | 画面 |
|:---|:---|
| Larena 管理画面 | 注文レポート、アクション記録、日付リストフィルター |
| Larena・Bitrix のホテルサイト | 宿泊予約のチェックイン・チェックアウト |
| SIMAI Pro | ログや指定期間のエクスポート |

## 留意点

既定では土曜日と日曜日が休日として表示されます。`weekend` で変更できます。

## 関連項目

- [日付の選択](/ja/smart/forms/datepicker/) - フィールドとカレンダーのすべての設定
- [セグメントスイッチ](/ja/smart/actions/segmented/) レポートのステップ
- [概要](/ja/recipes/notify/dashboard/) 報告書の数字はどこにあるのか
