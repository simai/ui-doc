---
title: "スクロールスナップの種類"
description: "コンテナーでスクロールスナップを有効にし、対象の軸とスナップの強さを指定します。"
---

# スクロールスナップの種類

クラス `snap-x`、`snap-y`、`snap-both`、`snap-mandatory`、`snap-proximity` および `snap-none` は `scroll-snap-type` — コンテナーのスクロールをその要素にバインドする — を定義します。カーリッジ、ギャラリー、およびステップ付きスライダーなど、要素全体でスクロールが停止する必要がある場面に使用してください。

## 使用例

### スナップの強さ

レーンを横にスクロールし、カードの間で離す。 `snap-mandatory` レーンは常にカードに達する。 `snap-proximity` レーンはカードが近くにある場合にのみ達する。 `snap-none` レーンはどこにでも止まる。 カードには `snap-start` が設定される。

:::example {id="utilities/overscroll/scroll-snap-type" label="厳格で、柔らかで、無効なバインディング"}
:::

### 縦軸

`snap-y` 垂直スワイプをバインドします。リストをスクロールし、項目の先頭近くで離します。

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="垂直方向のバインディング"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### コンテナーと子要素

バインドの種類はスクロール可能なコンテナーに、バインドポイントはその要素にクラス [バインドの揃え方](/ja/utilities/overscroll/scroll-snap-align/) を設定します。バインドポイント要素に揃え方クラスがなければ、その要素にはバインドポイントは存在しません。

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### 軸と強さの選び方

| クラス | いつ取りますか |
| :--- | :--- |
| `snap-x` | 水平バー。厳格性 — デフォルトでブラウザーの設定（柔らかい） |
| `snap-y` | 縦並びのリストまたはフルスクリーンスライド |
| `snap-both` | 両方向スクロールされる領域 |
| `snap-mandatory` | 要素に常にフェードされる水平ナビゲーションバー |
| `snap-proximity` | 要素の横にのみ関連付けされる水平バー |
| `snap-none` | 紐づけを解除する |

## 制限

- `snap-mandatory` および `snap-proximity` は軸を定義します — いつでも `x`。 `snap-y` または `snap-both` と併用することはできません：クラスは軸を水平に置き換えます。垂直方向の強い制約を指定するには、プロジェクトのスタイルに `scroll-snap-type: y mandatory` を設定してください。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [スクロールスナップの位置](/ja/utilities/overscroll/scroll-snap-align/)
- [スクロールスナップの通過制限](/ja/utilities/overscroll/scroll-snap-stop/)
- [スクロールパディング](/ja/utilities/overscroll/scroll-padding/)
