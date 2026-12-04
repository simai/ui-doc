---
title: "ステータスドット"
description: "利用可能かどうか、稼働状況、操作結果を色付きの点で示します。"
profile: reference
---

# ステータスドット

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

状態を色で示すことで、人やサービスが利用可能かどうか、作業が進行中かどうか、そしてその結果がどうであったかを示します。リストの項目やテキストバージョンの[バージョン](/ja/components/feedback/badges/)がスペースを消費しすぎる場面に適しています。

## サンプル

:::example {id="components/dot/basic" label="サインの横に点"}
:::

## マークアップ

上記の例は、最小限の構成を示しています：ブロック `sf-dot` に、その中に1つの部分 `sf-dot-item` があります。

- `sf-dot` — テキストコンテナーで、円の形状に等しい：点の周囲に余白は存在しない。このコンテナーにはサイズ、ステータス、形状が設定されます。
- 単語を `sf-dot` 内に記述し、その後 `sf-dot-item` に配置すると、行内のマーカーの間隔に 12px のスペースが確保されます。コンパクトビューおよびスマートフォンでは 8px になります。その際、スクリーンリーダーに点を隠して `sf-dot-item` に設定し、その単語をスクリーンリーダーが読み上げます。
- `sf-dot-item` — その点自体。それをなければブロックは空になる。
- ステータスクラスのない場合、メインカラーで塗りつぶされ、サイズがない場合、段階として表示されます。`1`

## バリエーション

### ステータス

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` • [リファレンス](#クラス)

ステータスはポイントの色を設定します：ステータスの欠如を示すには `sf-dot--info`、 `sf-dot--success`、 `sf-dot--warning`、 `sf-dot--error`、 `sf-dot--neutral` を使用します。対象オブジェクトの現実的な状態に応じてステータスを選択してください。モディファイザーが指定されていない場合、テーマのデフォルトカラーを使用します — `sf-dot--primary`。デフォルトテーマではその色は青で、 `info` の色と同一です。したがって、ステータスには `info` を選択してください。

:::example {id="components/dot/tones" label="ポイントのステータス"}
:::

### サイズ

`sf-dot--size-1/4`, `sf-dot--size-1/3`, `sf-dot--size-1/2`, `sf-dot--size-1`, `sf-dot--size-2`, `sf-dot--size-3` • [リファレンス](#クラス)

六つの段階でポイントの直径を変更します。ポイントの隣に位置するテキストの段階を選んでください。カラーポイントは6px未満では存在しません。

| 段階 | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
|:---|:---|:---|:---|:---|:---|:---|
| 直径、px | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="ポイントのサイズ"}
:::

### 形状

`sf-dot--ring`, `sf-dot--hollow` • [リファレンス](#クラス)

状態は色だけでなく形状でも読み取られます。継続的な点 — 既定値：準備完了、オン、ステータス。 `sf-dot--ring` — 現在の状態：外側にその色の円を隙間をあけて描く。 `sf-dot--hollow` — 進んでいる状態、または「離脱」：内側の境界に円を描き、塗りつぶしをしない。ステータスなしの点は灰色、ステータスがある場合はその色。

:::example {id="components/dot/forms" label="点の3つの形"}
:::

## アクセシビリティ

- 色は意味を自体で伝えることはできません。点の傍に見えるラベルが必要です — そのとき、点は装飾的となり `aria-hidden="true"` になります。
- visibleなサインがなければ、ブロック `role="img"` およびアクセス可能名を `aria-label` で提供し、 `sf-dot-item` を `aria-hidden="true"` で非表示にします。
- 強制色モードでは、点はテキストのシステム色で描かれて、コントラストのある枠線が付与されます。

:::example {id="components/dot/label" label="アクセス可能名を持つポイント"}
:::

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-dot` |
| 構成要素 | `sf-dot-item` |
| モディファイザー | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| サイズ | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-dot`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | 未設定。モディファイアによる設定例：`.sf-dot .sf-dot-item`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## 関連項目

- [バッジ](/ja/components/feedback/badges/)
