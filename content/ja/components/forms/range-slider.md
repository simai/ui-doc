---
title: "範囲スライダー"
description: "指定された範囲内で、単一の値または範囲の両端を選択します。"
profile: reference
---

# 範囲スライダー

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

レンジスライダーは、スライダーをドラッグすることで1つの値または2つの境界値を選択します。範囲がわかっている価格、音量、距離などの近似的な設定に適しています。正確な値が必要な場合は、[数量フィールド](/ja/components/forms/quantity/)または[テキストフィールド](/ja/components/forms/inputs/)を併用してください。

## サンプル

:::example {id="components/range-slider/overview" label="ボリュームスライダー" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## マークアップ

上記の例は、最小限の構成を示しています：属性に設定を、 `data-*` に名前を指定した空の `<div class="sf-range-slider">` です。スライダーのスケール、埋め込み、およびハンドルはコンポーネントスクリプトによって構築され、スクリプトは `.sf-range-slider` でスライダーを検出します。

- `data-min` および `data-max` — スケールの範囲（デフォルトは 0 および 100）、`data-start` — 初期値。2つのスライダーの場合、2つの値をコンマで区切ります。
- `data-step` — ステップ。これなしでは値は連続的に変化します。
- 利用可能な名前 — ブロック上に `aria-label` または `aria-labelledby`。スクリプトはそれをハンドルに移動します。2つのハンドルの場合、 `data-lower-label` および `data-upper-label` を設定してください。
- スクリプトは、 `data-value` に値を書き込みます。
- スケールの方向は接続時に決定されます。右から左へ書く場合、最小値は右側に位置します。

## バリエーション

### 1つの値または範囲

スライダーに `data-multiple` がなければ、1つのスライダーが存在する。 `data-multiple="true"` に2つの数が `data-start` に含まれる場合、2つのスライダーが得られ、それぞれ下限と上限となる。 `data-margin` はそれらの間の最小距離を指定する。

:::example {id="components/range-slider/multiple" label="1本および2本のハンドル"}
:::

### 値のラベル

他の入力欄と同じように、スライダーの上にラベルを置き、その行の末尾に「5,000〜20,000 円」のように現在値を表示します。ラッパー `sf-range-slider-group` 内の `sf-range-slider-head` に、ラベル `sf-range-slider-name` と現在値 `sf-range-slider-output` を配置します。[スマートスライダー](/ja/smart/forms/range-slider/)もこの構造で表示します。`data-labelledby` でハンドルとラベルを関連付けます。`data-prefix` と `data-suffix` は値に単位を添えます。

`data-label` ランプが動作中の値を示す方法を指定します： `none`（デフォルト）— ラベルなし、 `tooltip` — ランプをドラッグする中またはキーボードフォーカス中に上に表示されるヒント、 `text` — ランプの下に常に表示されるラベル — 互換性のための保持。ラベルはスケールの外に出ておらず、2つの近いランプは1つに統合されます。

:::example {id="components/range-slider/labels" label="値のラベル"}
:::

### ラベルの位置

`data-tooltip-position` はハンドの上（`top`、デフォルト）またはハンドの下（`bottom`）にヒントを表示します。

:::example {id="components/range-slider/label-position" label="ラベルの位置"}
:::

### スケールの設定

1つのスライダーでは、最小値からスライダーまでが埋まります。 `data-connect="upper"` スライダーから最大値までが埋まることで、「最小値以上」という設定になります。2つのスライダーでは、その間の区間が埋まります。

:::example {id="components/range-slider/connect" label="スケールの設定"}
:::

### ステップと精度

`data-step` はステップを指定し、指数表記においても使用可能（`1e-3`）。サインの桁数はステップから取得される。 `data-precision` は表示される精度のみを変更する：イベント内の値および補助技術への値は完全に保持される。数値はページの言語に従って表示される。 `data-locale` は別の言語を指定し、 `data-grouping="false"` は千の区切り記号（年またはコードの場合）を削除する。

:::example {id="components/range-slider/precision" label="ステップと精度"}
:::

### キーボードによる操作

デフォルトでは、スライダーはフォーカスを取得し、矢印キーで1ステップずつ移動します。HomeおよびEndキーはスケールの端に移動し、PageUp、PageDown、およびShiftキーと組み合わせた矢印キーは10ステップまたは値 `data-page-step`に移動します。 `data-keyboard="false"`はスライダーをフォーカス順序から削除しますが、アプリケーションがキーボードで同じ値を入力できる別の方法（たとえば、隣接するフィールド）を提供している場合に限り、この操作が有効になります。

:::example {id="components/range-slider/keyboard" label="キーボード付きとキーボードなし"}
:::

### ステップマーカー

`data-ticks="true"` 各ステップでスケールに点を設定する — ステップ数が二十未満の場合。マークは装飾的であり、補助技術に非表示である。

:::example {id="components/range-slider/ticks" label="ステップマーカー"}
:::

## 状態

アクセシビリティは、ブロック、フォーカス、ドラッグに属性を設定します——そのコンポーネント自身です。マウスオーバーでコンポーネントが表示されます。

### 無効状態

ブロックに属性 `disabled` またはクラス `disabled` を設定すると、スケールとハンドルが非表示になり、ハンドルは `aria-disabled="true"` が適用され、フォーカス順序から除外されます。スクリプトは接続時に非表示性を検出します。以降、その非表示性をオンまたはオフにしたい場合は、 `SF.RangeSlider.unbind` および `SF.RangeSlider.bind` を通じてスライダーを再接続してください。

:::example {id="components/range-slider/state-disabled" label="アクセス不可能なスライダー"}
:::

### 読み取り専用

属性 `readonly`、クラス `readonly` または `data-readonly="true"` がブロックに設定されると、フォーカス順序においてハンドルが保持されますが、マウスまたはキーボードによる操作で値は変更されません。ハンドルは `aria-readonly="true"` を取得します。

:::example {id="components/range-slider/state-readonly" label="読み取り専用"}
:::

### フォーカス

Tabキーで移動する際に、ルーチャーは `:focus-visible` にフォーカスリングを取得します。ルーチャーはスクリプトで構築されるため、例ではクラス `focus-visible` に小さなスクリプトを設定しています。

:::example {id="components/range-slider/state-focus" label="フォーカス中のハンド"}
:::

## アクセシビリティ

- それぞれのハンドは、 `role="slider"` で `aria-valuemin`、 `aria-valuemax`、 `aria-valuenow`、 `aria-valuetext` と、プレフィックスおよびスフィックスを持つ。2つのハンドでは、それぞれの境界は隣接するハンドと `data-margin` を考慮します。
- スライダーにはアクセス可能な名前が必要です：ブロック上に `aria-label` または `aria-labelledby`、そして2つのハンドルには `data-lower-label` および `data-upper-label` です。
- 矢印はステップ分値を変更します（右から左へ書く場合、矢印は左から右へ逆転します）。Home および End はカーソルを境界に設定します。
- スライダーは正確な入力には不向きです。隣にフィールドを設けることになります。
- `prefers-reduced-motion`でマウスを動かすとアニメーションは発生しません。強制色モードではスケールおよびマウスはシステムカラーで描かれます。

## JavaScript

スライダーはブロック上で移動イベントを通知します。すべてのイベントが発生します。 `detail` には `value`（数値または2つの数値からなる配列）が含まれ、 `values`（常に配列）、 `handle`（ハンドルの番号）および `component`（ブロック）があります。

| イベント | 適用する場面 |
|:---|:---|
| `sf-range-slider-start` | ハンドを動かし始めました |
| `sf-range-slider-update` | 値は移動中に変更されます。 |
| `sf-range-slider-end` | 移動が終了しました |
| `sf-range-slider-set`, `sf-range-slider-change` | 値が設定されました |
| `change` | 人が値を設定しました。 `setValue` それを生成しません |

例では、ユーザーがペンを離すと、ページが予算に基づいてプロジェクトをフィルタリングします。

:::example {id="components/range-slider/change" label="予算フィルター" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

`SF.RangeSlider` を使うと、コードからスライダーを操作できます。

| 関数 | 効果 |
|:---|:---|
| `SF.RangeSlider.getValue(root)` | 返す値：数値または2つの数値からなる配列です |
| `SF.RangeSlider.setValue(root, value)` | 値を設定する：数値、配列、または文字列 `"20,80"` |
| `SF.RangeSlider.bind(root)` | スライダーを再接続します。たとえば `unbind` の後に、そのスライダーを返します。 |
| `SF.RangeSlider.unbind(root)` | スライダーを無効にし、そのレイアウトをクリアします |

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-range-slider` |
| 構成要素 | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| サイズ | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-range-slider`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-range-slider-track-color` | 選択されていない部分の外側の道の塗りつぶし。 | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | 選択した部分の道路の塗りつぶし。 | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | 手のひらが離れた状態でのペンの円。オフ時はその性質を持つ。 | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | ポールのハンドの中央。指定されていない場合 — ハンドは円盤状。色はその中央を描く。 | `transparent` |
| `--sf-range-slider-value-color` | テキストまたはヒントに表示される値の色です。 | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-range-slider`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-range-slider--hit` | 未設定。モディファイアによる設定例：`.sf-range-slider .sf-range-slider-touch-area`: `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | 未設定。モディファイアによる設定例：`.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | 未設定。モディファイアによる設定例：`.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | 未設定。モディファイアによる設定例：`.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | 未設定。モディファイアによる設定例：`.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | 未設定。モディファイアによる設定例：`.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | 未設定。モディファイアによる設定例：`.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |

## 関連項目

- [スライダー範囲 — スマートコンポーネント](/ja/smart/forms/range-slider/)
