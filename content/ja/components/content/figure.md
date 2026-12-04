---
title: "図版"
description: "画像、動画、イラストにキャプションを付けます。枠の縦横比と、切り抜きまたは全体表示を指定できます。"
profile: reference
---

# 図版

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

図は、指定された比率で画像、動画、またはイラストを表示し、その下にラベルを付与します。記事やギャラリーで画像にラベルを付けたり、一定の比率の縦横比を持つ均一な枠を必要とする場合に使用します。このコンポーネントは、本家 `figure` および `figcaption` をベースに構築されており、JavaScriptは内蔵していません。

## サンプル

:::example {id="components/figure/overview" label="図 16:9 に表記"}
:::

## マークアップ

最小の構成は上記の例で示されている: `<figure class="sf-figure">`、その中で `<div class="sf-figure-media">` に画像と、オプションの `<figcaption class="sf-figure-caption">`。

- `.sf-figure` — コลーン：メディア、その下にテキスト、両者間に小さな間隔。
- `.sf-figure-media` — メディアフレーム。コンテンツを表面の丸みに合わせて切り抜きます。 `img`、`video`、`svg`、`canvas`、`iframe` または `picture` は、その幅をすべて占めます。
- `.sf-figure-caption` は任意のキャプションです。ページの小さなテキストと `--sf-on-surface-variant` の色を使います。撮影者は同じ行に「 · 」で区切って記載します。例：「改装後の大阪倉庫 · 撮影：田中 健」。

画像に `width` および `height` を指定してください。ページがその画像に事前にスペースを確保できるようにします。装飾用の画像には、 `alt` を空にします。

このコンポーネントがコンテンツブロック `content.figure` を描画します（`props.ratio`: `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9`; `props.fit`: `cover` または `contain`）。同様に、自らの画像 `content.media` を描画します。[コンテンツブロック](/ja/guide/layouts/content-and-data/content-types/) を参照してください。

## バリエーション

### 比例と埋め込み

`sf-figure--ratio-1x1`, `sf-figure--contain` • [リファレンス](#クラス)

プロポーショナルなフレームは、メディアのプロポーショナル性を再現します。名前付きプロポーショナル性——`sf-figure--ratio-1x1`、`-4x3`、`-3x2`、`-16x9`、`-21x9`——はフレームにそのプロポーショナル性を指定し、メディアはそのプロポーショナル性に従って埋め込まれ、端に切り取られます。 `sf-figure--contain`ではメディアはフレーム全体に収まるため、残りのフレーム領域はフィル（`--sf-surface-container`）で埋められます。ロゴまたはパターンは一切切り取られません。

:::example {id="components/figure/ratios" label="5対1の比率で1つの画像"}
:::

:::example {id="components/figure/contain" label="埋め込みと入力"}
:::

### 画像に重ねるキャプション

`sf-figure--caption-over`, `sf-figure--caption-plate` • [リファレンス](#クラス)

デフォルトでは、サインは画像の下に配置され、スクリーン上には何も表示されません。画像にサインを配置するには2つのタイプがあります。 `sf-figure--caption-over` — 白いテキストが下端にあり、ソフトな陰影で覆われ、上方向に徐々に薄れていく。 `sf-figure--caption-plate` — テキストの下に均一な濃い縁を設け、長いサインやカラフルな画像に適しています。両方のタイプは、明るいおよび暗い画像において、両方のテーマで4.5:1のコントラストを維持します。画像の上にサインを配置すると、画像が拡大され、ページに飛び出ることはありません。

:::example {id="components/figure/caption-over" label="画像に重ねるキャプション"}
:::

### 作者名を含むキャプション

:::example {id="components/figure/author" label="写真の作者によるキャプション"}
:::

### 画像なし

`sf-figure--expressive` • [リファレンス](#クラス)

メディアのフレーム（画像なし）——ブロッキング：均一な塗りつぶし `--sf-surface-container`。装飾的側面では、 `sf-figure--expressive` 画像または `data-sf-style="expressive"` ページまたはコンテナーの根元に — ブロッキングはカバーとして機能：色のトーンは、角から角へと次の一レベルへと段階的に移行（画像または上位の、`sf-hue-<名前>` トーン、それ以外は基本色）。 `data-sf-style="strict"`、デフォルトのレベルは塗りつぶしを均一に保つ。

:::example {id="components/figure/placeholder" label="画像なしのプラグインとカバー"}
:::

### タイル

`sf-figure--tile`, `sf-figure--ratio-auto` • [リファレンス](#クラス)

`sf-figure--tile` はギャラリー、ファイルアップロード、チャットのプレビューなどで使う画像タイルです。既定の縦横比は 1:1 で、比率クラスで変更できます。`sf-figure--ratio-auto` は画像ごとの比率を保ちます。初回描画から形、背景、角丸が確定するので、画像の読み込み時にレイアウトがずれません。`sf-figure-grid` は最小タイル幅に合わせて収まるだけの列を作り、間隔を 8 px 取ります。既定は最小幅 160 px で 2 列以上、`sf-figure-grid--s` は 96 px で 3 列以上、`sf-figure-grid--l` は 240 px で 1 列以上です。

:::example {id="components/figure/tiles" label="グリッドタイル"}
:::

## アクセシビリティ

ラベルは、元のレイアウトと関連付けられています `figure` および `figcaption`。強制色モードでは、枠の境界線は色 `CanvasText` で描かれます。
## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-figure` |
| 構成要素 | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| モディファイザー | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

### 設定

これらはコンポーネントの外観を調整するための公開変数です。名前は安定しており、属性と同様、変数名の変更や廃止は事前に変更履歴で告知されます。Framework 側で値を設定しないため、コンポーネント本体（`.sf-figure`）または祖先要素に値を指定できます。変数は通常時の外観に適用されます。ホバー、フォーカス、押下、無効、エラーの表示はその上に重なるため、状態の違いを判別できます。

| 変数 | 用途 | 既定値 |
|:---|:---|:---|
| `--sf-figure-background-color` | メディアブロックの塗りつぶし。内側に配置された画像または動画の周囲に見える。 | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | メディアの枠の境界線の色です。 | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | メディアのフレームの境界線の太さ。設定されていない場合、境界線は存在しません。 | `var(--sf-0)` |
| `--sf-figure-radius` | メディアフレームの角を丸める。 | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | ラベルの色。 | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | メディアとラベルの間のスペース：幅に関わらず8、コンパクトな密度では4です。 | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### 内部構造

残りの変数はコンポーネントの内部で使います。モディファイアが値を設定し、各部が参照します。名前や仕組みはリリースごとに変わり得るため、プロジェクト側では設定しません。既定値はブロックの基本ルール（`.sf-figure`）の値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-figure--on` | 未設定。モディファイアによる設定例：`.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`: `var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | 未設定。モディファイアによる設定例：`.sf-figure.sf-figure--caption-over > .sf-figure-caption`: `calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | 未設定。モディファイアによる設定例：`.sf-figure--ratio-1x1`: `1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | 未設定。モディファイアによる設定例：`.sf-figure-grid`: `2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | 未設定。モディファイアによる設定例：`.sf-figure-grid`: `var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | 未設定。モディファイアによる設定例：`.sf-figure-grid`: `var(--sf-f0)` | `grid-template-columns` |
