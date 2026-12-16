---
title: "日付ピッカー"
description: "日付を直接入力するか、カレンダーから選べます。"
profile: reference
---

# 日付ピッカー

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

カレンダーは月の日を表示し、選択された日付または期間を示します。クラスには動作はありません：ページを切り替えたり、日付を選択したり、キーボード操作を実行しても、[スマートコンポーネント カレンダー](/ja/smart/forms/datepicker/)がその表面を描画します。クラスは、自らのコードまたはサーバーで集めたカレンダーを表示するために使用されます。

## サンプル

:::example {id="components/datepicker/overview" label="選択された日を持つ月"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです: `sf-datepicker` → ヘッダー `sf-datepicker-top`、週の日付の行 `sf-datepicker-row` で `sf-datepicker-weekday` と `sf-datepicker-main` が、 `sf-datepicker-row` の日付の行と関連しています。

- `sf-datepicker` — カレンダーの表面：浮き上がった背景、陰影、丸み、および7日間の幅。これに `role="group"` と `aria-label` を月単位で適用してください。
- `sf-datepicker-top` ユーティリティで構成される `grid items-cross-center` は、月の名前を表示する部分を3つのカラムに分割：戻るボタン、 `sf-datepicker-period`、進むボタン。矢印ボタンはスマートカレンダーのように `sf-icon-button--size-1/2`：日付の行と同じ高さで表示される。
- 曜日は `grid grid-col-7` の行に `sf-datepicker-weekday` で配置します。各日付ボタンが年月日を読み上げるため、曜日の行は支援技術から隠します。
- 日 — `<button type="button" class="sf-datepicker-day">` に数値が `sf-datepicker-day-date` で、完全な日付は `aria-label` です。
- 日付の上に月または年を選び、 `sf-datepicker-context` と `sf-datepicker-text` のボタンを配置します。

## バリエーション

### 日付の種類

`sf-datepicker-day-off` は休日の日付に色を付けます。休日も選択できます。`sf-datepicker-another-month` は、最初と最後の週に表示される前月・翌月の日付を淡色にします。`sf-datepicker-day-info` は日付の下に空席数、イベント数、料金などの短いラベルを表示します。`sf-datepicker-day-special` は祝日やイベントのある日の下に点を付けます。

:::example {id="components/datepicker/day-kinds" label="日付の種類"}
:::

### 月と年の一覧セル

`sf-datepicker-text` — 選択可能な月または年の一か所。日とは同じ状態をとります: `active`, `disabled` および期間 `sf-datepicker-text-start`, `sf-datepicker-text-selected`, `sf-datepicker-text-end`。期間のセルは、間隔なくグリッドに配置してください（`grid grid-col-3` で `gap-*` クラスを設定しない）: 間隔は期間の帯を断ちます。期間内の各セル（中央セルを含む）は `aria-pressed="true"` を取得します。

:::example {id="components/datepicker/text-cells" label="月と年の一覧セル"}
:::

## 状態

日付の状態はボタンにクラスとネイティブ `disabled` を設定します。コンポーネントにマウスを乗せたりクリックしたりすると表示されます。

### 選択状態

クラス `active` は、日付をメインの色で塗りつぶします。休日を含みます。選択は `aria-pressed="true"` または `aria-label` でお願いします。

:::example {id="components/datepicker/state-active" label="選ばれた日"}
:::

### 期間

3つのクラスで期間を表します: `sf-datepicker-day-start` 1日目、 `sf-datepicker-day-selected` 内部の日、 `sf-datepicker-day-end` 最終日。開始と終了部分は基本色で塗られ、外側に丸められます。中央部分は淡い色で塗られます。

:::example {id="components/datepicker/state-range" label="9月14日から18日までの期間"}
:::

### 無効状態

ボタンまたはクラス `disabled` にネイティブ `disabled` を適用すると、数値とラベルが非表示になり、非利用可能な出力は出力色を失います。ネイティブ `disabled` はまた、フォーカス順序から日付を削除します。

:::example {id="components/datepicker/state-disabled" label="アクセスできない日"}
:::

### フォーカス

Tabキーで移動する際に、日は `:focus-visible` にフォーカスリングが表示されます。例では、フォーカスは `focus-visible` というクラスで示され、CSSコンポーネントは `:focus-visible` と共にそれを読み取ります。

:::example {id="components/datepicker/state-focus" label="フォーカス日の詳細"}
:::

## アクセシビリティ

- 日付ボタンには完全な日付を `aria-label` に：「2026年9月15日」が必要です。月や年がなければ、画面読み上げでは文脈なしに読み上げられます。
- 選択、期間、休日、選択不可の状態は、色だけでなく `aria-pressed`、`disabled`、`aria-label` の文言でも伝えてください。クラスを使った静的なマークアップでは、日付は `aria-pressed` 付きのボタンです。[スマートカレンダー](/ja/smart/forms/datepicker/)では `role="grid"` の表に日付を並べ、各日には `role="gridcell"` と `aria-selected`、今日の日付には `aria-current="date"` を指定します。
- 今日の日を `aria-current="date"`（またはクラス `sf-datepicker-day-today`）でマークしてください：カレンダーはそれを枠で囲んでいます。
- 日付のナビゲーション（矢印、Home、End、月の切り替え）については、クラスは提供していません。Smart Datepickerまたはあなたのコードが提供しています。
- 強制色モードでは、選択された日およびアクセスできない日はシステム色で描かれます。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-datepicker` |
| 構成要素 | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| モディファイザー | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-datepicker`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-datepicker-background-color` | カレンダーの表面および月・年リスト。 | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | 休止日数。他の月の日、休日、停止日、選択された日のいずれか。 | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | 選択された日付および選択された範囲の端点。 | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | 選択された日付の値です。 | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | 選択された範囲内の日数です。 | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | 週間の日付名のネットワーク上に表示。 | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | カレンダーにおける休日のおかげ：赤色のパレットから休日を示す。次のまたは前の月の日は、その80％を取得する。 | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-datepicker`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-datepicker--background-color` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-bottom` |
| `--sf-datepicker--padding-left` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-top` |
| `--sf-datepicker-another-month--opacity` | 未設定。モディファイアによる設定例：`.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`: `1` | `opacity` |
| `--sf-datepicker-context--background-color` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-context`: `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | 未設定。モディファイアによる設定例：`.sf-datepicker-day`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--sheet`: `var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | 未設定。モディファイアによる設定例：`.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | 未設定。モディファイアによる設定例：`.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | 未設定。モディファイアによる設定例：`.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | 未設定。モディファイアによる設定例：`.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`: `var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-main`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | 未設定。モディファイアによる設定例：`.sf-datepicker.sf-datepicker--presets`: `calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-row`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | 未設定。モディファイアによる設定例：`.sf-datepicker-text`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | 未設定。モディファイアによる設定例：`.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | 未設定。モディファイアによる設定例：`.sf-datepicker-text`: `var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-top`: `var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | 未設定。モディファイアによる設定例：`.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`: `var(--sf-datepicker--day-off-color)` | `color` |

## 関連項目

- [カレンダー — スマートコンポーネント](/ja/smart/forms/datepicker/)
