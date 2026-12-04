---
title: "スクロールスナップの通過制限"
description: "速くスクロールしてもアイテムを飛ばさず、一つずつスナップするようにします。"
---

# スクロールスナップの通過制限

クラス `snap-always` および `snap-normal` は `scroll-snap-stop` を定義します — スクロールを速く行うと、バインドされた要素がスキップされるかどうか。段階的なリーダーまたはスライドで、ステップをスキップできない場合に `snap-always` を使用します。

## 使用例

タッチパッドまたは指でスワイプ操作でレーンを急激にスクロールします。全レーン幅にわたるカード。 `snap-normal` レーンは複数のカードを通過し、 `snap-always` 次のカードに停止します。

:::example {id="utilities/overscroll/scroll-snap-stop" label="スキップと必須の停止"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 選び方

| クラス | スムーズなスクロール |
| :--- | :--- |
| `snap-normal` | 要素がスキップされる可能性があります — デフォルトの動作 |
| `snap-always` | 各要素ごとに停止します |

揃えクラスを align クラスと共に要素に適用します。

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">段階 1</section>
  <section class="snap-start snap-always shrink-none w-full">ステップ2</section>
</div>
```

## 制限

- クラスは、バインディングタイプのコンテナー内のアライメントバインディングを持つ要素にのみ適用されます。
- マウスのスワイプはステップごとに進み、通常、要素がスキップされません。タッチパッドやタッチスクリーンではその違いが確認できます。
- `snap-always` 長いリストでは1つの要素ずつスクロールします。カタログまたはギャラリーでは `snap-normal` を残してください。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [スクロールスナップの種類](/ja/utilities/overscroll/scroll-snap-type/)
- [スクロールスナップの位置](/ja/utilities/overscroll/scroll-snap-align/)
