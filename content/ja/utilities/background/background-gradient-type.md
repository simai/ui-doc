---
title: "グラデーションの種類"
description: "二つまたは三つのカラーストップで、方向や角度を指定した線形、放射状、円すい状の背景グラデーションを描きます。"
---

# グラデーションの種類

`bg-gradient-to-*` と `gr-*` は、`from-*`、`via-*`、`to-*` または `gr1-*`、`gr2-*`、`gr3-*` で指定した色を使って背景にグラデーションを描きます。方向を指定する線形グラデーションには `bg-gradient-to-*`、角度を指定する線形グラデーション、放射状、円すい状のグラデーションには `gr-*` を使います。`bg-none` は背景画像を取り除きます。

## 使用例

### 方向

`from-primary` から `to-tertiary` までの線形グラデーション、8方向。

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### 種類とストップ数

色 `gr1-primary gr2-tertiary gr3-warning`。クラス `-2` は最初の2つのポイント、 `-3` はすべての3つのポイントを取得します。

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line、gr-radial および gr-conic"}
:::

### 角度

線形グレード `gr-line-*` は変数 `--sf-gradient--angle` から角度で進み、デフォルトでは `90deg` — 左から右へ。

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### 画面幅

幅のプレフィックスを持つクラスは、指定された幅から広い範囲で適用されます。表示ウィンドウの幅を変更してください：線形グレデントは幅 `md` から、径線グレデントは幅 `xl` から、コーングレデントはその幅以上で。

:::example {id="utilities/background/background-gradient-type-responsive" label="画面幅に応じたグラデーションの種類"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:gr-line-2`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-gradient--color-1` | テーマで指定 |
| `--sf-gradient--color-2` | テーマで指定 |
| `--sf-gradient--color-3` | テーマで指定 |
| `--sf-gradient--angle` | `90deg` |

## 使い方

### 選び方

| クラス一覧 | 何を描くか |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | 要素の方向または角度への線形遷移 |
| `gr-line-2`, `gr-line-3` | 角度を持つ線形遷移 `--sf-gradient--angle` |
| `gr-radial-2`, `gr-radial-3` | 中心から端までへ |
| `gr-conic-2`, `gr-conic-3` | 中心周辺を円を描いて移動する |
| `bg-none` | 背景画像を削除します |

クラス `bg-gradient-to-*` は欠けた点を補填するため、2色および3色のいずれにも適用できます。 `gr-*` の名前の数字は、グラデーションが取る点の数を示します。

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### 独自の角度

線形グラデーション `gr-line-*` の角度はプロジェクトの CSS 変数で指定します。

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## 制限

- 初期ポイントの色が指定されていない（`from-*` または `gr1-*`）場合、グラデーションは描画されません。
- 画面の幅のプレフィックスは `gr-*` にあります。 `bg-gradient-to-*` および `bg-none` には存在しません。
- グレードクラスは `background-image` を設定し、その要素の背景画像を置き換えます。

## 関連項目

- [グラデーションのカラーストップ](/ja/utilities/background/background-gradient-stops/)
- [背景グラデーション](/ja/utilities/background/background-gradient-background/)
- [背景の切り抜き](/ja/utilities/background/background-clip/)
