---
title: "トランジションのタイミング関数"
description: "トランジションの速度変化を、等速、加速、減速、加速と減速から選びます。"
---

# トランジションのタイミング関数

クラス `ease-*` は `transition-timing-function` — 時間にわたる変化を表す曲線を定義します。動きがやや緩やかに開始され、やや緩やかに停止するか、または一定の速度で進む必要がある場合に使用します。

## 使用例

トラックにマウスを合わせてまたはTabキーで移動してください。すべてのポイントは0.5秒間隔（`duration-slow`）で、ラベルは曲のクラスです。

:::example {id="utilities/animation/animation-transition-timing-function" label="4つの遷移曲線"}
:::

## クラス一覧

| クラス | CSS | 値 |
|:---|:---|:---|
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

このモジュールの旧クラス名と置き換え先については、[プロジェクトの更新](/ja/guide/connection/updating/#クラスの旧名)を参照してください。

適用条件（[条件の説明](/ja/guide/utilities/conditions/)）：画面幅による指定、状態による指定のいずれにも対応していません。

クラスと変数の一覧はリリースの CSS から取得し、リリースに合わせて更新します。

## 変数

各クラスは以下のテーマトークンを参照します。トークンを変更すると、同じトークンを使うクラス、コンポーネント、テーマのすべてに反映されます。サイト全体を変更する場合は個別の要素ではなくプロジェクトのテーマで指定してください。[すべてのトークン](/ja/guide/colour/all-tokens/)も参照してください。

| 変数 | 初期値 |
|:---|:---|
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## 使い方

### 曲線の選び方

| クラス | いつ取りますか |
| :--- | :--- |
| `ease-linear` | 均一な変化：進行度インジケータ、回転 |
| `ease-in` | 要素が消える: 加速なしでブレーキをかけない |
| `ease-out` | 要素が出現する: ファストスタート、ソフトストップ |
| `ease-in-out` | 場所を移動する：始めと終わりはやさしく |

```html
<div class="duration-normal ease-out hover:shadow-overlay">カード</div>
```

### テーマの曲線

`transition-*` と `animation` は、ここで紹介するクラスではなく、テーマの曲線 `--sf-ease-move` と `--sf-animation` を使います。独自の規則には、表示時の `--sf-ease-enter` と非表示時の `--sf-ease-exit` も利用できます。これらに対応するクラスはないため、プロジェクトの CSS から参照してください。

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## 制限

- `ease-*` およびクラス `transition-*` は、同じ特異性を持つ1つのプロパティを定義します。結果はスタイルテーブルの順序によって決まります。1つの要素にこれらを適用しないでください。
- カーブは遷移にのみ作用します。クラス `animation` のCSSアニメーションには影響を与えません。
- このクラス群では画面幅や状態の接頭辞を使用できません。

## 関連項目

- [トランジションの所要時間](/ja/utilities/animation/animation-transition-duration/)
- [トランジションの遅延時間](/ja/utilities/animation/animation-transition-delay/)
- [トランジションの対象プロパティ](/ja/utilities/animation/animation-transition-property/)
