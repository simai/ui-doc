---
title: "拡大縮小"
description: "要素全体または一つの軸だけを拡大縮小し、ホバー時の反応や表示時の効果を作ります。"
---

# 拡大縮小

クラス `scale-*` は、要素をその中心に対して縮小または拡大させ、レイアウト内の位置を変更しません。カートンやボタンへのマウスオーバー反応、表示効果、または一軸での要素の収縮に使用します。

## 使用例

### スケール

点線 — 要素のサイズ（スケーリングなし）。テキスト — クラス。

:::example {id="utilities/transform/transform-scale" label="スケールスケール"}
:::

### 一つの軸

`scale-x-*` および `scale-y-*` は、幅または高さだけを変更します。

:::example {id="utilities/transform/transform-scale-axis" label="軸のスケーリング"}
:::

### ホバー時

プリフィックス `hover:` は、ポインタがその要素上にない間、要素をスケーリングします。サンプルにマウスを合わせてください。スムーズな効果はクラス `transition-transform` で提供されます。

:::example {id="utilities/transform/transform-scale-hover" label="マウスオーバー時のスケーリング"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:scale-0`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### スケール

段階の数値は倍率ではありません：1未満の段階は要素を減らし、1より大きい段階は要素を増加させます。

| 段階 | 拡大縮小 |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

`scale-*`、`scale-x-*`、`scale-y-*` に対してステップは同じです。マウスオーバー反応には `scale-2` または `scale-3` が十分です。 `scale-1/2` はクリック効果に適しています。

```html
<div class="transition-transform hover:scale-2">カード</div>
```

### 隠す・表示する

`scale-0` 要素を点に収縮させますが、レイアウト内に残り、スクリーンリーダーなどの画面アクセスツールからもアクセス可能になります。要素を完全に削除するには、この変換を[表示性](/ja/utilities/layout/visibility/)と組み合わせます。

## 制限

- 回転、拡大縮小、傾斜、移動の各クラスは `transform` 全体を指定するため、一つの要素で有効になるのは一つだけです。`rotate-45 scale-2` では回転と拡大を同時に適用できません。例外は `x` と `y` の移動で、この二つは組み合わせられます。
- トランスフォームはキーボードの配置を変更しません。隣接する要素はその場所を維持し、拡大または回転された要素がそれらを覆す可能性があります。
- 拡大により既に描かれた要素が引き伸ばされ、小さなテキストや細い線は `scale-4` でぼやけてしまう可能性があります。
- プレフィックスには `hover:` だけがあります。画面幅のプレフィックスは存在しません。

## 関連項目

- [変形の原点](/ja/utilities/transform/transform-origin/)
- [回転](/ja/utilities/transform/transform-rotate/)
- [トランジションの対象プロパティ](/ja/utilities/animation/animation-transition-property/)
