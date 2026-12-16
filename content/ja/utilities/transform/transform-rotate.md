---
title: "回転"
description: "要素を 1°～180° 回転します。傾いたラベル、矢印、アイコンなどに使えます。"
---

# 回転

クラス `rotate-*` は、指定された度数で時計回りに要素を回転させます。方向を変更する矢印やシェイバー、傾いたラベル、カードの軽い「無意感」に使用します。

## 使用例

### スケール

点線 — 回転なしの要素の位置。回転は中心を中心に実行される。注釈 — クラス。

:::example {id="utilities/transform/transform-rotate" label="回転角度"}
:::

### ホバー時

プリフィックス `hover:` は、マウスがその要素の上に位置する間、要素を回転させます。サンプルにマウスを合わせてください。スムーズな効果はクラス `transition-transform` で提供されます。

:::example {id="utilities/transform/transform-rotate-hover" label="マウスオーバー時の回転"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅は指定なし、状態は`hover:`。例：`hover:rotate-0`。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 使い方

### 角度の選び方

小さな角度 `rotate-1` … `rotate-5` は軽い傾きを、 `rotate-15` および `rotate-45` は顕著な傾きを、 `rotate-90` および `rotate-180` はマークを回転させます。クラス名に含まれる数字は度（度）で表されます。

### 向きが切り替わる矢印

マウスオーバーまたはクラスでスクリプトを設定する際、スパニングブロックのシェイバーを回転させる。

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

変換の中心点は、[変換ポイント](/ja/utilities/transform/transform-origin/)クラスで指定します。

## 制限

- 回転、拡大縮小、傾斜、移動の各クラスは `transform` 全体を指定するため、一つの要素で有効になるのは一つだけです。`rotate-45 scale-2` では回転と拡大を同時に適用できません。例外は `x` と `y` の移動で、この二つは組み合わせられます。
- トランスフォームはキーボードの配置を変更しません。隣接する要素はその場所を維持し、拡大または回転された要素がそれらを覆す可能性があります。
- 負の角度は存在しません：時計回りの回転はプロジェクトのスタイルで指定されます。
- プレフィックスには `hover:` だけがあります。画面幅のプレフィックスは存在しません。

## 関連項目

- [変形の原点](/ja/utilities/transform/transform-origin/)
- [拡大縮小](/ja/utilities/transform/transform-scale/)
- [トランジションの対象プロパティ](/ja/utilities/animation/animation-transition-property/)
