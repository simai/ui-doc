---
title: "進捗スケール"
description: "完了割合が分かる処理を10区分の目盛りで表示します。段階を表す場合は2～10区分から選べます。"
---

# 進捗スケール

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

既知の完了割合を10区分で表示します。`steps` を指定すると2～10区分のレベルを表示できます。プロフィールの入力状況、準備の段階、ディスク使用量など、1% 単位の精度より大まかな段階が重要な場合に使います。ダウンロードの進捗など、連続した変化を示すには[プログレスバー](/ja/smart/feedback/progress-bar/)が適しています。

この要素は[クラスベースの進捗スケール](/ja/components/feedback/progress-scale/)で構成されています。JavaScript を使わない静的なマークアップではクラスを直接使えます。

## サンプル

:::example {id="smart-components/progress-scale/overview" label="プロフィールの入力状況とディスク使用量"}
:::

## マークアップ

値と、測定対象を示すアクセシブルな名前を指定します。

```html
<sf-progress-scale label="プロフィールの入力状況" value="40"></sf-progress-scale>
```

`value` は 0～100 のパーセント値で、範囲外の値は上下限に収められます。着色する区分数は切り捨てます。たとえば 41% では10区分中4区分が点灯し、5区分になるのは 50% に達してからです。ラベルと `aria-valuenow` には正確な値が残ります。

## バリエーション

### 数値の表示

`show-text` • [属性](#属性)

既定ではパーセント値を表示します。`show-text="false"` を指定すると目盛りのみになります。

:::example {id="smart-components/progress-scale/show-text" label="数値の表示と非表示"}
:::

### ステータス

`status` • [属性](#属性)

共通のステータスは `neutral`（灰色）、`info`、`success`、`warning`、`error` です。省略時はテーマのプライマリー色で表示します。`warning-at` と `error-at` はパーセントで指定するしきい値です。たとえばディスク使用率が 83% で `warning-at="80"` の場合は警告になります。アプリケーションが基準値を決め、コンポーネントが値を比較します。

:::example {id="smart-components/progress-scale/status" label="スケールのステータス"}
:::

### サイズ

`size` • 既定値 `1` • [属性](#属性)

`1/3`、`1/2`、`1`、`2`、`3` のサイズ段階を指定できます。

:::example {id="smart-components/progress-scale/sizes" label="スケールのサイズ"}
:::

### テキスト行に配置する

`line` • [属性](#属性)

表のセルやフィールドの行では `line` に `1/2`、`1`、`2` を指定すると、そのフォームサイズのテキスト1行に目盛りと値を収められます。

:::example {id="smart-components/progress-scale/line" label="テキスト行内の表示"}
:::

### レベル表示

`steps` • [属性](#属性)

`steps` に 2～10 を指定すると、目盛りをパーセントではなく段階数で示します。`steps="5"` で `value="80"` のときは4区分が点灯し、行末の表示と読み上げは「5段階中4」になります。区分数は切り捨てです。`value-text` にはパスワード強度の「良好」など、数値の代わりに示すテキストを指定できます。

:::example {id="smart-components/progress-scale/level" label="5段階のレベル表示"}
:::

## 動作

### スクリプトから更新する

`value` を変更すると、コンポーネントを作り直さずに目盛りが更新されます。現在の値も `value` から取得できます。

:::example {id="smart-components/progress-scale/steps" label="プロフィール入力のステップ" preview=sandbox}
:::

## アクセシビリティ

- 通常のスケールは 0～100 の `role="progressbar"` です。`label` で何を測っているかを示します。
- 割合だけでは意味が伝わらない場合は `value-text` に「90% 使用中、残り 2 GB」などと指定します。
- 警告は色だけで表さず、`value-text` または近くの文でも伝えてください。
- スケールはフォーカスを受けず、変化を自動で読み上げません。上限に達した場合などの重要な変化は、別のテキストを `role="status"` で通知します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`、`1/2`、`1`、`2`、`3` | サイズ段階。 |
| `line` | 文字列 | 空 | 空、`1/2`、`1`、`2` | 指定したサイズのテキスト行に合わせ、表やフォームの行を高くせずに表示します。 |
| `value` | 数値 | `0` | 0～100、パターン `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | 現在のパーセント値。 |
| `steps` | 数値 | — | 2～10 | 点灯する区分数は切り捨てます。指定時は行末の表示、`aria-valuemax`、`aria-valuenow` も段階数になります。省略時は10区分で、目盛りの下にパーセントを表示します。 |
| `show-text` | 真偽値 | 有効 | — | 値のテキストを表示します。 |
| `status` | 文字列 | 空 | 空、`neutral`、`info`、`success`、`warning`、`error` | 空または旧値 `primary` はテーマのプライマリー色。`neutral` は sf-dot や sf-badge と同じ灰色で、他は各ステータス色です。しきい値も指定した場合は深刻度の高い方を採用します。 |
| `warning-at` | 数値 | — | 0～100 | 到達すると警告になるしきい値。省略時は警告しきい値なし。 |
| `error-at` | 数値 | — | 0～100 | 到達するとエラーになるしきい値。両方使う場合は `warning-at` より高く設定します。 |
| `meter` | 真偽値 | 無効 | — | タスクの進捗ではなく、ディスク使用量など範囲内の量を示すときに指定します。見た目は同じで、ロールが meter になります。必ず現在値を持ちます。 |
| `label` | 文字列 | 空 | — | 測定対象の名前。 |
| `value-text` | 文字列 | 空 | — | 数値を補足または置き換えるテキスト。 |
| `aria-label` | 文字列 | 空 | — | アクセシブルな名前。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

| メソッド | 戻り値 | 説明 |
|:---|:---|:---|
| `chunk(args: object)` | オブジェクト | chunk 操作を実行します。 |
| `getProgress()` | 数値 | 0～100 に収めた現在値。数値でない場合は 0 を返します。 |
| `setProgress(nextValue: number\|string)` | オブジェクト | `value` 属性を設定します。null または undefined は属性を削除します。 |

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-progress-scale>`、契約 `smart.progress-scale`、バージョン `1.5.1` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。以降のリリースで変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 進捗インジケーターとして読み上げられるため、ラベルまたは `aria-label` が必要です。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-scale` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-scale` |

## 関連項目

- [クラスベースの進捗スケール](/ja/components/feedback/progress-scale/) — クラスで構成する目盛り。
- [プログレスバー](/ja/smart/feedback/progress-bar/) — 連続したバーによる進捗表示。
