---
title: "スクロールバー"
description: "各領域のスクロールバーの外観を統一します。バーの領域は常に確保され、スクロール時に表示されて待機時に隠れます。"
profile: reference
---

# スクロールバー

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework では、スクロール可能な領域に共通のスクロールバーが自動で適用されます。幅は 14 px で、コンテンツ側に 4 px の余白、中央に幅 6 px のつまみ、領域の端に 4 px の余白があります。トラックは透明で、つまみの両端は丸くなります。通常は境界色（`--sf-outline`）、ドラッグ中はその領域の補助テキスト色になります。バー用の領域は常に確保されるため、表示・非表示を切り替えてもテキストがずれません。

デフォルトでは、スクロール中に領域にマウスカーソルが近づいたとき、フォーカス中に、領域が表示されたあと1秒間の静止後に隠れるまで1回だけ、ポップアップバーが表示されます。タッチスクリーンや強制色モードでは、システムバーが表示されます。Firefoxでは、色と非表示のタイミングは同じですが、ブラウザーがバーの厚さを独自に描画します。

`sf-scrollbar` — 1つの領域のラップ `sf-scrollbar__viewport`: キーボードの操作を停止させ、名前を付与し、その先にコンテンツが存在する境界を消し、単語 `data-mode` をスライドクラスに変換します。

## サンプル

:::example {id="components/scrollbar/overview" label="スクロールバー付きリスト"}
:::

## マークアップ

最小の構造は上記の例で示されている: 根 `sf-scrollbar` とその直接の子 `sf-scrollbar__viewport` で、その中にはコンテンツが含まれる。

- スクロールの高さ（水平スクロールでは幅）は、コンポーネントではなく外部スクリプトが決定します。スクロール領域はその中で行われます。
- 直接の子要素だけがスクロールされます。`sf-scrollbar__viewport`
- ドメインにアクセス可能な名前を `aria-label` または `aria-labelledby` で指定してください。

## バリエーション

### ボーダーの種類

スクロール可能な領域にクラスを適用し、それらは重ねて表示されます。 `sf-scrollbar` では `data-mode` までスペースで区切って表示します。たとえば `data-mode="thin flush"` です。

| クラス | 語 `data-mode` | 効果 | どこに設定しますか |
|:---|:---|:---|:---|
| `scrollbar-always` | `always` | 常に表示されます | テーブル、ジャーナル、コード、長いレインズ |
| `scrollbar-thin` | `thin` | 細かい: 2、端部: 6 | サイドナビゲーション、目次 |
| `scrollbar-flush` | `flush` | 端まで幅を持たない | ウィンドウまたはパネルの端部にフレームのない領域 |
| `scrollbar-square` | `square` | 丸められていない | 矩形領域、メディア |
| `scrollbar-hidden` | `hidden` | 表示しない | チップとタブの列と、減衰または矢印 |

メニュー、選択リスト、サイドパネル、ウィンドウ、フレーム内リスト、テキストフィールドおよび全体のページ — モディファイザーなし。

:::example {id="components/scrollbar/modes" label="標準のスクロールバーと always、thin、hidden の各バリエーション"}
:::

### 軸

`data-axis="horizontal"` — レンダ: スクロールは水平方向に進み、減衰は水平方向に起こり、文章の方向に従う。

:::example {id="components/scrollbar/horizontal" label="水平スクロール"}
:::

## 使い方

### 端で減衰

領域の外にコンテンツが続く場合、その端が徐々に薄くなり、続きがあることを示します。スクリプトが `data-sf-scrollbar-more`（`start`、`end`、`both`）で対象の端を示し、スタイルが `--sf-scrollbar-fade-size`（既定値 `--sf-space-2`）の幅でフェードさせます。すべて収まる場合や端までスクロールした場合、その端にフェードは表示されません。領域に `0px` を指定すると無効になります。バーは領域の脇にあり、フェードの影響を受けません。

### 以前の言葉

旧名は 2027-01-01 まで動作します。使用すると、置き換え先を示すヒントとともに `SF.deprecations` に記録されます。

| ありました | 書く |
|:---|:---|
| `data-mode="overlay"`, `data-mode="standard"` | 何も：これはデフォルトの動作です |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | 何も：ポールは自動的に隠れます |
| `scroll-subtle`、`scroll-bg-*`、`scroll-*` と色 | 何も：色は場所から取得されます |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | 何も（端が丸い）または `scrollbar-square` |
| `scroll-1…4`, `scroll-bg-1…4` | 何も：厚さは一つ、薄い — `scrollbar-thin` |
| クラス `scrollbar` | 何も：各領域に帯があるです |

## アクセシビリティ

- 領域 `sf-scrollbar__viewport` は、存在しない場合に `tabindex="0"` を取得し、 `region` のロールを付与します。名前は `aria-label` または `aria-labelledby` です。その他の場合、 `aria-label` のラップの名前になります。それ以外は、ページの言語で「スクロール」です。キーボードの矢印キー、Page Up および Page Down、Home および End でスクロールできます。
- `scrollbar-hidden` ポリスがコンテンツが存在するかどうかを唯一の兆候としている場合は、切り詰められたコンテンツの見える端を残してください。
- 「動きを減らす」設定時に、スライダーがアニメーションなしに表示・非表示になります。

## JavaScript

スクリプトはページ読み込み時と、その後に追加されたマークアップから `.sf-scrollbar` を探します。`SF.Scrollbar.init(target)` で `target` 内のルートを初期化し、`SF.Scrollbar.destroy(root)` でハンドラーを取り除きます。スクリプトはルートに `data-sf-scrollbar-overflow`（スクロールできる場合は `true`）と `data-sf-scrollbar-more` を設定します。コンポーネントはイベントを送出しません。

## クラス

| 対象 | クラス |
|:---|:---|
| ブロック | `sf-scrollbar` |
| 構成要素 | `sf-scrollbar__viewport` |

クラスと変数はリリース版の CSS から取得し、リリースに合わせて更新しています。

## 変数

コンポーネントが参照する変数には、モディファイアが値を設定します。表では外観を決める仕組みを説明します。これらの変数は内部実装に属し、名前や構成は変わることがあります。プロジェクトの外観は共通トークンで変更します。スマートコンポーネントの見た目を大きく変更する場合はテンプレートを使います（[コンポーネントの変数](/ja/guide/components/what-is/#コンポーネントの変数)を参照）。既定値はブロックの基本ルール（`.sf-scrollbar`）で指定された値です。基本ルールに値がなければモディファイアのみが設定します。

| 変数 | 既定値 | 適用先 |
|:---|:---|:---|
| `--sf-scrollbar--fade-direction` | 未設定。モディファイアによる設定例：`.sf-scrollbar__viewport`: `to bottom` | `mask-image` |
| `--sf-scrollbar--fade-end` | 未設定。モディファイアによる設定例：`.sf-scrollbar__viewport`: `0px` | `mask-image` |
| `--sf-scrollbar--fade-start` | 未設定。モディファイアによる設定例：`.sf-scrollbar__viewport`: `0px` | `mask-image` |

## 関連項目

- [目次](/ja/smart/navigation/contents/)
