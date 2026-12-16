---
title: "手順"
description: "任意のコンテンツを含む手順を、上から順に番号付きで表示します。"
profile: reference
---

# 手順

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

手順は上から下へと並べられた行動の数値付きリストです。各手順には任意のコンテンツが含まれます：段落、リスト、コードなど。手順の番号は、手順の最初の行に丸括弧で囲まれた形で表示され、その番号から次の手順へ向かう線が引かれます。JavaScriptは存在しません：番号はCSSカウンター、線はポジショニング要素です。

## サンプル

:::example {id="components/procedure/overview" label="実行されたステップ"}
:::

## マークアップ

最小の構成は上記の例で示されている: `<ol class="sf-procedure">`、その中で `<li class="sf-procedure-step">` ごとに `sf-procedure-title` と `sf-procedure-content` でステップを進める。

- `.sf-procedure` はネイティブの `ol` 要素を使ったリストです。既定のリストマーカーは非表示になり、手順に 1 から番号が付きます。
- `.sf-procedure-step` — ローカルの `li`: 1列目にはマーカー、2列目にはヘッダーとコンテンツ。
- `.sf-procedure-title` — マーカーの中央に表示されるステップの短いタイトル。必須ではありません。存在しない場合、マーカーの側にコンテンツの最初の行が表示されます。
- `.sf-procedure-content` — 1つのカラム内でステップブロックを縦に並べ、テキストの間隔を設ける。外部のマージンは削除される。

次のステップが開始される場所でラインは終了するため、ステップマーカーの高さは任意でつながり続けます。

操作の流れの中で現在の画面を示すには、別のコンポーネント [`sf-steps`](/ja/components/navigation/step/) を使います。ここで扱う手順は、読むためのコンテンツです。手順番号は `sf-steps` のマーカーと同じ外観で、テキストの行高に合わせた円の中に数字を表示します。高さは 24 px、スマートフォンやコンパクト表示では 20 px です。

このコンポーネントがコンテンツブロック `content.steps` を描画します。 `props.current` は、その前に実行されたステップをマークし、そのステップを現在進行中のステップとしてマークします。 `props.layout` は `timeline` または `list` です。[コンテンツブロック](/ja/guide/layouts/content-and-data/content-types/) を参照してください。

## バリエーション

### ラインなし

`sf-procedure--list` • [リファレンス](#クラス)

`sf-procedure--list` ラインを削除します——短いリスト用です。

:::example {id="components/procedure/list" label="短いステップリスト"}
:::

## 状態

進行する人の指示は、現在の位置を示すことができる。 `sf-procedure-step--complete` 完了ステップを主な役割でマーカーを塗り、 `sf-procedure-step--current` 現在のステップを輪ゴムで囲む。これらのクラスがないと、すべてのマーカーは中立的である。

:::example {id="components/procedure/states" label="実行済み、現在進行中、次のステップ"}
:::

## アクセシビリティ

現在のステップは、さらに `aria-current="step"`： 色そのものがスクリーンリーダーに何かを伝えません。強制色モードでは、マーカーの境界線および線は `CanvasText` の色で描かれます。
## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-procedure` |
| 構成要素 | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| モディファイザー | `sf-procedure--list` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-procedure`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-procedure-marker-background-color` | ステップマーカーの塗りつぶし。デフォルトではなし — sf-stepsと同じく空の円。実行済みおよび現在のステップには独自の設定。以前の名前 — sf-procedure-marker-background は2027-01-01まで使用されます。 | `transparent` |
| `--sf-procedure-marker-color` | ステップのマーカーにおける番号。sf-stepsと同じ色の説明色。実行済みステップはチェックマークを描き、現在のステップはon-primaryの色でその番号を表示します。 | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | マーカーから次のポイントへの線の色です。 | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | マーカー間の線の太さです。 | `var(--sf-px)` |
| `--sf-procedure-gap` | ステップ間の間隔。 | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | ステップマーカーとステップコンテンツ間の間隔：sf-stepsにおけるマーカーからラベルまでに、幅や密度に関わらず12です。 | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-procedure`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
