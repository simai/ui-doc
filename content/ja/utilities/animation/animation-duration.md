---
title: "アニメーションの再生時間"
description: "テーマの時間トークンを使い、表示アニメーションの速さを高速、標準、低速から選びます。"
---

# アニメーションの再生時間

`animation-duration-*` は三つの時間トークンのいずれかで CSS アニメーションの所要時間を指定します。通常より速く、またはゆっくり表示したい場合に [`animation`](/ja/utilities/animation/animation-type/) と組み合わせます。

## 使用例

左側で同じパターンが3つの持続時間で繰り返される。持続時間のクラスがサブタイル。サンプルには `animation`、`animation-from-left`、`infinite` が表示される。

:::example {id="utilities/animation/animation-duration" label="アニメーションの持続時間（3つ）"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## 使い方

### 時間の選び方

| クラス | トークン | 値 |
| :--- | :--- | :--- |
| `animation-duration-fast` | `--sf-duration-fast` | 0.1 秒 |
| `animation-duration-normal` | `--sf-duration-normal` | 0.3 秒 |
| `animation-duration-slow` | `--sf-duration-slow` | 0.5 秒 |

`animation` は既定で `--sf-duration-normal` を使います。`animation-duration-normal` は、祖先で変更した時間を元に戻す場合に使います。ヒントやアイコンなどの小さな要素には短い時間、長い距離を移動する大きなブロックには長めの時間が適しています。

```html
<div class="animation animation-from-bottom animation-duration-slow">
  大きなブロック
</div>
```

### プロジェクト全体の再生時間

クラスは時間のトークンを読み取ります。すべてのアニメーションおよびトランジションを一括で速くまたは遅くするには、テーマのトークンを変更してください。要素のクラスに直接変更しないでください。

## 制限

- クラスはCSSアニメーションのみを変更します（`animation-duration`）。ホバーまたはフォーカス時のトランジションの持続時間は、[トランジションの持続時間](/ja/utilities/animation/animation-transition-duration/)のクラスで設定します。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [アニメーションの種類](/ja/utilities/animation/animation-type/)
- [トランジションの所要時間](/ja/utilities/animation/animation-transition-duration/)
