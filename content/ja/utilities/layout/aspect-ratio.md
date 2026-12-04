---
title: "アスペクト比"
description: "正方形や 16:9 など、要素の幅と高さの比率を固定します。"
---

# アスペクト比

クラス `aspect-{幅}x{高さ}` は、性質 `aspect-ratio` を設定します。ブラウザーは最初のサイズから2番目のサイズを計算します。画像、動画、カード、または表示用のブランディング用に使用してください。どの幅でも形状を維持します。

## 使用例

### 正方形と横長の比率

すべてのサンプルは同じ幅を持ち、高さはクラスによってのみ決定されます。サンプルの上に表示されるラベルは、そのサンプルに適用されているクラスです。

:::example {id="utilities/layout/aspect-ratio" label="比率"}
:::

### アスペクト比と画面幅

幅のプレフィックスを持つクラスは、指定された幅以上の幅で動作します。表示ウィンドウの幅を変更してください：幅 `sm` まででは領域は正方形で、 `sm` から 16:9 になります。

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 および sm:aspect-16x9"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は`sm:`、`md:`、`lg:`、`xl:`、`xxl:`、状態は指定なし。例：`sm:aspect-1x1`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 一方の寸法からもう一方を計算する

幅を指定してください（例：`w-full`）、高さは自動で設定します——ブラウザーが計算します。画像や動画には[`object-cover`](/ja/utilities/objects/object-fit/)を追加して、コンテンツが歪みなく領域を埋めるようにします。

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="アバター">
<video class="w-full aspect-16x9" controls></video>
```

### 比率の選び方

- `aspect-1x1` — アバター、アイコン、カタログタイル
- `aspect-4x3`, `aspect-3x2` — カーテン方向の写真。
- `aspect-16x9` — ビデオとカバーイメージ
- `aspect-21x9` — ウィド・バナーとスライド。
- `aspect-3x4` — プロフェッショナルなポートレート、本の表紙。
- `aspect-auto` — プロポルションを解除する。たとえば、狭いスクリーンで。

プロポーションのリストは、画像と同じです。`aspect-1x2`、`aspect-2x1`、`aspect-2x3`、`aspect-3x1`、`aspect-4x1`、`aspect-9x16`は以前のクラスです。これらは2027-01-01まで有効です。

### 画面幅ごとに比率を変える

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## 制限

- プロポーショナル処理が、要素に幅と高さが指定されている場合に適用されません。 `aspect-ratio` 自動サイズのみを計算します。
- 計算された高さよりも高い部分のコンテンツは、要素を伸ばします。プロポジションを維持するには、[`overflow-hidden`](/ja/utilities/layout/overflow/) または [`min-h-0`](/ja/utilities/sizes/min-height/) を追加してください。
- 割合は固定されています。別の割合は、プロジェクトのスタイルでプロパティ `aspect-ratio` で設定されます。

## 関連項目

- [要素内での収まり方](/ja/utilities/objects/object-fit/)
- [幅](/ja/utilities/sizes/width/)
- [高さ](/ja/utilities/sizes/height/)
