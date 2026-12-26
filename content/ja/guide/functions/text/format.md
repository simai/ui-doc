---
title: "日付、数値、サイズの書式"
description: "SF.format は Intl を使い、日付、「今日」「昨日」、数値、金額、ファイルサイズをページの言語に合わせて表示します。"
---

# 日付、数値、サイズの書式

`SF.format` は日付、「昨日」「5 分前」などの表現、数値、金額、ファイルサイズをページの言語に合わせて表示します。たとえば同じ日付でも日本語では「2026年11月3日」、英語では「Nov 3, 2026」と表示します。値の近くにあるノードから言語を決めるので、日本語ページに埋め込んだ英語の領域には英語の日付が表示されます。Framework のコンポーネントも同じ規則を使うため、表示が揃います。

## 呼び出し

```js
const {format} = window.SF;
format.date(at, {node});                         // 2026/11/03
format.date(at, {node, date: 'long', time: 'short'}); // 2026年11月3日 14:05
format.relativeDay(at, {node});                  // 今日、昨日、金曜日、10月27日など
format.relativeTime(at, {node});                 // 5 分前
format.number(1234, 'currency-JPY', {node});   // ￥1,234
format.fileSize(1468006, {node});                // 1.4 MB
```

各関数は、 `{locale, node}`: 言語 — 言語が指定されている場合は `locale`、指定されていない場合はページの言語 `node`（ノードの上位に最も近い `[lang]`）を使用します。

| メンバー | 動作 |
|:---|:---|
| `date(value, {date, time, intl})` | 日付と時刻。 `date` および `time` — `'short'`, `'medium'`（デフォルトの日付）, `'long'` または `null`、部分を表示しない場合。 `intl` — Intl のパラメータを直接指定。 |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | 「今日」「昨日」「明日」「週の日」「日付」。日は読者の時区のカレンダーに基づいて計算されます。 `weekday: false` は週の日を示しません。 `capital: true` は大文字で表され、自分の単語は `today`、 `yesterday`、 `tomorrow` に変換されます。 |
| `msUntilNextDay(now)` | 読者の午前0時までのミリ秒数：「今日」が「昨日」になるとき。 |
| `relativeTime(value, {now})` | 「5分前に」、「2時間後」 |
| `dayOffset(value, {now})` | カレンダー日数の差： `0` — 今日、 `-1` — 昨日。 |
| `number(value, format, {step, grouping, gap})` | 書式名で数値の表示方法を指定します。`number`、`integer`、`decimal-<n>`、`percent`、`compact`、`currency-<コード>`、`unit-<単位>` を使用できます。`grouping: false` で桁区切りを無効にします。 |
| `numberOptions(format, step)` | フォーマット用のIntlパラメータ |
| `fileSize(size, {units})` | ファイルサイズ（バイト、キロバイト、メガバイト、ギガバイト）。単位を自ら定義する——配列 `units` |
| `locale({locale, node})` | 値が表示されるリージョンの言語です。 |

## 利用可能になるタイミング

コア: `core.js` の実行後にすぐ、待つ必要はありません。

## 使用例

同じ値を日本語と英語の領域に表示します。英語の領域には `lang="en"` を指定し、値は例のスクリプトから設定します。

:::example {id="guide/functions/format" label="日付、数値、サイズの書式" preview=sandbox log_console=true}
:::

## 個別のケース

- 値がない場合 — 日付は存在しません。 `NaN`、 `null` — 空の文字列で表示されます。 サイズは `gap` に渡され、 `format.number(NaN, 'number', {gap: '—'})` に渡されます。
- 形式の不明な単語は `number` と読み、不明な通貨または単位は通常の数と読みます。
- 「今日」は正午に変更されます。日を表示するコンポーネントは、1秒の余裕をもって `msUntilNextDay()` でタイマーを設定し、ラベルを再描画します。
- フレームワークと共に組み込まれるコンポーネントは、モジュール `core/js/format-number.js`、 `core/js/format-date.js`、 `core/js/format-relative.js` および `core/js/format-file-size.js` から必要な関数のみをインポートします。インポートはページに変更をもたらしません。

## 関連項目

- [インターフェースの言語](/ja/guide/size-and-type/language/)：ページ内の領域で使用する言語の決まり方。
- [コンポーネントの文言](/ja/guide/functions/text/page-text/)：ノードの言語と、その言語の文言の取得。
