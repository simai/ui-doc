---
title: "グラフ"
description: "chart セットは SIMAI Framework にグラフを追加します。ツールチップ、キーボード操作、テキストによる説明、データ表に対応します。"
---

# グラフ

`chart` セットは、折れ線、棒、円、ヒートマップ、ファネル、ゲージ、散布図、箱ひげ図、レーダー、ローソク足、ウォーターフォール、ツリーマップ、タイムライン、サンキー図、サンバースト、地図を提供します。すべてのグラフにツールチップ、キーボードで移動できるカーソル、テキストによる説明、データ表があります。数値を一つ示すタイルには SIMAI Framework の `sf-tile-metric` を使います。`sf-chart-metric` はその旧名です。

## 組み込み

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="chart"></script>
```

このバッチは、SIMAI Framework上で動作し、さらに新しいバージョンでも利用可能です。必要なカーネルは下記に記載されています。Loaderがどのバッチを選択するかは、[バージョンと互換性](/ja/sets/versions/)のページに記載されています。

## セットのリリース

出版物のカタログから収集された情報 `@simai-studio/sets` パスポートのセット。

- バージョン **1.3.0**。リリース `chart-105ea59b8819`（2026年11月22日）、SIMAI Framework `ui-078a4b4c6f6e`（Core `>=1.38.0`）上でビルド。
- コンポーネント：`sf-chart-bar` 0.6.0（プレビュー）、`sf-chart-box` 0.2.0（プレビュー）、`sf-chart-candlestick` 0.1.1（プレビュー）、`sf-chart-funnel` 0.1.1（プレビュー）、`sf-chart-gauge` 0.1.1（プレビュー）、`sf-chart-heatmap` 0.1.2（プレビュー）、`sf-chart-line` 0.5.0（プレビュー）、`sf-chart-map` 0.1.1（プレビュー）、`sf-chart-metric` 1.0.0（プレビュー）、`sf-chart-parts` 0.4.0（プレビュー）、`sf-chart-pie` 0.4.0（プレビュー）、`sf-chart-radar` 0.2.0（プレビュー）、`sf-chart-sankey` 0.1.1（プレビュー）、`sf-chart-scatter` 0.2.0（プレビュー）、`sf-chart-sparkline` 0.2.1（プレビュー）、`sf-chart-sunburst` 0.1.1（プレビュー）、`sf-chart-timeline` 0.1.1（プレビュー）、`sf-chart-treemap` 0.1.1（プレビュー）、`sf-chart-waterfall` 0.2.0（プレビュー）
- npm パッケージ：`@simai-studio/chart`。ページ上の指定：`data-sf-sets="chart"`
- Pro ライセンス：小規模事業者と非商用利用は無料です。それ以外は SIMAI の商用ライセンスが必要です。
