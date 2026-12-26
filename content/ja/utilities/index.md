---
title: "ユーティリティ"
description: "動作する例から探せる SIMAI Framework の CSS ユーティリティ一覧です。"
---

# ユーティリティ

ユーティリティは、一つの役割を持つ短い CSS クラスです。例えば `flex` はフレックスレイアウトを有効にし、`gap-3` は要素間に間隔を設け、`text-center` は文字を中央に揃えます。専用の CSS ファイルを用意せず、要素の `class` 属性で組み合わせられます。

各ページで表示例を確認し、対応するクラスと HTML をコピーできます。命名規則、値、適用条件については[ユーティリティのガイド](/ja/guide/utilities/)を参照してください。

## 配置とサイズ

- [レイアウト](/ja/utilities/layout/)：表示形式、配置方法、可視性、はみ出しの処理。
- [サイズ](/ja/utilities/sizes/)：幅、高さ、最小値と最大値。
- [余白](/ja/utilities/indents/)：外側と内側の余白、隣り合う要素の間隔。
- [グリッド](/ja/utilities/grid/)：CSS Grid の列、行、アイテムの配置。
- [フレックスボックス](/ja/utilities/flex/)：並べる方向、折り返し、アイテムのサイズ。
- [整列](/ja/utilities/grid-and-flexbox-utilities/)：`align`、`justify`、`place`、表示順、間隔。
- [段組みと改ページ](/ja/utilities/layout-break/)：複数段の文章と区切り位置の指定。
- [画像と動画](/ja/utilities/objects/)：コンテンツの収め方と位置。

## テキスト

- [タイポグラフィ](/ja/utilities/typography/)：文字サイズ、書体、字間、折り返し。
- [文字装飾](/ja/utilities/text-formatting/)：文字色、下線、切り詰め、強調。
- [リンク](/ja/utilities/links/)：リンクの状態に応じた色と装飾。

## 背景と境界

- [背景](/ja/utilities/background/)：背景色、画像、パターン、グラデーション。
- [枠線](/ja/utilities/border/)：線幅、線種、色、角丸。
- [区切り線](/ja/utilities/divider/)：インターフェイスの各部分を区切る線。
- [アウトラインとフォーカス](/ja/utilities/outline/)：輪郭線とフォーカスリング。
- [影](/ja/utilities/shadows/)：要素や画像に付ける影。
- [ストライプ](/ja/utilities/stripes/)：装飾用の縞模様。

## グラフィックスと視覚効果

- [SVG](/ja/utilities/svg/)：ベクター画像のサイズ、塗り、線。
- [マスク](/ja/utilities/mask/)：マスクの形と位置。
- [視覚効果とフィルター](/ja/utilities/filters/)：透明度、ぼかし、色、レイヤーの合成。
- [背景フィルター](/ja/utilities/backdrop-filter/)：要素の背後に適用する効果。
- [変形](/ja/utilities/transform/)：移動、拡大縮小、回転、傾斜。
- [アニメーション](/ja/utilities/animation/)：トランジションと定義済みの動き。

## データ表示と操作

- [テーブル](/ja/utilities/tables/)：レイアウト、枠線、間隔、行の状態。
- [フォーム](/ja/utilities/forms/)：キャレット、入力欄の外観、補助的な状態。
- [操作](/ja/utilities/interactivity/)：ポインター、選択、タッチ操作、アクセシビリティ。
- [スクロール](/ja/utilities/overscroll/)：スクロール動作、スナップ、余白、スクロールバー。
- [印刷](/ja/utilities/print/)：印刷時の要素の表示と非表示。

## クラスの選び方

1. 実現したいことに合うカテゴリーを開きます。
2. 「使用例」で実際の表示を確認します。
3. 同じページからクラスまたは HTML をコピーします。
4. 必要に応じて `hover:`、`focus:` または `md:` などのレスポンシブ接頭辞を追加します。各ページには Framework が提供する組み合わせだけを掲載しています。
