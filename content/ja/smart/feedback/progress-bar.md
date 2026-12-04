---
title: "プログレスバー"
description: "処理の完了率を 0～100% の連続したバーで示します。"
---

# プログレスバー

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.7]{variant=outline scheme=on-surface size=1/2}

ファイルのアップロード、インポート、検証など、完了した割合が分かる処理に使います。割合が分からないときは[スピナー](/ja/smart/feedback/spinner/)、進捗を段階ごとに伝えたいときは[段階式の進捗表示](/ja/smart/feedback/progress-scale/)を使います。

この要素は[プログレスバーの CSS クラス](/ja/components/feedback/progress-bar/)を使って描画します。静的な HTML なら、これらのクラスだけで表示できます。

## 使用例

:::example {id="smart-components/progress-bar/overview" label="アップロード中と完了時"}
:::

## マークアップ

進捗の値と、どの処理かを伝えるアクセシブルな名前を指定します。

```html
<sf-progress-bar label="ファイルのアップロード" value="40"></sf-progress-bar>
```

`value` は完了率を `0`～`100` で表します。範囲を超えた値は上限または下限に補正されます。`label` は処理名、`value-text` は数値の代わりに読み上げる説明です。

## バリエーション

### ステータス

`status` • 既定値は空 • [属性の一覧](#属性)

既定ではテーマのプライマリーカラーを使います。`neutral` はドットやバッジと同じグレーです。ほかに `info`、`success`、`warning`、`error` を選べます。完了や失敗はアプリケーションで明示します。使用量が一定の値に達したときに色を変えるには、[使用量の表示](#使用量の表示)のしきい値を指定します。

:::example {id="smart-components/progress-bar/status" label="バーのステータス"}
:::

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

バーの太さは `1/3` と `1/2` が 4 px、`1` と `2` が 8 px、`3` が 12 px です。両端は丸く、スマートフォンでも太さは変わりません。

:::example {id="smart-components/progress-bar/sizes" label="バーの太さ"}
:::

### 数値の位置

`text-position` • 既定値は `none` • [属性の一覧](#属性)

`top` ではバーの上の行にラベルと値を両端に分けて表示します。`inline-end` ではバーと同じ行の末尾に値を表示します。`none` では数値を表示しません。

:::example {id="smart-components/progress-bar/text-position" label="バーの横に数値を表示"}
:::

### 使用量の表示

`meter`、`warning-at`、`error-at` • [属性の一覧](#属性)

`meter` を付けると、ディスクや割り当て容量の使用率など、上限のある量を表します。見た目は同じですが、スクリーンリーダーは使用量として読み上げます。たとえば `warning-at="80"` と `error-at="95"` なら、80% から警告色、95% からエラー色になります。`status` も設定した場合は、深刻度の高いほうが優先されます。

:::example {id="smart-components/progress-bar/meter" label="ディスクの使用量"}
:::

## 状態

### 処理量が分からない場合

`indeterminate` • [属性の一覧](#属性)

処理中でも総量が分からないときは、短い帯がトラック上を移動し、数値は読み上げられません。総量が確定したら属性を外します。同じバーが `value` に応じた表示に切り替わります。

:::example {id="smart-components/progress-bar/indeterminate" label="総量が未確定の処理"}
:::

### 一時停止

`paused` • [属性の一覧](#属性)

処理を一時停止したら設定します。バーは警告色になり、スクリーンリーダーは「35%、一時停止中」のように読み上げます。

:::example {id="smart-components/progress-bar/states" label="一時停止"}
:::

## 動作

### スクリプトから更新する

処理が進むたびに `value` を変更すると、コンポーネント全体を再描画せずにバーと `aria-valuenow` を更新します。完了量と総量が分かっていれば `chunk({done, total})` を呼び出せます。`total`（既定値は 100）に対する `done` の割合が表示されます。現在値は `value` で取得できます。

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', 'ファイルのアップロードが完了しました');
});
```

次の例はアップロードを模擬しています。実際のアップロードと同様に `progress` と `load` を発行し、途中の進捗は `chunk()` を通じてバーに渡します。

:::example {id="smart-components/progress-bar/upload" label="アップロードの進捗" preview=sandbox}
:::

## アクセシビリティ

- `meter` を指定すると `role="meter"` になり、使用量として読み上げられます。
- 通常は `role="progressbar"` で、`aria-valuemin="0"`、`aria-valuemax="100"` と現在の `aria-valuenow` を持ちます。`label` に対象の処理名を指定してください。省略すると数値だけが読み上げられます。
- `value-text` で「5 件中 3 件をアップロード済み」「検証が完了しました」などの説明を数値の代わりに読み上げられます。
- バーはフォーカスを受けず、値の更新も逐一読み上げられません。完了や失敗は `role="status"` を持つ別のテキストか[アラート](/ja/smart/feedback/alert/)で知らせます。
- 結果を待っている領域には、処理が完了するまで `aria-busy="true"` を設定します。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`、`1/2`、`1`、`2`、`3` | バーの太さ。 |
| `value` | 数値 | `0` | 0～100、パターン `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | パーセント値。 |
| `text-position` | 文字列 | `none` | `none`、`top`、`inline-end` | バーの上の行または同じ行の末尾に値を表示します。旧値 `bottom` と `right` は 2027-01-01 までそれぞれ `top`、`inline-end` として扱います。 |
| `status` | 文字列 | 空 | 空、`neutral`、`info`、`success`、`warning`、`error` | 空と旧値 `primary` はテーマのプライマリーカラー、`neutral` は `sf-dot` や `sf-badge` と同じグレーです。ほかの値は対応する状態色になります。しきい値と併用すると、深刻度の高いほうを使います。 |
| `warning-at` | 数値 | — | 0～100 | 指定した値以上で警告色になります。たとえば `warning-at="80"` なら使用率 83% は警告です。省略時はしきい値なし。 |
| `error-at` | 数値 | — | 0～100 | 指定した値以上でエラー色になります。両方を指定する場合は `warning-at` より大きい値にします。省略時はしきい値なし。 |
| `indeterminate` | 真偽値 | 偽 | — | 総量が不明な間はトラック上を帯が移動し、`aria-valuenow` を省略します。総量が確定して属性を外すと現在値の表示に切り替わります。視差効果を減らす設定では帯を静止させます。 |
| `paused` | 真偽値 | 偽 | — | 実際に処理が停止している間に指定します。エラーの指定やしきい値を優先し、それ以外は警告色になります。`value-text` がなければ「35%、一時停止中」のように読み上げます（C34）。 |
| `meter` | 真偽値 | 偽 | — | クォータやディスクの使用量を表します。外観は同じで、ロールが `progressbar` から `meter` に変わります。必ず値を持つため、不確定状態は使えません。 |
| `inline` | 真偽値 | 偽 | — | 設定行、表のセル、リスト行の末尾向けの表示（C203、2026-11-15）。トラック幅は 64 px で、`--sf-progress-bar-track-size` で変更できます。数値はトラックの手前に常時表示され、幅には含まれません。太さはサイズや密度によらず 4 px です。しきい値に達すると「72%」などの数値も状態色になります。`text-position` は無効です。`meter` と併用します。全幅のバーには C131 が適用されます。 |
| `label` | 文字列 | 空 | — | 処理名。 |
| `value-text` | 文字列 | 空 | — | 読み上げ用の値の説明。 |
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
| `chunk(args: object)` | オブジェクト | 完了量と総量から進捗を更新します。 |
| `getProgress()` | 数値 | `value` 属性の数値を返します。省略時は 0 です。戻り値に範囲の制限は適用しません。 |
| `setProgress(nextValue: number\|string)` | オブジェクト | `value` を設定します。`null` または `undefined` で属性を削除します。 |
| `setTextPosition(nextValue: string)` | オブジェクト | `text-position` を設定します。`null` または `undefined` で属性を削除します。 |

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-progress-bar>`、契約 `smart.progress-bar`、バージョン `1.5.7` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 進捗インジケーターとして読み上げられます。ラベルまたは `aria-label` が必要です。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-bar` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-bar` |

## 関連項目

- [プログレスバー](/ja/components/feedback/progress-bar/) — CSS クラスによるバー。
- [段階式の進捗表示](/ja/smart/feedback/progress-scale/) — 進捗を 10 段階で表示。
- [スピナー](/ja/smart/feedback/spinner/) — 完了率が分からないときの待機表示。
- 実装例：[初期設定のチェックリスト](/ja/recipes/progress/onboarding-checklist/)
