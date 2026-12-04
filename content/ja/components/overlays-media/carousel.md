---
title: "カルーセル"
description: "複数の項目を 1 つずつ表示し、ボタンやページインジケーター、自動再生で切り替えます。"
profile: reference
---

# カルーセル

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` は[コンテンツスライダー](/ja/components/overlays-media/slider/)の旧名称です。現在の Framework では `sf-slider` に統一されています。カルーセルは 2027-01-01 まで動作し、初回の読み込み時に 1 度だけ `SF.deprecations` に記録されます。新規のマークアップにはスライダーを使用してください。

## サンプル

:::example {id="components/carousel/overview" label="カルーセル"}
:::

## マークアップ

カーリングのマークアップをスライダーに移す方法は以下の通りです：

| ありました | なりました |
|:---|:---|
| `sf-carousel` | `sf-slider` |
| ボタン `sf-carousel-switch` | スライダーの矢印 |
| ページネーション `sf-carousel-pagination` | スライダーのポイントとカウンター |
| ボタン `sf-carousel-rotation` | スライダーの自動スクロールと一時停止 |
| `data-delay` | `data-autoplay-delay`（旧語はスライダーで読み、表示される） |
| 高さ `--sf-carousel--block-size` | 比 `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, `21/9`)：スライドはこの比の枠を埋めます |
| ボタンの種類 `sf-carousel-switch--media` | パネルの矢印 `sf-slider-arrows--plate` |
| ページネーションの種類 `sf-carousel-pagination--*` | パネル上のポイント `sf-slider-dots--plate` |

ページが移動されるまで、カーリングはスライダーと同じドライバーを使用します。その際、文字、キー、矢印およびドットの表示はスライダーと同じです。

## アクセシビリティ

カーリスのアクセシビリティはスライダーと同じです：名前を持つ領域、スライドに「2 から 5」の番号、Tabキーを1回押すとポイントが移動し、自動スライド時の停止ボタンがあります。詳細は[スライダーのページ](/ja/components/overlays-media/slider/#アクセシビリティ)をご覧ください。

## クラス

| 対象 | クラス |
|:---|:---|
| 構成要素 | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-carousel`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | 未設定。モディファイアによる設定例：`:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`: `var(--sf-scrim-control-state-hover)` | `background-image` |
| `--sf-carousel-pagination--backdrop` | 未設定。モディファイアによる設定例：`.sf-carousel-pagination--primary`: `none` | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## 関連項目

- [ページ遷移エンジン](/ja/components/tools/swiper/)
- [コンテンツスライダー](/ja/components/overlays-media/slider/)
