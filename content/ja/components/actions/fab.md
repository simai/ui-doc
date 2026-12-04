---
title: "フローティングアクションボタン"
description: "アイコン付きの丸いボタンで、画面の主操作を目立たせます。"
profile: reference
---

# フローティングアクションボタン

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

フロートバーティック（FAB）— スクリーン上の主要かつ頻繁に使用される1つのアクションを表す丸いボタンで、アイコン付き。通常のアクション（ラベルなし）の場合、[アイコン付きボタン](/ja/components/actions/icon-buttons/)を使用します。

## サンプル

:::example {id="components/fab/overview" label="フローティングアクションボタン"}
:::

## マークアップ

上記の例は、最小限の構成を示しています：ネイティブの `<button type="button">` で、ブロック `sf-fab`、タイプ、スキーマ（`sf-fab--default sf-fab--primary`）およびサイズ（`sf-fab--size-1`）クラス、内部にアイコン `<i class="sf-icon" aria-hidden="true">` があります。

- ラベルのないボタンには、動作名を指定した `aria-label` が必要です。
- コンテンツの配置（`fixed`、端からのマージン）は、レイアウトユーティリティクラスを定義します。クラス `sf-fab` はボタンの外観についてのみを担当します。
- 画面には、1つ以上のフロートボタンを表示しないでください。

## バリエーション

### ビューとスケマ

ビューとスケマは、2つのクラスの組み合わせで定義され、4つの組み合わせがあります： `default primary` — 主な操作、強調色。 `default on-surface` — 対比的な暗いボタン（ダークテーマではライト色）。 `tonal primary` および `tonal on-surface` — 静かな塗りつぶし、ボタンがコンテンツと競合しないとき。CSSにその他の組み合わせはありません。

:::example {id="components/fab/variants" label="ビューとスケマ"}
:::

### サイズ

サイズ `1`、`2`、`3`は内部のマージンおよびアイコンを一貫して変更します。サイズ `1`はほとんどの画面に適しており、`2`および`3`は大きなタッチインターフェイスに適しています。

:::example {id="components/fab/sizes" label="フロートボタンのサイズ"}
:::

## 状態

マウスオーバーとクリック時に表示される。押された状態は存在しない：浮動ボタンに塗りつぶしはスイッチとして存在しない。その上にクラス `active` または `aria-pressed` を適用しても表示されない（Frameworkはこれをコンソールに表示する）。スイッチは [ボタン](/ja/components/actions/buttons/) または [アイコン付きボタン](/ja/components/actions/icon-buttons/) の形式で、 `outline` または `ghost` のようなもので実装される。

### 無効状態

ネイティブ `disabled` はすべての要素にシルバーバックグラウンドを付与します。ボタンはフォーカスを受けず、反応しません。クラス `disabled` はマウスオーバーおよびクリック効果をのみ無効にします。

:::example {id="components/fab/state-disabled" label="無効状態"}
:::

### フォーカス

Tabキーで移動する際にボタンは `:focus-visible` でフォーカスリングを取得します。マウスでクリックしてもリングは表示されません。例ではフォーカスは `focus-visible` というクラスで示され、CSSは `:focus-visible` と同様にこれを読み取ります。

:::example {id="components/fab/state-focus" label="フォーカス時のフロートボタン"}
:::

## アクセシビリティ

- `aria-label` で指定された名前は「タスクの作成」という行動を示します。
- 装飾用アイコン: `aria-hidden="true"`.
- コンテンツの上に配置されたボタンは、テキストやフィールドを閉じるべきではありません。ページの端までに余白を確保してください。
- タブボタンは、構成で指定された場所に配置されます。そのアクションに関連するコンテンツの近くに配置してください。

## JavaScript

マーキング `sf-fab` はスクリプトなしで動作します。コンポーネントは、すでに存在するタスク（「トップへ」ボタン）に対してクラス `Fab` を登録します。このクラスは、ページの下部右隅に固定されたボタンを生成し、ページのスクロール量が200ピクセル以上になった時点でそのボタンを表示します。ボタンをクリックすると、ページは最初に戻ります（システム設定で移動の減速が有効な場合、アニメーションは適用されません）。パラメータ： `icon`（デフォルト値 `arrow_upward`、上矢印）、 `size`、 `type`、 `scheme`。 `attrs` はボタンに反映されます。 `aria-label` が存在しない場合、ボタンのテキストはページの言語に応じて「トップへ」と表示されます。このコンポーネントはイベントを送信しません。

`SF.Loader` イベント `sf-loader-init` に `window` で出現する。 `SF.Loader.ready('Fab', callback)` が登録された際にクラスを渡す。例のテキストをスクロールしてみてください：ボタンはその下右隅に表示されます。コードは JavaScript タブで確認してください。最初の部分はドキュメントのフレーム用にのみ必要です：フレームはページのようにスクロールされず、ページ内ではテキストを表示するブロックが動作します。

:::example {id="components/fab/back-to-top" label="「上へ」ボタン"}
:::

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-fab` |
| モディファイザー | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| サイズ | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-fab`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-fab--background-color` | 未設定。モディファイアによる設定例：`.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-primary)` | `background-color` |
| `--sf-fab--box-shadow` | 未設定。モディファイアによる設定例：`.sf-fab:not(:disabled):not(.disabled).focus-visible`: `none` | `box-shadow` |
| `--sf-fab--focus-ink` | 未設定。モディファイアによる設定例：`.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-on-primary)` | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | 未設定。モディファイアによる設定例：`.sf-fab:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)` | `box-shadow` |
| `--sf-fab--padding-bottom` | 未設定。モディファイアによる設定例：`.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-fab--padding-inline-end` | 未設定。モディファイアによる設定例：`.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | 未設定。モディファイアによる設定例：`.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-start` |
| `--sf-fab--padding-top` | 未設定。モディファイアによる設定例：`.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top` |

## 関連項目

- [アイコンボタン](/ja/components/actions/icon-buttons/)
