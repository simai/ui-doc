---
title: "スピナー"
description: "所要時間が分からない処理の待機状態を、回転する円弧とラベルで示します。"
---

# スピナー

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

サーバーへのリクエストやレポートの生成など、完了までの時間が分からない処理に使います。完了割合が分かる場合は[プログレスバー](/ja/smart/feedback/progress-bar/)、表示予定のレイアウトが分かる場合は[スケルトン](/ja/smart/feedback/skeleton/)を選びます。SIMAI Framework の読み込みインジケーターはこのスピナーで統一されており、[ボタン](/ja/smart/actions/buttons/#読み込み中)や[アイコンボタン](/ja/smart/actions/icon-buttons/#読み込み中)の `loading` 状態でも同じものを表示します。

この要素は[クラスベースのスピナー](/ja/components/feedback/spinner/)を使って描画します。JavaScript を使わない静的なマークアップではクラスを直接使えます。

## サンプル

:::example {id="smart-components/spinner/overview" label="ラベル付きスピナー"}
:::

## マークアップ

待機中に表示するには `infinite` とラベルを指定します。

```html
<sf-spinner infinite label="一覧を更新しています"></sf-spinner>
```

所要時間が分からない処理には `infinite` を指定します。スピナーをページに置いている間は回転を繰り返します。省略すると1周で停止します。

`label` には「一覧を更新しています」など、実行中の処理を記述します。ラベルは円弧の下に表示されます。省略または空の場合もラベルは表示され、ロシア語のページではロシア語の読み込みメッセージ、それ以外のページでは「Loading…」が使われます。日本語で表示するには `label` を指定してください。

外観はリングの約3分の1を占める一定長の円弧で、毎秒1回転します。旧仕様の `kind`（`breathing`、`comet`、`dots`）、ドット用の `dots`、`filled`、`direction`、ページの `data-sf-spinner` は 2027 年 1 月 1 日まで読み取られますが、いずれも同じ円弧を表示します。新しいマークアップでは省略してください。ページ起動時に表示される SIMAI ロゴのスプラッシュ画面は別の表示です。クラスを使う例は[スピナーのマークアップ](/ja/components/feedback/spinner/#マークアップ)を参照してください。

## バリエーション

### サイズ

`size` • 既定値 `1` • [属性](#属性)

`size` は共通サイズスケールの `1/3`、`1/2`、`1`（既定）、`2`、`3` から選びます。どの段階でも直径と線幅は同じサイズの `sf-button` のアイコンに一致します。ボタンの隣やアイコンの位置にそのまま配置できます。

| `size` | 狭い画面の直径 | 60rem より広い画面の直径 |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

:::example {id="smart-components/spinner/sizes" label="サイズ"}
:::

### 色

単独で使うと円弧とラベルは控えめな `on-surface-variant` 色になります。祖先の文字色は引き継ぎません。ボタン、アイコンボタン、バッジ、モーダルの中では、そのコンポーネントの色を使います。個別に変更するには、描画される要素に `root-class="color-primary"` などを指定するか、`<sf-spinner>` または祖先に `--sf-spinner-color` を設定します。

色付きの背景では `root-class="color-on-primary"` のように背景に合う文字色を指定してください。灰色の円弧では背景と区別しにくくなります。

:::example {id="smart-components/spinner/color" label="スピナーの色"}
:::

### 読み上げ専用のラベル

`label-hidden` • [属性](#属性)

`label-hidden` はラベルを画面から隠し、読み上げ用の名前として残します。たとえば「注文を読み込んでいます」と読み上げながら、画面にはリングだけを表示できます。ボタン内や表の行など、近くにすでに処理内容が表示されているときに使います。

:::example {id="smart-components/spinner/label-hidden" label="ラベルの表示と非表示"}
:::

## 動作

### 表示までの待ち時間

`delay` • 既定値 `1000` • [属性](#属性)

スピナーは `delay` ミリ秒後、既定では1秒後に表示されます。それより早く完了した場合は表示されないため、短い処理でインジケーターが点滅するのを防げます。`delay="0"` で即時表示になります。例のボタンを押すと、左は1秒後、右はすぐに表示されます。

:::example {id="smart-components/spinner/delay" label="表示開始の遅延"}
:::

### コードから生成する

領域の読み込み開始時にスピナーを作成し、データの取得後に削除します。

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: 'レポートを作成しています',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

「レポートを準備」を押してください。領域に `aria-busy="true"` が付き、`announce` を持つスピナーは `role="status"` になり、スクリーンリーダーが「レポートを準備しています」と一度だけ読み上げます。ログにはロールとラベルが表示され、3 秒後にスピナーの位置にレポートが表示されます。

:::example {id="smart-components/spinner/announce" label="待機の読み上げ" preview=sandbox log_console=true log_open=false}
:::

## アクセシビリティ

- ラベルは通常のテキストとして読み上げられます。表示された時点で通知するには `announce` を指定します。`role="status"` と `aria-live="polite"` が付きます。リストのスピナーをすべて読み上げず、待機している領域につき一度だけ通知してください。
- データを待っている領域に `aria-busy="true"` を設定し、完了したら属性とスピナーを削除します。
- スピナーはフォーカスを受けません。リクエスト中はボタンを無効にし、その隣か中にスピナーを表示します。
- システムで視差効果や動きを減らす設定を有効にすると、回転する円弧の代わりにスピナー色を 32% の濃さにしたリング全体を表示します。静止した円弧を完了割合と誤認しにくくなります。

## リファレンス

### 属性

| 属性 | 型 | 既定値 | 値 | 説明 |
|:---|:---|:---|:---|:---|
| `size` | 文字列 | `1` | `1/3`、`1/2`、`1`、`2`、`3` | 同じ段階のボタンアイコンと寸法を合わせます。 |
| `label` | 文字列 | — | — | 表示または読み上げるテキスト。空の場合は既定のラベルになります。 |
| `delay` | 整数 | `1000` | 0 以上 | 表示までのミリ秒数。0 で即時表示。`data-delay` として描画され、省略時はスタイルの 1 秒が適用されます。 |
| `label-hidden` | 真偽値 | 無効 | — | ラベルを視覚的に隠し、アクセシブルな名前と `announce` の通知テキストに使います。空のラベルには既定のテキストを使います。 |
| `kind` | 文字列 | 空 | 空、`arc` | 表示は円弧のみ。2027-01-01 までは旧形式の `breathing`、`comet`、`dots` およびページの `data-sf-spinner` も同じ円弧を表示します。 |
| `infinite` | 真偽値 | 無効 | — | 表示中は回転を繰り返します。 |
| `announce` | 真偽値 | 無効 | — | 表示時にラベルを読み上げます。 |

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
| `refreshSpinner()` | オブジェクト | 現在の設定で紐付け済みのルート要素を再描画します。紐付け前は何もしません。 |
| `getSpinnerRoot()` | オブジェクトまたは null | 内部のルート要素（`.sf-loader-container`）を返します。描画前は null を返します。 |

### イベント

固有のイベントはありません。共通のイベントは[コンポーネントモデル](/ja/guide/smart-components/model/#基本インターフェース)を参照してください。

### コンポーネント情報

| | |
|:---|:---|
| タグ | `<sf-spinner>`、契約 `smart.spinner`、バージョン `1.5.4` |
| 配布 | Framework リリース `ui-87018fb0417e` |
| [利用前の確認](/ja/guide/smart-components/quality/#コンポーネントの利用開始条件) | 試験段階。専用シナリオで検証済みですが、製品での検証はこれからです。以降のリリースで変更される場合があります。 |
| コードの読み込み前 | プレースホルダーはありません。[コード読み込み前の領域確保](/ja/guide/smart-components/first-paint/#コード読み込み前の領域確保)を参照してください。 |
| アクセシビリティ | ステータスとして読み上げられます。ラベルまたは `aria-label` を指定してください。 |
| ソース | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| クラス規則 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## 関連項目

- [スピナー](/ja/components/feedback/spinner/) — クラスを使う静的なスピナー。
- [プログレスバー](/ja/smart/feedback/progress-bar/) — 完了割合が分かる処理の進捗表示。
- [スケルトン](/ja/smart/feedback/skeleton/) — 後から表示される内容の領域を確保する部品。
- レシピ：[ページの初期表示](/ja/recipes/progress/first-paint/)
