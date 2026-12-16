---
title: "スクロールスナップの位置"
description: "スクロールを止めたとき、要素をコンテナーのどちらの端または中央に揃えるかを指定します。"
---

# スクロールスナップの位置

クラス `snap-start`、`snap-center`、`snap-end` および `snap-align-none` は `scroll-snap-align` を定義します — その要素の位置をスクリーンスクロールのバインディングがコンテナーと一致させるポイントです。[バインディングタイプ](/ja/utilities/overscroll/scroll-snap-type/) を持つコンテナー要素に適用してください。

## 使用例

ホイールを横にスワイプしてリリースします。テキストはカードにクラスとして適用され、カードはレーンの開始部、中央、または終了部に停止します。

:::example {id="utilities/overscroll/scroll-snap-align" label="開始、中心、終了"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 整列方法の選び方

| クラス | カードは停止します |
| :--- | :--- |
| `snap-start` | コンテナーの開始部 — 左から右へ読み込むレーン用 |
| `snap-center` | 中央 — 1つのカードがフォーカスされているカーリスのとき |
| `snap-end` | コンテナーの終わりに |
| `snap-align-none` | 紐づけられない — リスト内の個々の要素に対して |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

コンテナーの端とカードの端の間のギャップは、[内側](/ja/utilities/overscroll/scroll-padding/)および[外側](/ja/utilities/overscroll/scroll-margin/)のスクロールマージンで設定されます。

## 制限

- コンテナーにバインディングタイプが指定されていない場合、クラスは何も実行しません。
- `start` および `end` — ロジカルエッジ：右から左へ書く場合、水平バーでは開始位置は右側になります。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [スクロールスナップの種類](/ja/utilities/overscroll/scroll-snap-type/)
- [スクロールスナップの通過制限](/ja/utilities/overscroll/scroll-snap-stop/)
