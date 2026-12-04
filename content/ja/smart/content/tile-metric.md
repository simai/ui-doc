---
title: "指標タイル"
description: "ダッシュボードの重要な数値を、ラベル、期間ごとの変化、上限に対する使用率、状態の説明とともに表示します。"
---

# 指標タイル

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

サーバー負荷、ディスク使用量、先週と比べた訪問者数、待機件数、ライセンスの利用席数など、管理画面や概要ページで重要な数値を一つ示します。ラベル、単位付きの値、期間ごとの変化、上限に対するバー、状態と短い補足を組み合わせられます。

同じレコードに関する複数の数値をまとめる場合は、タイルを並べるよりも[リスト](/ja/smart/content/list/)や表が適しています。

## 使用例

:::example {id="smart-components/tile-metric/overview" label="複数の指標を表示するタイル" preview=sandbox}
:::

## マークアップ

タイルに必要な情報は属性で渡します。`value` に数値、`format` に表示形式を指定します。

```html
<sf-tile-metric label="ディスク" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

複数のタイルは `sf-tile-metric-grid` のコンテナに入れます。各列は `--sf-tile-metric-min-width`（14rem）以上で、スマートフォンでは 1 列になります。

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="訪問者数" value="12480" previous="11020"
    format="integer" period-text="先週比"></sf-tile-metric>
  <sf-tile-metric label="ディスク" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

`format` はページ言語の書式を使います。`number`、`integer`、`decimal-2`、`percent`（0～1）、`compact`（「120 万」など）、`currency-JPY`、`unit-gigabyte` が例です。「リクエスト/秒」「サイト」のような独自単位は `unit` に指定します。表示する文字列をページ側で整えた場合は `value-text` に入れ、変化量とバーの計算用に数値を `value` に残します。

## バリエーション

### 前の期間との比較

`previous`、`delta`、`delta-format`、`period-text`、`better` • 既定は `percent` と `up` • [属性の一覧](#属性)

`previous` に前回値を渡すと差を計算し、矢印とともに「増加」「減少」「変化なし」を表示します。計算済みなら `delta` に渡せます。`delta-format` は割合（`percent`）、値の差（`absolute`）、両方（`both`）を選びます。`period-text` は何と比較したかを伝えます。

変化の色は符号だけでなく、改善かどうかで決まります。訪問者数など増えるとよい場合は `better="up"`、負荷やエラー、待機件数など減るとよい場合は `better="down"`、評価しない場合は `better="none"` を使います。

:::example {id="smart-components/tile-metric/change" label="期間ごとの変化" preview=sandbox}
:::

### 上限

`max`、`limit-text`、`warning-at`、`error-at` • [属性の一覧](#属性)

`max` を指定すると「100 GB 中 45 GB」のように上限と値を示し、その下に使用率のバーを表示します。ディスク、クォータ、ライセンス席数に使えます。`limit-text` でバーの下の文言を変更できます。ページ側で `warning-at` と `error-at` を上限に対するパーセントで決めると、該当する値に達したときバーとタイルの両方が警告またはエラーになります。

:::example {id="smart-components/tile-metric/limit" label="上限に対する使用量" preview=sandbox}
:::

### 状態と補足

`status`、`hint` • 既定値は `neutral` • [属性の一覧](#属性)

`status` には `success`、`info`、`warning`、`error`、`neutral` を指定できます。`hint` の前には対応する状態アイコンが付きます。しきい値が設定されている場合、明示した状態としきい値で決まる状態のうち深刻度の高いほうを使います。

:::example {id="smart-components/tile-metric/status" label="状態アイコンと補足" preview=sandbox}
:::

### サイズ

`size` • 既定値は `1` • [属性の一覧](#属性)

`1/2` は密な配置、`1` は標準、`2` は主要な指標に使います。ラベルと値の下の行は 1 段階小さく、値は 2 段階大きく表示します。

:::example {id="smart-components/tile-metric/sizes" label="サイズ 1/2、1、2" preview=sandbox}
:::

### リンクまたはボタン

`href`、`openable` • [属性の一覧](#属性)

`href` はタイル全体を一つのリンク、`openable` は `sf-tile-metric-open` を発行する一つのボタンにします。タイルの中に別のリンクやボタンは置きません。

:::example {id="smart-components/tile-metric/target" label="リンクになったタイル" preview=sandbox log_console=true log_open=false}
:::

### グラフ

`chart` スロット

数値の下に小さいグラフを置けます。たとえばグラフパッケージの `sf-chart-sparkline` を `chart` スロットに配置します。要素そのものが移動するため、後から同じ要素にデータを渡せます。

```html
<sf-tile-metric label="リクエスト数" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

この例はグラフの代わりに簡単な SVG の折れ線を使っています。

:::example {id="smart-components/tile-metric/chart" label="グラフ付きのタイル" preview=sandbox}
:::

## 状態

`loading` の間もラベルは表示され、値、変化量、バーにはスケルトンを表示します。値が届いてもタイルのサイズが急に変わりません。`value` がなければ「—」を表示します。

:::example {id="smart-components/tile-metric/states" label="読み込み中と値なし" preview=sandbox}
:::

## アクセシビリティ

- 通常のタイルは `label` を名前に持つグループです。省略時はロシア語以外で “Metric” が既定なので、表示する指標を具体的な言葉で指定します。
- リンクまたはボタンになったタイルには `Tab` の停止位置が一つあります。`Enter` でリンクを開き、ボタンは `Enter` とスペースキーで押せます。フォーカス枠はタイル全体を囲みます。
- 変化は色と矢印のほかに言葉でも伝えます。上限は「100 GB 中 45 GB」のような値を持つメーターとして読み上げます。
- 読み込み中は処理中であることを伝えます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `label` | 文字列 | 空 | — | 「ディスク」「訪問者数」など、何の値かを示す短いラベル。読み上げ用のタイル名にもなります。 |
| `value` | 数値 | — | — | 数値。省略すると「—」を表示します。 |
| `value-text` | 文字列 | 空 | — | ページ側で書式設定した値（例：「83%」「120 万」）を表示します。変化量や使用率は引き続き `value` から計算します。 |
| `format` | 文字列 | `number` | — | 値、変化量、上限をページの言語で表記する `SF.format.number` の指定。`number`、`integer`、`decimal-<n>`、`percent`（0～1 の割合）、`compact`、`currency-<CODE>`、`unit-<Intl の単位>`（`unit-gigabyte`、`unit-percent` など）を使えます。形式と精度は空白で区切ります。通貨は既定では整数です。小数 2 桁なら `currency-USD decimal-2`、狭い `1/2` タイルに収める短縮表記なら `currency-JPY compact` のように指定します（C168 (2)）。 |
| `unit` | 文字列 | 空 | — | `format` にない単位を値の後に小さく表示します。例：「リクエスト/秒」「サイト」。 |
| `previous` | 数値 | — | — | 比較元の期間の値。`delta` がなければこの値から変化量を計算します。 |
| `delta` | 数値 | — | — | ページ側で計算済みの変化量。`previous` より優先します。 |
| `delta-format` | 文字列 | `percent` | `percent`, `absolute`, `both` | `percent` は前回値に対する割合、`absolute` は差、`both` はその両方です。前回値がなければ差を表示します。 |
| `period-text` | 文字列 | 空 | — | 「先週比」など、変化量の後に置く比較期間の説明。 |
| `better` | 文字列 | `up` | `up`, `down`, `none` | 増加が望ましければ `up`（訪問者数など）、減少が望ましければ `down`（負荷、エラー、待機件数など）、どちらでもなければ `none`。符号だけでなく意味に応じて色を付けます。 |
| `max` | 数値 | — | — | 使用量の上限。ディスク、割り当て容量、ライセンス席数などについて、上限に対する現在値をバーで示します。 |
| `limit-text` | 文字列 | 空 | — | バーの下の「100 GB 中 45 GB」のような説明を置き換えます。 |
| `warning-at` | 数値 | — | 0～100 | `max` に対する割合。指定値に達するとバーとタイルの両方を警告にします。しきい値はページ側で決めます。 |
| `error-at` | 数値 | — | 0～100 | `max` に対する割合。指定値に達するとバーとタイルの両方をエラーにします。 |
| `status` | 文字列 | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | 数値の状態を示します。`hint` の前に対応するアイコンを置き、しきい値と併用した場合は深刻度の高いほうを使います。 |
| `hint` | 文字列 | 空 | — | 状態の横の短い説明。例：「サーバーのメモリが不足しています」。省略時は `neutral` 以外で「警告」「エラー」などの状態名（`status-*`）を表示します。 |
| `href` | 文字列 | 空 | — | タイル全体をこの URL へのリンクにします。 |
| `openable` | 真偽値 | 偽 | — | `href` がないとき、タイル全体を `sf-tile-metric-open` を発行するボタンにします。 |
| `loading` | 真偽値 | 偽 | — | 読み込み中もラベルを残し、値の位置をスケルトンで確保します。変化量（`previous`、`delta`、`period-text` があるか `max` がないとき）、バーと説明（`max` 指定時）、状態行（`status` または `hint` 指定時）も対応する位置に表示します。`aria-busy` は `true` です。 |
| `size` | 文字列 | `1` | `1/2`, `1`, `2` | `1/2` は密な行、`1` は標準、`2` はページの主要指標向け。ラベル、値、余白の大きさが変わります。 |

#### 全コンポーネント共通

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `template` | 文字列 | `default` | — | 描画テンプレート名。`default` は組み込みテンプレート。 |
| `root-class` | 文字列 | 空 | — | 描画される要素に追加する CSS クラス。 |
| `root-style` | 文字列 | 空 | — | 描画される要素に追加するスタイル。例：`max-width: 20rem`。 |

各属性に対応する要素のプロパティ名は camelCase です。たとえば `icon-start` は `iconStart` です。`template` に対応するプロパティ名は `templateName` です。

### メソッド

公開メソッドはありません。

### イベント

イベントは要素から発行され、親へバブリングします。名前に使われる動詞は[共通の用語](/ja/guide/smart-components/names/)、基底要素のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

| イベント | `detail` | 発行時点 |
|:---|:---|:---|
| `sf-tile-metric-open` | `{ id: string }` | `openable` のタイルをクリック、`Enter`、またはスペースキーで押したとき。`id` は要素の ID です。詳細画面はページ側で開きます。 |

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-tile-metric>`、契約 `smart.tile-metric`、バージョン `1.6.4` |
| 配布 | Framework リリース `ui-da57c86bfa12` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | サーバーが `data-sf-skeleton="block"` を出力し、コードの読み込み中はブロック状のプレースホルダーを表示します。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | グループとして読み上げられます。ラベルまたは `aria-label` を付けます。リンクとボタンはタイル全体で一つのフォーカス位置です。`Enter` でリンクを開き、`Enter` またはスペースキーでボタンを押せます。 |
| ソース | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tile-metric` |
| クラス規則 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tile-metric` |

## 関連項目

- [プログレスバー](/ja/smart/feedback/progress-bar/) — タイル外でしきい値付きの同じバーを表示。
- [バッジ](/ja/smart/feedback/badges/) — タイルに表示する変化量のラベル。
- 実装例：[指標タイルを使った概要画面](/ja/recipes/notify/dashboard/)、[レポートの期間指定](/ja/recipes/find/report-period/)
