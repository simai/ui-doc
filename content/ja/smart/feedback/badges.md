---
title: "バッジ"
description: "対象のそばに状態、カテゴリ、バージョン、件数などを示す短いラベルを表示します。"
---

# バッジ

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

レコードの状態、カテゴリ、バージョン、新着件数などを対象のそばに表示します。バッジ自体は操作できません。選択や削除ができるラベルには[タグ](/ja/smart/content/tags/)を使います。

この要素は[バッジの CSS クラス](/ja/components/feedback/badges/)を使って描画します。静的な HTML ではこれらのクラスを JavaScript なしで使えます。

## 使用例

:::example {id="smart-components/badges/overview" label="ステータスと件数"}
:::

## マークアップ

表示するテキストを指定します。

```html
<sf-badge text="下書き"></sf-badge>
```

`text` 属性は表示する文字列です。`text`、`icon-start`、`icon-end` スロットには独自のマークアップを渡せます。

## バリエーション

目立ち方（`appearance`）、色の役割（`scheme`）、状態（`status`）、サイズ、周囲の行の高さ、アイコン、処理の進行状況を個別に指定できます。

### 外観

`appearance` • 既定値は `tonal` • [属性の一覧](#属性)

`tonal` は淡い背景、`outline` は輪郭、`main` は濃い背景です。`main` は注意を引く必要のある件数表示で `status="error"` と組み合わせて使います。

:::example {id="smart-components/badges/appearance" label="バッジの外観"}
:::

用途に応じて外観を選びます。

| 用途 | 外観 |
|:---|:---|
| 状態や値（セクション、タグ、表内の選択値） | `tonal` と `status` または色の役割 |
| 名前に添えるバージョンや種類 | `outline` |
| 件数 | グレーの `tonal` |
| 利用者に対応を促す件数 | `main` と `status="error"` |
| 処理の進行状況 | `activity` |

Framework のコンポーネントと同じように、配置する場所に合わせてバッジの大きさを選びます。

| 場所 | サイズ | 配置 |
|:---|:---|:---|
| 一覧の行、表のセル、サイズ `1/2` または `1` の入力欄の行 | `1/3` | `line` を行と同じサイズにし、一覧や表では `tight` |
| サイズ `2` の行 | `1/2` | `line="2"` |
| サイズ `3` のセクション見出し | `1` | `line="text"` |
| ページ見出しの横 | `1/2` | ラベルは `outline`、件数はグレーの `tonal` |
| 目次の項目、タブ | — | `line="text"` で行高に合わせ、数字 1 桁は円で表示 |
| 指標タイル内の増減 | タイルより 1 段階小さく | `tonal` と `status` |

### 色

`scheme`、`status` • [属性の一覧](#属性)

`scheme` は `neutral`、`primary`、`secondary`、`tertiary`、`on-surface` などの色の役割です。`status` は `info`、`success`、`warning`、`error` などの状態で、両方を指定すると状態色を優先します。カテゴリは色の役割、対象の状態はステータスを使います。色だけに頼らず、表示テキストにも状態を書きます。

:::example {id="smart-components/badges/color" label="色の役割とステータス"}
:::

### サイズ

`size` • 既定値は `1/3` • [属性の一覧](#属性)

`1/3`（既定）、`1/2`、`1` の 3 段階です。

:::example {id="smart-components/badges/sizes" label="バッジのサイズ"}
:::

テキストと縁の余白は `--sf-space-1/2` で、デスクトップは 12 px、スマートフォンは 8 px です。`sf-badge--tight` は密な配置向けに小さい余白を使います。

:::example {id="smart-components/badges/tight" label="標準と狭い余白"}
:::

### テキスト行内に表示

`line` • [属性の一覧](#属性)

表の行や入力欄の列では `line` にフォームのサイズ（`1/2`、`1`、`2`）を指定します。バッジがその行の文字の高さに収まり、行全体の高さが変わりません。

:::example {id="smart-components/badges/line" label="テキスト行に揃えた表示"}
:::

### アイコン

`icon`、`icon-position`、`icon-start` • [属性の一覧](#属性)

`icon` はテキストの前に表示します。`icon-position="end"` で後ろに移せます。両側に置くには `icon-start` と `icon-end` を使います。

:::example {id="smart-components/badges/icons" label="アイコン付きのバッジ"}
:::

### 処理の進行状況

`activity`、`status`、`text` • [属性の一覧](#属性)

`activity` は `running`、`waiting`、`done`、`stopped`、`failed` など現在の進行状況を表示します。各状態にページ言語のラベルとアイコンがあり、`running` はスピナーを使います。処理の結果を表す `status` と併用すると、アイコン、テキスト、色には `activity` が優先します。`text` と `icon` で文言とアイコンを変更できます。

`icon-only` はアイコンのみ表示し、文言はアクセシブルな名前として残します。狭い行に便利です。リスト行はライブリージョンではないため、バッジが自動的に通知されることはありません。動きを抑える設定ではスピナーは静止します。

:::example {id="smart-components/badges/activity" label="処理の進行状況を示すバッジ"}
:::

## アクセシビリティ

- バッジはテキストで、フォーカスやキー入力を受けません。
- 表示テキストはそのまま読み上げられます。「3」「β」のような表示だけでは意味が伝わらないときは、`aria-label="エラー 3 件"` などを付けます。この場合は表示テキストの代わりに `aria-label` を読み上げます。
- テキストも `aria-label` もないドットやアイコンは読み上げから除外されます。同じ情報を近くのテキストにも含めます。
- アイコンは装飾として扱われます。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1/3` | `1/3`, `1/2`, `1` | バッジのサイズ。 |
| `line` | 文字列 | 空 | 空、`1/2`, `1`, `2`, `text` | 表のセルやフォームの行で、指定したフォームサイズの行高に収めます。`text` は周囲の文字サイズと行高を継承し、上下の内側余白を除きます。目次、タブ、一覧の件数表示が 1 行分の高さに収まり、数字 1 桁なら円になります。 |
| `appearance` | 文字列 | `tonal` | `main`, `tonal`, `outline` | 淡い背景の `tonal`、見出しに添えるバージョンや種類向けの `outline`、注意を促すエラー件数に使う濃い背景の `main` を選べます。`main` とエラー以外の色を組み合わせると `tonal` として描画し、2027-01-01 まで `SF.deprecations` に記録します。 |
| `scheme` | 文字列 | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | `primary` などの色の役割。`error` のような状態名も使えます。 |
| `status` | 文字列 | 空 | 空、`info`, `success`, `warning`, `error` | 意味に応じた色。例は `success`、`error`。旧値 `danger` は `error` と同じです。 |
| `hue` | 文字列 | 空 | 空、`red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | セクション、タグ、表内の選択値など、データ側で色が決まる場合に静的パレットの 16 色から指定します。`sf-badge--<hue>` は色調 50 を背景段階 24 で使い、文字は `--sf-on-surface` です。ライト、ダークテーマで同じ仕組みを使います。空なら色の役割または状態に従います。`status` は色相より優先し、`outline` は自分の配色を保ちます。`--sf-badge-background-color` と `--sf-badge-color` はさらに優先されます。 |
| `activity` | 文字列 | 空 | 空、`running`, `waiting`, `done`, `stopped`, `failed`, `paused`, `queued` | 実行段階を表示します。`running` はスピナー、`waiting`（利用者の入力待ち）、`done`、`stopped`、`failed`、`paused`（再開可能な一時停止）、`queued`（待機列）はそれぞれ対応するアイコン、言葉、色を使います。これらは `status` と `scheme` に優先し、`text` と `icon` で個別に変更できます。 |
| `icon-only` | 真偽値 | 偽 | — | アイコンだけを見せ、正方形の枠に収めます。テキストはアクセシブルな名前として残り、アイコンがない場合はテキストを表示します。外観の種類は変わりません。旧フラグ `compact` は 2027-01-01 まで同じ意味で使え、使用ごとに `SF.deprecations` に記録します。 |
| `tight` | 真偽値 | 偽 | — | 表や件数表示など狭い場所向けに左右の余白を既定の `--sf-space-1/2` から `--sf-space-1/3` に縮めます（通常 8 px、コンパクト 4 px、スマートフォン 8 px）。 |
| `text` | 文字列 | 空 | — | 表示テキスト。 |
| `value` | 文字列 | 空 | — | 「sf-wizard \| 1.5.3」のように、名前に続けて細い区切りと値を表示します。名前と値は改行で分割せず、長い名前だけを切り詰めます。省略時はテキストのみ。`value` スロットにはマークアップも使えます。要素の `value` プロパティは状態オブジェクトのままで、この文字列はその中の `value` キーにあります。 |
| `value-label` | 文字列 | — | — | 値の直前で読み上げる、画面には表示しない文言。「sf-wizard、バージョン 1.5.3」のように意味を補います。空ならページの言語で「値」に相当する言葉を使います。 |
| `icon` | 文字列 | 空 | — | 表示するアイコン。 |
| `icon-start` | 文字列 | 空 | — | テキストの前のアイコン。 |
| `icon-end` | 文字列 | 空 | — | テキストの後のアイコン。 |
| `icon-position` | 文字列 | `start` | `start`, `end` | アイコンの位置。 |
| `aria-label` | 文字列 | 空 | — | アクセシブルな名前。 |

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

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-badge>`、契約 `smart.badge`、バージョン `1.9.0` |
| 配布 | Framework リリース `ui-22467e65a6a9` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。今後変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | 専用の読み上げロールはありません。意味が伝わるラベルまたは `aria-label` を付けてください。 |
| ソース | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/badge` |
| クラス規則 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-badge` |

## 関連項目

- [バッジの CSS クラス](/ja/components/feedback/badges/) — CSS クラスでラベルを表示。
- [タグ](/ja/smart/content/tags/) — 選択や削除ができるラベル。
