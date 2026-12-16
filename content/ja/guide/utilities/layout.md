---
title: "レイアウト"
description: "要素を行、列、グリッドに並べるレイアウトの仕組みを説明します。"
---

# レイアウト

レイアウト — 行・列・グリッドで要素を配置します。Frameworkでは、レイアウトをマーキングユーティリティで定義します。本章では、Flex、グリッド、ページコンテナ、マージン、表示を説明します。

## コンポーネントの配置は親が決める

重要なルール：Frameworkでは「CSSコンポーネントはその部分を装飾するが、配置は担当しない」です。色、サイズ、境界、丸みはコンポーネントから来ます。部分が配置されるフレックスコンテナは、ユーティリティを使ってマークアップに記述します。

原因は再利用です。同じパーツが異なるコンポジションで使われており、ページを構成する人がそのレイアウトを選択します。これは、コンポーネントが自らの外観を担当し、ページが配置を担当するという一般の原則の継続です。

その解決策の代償は、忘れ去られたクラスです。エラーは一切発生しません：要素は単にコンテナとして機能しなくなり、その部分は隅に集められます。

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

最初の行ではラジオボタンの点はリングの角に、2行目では中心に位置します。

スマートコンポーネントは自身でマークアップを生成し、そのようにして壊れません（参照：[マークアップとテンプレート](/ja/guide/smart-components/markup/)）。人間がマークアップを書く場面ではエラーが発生する可能性があります。プロジェクトのテンプレート、サンプル、ページなどです。

**ソース内のヒント**。必要なレイアウトを持つコンポーネントの各ルールの上に、CSSソースにコメントとして `utility-hint` が記載され、マケットが想定したユーティリティのリストが記述されます。すべてのヒントが必須とは限りません。デフォルト値（`flex-row`、`flex-nowrap`、`justify-start`）は変更しません。残りの情報は必須です — 自体の `flex`、カラム、改行、揃え方（開始位置とは異なります）。横軸の揃え方はクラス `.items-center` で記述されます。コンポーネントのレイアウトで `items-cross-center` を使用してください — ヘルプドキュメントの例ではこれを使用しています。クラス `items-center` も存在しますが、両軸を中央に揃えます（`place-items: center`）ため、ヒントにそのクラスを含めません。

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**ページ上での確認**。静的に確認することはできません。値はユーティリティから、CSSプロジェクトから、インラインから、またはコンポーネントのモディファイカーから来ることもあります。公開されたCSSには入れ子になった `@supports`、`@layer`、`:where()`が含まれます。最終的な結果はブラウザだけが知っています。そのため、ドキュメントではページ上で動作する確認方法を提案しています。

```html
<script src="/ja/assets/tools/layout-check.js"></script>
```

ファイル内の内容はコンソールに貼り付けることができます。結果はコンソールにテーブルが表示され、返される配列になります。 `sfLayoutCheck()`; 関数にルートを渡すことで、ページの一部を確認できます。確認はページに変更を加えず、送信も行われません。これは開発用のツールで、本番用のビルドには含まれません。

判定できる項目だけを報告します。

- 要素はコンテナーになっていても、子要素の揃え方が既定値のままなら、デザインで指定した配置がページに反映されていません。
- `gap` が指定されたが、コンテナーとして機能しなかった — 部分間の間隔が適用されない。

コンポーネントのモディファイザーは解決策と見なされ、欠落とは考えない：`sf-menu--horizontal` は、メニューを1行に表示するように書かれている。パーツのモディファイザーのチェックは、パーツの値が変更されたかどうかを確認し、変更があればそのモディファイザーを設定する。それ以外は誤りとは見なされない：ページは別の方法（`text-align`、インデント、親コンテナのグリッドなど）で同じ外観に達することができる。隠された要素や、ネストされていないラベルはチェックをスキップする。

## Flex：行と列

フリックスコンテナは、要素を縦に配置する主な方法です。

| 目的 | ユーティリティ |
|:---|:---|
| Flex を有効にする | `flex`, `inline-flex` |
| 方向 | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| 折り返し | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| 要素間の間隔 | `gap-*`, `gap-x-*`, `gap-y-*` |
| 主軸方向の配置 | `justify-start`, `justify-center`, `justify-between`… |
| 交差軸方向の配置 | `items-cross-start`, `items-cross-center`, `items-cross-stretch`… |
| 両軸を同時に指定 | `center-center`, `start-center`, `end-end`… |
| 子要素の振る舞い | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| 個別の要素の配置 | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>見出し</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">操作</span>
  </button>
</div>
```

**`main` 軸と `cross` 軸。** 主軸（`main`）は要素の並ぶ方向、交差軸（`cross`）はそれに直交する方向です。`flex-col` では主軸が縦になり、`justify-center` は縦方向に中央揃えします。`items-cross-*` や `self-cross-*` という名前は、どちらの軸に作用するかを示します。

メイン軸への揃え方は `justify-*` によって記述されます。

両軸の略称（`center-center`）は「基本軸 — 透過軸」と読みます。 `start-center` は基本軸の開始点に、透過軸の中心点に設定します。

## Grid：グリッド

グリッドが必要です。要素が2つの軸に沿って並ぶ場合です。

| 目的 | ユーティリティ |
|:---|:---|
| Grid を有効にする | `grid`, `inline-grid` |
| 列数 | `grid-col-1`…`grid-col-12`, `grid-col-none`, `grid-col-subgrid` |
| 要素の配置 | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| 自動生成トラック | `auto-cols-fr`、`auto-rows-min`、フロー `grid-flow-*` |
| 間隔 | `gap-*`, `col-gap-*`, `row-gap-*` |

`grid-col-3` 3つの等しいカラムを生成し、コンテンツを圧迫しない（`repeat(3, minmax(0, 1fr))`）。 `subgrid` 親のカラムに沿ってネストされたグリッドを並べる。

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## ページのコンテナー

`container` — 全ての利用可能な幅にわたるブロックで、左右にマージンをもつ。各チェックポイントから、その最大幅と左右のマージンが拡大する。これはページのメインコンテンツを囲む標準的なラッパーです。このコンテナ自体は中央に配置されません。外部マージンを設定していないため、 `m-inline-auto` が中央に配置されます。

`sm:container`, `md:container` およびその他の条件付きのバリエーションは、自らの制御点から始まり、コンテナーの段階までその段階の幅に制限され、それ以降は拡大しません。コンテナーは段階までその幅をすべて占めます。

`max-container-1`…`max-container-8` では、デスクトップでネストされたすべての `container` の幅を制限します。ステップはサイズスケール——`--sf-h5` から `--sf-i4` まで——を参照します。1つのクラスをラップする要素に適用することで、そのセクション全体のコンテンツの幅を決定します。

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

ページのマーケット — ヘッダー、サイドカラム、ゾーン — は [マーケットとコンポジション](/ja/guide/layouts/) のセクションで説明されています（参照：[ページのゾーン](/ja/guide/layouts/building/slots/#ページの領域)）。レイアウトユーティリティは、その構成材料です。

### 実装例：ヘッダー、ファーストビュー、カード

構成ドキュメントのないシンプルなページは、ユーティリティや事前に準備されたコンポーネントを使って作成されます。

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">プロジェクト名</a>
    <nav aria-label="メインメニュー">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">カタログ</a></li>
        <li><a href="/contacts/">お問い合わせ</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">ファーストビューの見出し</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">訪問者にとっての利点を一文で説明します。</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">始める</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">最初のカード</h2>
      <p class="m-0 color-on-surface-variant">短い説明。</p>
    </li>
    <!-- ほかのカード -->
  </ul>
</main>
```

ここではコンテナがコンテンツを中央に配置し、ヘッダーはスマートフォン画面ではメニューを切り替えます。最初の画面は、 `md` から開始して幅の3分の2を占めます。カードのグリッドは、スマートフォンでは1列、 `md` から2列、 `lg` から3列に切り替えます。インデントと間隔はインターフェイススケールから採用され、デスクトップでは自然に拡大されます。操作ボタンは、別のページに遷移するためリンクとして、ボタンクラスを適用しています（詳細は [アクセシビリティ: コンポーネントが提供するものと作者が残すもの](/ja/guide/components/surfaces-and-accessibility/#コンポーネントとページ作成者が担うアクセシビリティ) を参照）。

幅の狭い画面ではボタンに収められるメニューはすでに動作であり、レイアウトではありません。これにはプロジェクト内のコンポーネントまたはスクリプト、たとえば[サイドバー](/ja/smart/overlays/drawer/)が必要です。

## 間隔を設ける方法：`gap`、`space`、余白

隣接する要素間の距離は3つの方法で設定され、それぞれに固有の位置があります。

- **`gap-*`** — Flex および Grid 用。ギャップはコンテナーを定義し、子要素には何も知識を必要としません。主な方法は：`gap-*`、`gap-x-*`、`gap-y-*`です。
- **`space-x-*`, `space-y-*`** — フレックスやグリッドでない通常のフローにおいて、コンテナに適用される。各子要素に対してインデントを設定するが、最初の要素を除く。
- **`m-*`** — 1つの特定の要素に対して、インデントはその要素の独自のプロパティであり、シリーズのルールではない。

## 表示の切り替えと印刷

`hidden` レイアウトから要素を削除します。 `invisible` その要素を非表示にし、位置を維持します。 条件によってアダプティブな表示が実現されます： `hidden lg:block` — 要素はデスクトップでのみ表示されます。

`sr-only` 視覚的に要素を隠すが、スクリーンリーダーには残す； `not-sr-only` 視覚的表示を元に戻す。印刷時には別々のクラス `print-hidden`、 `print-block`、 `print-flex` を使用する。

**関連項目:** [アノマリー：ルート、部分、モディファイカ、状態](/ja/guide/components/what-is/#構成-ルート-部品-モディファイア-状態) — コンポーネントの部分；[レイアウトとテンプレート](/ja/guide/smart-components/markup/) — スマートコンポーネントのレイアウト；[ページ領域](/ja/guide/layouts/building/slots/#ページの領域) — ページのマッピング
