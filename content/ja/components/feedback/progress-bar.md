---
title: "プログレスバー"
description: "完了した割合が分かる処理の進捗を、バーで表示します。"
profile: reference
---

# プログレスバー

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

進行インジケータは、実行された割合を0〜100パーセントで表現できる操作に対して使用します。割合が不明な操作の場合は、[スパインナー](/ja/components/feedback/spinner/)を使用し、段階ごとの進捗を表示する場合は、[進行バー](/ja/components/feedback/progress-scale/)を使用します。

## サンプル

:::example {id="components/progress-bar/basic" label="右側に値を表示するプログレス"}
:::

## マークアップ

最小の構成は上記の例で示されています。構成は次の通りです： `sf-progress-bar` → パス `sf-progress-bar-main` → フィルリング `sf-progress-bar-progress`。

- `data-value` 属性に 0〜100 の値を指定します。スクリプトが塗りつぶす幅とアクセシビリティ属性を設定します。スクリプトを読み込まない場合、バーは空のままです。
- ブロックとルートは行の全幅を占めます。右側の数字は、その幅だけを正確にルートを収縮させます。
- スクリプトは値の位置が指定されている場合、パーセントを自ら出力します。HTMLに記述する必要はありません。`sf-progress-bar-text`
- すべてのポールには一つのルートがあります — ネイトラルな塗装の場所で、端はどの厚さでも円滑にカーブします。
- `data-meter="true"` は バンドを量のスケール（`role="meter"`）に変換します：ストレージ内の使用量、消費されたクォータ。量のスケールでは、体積は常にわかっています： `data-meter="true"` 属性 `data-indeterminate` は効力を持ちません。
- パスの名前を `data-label` で指定します。 `data-value-text` はスクリーンアナウンスの宣言内で数値を置き換えます。たとえば「5ファイル中3ファイル」のように。

## バリエーション

### ステータス

ステータスは-fillの色を指定します。属性が指定されていない場合は、テーマの標準色を使用します。属性 `data-tone` は `neutral`（シルバー、ポイントやバッジと同じ色）、 `info`、 `success`、 `warning`、 `error` のいずれかを取ります。スクリプトは属性に基づきクラス `sf-progress-bar--<ステータス>` を設定し、他のクラスを削除します。そのため、ステータスは属性で指定します。クラスでは設定しません。

:::example {id="components/progress-bar/status" label="進行ステータス"}
:::

### サイズ

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` • [リファレンス](#クラス)

五つのステップ — `sf-progress-bar--size-1/3`、`sf-progress-bar--size-1/2`、`sf-progress-bar--size-1`、`sf-progress-bar--size-2` および `sf-progress-bar--size-3` — は、ドロップの厚さとケージの数を変更します。クラスが存在しない場合、スクリプトはステップ `1` を設定します。

:::example {id="components/progress-bar/sizes" label="進展のサイズ"}
:::

### 値の位置

属性 `data-position` はテキストの位置を指定します。 `top` は、行の先頭に名前、末尾に数値を表示する1行の上部に、 `inline-end` は、ポールの行末に数値を表示、 `none` はポールのみです。ドロップの内部にはテキストはありません。ユーザーにとって正確な値が重要である場合にのみ数値を表示します。

:::example {id="components/progress-bar/position" label="値の位置"}
:::

## 状態

### 作業の規模は不明です

`sf-progress-bar--indeterminate` • [リファレンス](#クラス)

作業のサイズが不明な間は、 `data-indeterminate="true"` を設定します。スクリプトに `sf-progress-bar--indeterminate` を設定し、埋め込みのバーがトラックを沿って進み、数値は表示されません。サイズが確定したら、属性を削除して `data-value` を設定します——その際、バーは値から始まります。システム設定で移動の縮小が行われる場合、バーはその場で停止します。

:::example {id="components/progress-bar/indeterminate" label="作業の規模は不明です"}
:::

### ピアズ

`sf-progress-bar--paused` • [リファレンス](#クラス)

`data-paused="true"` は、作業が停止していることを示しています。スクリプトが `sf-progress-bar--paused` を設定し、実行中のセグメントが未定義の帯域で止まります。その帯域が停止したときは、状態が穏やか（`error` がエラーを維持）であれば警告色で描画されます。画面内アナウンスは「35％、停止中」と発声しますが、これは `data-value-text` で必要ありません。その横に、作業が停止した理由と、どのように再開するかを文章で記述してください。

:::example {id="components/progress-bar/paused" label="一時停止"}
:::

## アクセシビリティ

- スクリプトは `role="progressbar"`、`aria-valuemin="0"`、`aria-valuemax="100"` および `aria-valuenow` に値を設定し、その値と共に更新します。
- 名前 — あなたの部分: `data-label`（「レポートのロード」）を指定するか、または `aria-labelledby` を使ってブロックを表示されるラベルと関連付ける。名前がなければ、画面読み上げ機はただ数字しか発話せず、ページ上の2つのバーを区別できません。
- パーセントが小さければ、 `data-value-text` を設定してください — それは `aria-valuetext` になります。
- 操作が終了するまで、その操作が終了を待ち続ける領域は `aria-busy="true"` を受け取ります。

## JavaScript

コンポーネントのスクリプトは、ページロード時にブロック `.sf-progress-bar` を検出し、属性に基づいてそれらを描画します。既に描かれたバーを変更するには、 `SF.ProgressBar.setState(element, state)` を呼び出してください。フィールド `value`、 `status`、 `textPosition`、 `size`、 `label`、 `valueText`、 `indeterminate`、 `paused` および `meter` は、それぞれ属性と同じように動作します。 `SF.ProgressBar.getState(element)` はこれらのフィールドの現在値を返します。両方の関数は、ブロックまたはその中の任意の要素を受け取ります。

:::example {id="components/progress-bar/update" label="スクリプトから値の変更"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

コンポーネントは `ProgressBar` クラスを登録し、そのクラスはパラメータをまとめる。 `SF.Loader` は `sf-loader-init` イベントに `window` で発生する。 `SF.Loader.ready('ProgressBar', callback)` は登録された際にクラスを渡す。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: 'レポートを読み込み中'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

パラメータ: `value`, `size` (`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused`, `meter`。コンポーネントがイベントを送信しません。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-progress-bar` |
| 構成要素 | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| モディファイザー | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| サイズ | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-progress-bar`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-progress-bar-fill-color` | 埋め込まれた部分：ステータスがなければテーマの基本色、ステータスがある場合はそのステータスの色を使用します。ステータス用の色が定義されていない場合は、その変数は適用されません。 | `var(--sf-primary)`; ステータスに応じて |
| `--sf-progress-bar-track-color` | 埋め込まれた部分のペイン。 | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | 歩道の厚さ。 | `var(--sf-a8)`; サイズに応じて変化する |
| `--sf-progress-bar-radius` | 道の角度と埋め込まれた部分 | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | 見えるパーセント | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | トラックとパーセントの間の距離。 | `var(--sf-space-1/3)`; サイズに応じて変化する |
| `--sf-progress-bar-track-size` | 行形式の道幅の独自幅：指定されていない場合は64。数値は道の側にではなく、その隣に表示されます。 | `var(--sf-d6)`; inline に依存します |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-progress-bar`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-progress-bar--font-size` | 未設定。モディファイアによる設定例：`.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | 未設定。モディファイアによる設定例：`.sf-progress-bar--size-1`: `var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | 未設定。モディファイアによる設定例：`.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | 未設定。モディファイアによる設定例：`.sf-progress-bar.sf-progress-bar--inline`: `var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | 未設定。モディファイアによる設定例：`.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | 未設定。モディファイアによる設定例：`.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | 未設定。モディファイアによる設定例：`.sf-progress-bar--size-1 .sf-progress-bar-main`: `var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | 未設定。モディファイアによる設定例：`.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | 未設定。モディファイアによる設定例：`.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## 関連項目

- [プログレススケール](/ja/components/feedback/progress-scale/)
- [スピナー](/ja/components/feedback/spinner/)
- [進行 — スマートコンポーネント/ru/smart/feedback/progress-bar/](/ja/smart/feedback/progress-bar/)
